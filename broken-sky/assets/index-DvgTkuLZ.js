(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Fa="180",cu=0,Ml=1,hu=2,Jc=1,Qc=2,Nn=3,jn=0,Xe=1,Ne=2,$n=0,Yi=1,zo=2,Sl=3,bl=4,uu=5,li=100,du=101,fu=102,pu=103,mu=104,gu=200,_u=201,vu=202,xu=203,ko=204,Bo=205,yu=206,Mu=207,Su=208,bu=209,wu=210,Eu=211,Tu=212,Au=213,Ru=214,Ho=0,Vo=1,Go=2,Ji=3,Wo=4,Xo=5,qo=6,$o=7,th=0,Cu=1,Pu=2,Yn=0,Du=1,Lu=2,Iu=3,Uu=4,Nu=5,eh=6,Fu=7,nh=300,Qi=301,ts=302,Yo=303,jo=304,Lr=306,an=1e3,vn=1001,Ko=1002,en=1003,Ou=1004,Gs=1005,ye=1006,Wr=1007,bn=1008,Tn=1009,ih=1010,sh=1011,As=1012,Oa=1013,pi=1014,xn=1015,gi=1016,za=1017,ka=1018,Rs=1020,rh=35902,oh=35899,ah=1021,lh=1022,yn=1023,Cs=1026,Ps=1027,Ba=1028,Ha=1029,ch=1030,Va=1031,Ga=1033,vr=33776,xr=33777,yr=33778,Mr=33779,Zo=35840,Jo=35841,Qo=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37808,ra=37809,oa=37810,aa=37811,la=37812,ca=37813,ha=37814,ua=37815,da=37816,fa=37817,pa=37818,ma=37819,ga=37820,_a=37821,va=36492,xa=36494,ya=36495,Ma=36283,Sa=36284,ba=36285,wa=36286,zu=3200,hh=3201,uh=0,ku=1,qn="",Ue="srgb",es="srgb-linear",Er="linear",he="srgb",bi=7680,wl=519,Bu=512,Hu=513,Vu=514,dh=515,Gu=516,Wu=517,Xu=518,qu=519,Ea=35044,Xr=35048,Ta="300 es",wn=2e3,Tr=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let El=1234567;const bs=Math.PI/180,Ds=180/Math.PI;function En(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function Wa(s,t){return(s%t+t)%t}function $u(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Yu(s,t,e){return s!==t?(e-s)/(t-s):0}function ws(s,t,e){return(1-e)*s+e*t}function ju(s,t,e,n){return ws(s,t,1-Math.exp(-e*n))}function Ku(s,t=1){return t-Math.abs(Wa(s,t*2)-t)}function Zu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ju(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Qu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function td(s,t){return s+Math.random()*(t-s)}function ed(s){return s*(.5-Math.random())}function nd(s){s!==void 0&&(El=s);let t=El+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function id(s){return s*bs}function sd(s){return s*Ds}function rd(s){return(s&s-1)===0&&s!==0}function od(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ad(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ld(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:bs,RAD2DEG:Ds,generateUUID:En,clamp:Yt,euclideanModulo:Wa,mapLinear:$u,inverseLerp:Yu,lerp:ws,damp:ju,pingpong:Ku,smoothstep:Zu,smootherstep:Ju,randInt:Qu,randFloat:td,randFloatSpread:ed,seededRandom:nd,degToRad:id,radToDeg:sd,isPowerOfTwo:rd,ceilPowerOfTwo:od,floorPowerOfTwo:ad,setQuaternionFromProperEuler:ld,normalize:ae,denormalize:_n};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class as{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*S);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const v=a*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new D,Tl=new as;class qt{constructor(t,e,n,i,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],M=i[4],v=i[7],T=i[2],w=i[5],C=i[8];return r[0]=o*_+a*S+l*T,r[3]=o*m+a*M+l*w,r[6]=o*p+a*v+l*C,r[1]=c*_+h*S+u*T,r[4]=c*m+h*M+u*w,r[7]=c*p+h*v+u*C,r[2]=d*_+f*S+g*T,r[5]=d*m+f*M+g*w,r[8]=d*p+f*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($r.makeScale(t,e)),this}rotate(t){return this.premultiply($r.makeRotation(-t)),this}translate(t,e){return this.premultiply($r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $r=new qt;function fh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cd(){const s=Ar("canvas");return s.style.display="block",s}const Al={};function Ls(s){s in Al||(Al[s]=!0,console.warn(s))}function hd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Rl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const s={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Er:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[es]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}const ee=ud();function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let wi;class dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wi===void 0&&(wi=Ar("canvas")),wi.width=t.width,wi.height=t.height;const i=wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fd=0;class Xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=En(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yr(i[o].image)):r.push(Yr(i[o]))}else r=Yr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pd=0;const jr=new D;class Be extends os{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=vn,i=vn,r=ye,o=bn,a=yn,l=Tn,c=Be.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=En(),this.name="",this.source=new Xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=nh;Be.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,T=(p+1)/2,w=(h+d)/4,C=(u+_)/4,A=(g+m)/4;return M>v&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=C/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=A/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=A/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class md extends os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Be(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qe extends md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ir extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ph extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gd extends qe{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ph(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}}class _i{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Xs.subVectors(this.max,hs),Ei.subVectors(t.a,hs),Ti.subVectors(t.b,hs),Ai.subVectors(t.c,hs),kn.subVectors(Ti,Ei),Bn.subVectors(Ai,Ti),Qn.subVectors(Ei,Ai);let e=[0,-kn.z,kn.y,0,-Bn.z,Bn.y,0,-Qn.z,Qn.y,kn.z,0,-kn.x,Bn.z,0,-Bn.x,Qn.z,0,-Qn.x,-kn.y,kn.x,0,-Bn.y,Bn.x,0,-Qn.y,Qn.x,0];return!Kr(e,Ei,Ti,Ai,Xs)||(e=[1,0,0,0,1,0,0,0,1],!Kr(e,Ei,Ti,Ai,Xs))?!1:(qs.crossVectors(kn,Bn),e=[qs.x,qs.y,qs.z],Kr(e,Ei,Ti,Ai,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pn=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,Ws=new _i,Ei=new D,Ti=new D,Ai=new D,kn=new D,Bn=new D,Qn=new D,hs=new D,Xs=new D,qs=new D,ti=new D;function Kr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ti.fromArray(s,r);const a=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const _d=new _i,us=new D,Zr=new D;class zs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_d.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(Zr)),this.expandByPoint(us.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Dn=new D,Jr=new D,$s=new D,Hn=new D,Qr=new D,Ys=new D,to=new D;class mh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jr.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(Jr);const r=t.distanceTo(e)*.5,o=-this.direction.dot($s),a=Hn.dot(this.direction),l=-Hn.dot($s),c=Hn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jr).addScaledVector($s,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,r){Qr.subVectors(e,t),Ys.subVectors(n,t),to.crossVectors(Qr,Ys);let o=this.direction.dot(to),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,t);const l=a*this.direction.dot(Ys.crossVectors(Hn,Ys));if(l<0)return null;const c=a*this.direction.dot(Qr.cross(Hn));if(c<0||l+c>o)return null;const h=-a*Hn.dot(to);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,xd)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Vn.crossVectors(n,Je),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Vn.crossVectors(n,Je)),Vn.normalize(),js.crossVectors(Je,Vn),i[0]=Vn.x,i[4]=js.x,i[8]=Je.x,i[1]=Vn.y,i[5]=js.y,i[9]=Je.y,i[2]=Vn.z,i[6]=js.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],v=n[11],T=n[15],w=i[0],C=i[4],A=i[8],x=i[12],y=i[1],P=i[5],I=i[9],N=i[13],B=i[2],H=i[6],q=i[10],et=i[14],G=i[3],ht=i[7],pt=i[11],vt=i[15];return r[0]=o*w+a*y+l*B+c*G,r[4]=o*C+a*P+l*H+c*ht,r[8]=o*A+a*I+l*q+c*pt,r[12]=o*x+a*N+l*et+c*vt,r[1]=h*w+u*y+d*B+f*G,r[5]=h*C+u*P+d*H+f*ht,r[9]=h*A+u*I+d*q+f*pt,r[13]=h*x+u*N+d*et+f*vt,r[2]=g*w+_*y+m*B+p*G,r[6]=g*C+_*P+m*H+p*ht,r[10]=g*A+_*I+m*q+p*pt,r[14]=g*x+_*N+m*et+p*vt,r[3]=S*w+M*y+v*B+T*G,r[7]=S*C+M*P+v*H+T*ht,r[11]=S*A+M*I+v*q+T*pt,r[15]=S*x+M*N+v*et+T*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,T=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,w=e*S+n*M+i*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=S*C,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*C,t[4]=M*C,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=T*C,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,M=l*h,v=l*u,T=n.x,w=n.y,C=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+v)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(d+p))*w,i[6]=(m+S)*w,i[7]=0,i[8]=(g+M)*C,i[9]=(m-S)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ri.set(i[0],i[1],i[2]).length();const o=Ri.set(i[4],i[5],i[6]).length(),a=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/r,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=wn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===wn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Tr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=wn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===wn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Tr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new D,mn=new le,vd=new D(0,0,0),xd=new D(1,1,1),Vn=new D,js=new D,Je=new D,Pl=new le,Dl=new as;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const Ll=new D,Ci=new as,Ln=new le,Ks=new D,ds=new D,Md=new D,Sd=new as,Il=new D(1,0,0),Ul=new D(0,1,0),Nl=new D(0,0,1),Fl={type:"added"},bd={type:"removed"},Pi={type:"childadded",child:null},eo={type:"childremoved",child:null};class Ie extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new An,n=new as,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Il,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(Nl,t)}translateOnAxis(t,e){return Ll.copy(t).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Il,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(Nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ds,Ks,this.up):Ln.lookAt(Ks,ds,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),eo.child=t,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new D,In=new D,no=new D,Un=new D,Di=new D,Li=new D,Ol=new D,io=new D,so=new D,ro=new D,oo=new ie,ao=new ie,lo=new ie;class ln{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gn.subVectors(i,e),In.subVectors(n,e),no.subVectors(t,e);const o=gn.dot(gn),a=gn.dot(In),l=gn.dot(no),c=In.dot(In),h=In.dot(no),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return oo.setScalar(0),ao.setScalar(0),lo.setScalar(0),oo.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,n),lo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(oo,r.x),o.addScaledVector(ao,r.y),o.addScaledVector(lo,r.z),o}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),In.subVectors(t,e),gn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),gn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Di.subVectors(i,n),Li.subVectors(r,n),io.subVectors(t,n);const l=Di.dot(io),c=Li.dot(io);if(l<=0&&c<=0)return e.copy(n);so.subVectors(t,i);const h=Di.dot(so),u=Li.dot(so);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Di,o);ro.subVectors(t,r);const f=Di.dot(ro),g=Li.dot(ro);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Li,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ol.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Ol,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Di,o).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function co(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Wa(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=co(o,r,t+1/3),this.g=co(o,r,t),this.b=co(o,r,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ee.workingToColorSpace(Oe.copy(this),t),Math.round(Yt(Oe.r*255,0,255))*65536+Math.round(Yt(Oe.g*255,0,255))*256+Math.round(Yt(Oe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,r=Oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ue){ee.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Zs);const n=ws(Gn.h,Zs.h,e),i=ws(Gn.s,Zs.s,e),r=ws(Gn.l,Zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Pt;Pt.NAMES=gh;let wd=0;class vi extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Yi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Bo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xi extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new D,Js=new rt;let Ed=0;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}}class _h extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vh extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Td=0;const on=new le,ho=new Ie,Ii=new D,Qe=new _i,fs=new _i,De=new D;class Me extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fh(t)?vh:_h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return ho.lookAt(t),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Qe.min,fs.min),Qe.expandByPoint(De),De.addVectors(Qe.max,fs.max),Qe.expandByPoint(De)):(Qe.expandByPoint(fs.min),Qe.expandByPoint(fs.max))}Qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),De.add(Ii)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;const c=new D,h=new D,u=new D,d=new rt,f=new rt,g=new rt,_=new D,m=new D;function p(A,x,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(_),a[x].add(_),a[y].add(_),l[A].add(m),l[x].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,x=S.length;A<x;++A){const y=S[A],P=y.start,I=y.count;for(let N=P,B=P+I;N<B;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new D,v=new D,T=new D,w=new D;function C(A){T.fromBufferAttribute(i,A),w.copy(T);const x=a[A];M.copy(x),M.sub(T.multiplyScalar(T.dot(x))).normalize(),v.crossVectors(w,x);const P=v.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,x=S.length;A<x;++A){const y=S[A],P=y.start,I=y.count;for(let N=P,B=P+I;N<B;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zl=new le,ei=new mh,Qs=new zs,kl=new D,tr=new D,er=new D,nr=new D,uo=new D,ir=new D,Bl=new D,sr=new D;class Ut extends Ie{constructor(t=new Me,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(uo.fromBufferAttribute(u,t),o?ir.addScaledVector(uo,h):ir.addScaledVector(uo.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Qs.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Qs,kl)===null||ei.origin.distanceToSquared(kl)>(t.far-t.near)**2))&&(zl.copy(r).invert(),ei.copy(t.ray).applyMatrix4(zl),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,T=M;v<T;v+=3){const w=a.getX(v),C=a.getX(v+1),A=a.getX(v+2);i=rr(this,p,t,n,c,h,u,w,C,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=rr(this,o,t,n,c,h,u,S,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,T=M;v<T;v+=3){const w=v,C=v+1,A=v+2;i=rr(this,p,t,n,c,h,u,w,C,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,M=m+1,v=m+2;i=rr(this,o,t,n,c,h,u,S,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Ad(s,t,e,n,i,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===jn,a),l===null)return null;sr.copy(a),sr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:s}}function rr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,tr),s.getVertexPosition(l,er),s.getVertexPosition(c,nr);const h=Ad(s,t,e,n,tr,er,nr,Bl);if(h){const u=new D;ln.getBarycoord(Bl,tr,er,nr,u),i&&(h.uv=ln.getInterpolatedAttribute(i,a,l,c,u,new rt)),r&&(h.uv1=ln.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=ln.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};ln.getNormal(tr,er,nr,d.normal),h.face=d,h.barycoord=u}return h}class Ae extends Me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(_,m,p,S,M,v,T,w,C,A,x){const y=v/C,P=T/A,I=v/2,N=T/2,B=w/2,H=C+1,q=A+1;let et=0,G=0;const ht=new D;for(let pt=0;pt<q;pt++){const vt=pt*P-N;for(let Nt=0;Nt<H;Nt++){const Gt=Nt*y-I;ht[_]=Gt*S,ht[m]=vt*M,ht[p]=B,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=w>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Nt/C),u.push(1-pt/A),et+=1}}for(let pt=0;pt<A;pt++)for(let vt=0;vt<C;vt++){const Nt=d+vt+H*pt,Gt=d+vt+H*(pt+1),Jt=d+(vt+1)+H*(pt+1),jt=d+(vt+1)+H*pt;l.push(Nt,Gt,jt),l.push(Gt,Jt,jt),G+=6}a.addGroup(f,G,x),f+=G,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=ns(s[e]);for(const i in n)t[i]=n[i]}return t}function Rd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const $a={clone:ns,merge:We};var Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yh extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new D,Hl=new rt,Vl=new rt;class tn extends yh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Hl,Vl),e.subVectors(Vl,Hl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,Ni=1;class Dd extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Ui,Ni,t,e);i.layers=this.layers,this.add(i);const r=new tn(Ui,Ni,t,e);r.layers=this.layers,this.add(r);const o=new tn(Ui,Ni,t,e);o.layers=this.layers,this.add(o);const a=new tn(Ui,Ni,t,e);a.layers=this.layers,this.add(a);const l=new tn(Ui,Ni,t,e);l.layers=this.layers,this.add(l);const c=new tn(Ui,Ni,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mh extends Be{constructor(t=[],e=Qi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ld extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Mh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ae(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:$n});r.uniforms.tEquirect.value=e;const o=new Ut(i,r),a=e.minFilter;return e.minFilter===bn&&(e.minFilter=ye),new Dd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Zt extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Id={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new Ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ja extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ud{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new D;class Rr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ka extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fi;const ps=new D,Oi=new D,zi=new D,ki=new rt,ms=new rt,Sh=new le,or=new D,gs=new D,ar=new D,Gl=new rt,po=new rt,Wl=new rt;class bh extends Ie{constructor(t=new Ka){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ud(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Rr(n,3,0,!1)),Fi.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-zi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;lr(or.set(-.5,-.5,0),zi,o,Oi,i,r),lr(gs.set(.5,-.5,0),zi,o,Oi,i,r),lr(ar.set(.5,.5,0),zi,o,Oi,i,r),Gl.set(0,0),po.set(1,0),Wl.set(1,1);let a=t.ray.intersectTriangle(or,gs,ar,!1,ps);if(a===null&&(lr(gs.set(-.5,.5,0),zi,o,Oi,i,r),po.set(0,1),a=t.ray.intersectTriangle(or,ar,gs,!1,ps),a===null))return;const l=t.ray.origin.distanceTo(ps);l<t.near||l>t.far||e.push({distance:l,point:ps.clone(),uv:ln.getInterpolation(ps,or,gs,ar,Gl,po,Wl,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lr(s,t,e,n,i,r){ki.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ms.x=r*ki.x-i*ki.y,ms.y=i*ki.x+r*ki.y):ms.copy(ki),s.copy(t),s.x+=ms.x,s.y+=ms.y,s.applyMatrix4(Sh)}class Nd extends Be{constructor(t=null,e=1,n=1,i,r,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Is extends ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new le,Xl=new le,cr=[],ql=new _i,Fd=new le,_s=new Ut,vs=new zs;class Od extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ql.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),vs.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bi),Xl.multiplyMatrices(n,Bi),_s.matrixWorld=Xl,_s.raycast(t,cr);for(let o=0,a=cr.length;o<a;o++){const l=cr[o];l.instanceId=r,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nd(new Float32Array(i*this.count),i,this.count,Ba,xn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const mo=new D,zd=new D,kd=new qt;class oi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=mo.subVectors(n,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(mo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kd.getNormalMatrix(t),i=this.coplanarPoint(mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new zs,Bd=new rt(.5,.5),hr=new D;class Za{constructor(t=new oi,e=new oi,n=new oi,i=new oi,r=new oi,o=new oi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],M=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-o,f-h,p-g,T-S).normalize(),i[1].setComponents(c+o,f+h,p+g,T+S).normalize(),i[2].setComponents(c+a,f+u,p+_,T+M).normalize(),i[3].setComponents(c-a,f-u,p-_,T-M).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,f-d,p-m,T-v).normalize();else if(i[4].setComponents(c-l,f-d,p-m,T-v).normalize(),e===wn)i[5].setComponents(c+l,f+d,p+m,T+v).normalize();else if(e===Tr)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);const e=Bd.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(hr.x=i.normal.x>0?t.max.x:t.min.x,hr.y=i.normal.y>0?t.max.y:t.min.y,hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ja extends Be{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wh extends Be{constructor(t,e,n=pi,i,r,o,a=en,l=en,c,h=Cs,u=1){if(h!==Cs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Eh extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ur extends Me{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,_=i+1,m=new D,p=new D;for(let S=0;S<=g;S++){let M=0,v=0,T=0,w=0;if(S<=n){const x=S/n,y=x*Math.PI/2;v=-h-t*Math.cos(y),T=t*Math.sin(y),w=-t*Math.cos(y),M=x*u}else if(S<=n+r){const x=(S-n)/r;v=-h+x*e,T=t,w=0,M=u+x*d}else{const x=(S-n-r)/n,y=x*Math.PI/2;v=h+t*Math.sin(y),T=t*Math.cos(y),w=t*Math.sin(y),M=u+d+x*u}const C=Math.max(0,Math.min(1,M/f));let A=0;S===0?A=.5/i:S===g&&(A=-.5/i);for(let x=0;x<=i;x++){const y=x/i,P=y*Math.PI*2,I=Math.sin(P),N=Math.cos(P);p.x=-T*N,p.y=v,p.z=T*I,a.push(p.x,p.y,p.z),m.set(-T*N,w,T*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+A,C)}if(S>0){const x=(S-1)*_;for(let y=0;y<i;y++){const P=x+y,I=x+y+1,N=S*_+y,B=S*_+y+1;o.push(P,I,N),o.push(I,B,N)}}}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Te extends Me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function S(){const v=new D,T=new D;let w=0;const C=(e-t)/n;for(let A=0;A<=r;A++){const x=[],y=A/r,P=y*(e-t)+t;for(let I=0;I<=i;I++){const N=I/i,B=N*l+a,H=Math.sin(B),q=Math.cos(B);T.x=P*H,T.y=-y*n+m,T.z=P*q,u.push(T.x,T.y,T.z),v.set(H,C,q).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-y),x.push(g++)}_.push(x)}for(let A=0;A<i;A++)for(let x=0;x<r;x++){const y=_[x][A],P=_[x+1][A],I=_[x+1][A+1],N=_[x][A+1];(t>0||x!==0)&&(h.push(y,P,N),w+=3),(e>0||x!==r-1)&&(h.push(P,I,N),w+=3)}c.addGroup(p,w,0),p+=w}function M(v){const T=g,w=new rt,C=new D;let A=0;const x=v===!0?t:e,y=v===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let I=0;I<=i;I++){const B=I/i*l+a,H=Math.cos(B),q=Math.sin(B);C.x=x*q,C.y=m*y,C.z=x*H,u.push(C.x,C.y,C.z),d.push(0,y,0),w.x=H*.5+.5,w.y=q*.5*y+.5,f.push(w.x,w.y),g++}for(let I=0;I<i;I++){const N=T+I,B=P+I;v===!0?h.push(B,B+1,N):h.push(B+1,B,N),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dn extends Te{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nr extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new D,v=new D,T=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],T),l(M,v,T,S)}function l(S,M,v,T){const w=T+1,C=[];for(let A=0;A<=w;A++){C[A]=[];const x=S.clone().lerp(v,A/w),y=M.clone().lerp(v,A/w),P=w-A;for(let I=0;I<=P;I++)I===0&&A===w?C[A][I]=x:C[A][I]=x.clone().lerp(y,I/P)}for(let A=0;A<w;A++)for(let x=0;x<2*(w-A)-1;x++){const y=Math.floor(x/2);x%2===0?(d(C[A][y+1]),d(C[A+1][y]),d(C[A][y])):(d(C[A][y+1]),d(C[A+1][y+1]),d(C[A+1][y]))}}function c(S){const M=new D;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(S),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const S=new D;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const v=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const M=o[S+0],v=o[S+2],T=o[S+4],w=Math.max(M,v,T),C=Math.min(M,v,T);w>.9&&C<.1&&(M<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,M){const v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const S=new D,M=new D,v=new D,T=new D,w=new rt,C=new rt,A=new rt;for(let x=0,y=0;x<r.length;x+=9,y+=6){S.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),v.set(r[x+6],r[x+7],r[x+8]),w.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),T.copy(S).add(M).add(v).divideScalar(3);const P=m(T);_(w,y+0,S,P),_(C,y+2,M,P),_(A,y+4,v,P)}}function _(S,M,v,T){T<0&&S.x===1&&(o[M]=S.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.vertices,t.indices,t.radius,t.details)}}class Qa extends Nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qa(t.radius,t.detail)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new rt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],r=[],o=[],a=new D,l=new le;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Yt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tl extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hd extends tl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const ur=new D,go=new el,_o=new el,vo=new el;class Vd extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ur.subVectors(i[0],i[1]).add(i[0]),c=ur);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ur.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),go.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),_o.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),vo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(go.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_o.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(go.calc(l),_o.calc(l),vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $l(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Gd(s,t){const e=1-s;return e*e*t}function Wd(s,t){return 2*(1-s)*s*t}function Xd(s,t){return s*s*t}function Es(s,t,e,n){return Gd(s,t)+Wd(s,e)+Xd(s,n)}function qd(s,t){const e=1-s;return e*e*e*t}function $d(s,t){const e=1-s;return 3*e*e*s*t}function Yd(s,t){return 3*(1-s)*s*s*t}function jd(s,t){return s*s*s*t}function Ts(s,t,e,n,i){return qd(s,t)+$d(s,e)+Yd(s,n)+jd(s,i)}class Th extends Rn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,i.x,r.x,o.x,a.x),Ts(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kd extends Rn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,i.x,r.x,o.x,a.x),Ts(t,i.y,r.y,o.y,a.y),Ts(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ah extends Rn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zd extends Rn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends Rn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,i.x,r.x,o.x),Es(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends Rn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,i.x,r.x,o.x),Es(t,i.y,r.y,o.y),Es(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set($l(a,l.x,c.x,h.x,u.x),$l(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:Hd,CatmullRomCurve3:Vd,CubicBezierCurve:Th,CubicBezierCurve3:Kd,EllipseCurve:tl,LineCurve:Ah,LineCurve3:Zd,QuadraticBezierCurve:Rh,QuadraticBezierCurve3:Jd,SplineCurve:Ch});class Qd extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Aa[i.type]().fromJSON(i))}return this}}class Yl extends Qd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ah(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Rh(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Th(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ch(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new tl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ph extends Yl{constructor(t){super(t),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Yl().fromJSON(i))}return this}}function tf(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Dh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=of(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Us(r,o,e,a,l,c,0),o}function Dh(s,t,e,n,i){let r;if(i===_f(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=jl(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=jl(o/n|0,s[o],s[o+1],r);return r&&is(r,r.next)&&(Fs(r),r=r.next),r}function mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(is(e,e.next)||_e(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Us(s,t,e,n,i,r,o){if(!s)return;!o&&r&&uf(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?nf(s,n,i,r):ef(s)){t.push(l.i,s.i,c.i),Fs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=sf(mi(s),t),Us(s,t,e,n,i,r,2)):o===2&&rf(s,t,e,n,i,r):Us(mi(s),t,e,n,i,r,1);break}}}function ef(s){const t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ms(i,a,r,l,o,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nf(s,t,e,n){const i=s.prev,r=s,o=s.next;if(_e(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=Ra(f,g,t,e,n),S=Ra(_,m,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=S;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Ms(a,h,l,u,c,d,M.x,M.y)&&_e(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ms(a,h,l,u,c,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Ms(a,h,l,u,c,d,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ms(a,h,l,u,c,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sf(s,t){let e=s;do{const n=e.prev,i=e.next.next;!is(n,i)&&Ih(n,e,e.next,i)&&Ns(n,i)&&Ns(i,n)&&(t.push(n.i,e.i,i.i),Fs(e),Fs(e.next),e=s=i),e=e.next}while(e!==s);return mi(e)}function rf(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pf(o,a)){let l=Uh(o,a);o=mi(o,o.next),l=mi(l,l.next),Us(o,t,e,n,i,r,0),Us(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function of(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Dh(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ff(c))}i.sort(af);for(let r=0;r<i.length;r++)e=lf(i[r],e);return e}function af(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function lf(s,t){const e=cf(s,t);if(!e)return t;const n=Uh(e,s);return mi(n,n.next),mi(e,e.next)}function cf(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(is(s,e))return e;do{if(is(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Ns(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&hf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function hf(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function uf(s,t,e,n){let i=s;do i.z===0&&(i.z=Ra(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,df(i)}function df(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ra(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ff(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Lh(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ms(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Lh(s,t,e,n,i,r,o,a)}function pf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!mf(s,t)&&(Ns(s,t)&&Ns(t,s)&&gf(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||is(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function is(s,t){return s.x===t.x&&s.y===t.y}function Ih(s,t,e,n){const i=fr(_e(s,t,e)),r=fr(_e(s,t,n)),o=fr(_e(e,n,s)),a=fr(_e(e,n,t));return!!(i!==r&&o!==a||i===0&&dr(s,e,t)||r===0&&dr(s,n,t)||o===0&&dr(e,s,n)||a===0&&dr(e,t,n))}function dr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fr(s){return s>0?1:s<0?-1:0}function mf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ns(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function gf(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Uh(s,t){const e=Ca(s.i,s.x,s.y),n=Ca(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jl(s,t,e,n){const i=Ca(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ca(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _f(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class vf{static triangulate(t,e,n=2){return tf(t,e,n)}}class Wi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Wi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Kl(t),Zl(n,t);let o=t.length;e.forEach(Kl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Zl(n,e[l]);const a=vf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Kl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Zl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class nl extends Me{constructor(t=new Ph([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:xf;let M,v=!1,T,w,C,A;p&&(M=p.getSpacedPoints(h),v=!0,d=!1,T=p.computeFrenetFrames(h,!1),w=new D,C=new D,A=new D),d||(m=0,f=0,g=0,_=0);const x=a.extractPoints(c);let y=x.shape;const P=x.holes;if(!Wi.isClockWise(y)){y=y.reverse();for(let W=0,k=P.length;W<k;W++){const $=P[W];Wi.isClockWise($)&&(P[W]=$.reverse())}}function N(W){const $=10000000000000001e-36;let Y=W[0];for(let J=1;J<=W.length;J++){const tt=J%W.length,it=W[tt],Lt=it.x-Y.x,Dt=it.y-Y.y,R=Lt*Lt+Dt*Dt,b=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Y.x),Math.abs(Y.y)),z=$*b*b;if(R<=z){W.splice(tt,1),J--;continue}Y=it}}N(y),P.forEach(N);const B=P.length,H=y;for(let W=0;W<B;W++){const k=P[W];y=y.concat(k)}function q(W,k,$){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(k,$)}const et=y.length;function G(W,k,$){let Y,J,tt;const it=W.x-k.x,Lt=W.y-k.y,Dt=$.x-W.x,R=$.y-W.y,b=it*it+Lt*Lt,z=it*R-Lt*Dt;if(Math.abs(z)>Number.EPSILON){const j=Math.sqrt(b),st=Math.sqrt(Dt*Dt+R*R),K=k.x-Lt/j,At=k.y+it/j,ut=$.x-R/st,wt=$.y+Dt/st,Et=((ut-K)*R-(wt-At)*Dt)/(it*R-Lt*Dt);Y=K+it*Et-W.x,J=At+Lt*Et-W.y;const ot=Y*Y+J*J;if(ot<=2)return new rt(Y,J);tt=Math.sqrt(ot/2)}else{let j=!1;it>Number.EPSILON?Dt>Number.EPSILON&&(j=!0):it<-Number.EPSILON?Dt<-Number.EPSILON&&(j=!0):Math.sign(Lt)===Math.sign(R)&&(j=!0),j?(Y=-Lt,J=it,tt=Math.sqrt(b)):(Y=it,J=Lt,tt=Math.sqrt(b/2))}return new rt(Y/tt,J/tt)}const ht=[];for(let W=0,k=H.length,$=k-1,Y=W+1;W<k;W++,$++,Y++)$===k&&($=0),Y===k&&(Y=0),ht[W]=G(H[W],H[$],H[Y]);const pt=[];let vt,Nt=ht.concat();for(let W=0,k=B;W<k;W++){const $=P[W];vt=[];for(let Y=0,J=$.length,tt=J-1,it=Y+1;Y<J;Y++,tt++,it++)tt===J&&(tt=0),it===J&&(it=0),vt[Y]=G($[Y],$[tt],$[it]);pt.push(vt),Nt=Nt.concat(vt)}let Gt;if(m===0)Gt=Wi.triangulateShape(H,P);else{const W=[],k=[];for(let $=0;$<m;$++){const Y=$/m,J=f*Math.cos(Y*Math.PI/2),tt=g*Math.sin(Y*Math.PI/2)+_;for(let it=0,Lt=H.length;it<Lt;it++){const Dt=q(H[it],ht[it],tt);Rt(Dt.x,Dt.y,-J),Y===0&&W.push(Dt)}for(let it=0,Lt=B;it<Lt;it++){const Dt=P[it];vt=pt[it];const R=[];for(let b=0,z=Dt.length;b<z;b++){const j=q(Dt[b],vt[b],tt);Rt(j.x,j.y,-J),Y===0&&R.push(j)}Y===0&&k.push(R)}}Gt=Wi.triangulateShape(W,k)}const Jt=Gt.length,jt=g+_;for(let W=0;W<et;W++){const k=d?q(y[W],Nt[W],jt):y[W];v?(C.copy(T.normals[0]).multiplyScalar(k.x),w.copy(T.binormals[0]).multiplyScalar(k.y),A.copy(M[0]).add(C).add(w),Rt(A.x,A.y,A.z)):Rt(k.x,k.y,0)}for(let W=1;W<=h;W++)for(let k=0;k<et;k++){const $=d?q(y[k],Nt[k],jt):y[k];v?(C.copy(T.normals[W]).multiplyScalar($.x),w.copy(T.binormals[W]).multiplyScalar($.y),A.copy(M[W]).add(C).add(w),Rt(A.x,A.y,A.z)):Rt($.x,$.y,u/h*W)}for(let W=m-1;W>=0;W--){const k=W/m,$=f*Math.cos(k*Math.PI/2),Y=g*Math.sin(k*Math.PI/2)+_;for(let J=0,tt=H.length;J<tt;J++){const it=q(H[J],ht[J],Y);Rt(it.x,it.y,u+$)}for(let J=0,tt=P.length;J<tt;J++){const it=P[J];vt=pt[J];for(let Lt=0,Dt=it.length;Lt<Dt;Lt++){const R=q(it[Lt],vt[Lt],Y);v?Rt(R.x,R.y+M[h-1].y,M[h-1].x+$):Rt(R.x,R.y,u+$)}}}Z(),nt();function Z(){const W=i.length/3;if(d){let k=0,$=et*k;for(let Y=0;Y<Jt;Y++){const J=Gt[Y];yt(J[2]+$,J[1]+$,J[0]+$)}k=h+m*2,$=et*k;for(let Y=0;Y<Jt;Y++){const J=Gt[Y];yt(J[0]+$,J[1]+$,J[2]+$)}}else{for(let k=0;k<Jt;k++){const $=Gt[k];yt($[2],$[1],$[0])}for(let k=0;k<Jt;k++){const $=Gt[k];yt($[0]+et*h,$[1]+et*h,$[2]+et*h)}}n.addGroup(W,i.length/3-W,0)}function nt(){const W=i.length/3;let k=0;xt(H,k),k+=H.length;for(let $=0,Y=P.length;$<Y;$++){const J=P[$];xt(J,k),k+=J.length}n.addGroup(W,i.length/3-W,1)}function xt(W,k){let $=W.length;for(;--$>=0;){const Y=$;let J=$-1;J<0&&(J=W.length-1);for(let tt=0,it=h+m*2;tt<it;tt++){const Lt=et*tt,Dt=et*(tt+1),R=k+Y+Lt,b=k+J+Lt,z=k+J+Dt,j=k+Y+Dt;Wt(R,b,z,j)}}}function Rt(W,k,$){l.push(W),l.push(k),l.push($)}function yt(W,k,$){oe(W),oe(k),oe($);const Y=i.length/3,J=S.generateTopUV(n,i,Y-3,Y-2,Y-1);L(J[0]),L(J[1]),L(J[2])}function Wt(W,k,$,Y){oe(W),oe(k),oe(Y),oe(k),oe($),oe(Y);const J=i.length/3,tt=S.generateSideWallUV(n,i,J-6,J-3,J-2,J-1);L(tt[0]),L(tt[1]),L(tt[3]),L(tt[1]),L(tt[2]),L(tt[3])}function oe(W){i.push(l[W*3+0]),i.push(l[W*3+1]),i.push(l[W*3+2])}function L(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Aa[i.type]().fromJSON(i)),new nl(n,t.options)}}const xf={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(d,1-g),new rt(_,1-p)]:[new rt(a,1-l),new rt(h,1-u),new rt(f,1-g),new rt(m,1-p)]}};function yf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yi extends Nr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yi(t.radius,t.detail)}}class ks extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-o;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-S,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const M=S+c*p,v=S+c*(p+1),T=S+1+c*(p+1),w=S+1+c*p;f.push(M,v,w),f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.widthSegments,t.heightSegments)}}class il extends Me{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new D,g=new rt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const S=p+m,M=S,v=S+n+1,T=S+n+2,w=S+1;a.push(M,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Kn extends Me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-M),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=h[p][S+1],v=h[p][S],T=h[p+1][S],w=h[p+1][S+1];(p!==0||o>0)&&f.push(M,v,w),(p!==n-1||l<Math.PI)&&f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fr extends Me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,S=(i+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ee extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nh extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mf extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sl extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Sf extends sl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xo=new le,Jl=new D,Ql=new D;class Fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tc=new le,xs=new D,yo=new D;class bf extends Fh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),yo.copy(n.position),yo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yo),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc,n.coordinateSystem,n.reversedDepth)}}class Oh extends sl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Or extends yh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wf extends Fh{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ef extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new wf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zh extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Tf extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Af{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const ec=new le;class Rf{constructor(t,e,n=0,i=1/0){this.ray=new mh(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ec.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ec),this}intersectObject(t,e=!0,n=[]){return Pa(t,this,n,e),n.sort(nc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Pa(t[i],this,n,e);return n.sort(nc),n}}function nc(s,t){return s.distance-t.distance}function Pa(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Pa(r[o],t,e,!0)}}function ic(s,t,e,n){const i=Cf(n);switch(e){case ah:return s*t;case Ba:return s*t/i.components*i.byteLength;case Ha:return s*t/i.components*i.byteLength;case ch:return s*t*2/i.components*i.byteLength;case Va:return s*t*2/i.components*i.byteLength;case lh:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case Ga:return s*t*4/i.components*i.byteLength;case vr:case xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:case ta:return Math.max(s,16)*Math.max(t,8)/4;case Zo:case Qo:return Math.max(s,8)*Math.max(t,8)/2;case ea:case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case va:case xa:case ya:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ma:case Sa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ba:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(s){switch(s){case Tn:case ih:return{byteLength:1,components:1};case As:case sh:case gi:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case pi:case Oa:case xn:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);function kh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pf(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Df,alphahash_pars_fragment:Lf,alphamap_fragment:If,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Bf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:jf,color_fragment:Kf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:bp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:_p,gradientmap_pars_fragment:vp,lightmap_pars_fragment:xp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Dp,lights_fragment_end:Lp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Bp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:$p,normal_fragment_begin:Yp,normal_fragment_maps:jp,normal_pars_fragment:Kp,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:_m,skinning_vertex:vm,skinnormal_vertex:xm,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:bm,transmission_fragment:wm,transmission_pars_fragment:Em,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Dm,backgroundCube_vert:Lm,backgroundCube_frag:Im,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:km,equirect_vert:Bm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:$m,meshmatcap_vert:Ym,meshmatcap_frag:jm,meshnormal_vert:Km,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:o0,shadow_frag:a0,sprite_vert:l0,sprite_frag:c0},ft={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Sn={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Sn.physical={uniforms:We([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const pr={r:0,b:0,g:0},ii=new An,h0=new le;function u0(s,t,e,n,i,r,o){const a=new Pt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Lr)?(h===void 0&&(h=new Ut(new Ae(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:ns(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ii.copy(v.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(ii)),h.material.toneMapped=ee.getTransfer(T.colorSpace)!==he,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ut(new ks(2,2),new Re({name:"BackgroundMaterial",uniforms:ns(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(T.colorSpace)!==he,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(pr,xh(s)),n.buffers.color.setClear(pr.r,pr.g,pr.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:S}}function d0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,P,I,N,B){let H=!1;const q=u(N,I,P);r!==q&&(r=q,c(r.object)),H=f(y,N,I,B),H&&g(y,N,I,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(y,P,I,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,I){const N=I.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let H=B[P.id];H===void 0&&(H={},B[P.id]=H);let q=H[N];return q===void 0&&(q=d(l()),H[N]=q),q}function d(y){const P=[],I=[],N=[];for(let B=0;B<e;B++)P[B]=0,I[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,P,I,N){const B=r.attributes,H=P.attributes;let q=0;const et=I.getAttributes();for(const G in et)if(et[G].location>=0){const pt=B[G];let vt=H[G];if(vt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),pt===void 0||pt.attribute!==vt||vt&&pt.data!==vt.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function g(y,P,I,N){const B={},H=P.attributes;let q=0;const et=I.getAttributes();for(const G in et)if(et[G].location>=0){let pt=H[G];pt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor));const vt={};vt.attribute=pt,pt&&pt.data&&(vt.data=pt.data),B[G]=vt,q++}r.attributes=B,r.attributesNum=q,r.index=N}function _(){const y=r.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const I=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;I[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),B[y]!==P&&(s.vertexAttribDivisor(y,P),B[y]=P)}function S(){const y=r.newAttributes,P=r.enabledAttributes;for(let I=0,N=P.length;I<N;I++)P[I]!==y[I]&&(s.disableVertexAttribArray(I),P[I]=0)}function M(y,P,I,N,B,H,q){q===!0?s.vertexAttribIPointer(y,P,I,B,H):s.vertexAttribPointer(y,P,I,N,B,H)}function v(y,P,I,N){_();const B=N.attributes,H=I.getAttributes(),q=P.defaultAttributeValues;for(const et in H){const G=H[et];if(G.location>=0){let ht=B[et];if(ht===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const pt=ht.normalized,vt=ht.itemSize,Nt=t.get(ht);if(Nt===void 0)continue;const Gt=Nt.buffer,Jt=Nt.type,jt=Nt.bytesPerElement,Z=Jt===s.INT||Jt===s.UNSIGNED_INT||ht.gpuType===Oa;if(ht.isInterleavedBufferAttribute){const nt=ht.data,xt=nt.stride,Rt=ht.offset;if(nt.isInstancedInterleavedBuffer){for(let yt=0;yt<G.locationSize;yt++)p(G.location+yt,nt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<G.locationSize;yt++)m(G.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let yt=0;yt<G.locationSize;yt++)M(G.location+yt,vt/G.locationSize,Jt,pt,xt*jt,(Rt+vt/G.locationSize*yt)*jt,Z)}else{if(ht.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let nt=0;nt<G.locationSize;nt++)M(G.location+nt,vt/G.locationSize,Jt,pt,vt*jt,vt/G.locationSize*nt*jt,Z)}}else if(q!==void 0){const pt=q[et];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(G.location,pt);break;case 3:s.vertexAttrib3fv(G.location,pt);break;case 4:s.vertexAttrib4fv(G.location,pt);break;default:s.vertexAttrib1fv(G.location,pt)}}}}S()}function T(){A();for(const y in n){const P=n[y];for(const I in P){const N=P[I];for(const B in N)h(N[B].object),delete N[B];delete P[I]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const I in P){const N=P[I];for(const B in N)h(N[B].object),delete N[B];delete P[I]}delete n[y.id]}function C(y){for(const P in n){const I=n[P];if(I[y.id]===void 0)continue;const N=I[y.id];for(const B in N)h(N[B].object),delete N[B];delete I[y.id]}}function A(){x(),o=!0,r!==i&&(r=i,c(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function f0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function p0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==yn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const A=C===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xn&&!A)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function m0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new oi,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,M=S*4;let v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function g0(s){let t=new WeakMap;function e(o,a){return a===Yo?o.mapping=Qi:a===jo&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yo||a===jo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ld(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Xi=4,sc=[.125,.215,.35,.446,.526,.582],ci=20,Mo=new Or,rc=new Pt;let So=null,bo=0,wo=0,Eo=!1;const ai=(1+Math.sqrt(5))/2,Hi=1/ai,oc=[new D(-ai,Hi,0),new D(ai,Hi,0),new D(-Hi,0,ai),new D(Hi,0,ai),new D(0,ai,-Hi),new D(0,ai,Hi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],_0=new D;class Da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=_0}=r;So=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,bo,wo),this._renderer.xr.enabled=Eo,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:gi,format:yn,colorSpace:es,depthBuffer:!1},i=ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=x0(r,t,e)}return i}_compileMaterial(t){const e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,i,r){const l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(rc),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new xi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Ut(new Ae,_);let p=!1;const S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,p=!0):(_.color.copy(rc),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const T=this._cubeSize;mr(i,v*T,M>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=oc[(i-r-1)%oc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ut(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ci-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const p=[];let S=0;for(let C=0;C<ci;++C){const A=C/_,x=Math.exp(-A*A/2);p.push(x),C===0?S+=x:C<m&&(S+=2*x)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[i],T=3*v*(i>M-Xi?i-M+Xi:0),w=4*(this._cubeSize-v);mr(e,T,w,3*v,2*v),l.setRenderTarget(e),l.render(u,Mo)}}function v0(s){const t=[],e=[],n=[];let i=s;const r=s-Xi+1+sc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Xi?l=sc[o-s+Xi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,A=w>2?0:-1,x=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];S.set(x,_*g*w),M.set(d,m*g*w);const y=[w,w,w,w,w,w];v.set(y,p*g*w)}const T=new Me;T.setAttribute("position",new ke(S,_)),T.setAttribute("uv",new ke(M,m)),T.setAttribute("faceIndex",new ke(v,p)),t.push(T),i>Xi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ac(s,t,e){const n=new qe(s,t,e);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function x0(s,t,e){const n=new Float32Array(ci),i=new D(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function lc(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function cc(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function y0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yo||l===jo,h=l===Qi||l===ts;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Da(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Da(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function M0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function S0(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let M=0,v=S.length;M<v;M+=3){const T=S[M+0],w=S[M+1],C=S[M+2];d.push(T,w,w,C,C,T)}}else if(g!==void 0){const S=g.array;_=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const T=M+0,w=M+1,C=M+2;d.push(T,w,w,C,C,T)}}else return;const m=new(fh(d)?vh:_h)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function b0(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function E0(s,t,e){const n=new WeakMap,i=new ie;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*T*4*u),C=new Ir(w,v,T,u);C.type=xn,C.needsUpdate=!0;const A=M*4;for(let y=0;y<u;y++){const P=m[y],I=p[y],N=S[y],B=v*T*4*y;for(let H=0;H<P.count;H++){const q=H*A;f===!0&&(i.fromBufferAttribute(P,H),w[B+q+0]=i.x,w[B+q+1]=i.y,w[B+q+2]=i.z,w[B+q+3]=0),g===!0&&(i.fromBufferAttribute(I,H),w[B+q+4]=i.x,w[B+q+5]=i.y,w[B+q+6]=i.z,w[B+q+7]=0),_===!0&&(i.fromBufferAttribute(N,H),w[B+q+8]=i.x,w[B+q+9]=i.y,w[B+q+10]=i.z,w[B+q+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new rt(v,T)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function T0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Bh=new Be,hc=new wh(1,1),Hh=new Ir,Vh=new ph,Gh=new Mh,uc=[],dc=[],fc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=uc[i];if(r===void 0&&(r=new Float32Array(i),uc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function zr(s,t){let e=dc[t];e===void 0&&(e=new Int32Array(t),dc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function A0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function D0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;mc.set(n),s.uniformMatrix2fv(this.addr,!1,mc),Pe(e,n)}}function L0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;pc.set(n),s.uniformMatrix3fv(this.addr,!1,pc),Pe(e,n)}}function I0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;fc.set(n),s.uniformMatrix4fv(this.addr,!1,fc),Pe(e,n)}}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hc.compareFunction=dh,r=hc):r=Bh,e.setTexture2D(t||r,i)}function G0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vh,i)}function W0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Gh,i)}function X0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hh,i)}function q0(s){switch(s){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return D0;case 35675:return L0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return z0;case 36294:return k0;case 36295:return B0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function $0(s,t){s.uniform1fv(this.addr,t)}function Y0(s,t){const e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function j0(s,t){const e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function K0(s,t){const e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function Z0(s,t){const e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function J0(s,t){const e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Q0(s,t){const e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tg(s,t){s.uniform1iv(this.addr,t)}function eg(s,t){s.uniform2iv(this.addr,t)}function ng(s,t){s.uniform3iv(this.addr,t)}function ig(s,t){s.uniform4iv(this.addr,t)}function sg(s,t){s.uniform1uiv(this.addr,t)}function rg(s,t){s.uniform2uiv(this.addr,t)}function og(s,t){s.uniform3uiv(this.addr,t)}function ag(s,t){s.uniform4uiv(this.addr,t)}function lg(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Bh,r[o])}function cg(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Vh,r[o])}function hg(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Gh,r[o])}function ug(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Hh,r[o])}function dg(s){switch(s){case 5126:return $0;case 35664:return Y0;case 35665:return j0;case 35666:return K0;case 35674:return Z0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function gc(s,t){s.seq.push(t),s.map[t.id]=t}function gg(s,t,e){const n=s.name,i=n.length;for(To.lastIndex=0;;){const r=To.exec(n),o=To.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){gc(e,c===void 0?new fg(a,s,t):new pg(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new mg(a),gc(e,u)),e=u}}}class Sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);gg(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function _c(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const _g=37297;let vg=0;function xg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const vc=new qt;function yg(s){ee._getMatrix(vc,ee.workingColorSpace,s);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case Er:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xg(s.getShaderSource(t),a)}else return r}function Mg(s,t){const e=yg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(s,t){let e;switch(t){case Du:e="Linear";break;case Lu:e="Reinhard";break;case Iu:e="Cineon";break;case Uu:e="ACESFilmic";break;case eh:e="AgX";break;case Fu:e="Neutral";break;case Nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new D;function bg(){ee.getLuminanceCoefficients(gr);const s=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Eg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ss(s){return s!==""}function yc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(s){return s.replace(Ag,Cg)}const Rg=new Map;function Cg(s,t){let e=Bt[t];if(e===void 0){const n=Rg.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return La(e)}const Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(s){return s.replace(Pg,Dg)}function Dg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ug(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function Ng(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Pu:t="ENVMAP_BLENDING_ADD";break}return t}function Fg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Og(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Lg(e),c=Ig(e),h=Ug(e),u=Ng(e),d=Fg(e),f=wg(e),g=Eg(r),_=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(m=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=La(o),o=yc(o,e),o=Mc(o,e),a=La(a),a=yc(a,e),a=Mc(a,e),o=Sc(o),a=Sc(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+o,v=S+p+a,T=_c(i,i.VERTEX_SHADER,M),w=_c(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(_)||"",N=i.getShaderInfoLog(T)||"",B=i.getShaderInfoLog(w)||"",H=I.trim(),q=N.trim(),et=B.trim();let G=!0,ht=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,w);else{const pt=xc(i,T,"vertex"),vt=xc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+pt+`
`+vt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(q===""||et==="")&&(ht=!1);ht&&(P.diagnostics={runnable:G,programLog:H,vertexShader:{log:q,prefix:m},fragmentShader:{log:et,prefix:p}})}i.deleteShader(T),i.deleteShader(w),A=new Sr(i,_),x=Tg(i,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,_g)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let zg=0;class kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bg(t),e.set(t,n)),n}}class Bg{constructor(t){this.id=zg++,this.code=t,this.usedTimes=0}}function Hg(s,t,e,n,i,r,o){const a=new qa,l=new kg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,P,I,N){const B=I.fog,H=N.geometry,q=x.isMeshStandardMaterial?I.environment:null,et=(x.isMeshStandardMaterial?e:t).get(x.envMap||q),G=et&&et.mapping===Lr?et.image.height:null,ht=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=pt!==void 0?pt.length:0;let Nt=0;H.morphAttributes.position!==void 0&&(Nt=1),H.morphAttributes.normal!==void 0&&(Nt=2),H.morphAttributes.color!==void 0&&(Nt=3);let Gt,Jt,jt,Z;if(ht){const se=Sn[ht];Gt=se.vertexShader,Jt=se.fragmentShader}else Gt=x.vertexShader,Jt=x.fragmentShader,l.update(x),jt=l.getVertexShaderID(x),Z=l.getFragmentShaderID(x);const nt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Rt=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,Wt=!!x.map,oe=!!x.matcap,L=!!et,W=!!x.aoMap,k=!!x.lightMap,$=!!x.bumpMap,Y=!!x.normalMap,J=!!x.displacementMap,tt=!!x.emissiveMap,it=!!x.metalnessMap,Lt=!!x.roughnessMap,Dt=x.anisotropy>0,R=x.clearcoat>0,b=x.dispersion>0,z=x.iridescence>0,j=x.sheen>0,st=x.transmission>0,K=Dt&&!!x.anisotropyMap,At=R&&!!x.clearcoatMap,ut=R&&!!x.clearcoatNormalMap,wt=R&&!!x.clearcoatRoughnessMap,Et=z&&!!x.iridescenceMap,ot=z&&!!x.iridescenceThicknessMap,_t=j&&!!x.sheenColorMap,zt=j&&!!x.sheenRoughnessMap,Ct=!!x.specularMap,mt=!!x.specularColorMap,Xt=!!x.specularIntensityMap,U=st&&!!x.transmissionMap,ct=st&&!!x.thicknessMap,dt=!!x.gradientMap,St=!!x.alphaMap,at=x.alphaTest>0,Q=!!x.alphaHash,Tt=!!x.extensions;let Ht=Yn;x.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ht=s.toneMapping);const de={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:Jt,defines:x.defines,customVertexShaderID:jt,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&N.instanceColor!==null,instancingMorph:Rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:es,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:oe,envMap:L,envMapMode:L&&et.mapping,envMapCubeUVHeight:G,aoMap:W,lightMap:k,bumpMap:$,normalMap:Y,displacementMap:d&&J,emissiveMap:tt,normalMapObjectSpace:Y&&x.normalMapType===ku,normalMapTangentSpace:Y&&x.normalMapType===uh,metalnessMap:it,roughnessMap:Lt,anisotropy:Dt,anisotropyMap:K,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:ut,clearcoatRoughnessMap:wt,dispersion:b,iridescence:z,iridescenceMap:Et,iridescenceThicknessMap:ot,sheen:j,sheenColorMap:_t,sheenRoughnessMap:zt,specularMap:Ct,specularColorMap:mt,specularIntensityMap:Xt,transmission:st,transmissionMap:U,thicknessMap:ct,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Yi&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:at,alphaHash:Q,combine:x.combine,mapUv:Wt&&_(x.map.channel),aoMapUv:W&&_(x.aoMap.channel),lightMapUv:k&&_(x.lightMap.channel),bumpMapUv:$&&_(x.bumpMap.channel),normalMapUv:Y&&_(x.normalMap.channel),displacementMapUv:J&&_(x.displacementMap.channel),emissiveMapUv:tt&&_(x.emissiveMap.channel),metalnessMapUv:it&&_(x.metalnessMap.channel),roughnessMapUv:Lt&&_(x.roughnessMap.channel),anisotropyMapUv:K&&_(x.anisotropyMap.channel),clearcoatMapUv:At&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(x.sheenRoughnessMap.channel),specularMapUv:Ct&&_(x.specularMap.channel),specularColorMapUv:mt&&_(x.specularColorMap.channel),specularIntensityMapUv:Xt&&_(x.specularIntensityMap.channel),transmissionMapUv:U&&_(x.transmissionMap.channel),thicknessMapUv:ct&&_(x.thicknessMap.channel),alphaMapUv:St&&_(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Y||Dt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Wt||St),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ne,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Tt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&x.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)y.push(P),y.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(S(y,x),M(y,x),y.push(s.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function S(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function M(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){const y=g[x.type];let P;if(y){const I=Sn[y];P=$a.clone(I.uniforms)}else P=x.uniforms;return P}function T(x,y){let P;for(let I=0,N=h.length;I<N;I++){const B=h[I];if(B.cacheKey===y){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Og(s,y,x,r),h.push(P)),P}function w(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function C(x){l.remove(x)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:A}}function Vg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Gg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function wc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ec(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Gg),n.length>1&&n.sort(d||wc),i.length>1&&i.sort(d||wc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Wg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Ec,s.set(n,[o])):i>=r.length?(o=new Ec,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Pt};break;case"SpotLight":e={position:new D,direction:new D,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function qg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let $g=0;function Yg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jg(s){const t=new Xg,e=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,M=0,v=0,T=0,w=0,C=0;c.sort(Yg);for(let x=0,y=c.length;x<y;x++){const P=c[x],I=P.color,N=P.intensity,B=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],N);C++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const et=P.shadow,G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=q,f++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(I).multiplyScalar(N),q.distance=B,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;const et=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,et.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=et.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=H,v++}_++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(I).multiplyScalar(N),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const et=P.shadow,G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,G.shadowCameraNear=et.camera.near,G.shadowCameraFar=et.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(N),q.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,A.directionalLength=f,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=C,n.version=$g++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Tc(s){const t=new jg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Tc(s),t.set(i,[a])):r>=o.length?(a=new Tc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Qg(s,t,e){let n=new Za;const i=new rt,r=new rt,o=new ie,a=new Nh({depthPacking:hh}),l=new Mf,c={},h=e.maxTextureSize,u={[jn]:Xe,[Xe]:jn,[Ne]:Ne},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let p=this.type;this.render=function(w,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const x=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending($n),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==Nn&&this.type===Nn,B=p===Nn&&this.type!==Nn;for(let H=0,q=w.length;H<q;H++){const et=w[H],G=et.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ht=G.getFrameExtents();if(i.multiply(ht),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ht.x),i.x=r.x*ht.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ht.y),i.y=r.y*ht.y,G.mapSize.y=r.y)),G.map===null||N===!0||B===!0){const vt=this.type!==Nn?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new qe(i.x,i.y,vt),G.map.texture.name=et.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const pt=G.getViewportCount();for(let vt=0;vt<pt;vt++){const Nt=G.getViewport(vt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),I.viewport(o),G.updateMatrices(et,vt),n=G.getFrustum(),v(C,A,G.camera,et,this.type)}G.isPointLightShadow!==!0&&this.type===Nn&&S(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(x,y,P)};function S(w,C){const A=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qe(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,A,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,A,f,_,null)}function M(w,C,A,x){let y=null;const P=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=y.uuid,N=C.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let H=B[N];H===void 0&&(H=y.clone(),B[N]=H,C.addEventListener("dispose",T)),y=H}if(y.visible=C.visible,y.wireframe=C.wireframe,x===Nn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=s.properties.get(y);I.light=A}return y}function v(w,C,A,x,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Nn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const N=t.update(w),B=w.material;if(Array.isArray(B)){const H=N.groups;for(let q=0,et=H.length;q<et;q++){const G=H[q],ht=B[G.materialIndex];if(ht&&ht.visible){const pt=M(w,ht,x,y);w.onBeforeShadow(s,w,C,A,N,pt,G),s.renderBufferDirect(A,null,N,pt,w,G),w.onAfterShadow(s,w,C,A,N,pt,G)}}}else if(B.visible){const H=M(w,B,x,y);w.onBeforeShadow(s,w,C,A,N,H,null),s.renderBufferDirect(A,null,N,H,w,null),w.onAfterShadow(s,w,C,A,N,H,null)}}const I=w.children;for(let N=0,B=I.length;N<B;N++)v(I[N],C,A,x,y)}function T(w){w.target.removeEventListener("dispose",T);for(const A in c){const x=c[A],y=w.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const t_={[Ho]:Vo,[Go]:qo,[Wo]:$o,[Ji]:Xo,[Vo]:Ho,[qo]:Go,[$o]:Wo,[Xo]:Ji};function e_(s,t){function e(){let U=!1;const ct=new ie;let dt=null;const St=new ie(0,0,0,0);return{setMask:function(at){dt!==at&&!U&&(s.colorMask(at,at,at,at),dt=at)},setLocked:function(at){U=at},setClear:function(at,Q,Tt,Ht,de){de===!0&&(at*=Ht,Q*=Ht,Tt*=Ht),ct.set(at,Q,Tt,Ht),St.equals(ct)===!1&&(s.clearColor(at,Q,Tt,Ht),St.copy(ct))},reset:function(){U=!1,dt=null,St.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,dt=null,St=null,at=null;return{setReversed:function(Q){if(ct!==Q){const Tt=t.get("EXT_clip_control");Q?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;const Ht=at;at=null,this.setClear(Ht)}},getReversed:function(){return ct},setTest:function(Q){Q?nt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Q){dt!==Q&&!U&&(s.depthMask(Q),dt=Q)},setFunc:function(Q){if(ct&&(Q=t_[Q]),St!==Q){switch(Q){case Ho:s.depthFunc(s.NEVER);break;case Vo:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case Wo:s.depthFunc(s.EQUAL);break;case Xo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case $o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Q}},setLocked:function(Q){U=Q},setClear:function(Q){at!==Q&&(ct&&(Q=1-Q),s.clearDepth(Q),at=Q)},reset:function(){U=!1,dt=null,St=null,at=null,ct=!1}}}function i(){let U=!1,ct=null,dt=null,St=null,at=null,Q=null,Tt=null,Ht=null,de=null;return{setTest:function(se){U||(se?nt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(se){ct!==se&&!U&&(s.stencilMask(se),ct=se)},setFunc:function(se,Cn,Mn){(dt!==se||St!==Cn||at!==Mn)&&(s.stencilFunc(se,Cn,Mn),dt=se,St=Cn,at=Mn)},setOp:function(se,Cn,Mn){(Q!==se||Tt!==Cn||Ht!==Mn)&&(s.stencilOp(se,Cn,Mn),Q=se,Tt=Cn,Ht=Mn)},setLocked:function(se){U=se},setClear:function(se){de!==se&&(s.clearStencil(se),de=se)},reset:function(){U=!1,ct=null,dt=null,St=null,at=null,Q=null,Tt=null,Ht=null,de=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,v=null,T=null,w=null,C=new Pt(0,0,0),A=0,x=!1,y=null,P=null,I=null,N=null,B=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,et=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=et>=2);let ht=null,pt={};const vt=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),Gt=new ie().fromArray(vt),Jt=new ie().fromArray(Nt);function jt(U,ct,dt,St){const at=new Uint8Array(4),Q=s.createTexture();s.bindTexture(U,Q),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<dt;Tt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(ct+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return Q}const Z={};Z[s.TEXTURE_2D]=jt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=jt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=jt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=jt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(Ji),$(!1),Y(Ml),nt(s.CULL_FACE),W($n);function nt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function xt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Rt(U,ct){return u[U]!==ct?(s.bindFramebuffer(U,ct),u[U]=ct,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function yt(U,ct){let dt=f,St=!1;if(U){dt=d.get(ct),dt===void 0&&(dt=[],d.set(ct,dt));const at=U.textures;if(dt.length!==at.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Tt=at.length;Q<Tt;Q++)dt[Q]=s.COLOR_ATTACHMENT0+Q;dt.length=at.length,St=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,St=!0);St&&s.drawBuffers(dt)}function Wt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const oe={[li]:s.FUNC_ADD,[du]:s.FUNC_SUBTRACT,[fu]:s.FUNC_REVERSE_SUBTRACT};oe[pu]=s.MIN,oe[mu]=s.MAX;const L={[gu]:s.ZERO,[_u]:s.ONE,[vu]:s.SRC_COLOR,[ko]:s.SRC_ALPHA,[wu]:s.SRC_ALPHA_SATURATE,[Su]:s.DST_COLOR,[yu]:s.DST_ALPHA,[xu]:s.ONE_MINUS_SRC_COLOR,[Bo]:s.ONE_MINUS_SRC_ALPHA,[bu]:s.ONE_MINUS_DST_COLOR,[Mu]:s.ONE_MINUS_DST_ALPHA,[Eu]:s.CONSTANT_COLOR,[Tu]:s.ONE_MINUS_CONSTANT_COLOR,[Au]:s.CONSTANT_ALPHA,[Ru]:s.ONE_MINUS_CONSTANT_ALPHA};function W(U,ct,dt,St,at,Q,Tt,Ht,de,se){if(U===$n){_===!0&&(xt(s.BLEND),_=!1);return}if(_===!1&&(nt(s.BLEND),_=!0),U!==uu){if(U!==m||se!==x){if((p!==li||v!==li)&&(s.blendEquation(s.FUNC_ADD),p=li,v=li),se)switch(U){case Yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zo:s.blendFunc(s.ONE,s.ONE);break;case Sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,M=null,T=null,w=null,C.set(0,0,0),A=0,m=U,x=se}return}at=at||ct,Q=Q||dt,Tt=Tt||St,(ct!==p||at!==v)&&(s.blendEquationSeparate(oe[ct],oe[at]),p=ct,v=at),(dt!==S||St!==M||Q!==T||Tt!==w)&&(s.blendFuncSeparate(L[dt],L[St],L[Q],L[Tt]),S=dt,M=St,T=Q,w=Tt),(Ht.equals(C)===!1||de!==A)&&(s.blendColor(Ht.r,Ht.g,Ht.b,de),C.copy(Ht),A=de),m=U,x=!1}function k(U,ct){U.side===Ne?xt(s.CULL_FACE):nt(s.CULL_FACE);let dt=U.side===Xe;ct&&(dt=!dt),$(dt),U.blending===Yi&&U.transparent===!1?W($n):W(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const St=U.stencilWrite;a.setTest(St),St&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function Y(U){U!==cu?(nt(s.CULL_FACE),U!==P&&(U===Ml?s.cullFace(s.BACK):U===hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),P=U}function J(U){U!==I&&(q&&s.lineWidth(U),I=U)}function tt(U,ct,dt){U?(nt(s.POLYGON_OFFSET_FILL),(N!==ct||B!==dt)&&(s.polygonOffset(ct,dt),N=ct,B=dt)):xt(s.POLYGON_OFFSET_FILL)}function it(U){U?nt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function Lt(U){U===void 0&&(U=s.TEXTURE0+H-1),ht!==U&&(s.activeTexture(U),ht=U)}function Dt(U,ct,dt){dt===void 0&&(ht===null?dt=s.TEXTURE0+H-1:dt=ht);let St=pt[dt];St===void 0&&(St={type:void 0,texture:void 0},pt[dt]=St),(St.type!==U||St.texture!==ct)&&(ht!==dt&&(s.activeTexture(dt),ht=dt),s.bindTexture(U,ct||Z[U]),St.type=U,St.texture=ct)}function R(){const U=pt[ht];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(U){Gt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Gt.copy(U))}function zt(U){Jt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Jt.copy(U))}function Ct(U,ct){let dt=c.get(ct);dt===void 0&&(dt=new WeakMap,c.set(ct,dt));let St=dt.get(U);St===void 0&&(St=s.getUniformBlockIndex(ct,U.name),dt.set(U,St))}function mt(U,ct){const St=c.get(ct).get(U);l.get(ct)!==St&&(s.uniformBlockBinding(ct,St,U.__bindingPointIndex),l.set(ct,St))}function Xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,pt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,v=null,T=null,w=null,C=new Pt(0,0,0),A=0,x=!1,y=null,P=null,I=null,N=null,B=null,Gt.set(0,0,s.canvas.width,s.canvas.height),Jt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:xt,bindFramebuffer:Rt,drawBuffers:yt,useProgram:Wt,setBlending:W,setMaterial:k,setFlipSided:$,setCullFace:Y,setLineWidth:J,setPolygonOffset:tt,setScissorTest:it,activeTexture:Lt,bindTexture:Dt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Et,texImage3D:ot,updateUBOMapping:Ct,uniformBlockBinding:mt,texStorage2D:ut,texStorage3D:wt,texSubImage2D:j,texSubImage3D:st,compressedTexSubImage2D:K,compressedTexSubImage3D:At,scissor:_t,viewport:zt,reset:Xt}}function n_(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Ar("canvas")}function _(R,b,z){let j=1;const st=Dt(R);if((st.width>z||st.height>z)&&(j=z/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(j*st.width),At=Math.floor(j*st.height);u===void 0&&(u=g(K,At));const ut=b?g(K,At):u;return ut.width=K,ut.height=At,ut.getContext("2d").drawImage(R,0,0,K,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+K+"x"+At+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,b,z,j,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===s.RED&&(z===s.FLOAT&&(K=s.R32F),z===s.HALF_FLOAT&&(K=s.R16F),z===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.R8UI),z===s.UNSIGNED_SHORT&&(K=s.R16UI),z===s.UNSIGNED_INT&&(K=s.R32UI),z===s.BYTE&&(K=s.R8I),z===s.SHORT&&(K=s.R16I),z===s.INT&&(K=s.R32I)),b===s.RG&&(z===s.FLOAT&&(K=s.RG32F),z===s.HALF_FLOAT&&(K=s.RG16F),z===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RG8UI),z===s.UNSIGNED_SHORT&&(K=s.RG16UI),z===s.UNSIGNED_INT&&(K=s.RG32UI),z===s.BYTE&&(K=s.RG8I),z===s.SHORT&&(K=s.RG16I),z===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGB8UI),z===s.UNSIGNED_SHORT&&(K=s.RGB16UI),z===s.UNSIGNED_INT&&(K=s.RGB32UI),z===s.BYTE&&(K=s.RGB8I),z===s.SHORT&&(K=s.RGB16I),z===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),z===s.UNSIGNED_INT&&(K=s.RGBA32UI),z===s.BYTE&&(K=s.RGBA8I),z===s.SHORT&&(K=s.RGBA16I),z===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){const At=st?Er:ee.getTransfer(j);z===s.FLOAT&&(K=s.RGBA32F),z===s.HALF_FLOAT&&(K=s.RGBA16F),z===s.UNSIGNED_BYTE&&(K=At===he?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,b){let z;return R?b===null||b===pi||b===Rs?z=s.DEPTH24_STENCIL8:b===xn?z=s.DEPTH32F_STENCIL8:b===As&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===pi||b===Rs?z=s.DEPTH_COMPONENT24:b===xn?z=s.DEPTH_COMPONENT32F:b===As&&(z=s.DEPTH_COMPONENT16),z}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==ye?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){const b=R.target;b.removeEventListener("dispose",w),A(b),b.isVideoTexture&&h.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),y(b)}function A(R){const b=n.get(R);if(b.__webglInit===void 0)return;const z=R.source,j=d.get(z);if(j){const st=j[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&x(R),Object.keys(j).length===0&&d.delete(z)}n.remove(R)}function x(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const z=R.source,j=d.get(z);delete j[b.__cacheKey],o.memory.textures--}function y(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let st=0;st<b.__webglFramebuffer[j].length;st++)s.deleteFramebuffer(b.__webglFramebuffer[j][st]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=R.textures;for(let j=0,st=z.length;j<st;j++){const K=n.get(z[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[j])}n.remove(R)}let P=0;function I(){P=0}function N(){const R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function B(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function H(R,b){const z=n.get(R);if(R.isVideoTexture&&it(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+b)}function q(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Z(z,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+b)}function et(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Z(z,R,b);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+b)}function G(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){nt(z,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+b)}const ht={[an]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[Ko]:s.MIRRORED_REPEAT},pt={[en]:s.NEAREST,[Ou]:s.NEAREST_MIPMAP_NEAREST,[Gs]:s.NEAREST_MIPMAP_LINEAR,[ye]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},vt={[Bu]:s.NEVER,[qu]:s.ALWAYS,[Hu]:s.LESS,[dh]:s.LEQUAL,[Vu]:s.EQUAL,[Xu]:s.GEQUAL,[Gu]:s.GREATER,[Wu]:s.NOTEQUAL};function Nt(R,b){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ye||b.magFilter===Wr||b.magFilter===Gs||b.magFilter===bn||b.minFilter===ye||b.minFilter===Wr||b.minFilter===Gs||b.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ht[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ht[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ht[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,pt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==Gs&&b.minFilter!==bn||b.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));const j=b.source;let st=d.get(j);st===void 0&&(st={},d.set(j,st));const K=B(b);if(K!==R.__cacheKey){st[K]===void 0&&(st[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),st[K].usedTimes++;const At=st[R.__cacheKey];At!==void 0&&(st[R.__cacheKey].usedTimes--,At.usedTimes===0&&x(b)),R.__cacheKey=K,R.__webglTexture=st[K].texture}return z}function Jt(R,b,z){return Math.floor(Math.floor(R/z)/b)}function jt(R,b,z,j){const K=R.updateRanges;if(K.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,z,j,b.data);else{K.sort((ot,_t)=>ot.start-_t.start);let At=0;for(let ot=1;ot<K.length;ot++){const _t=K[At],zt=K[ot],Ct=_t.start+_t.count,mt=Jt(zt.start,b.width,4),Xt=Jt(_t.start,b.width,4);zt.start<=Ct+1&&mt===Xt&&Jt(zt.start+zt.count-1,b.width,4)===mt?_t.count=Math.max(_t.count,zt.start+zt.count-_t.start):(++At,K[At]=zt)}K.length=At+1;const ut=s.getParameter(s.UNPACK_ROW_LENGTH),wt=s.getParameter(s.UNPACK_SKIP_PIXELS),Et=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let ot=0,_t=K.length;ot<_t;ot++){const zt=K[ot],Ct=Math.floor(zt.start/4),mt=Math.ceil(zt.count/4),Xt=Ct%b.width,U=Math.floor(Ct/b.width),ct=mt,dt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,Xt,U,ct,dt,z,j,b.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ut),s.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function Z(R,b,z){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);const st=Gt(R,b),K=b.source;e.bindTexture(j,R.__webglTexture,s.TEXTURE0+z);const At=n.get(K);if(K.version!==At.__version||st===!0){e.activeTexture(s.TEXTURE0+z);const ut=ee.getPrimaries(ee.workingColorSpace),wt=b.colorSpace===qn?null:ee.getPrimaries(b.colorSpace),Et=b.colorSpace===qn||ut===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ot=_(b.image,!1,i.maxTextureSize);ot=Lt(b,ot);const _t=r.convert(b.format,b.colorSpace),zt=r.convert(b.type);let Ct=M(b.internalFormat,_t,zt,b.colorSpace,b.isVideoTexture);Nt(j,b);let mt;const Xt=b.mipmaps,U=b.isVideoTexture!==!0,ct=At.__version===void 0||st===!0,dt=K.dataReady,St=T(b,ot);if(b.isDepthTexture)Ct=v(b.format===Ps,b.type),ct&&(U?e.texStorage2D(s.TEXTURE_2D,1,Ct,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ct,ot.width,ot.height,0,_t,zt,null));else if(b.isDataTexture)if(Xt.length>0){U&&ct&&e.texStorage2D(s.TEXTURE_2D,St,Ct,Xt[0].width,Xt[0].height);for(let at=0,Q=Xt.length;at<Q;at++)mt=Xt[at],U?dt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,mt.width,mt.height,_t,zt,mt.data):e.texImage2D(s.TEXTURE_2D,at,Ct,mt.width,mt.height,0,_t,zt,mt.data);b.generateMipmaps=!1}else U?(ct&&e.texStorage2D(s.TEXTURE_2D,St,Ct,ot.width,ot.height),dt&&jt(b,ot,_t,zt)):e.texImage2D(s.TEXTURE_2D,0,Ct,ot.width,ot.height,0,_t,zt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,Xt[0].width,Xt[0].height,ot.depth);for(let at=0,Q=Xt.length;at<Q;at++)if(mt=Xt[at],b.format!==yn)if(_t!==null)if(U){if(dt)if(b.layerUpdates.size>0){const Tt=ic(mt.width,mt.height,b.format,b.type);for(const Ht of b.layerUpdates){const de=mt.data.subarray(Ht*Tt/mt.data.BYTES_PER_ELEMENT,(Ht+1)*Tt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Ht,mt.width,mt.height,1,_t,de)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,mt.width,mt.height,ot.depth,_t,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,Ct,mt.width,mt.height,ot.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,mt.width,mt.height,ot.depth,_t,zt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,Ct,mt.width,mt.height,ot.depth,0,_t,zt,mt.data)}else{U&&ct&&e.texStorage2D(s.TEXTURE_2D,St,Ct,Xt[0].width,Xt[0].height);for(let at=0,Q=Xt.length;at<Q;at++)mt=Xt[at],b.format!==yn?_t!==null?U?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,mt.width,mt.height,_t,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,at,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?dt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,mt.width,mt.height,_t,zt,mt.data):e.texImage2D(s.TEXTURE_2D,at,Ct,mt.width,mt.height,0,_t,zt,mt.data)}else if(b.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,ot.width,ot.height,ot.depth),dt)if(b.layerUpdates.size>0){const at=ic(ot.width,ot.height,b.format,b.type);for(const Q of b.layerUpdates){const Tt=ot.data.subarray(Q*at/ot.data.BYTES_PER_ELEMENT,(Q+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,_t,zt,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,zt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,ot.width,ot.height,ot.depth,0,_t,zt,ot.data);else if(b.isData3DTexture)U?(ct&&e.texStorage3D(s.TEXTURE_3D,St,Ct,ot.width,ot.height,ot.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,zt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,ot.width,ot.height,ot.depth,0,_t,zt,ot.data);else if(b.isFramebufferTexture){if(ct)if(U)e.texStorage2D(s.TEXTURE_2D,St,Ct,ot.width,ot.height);else{let at=ot.width,Q=ot.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ct,at,Q,0,_t,zt,null),at>>=1,Q>>=1}}else if(Xt.length>0){if(U&&ct){const at=Dt(Xt[0]);e.texStorage2D(s.TEXTURE_2D,St,Ct,at.width,at.height)}for(let at=0,Q=Xt.length;at<Q;at++)mt=Xt[at],U?dt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,_t,zt,mt):e.texImage2D(s.TEXTURE_2D,at,Ct,_t,zt,mt);b.generateMipmaps=!1}else if(U){if(ct){const at=Dt(ot);e.texStorage2D(s.TEXTURE_2D,St,Ct,at.width,at.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,zt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ct,_t,zt,ot);m(b)&&p(j),At.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nt(R,b,z){if(b.image.length!==6)return;const j=Gt(R,b),st=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const K=n.get(st);if(st.version!==K.__version||j===!0){e.activeTexture(s.TEXTURE0+z);const At=ee.getPrimaries(ee.workingColorSpace),ut=b.colorSpace===qn?null:ee.getPrimaries(b.colorSpace),wt=b.colorSpace===qn||At===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Et=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!Et&&!ot?_t[Q]=_(b.image[Q],!0,i.maxCubemapSize):_t[Q]=ot?b.image[Q].image:b.image[Q],_t[Q]=Lt(b,_t[Q]);const zt=_t[0],Ct=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),Xt=M(b.internalFormat,Ct,mt,b.colorSpace),U=b.isVideoTexture!==!0,ct=K.__version===void 0||j===!0,dt=st.dataReady;let St=T(b,zt);Nt(s.TEXTURE_CUBE_MAP,b);let at;if(Et){U&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Xt,zt.width,zt.height);for(let Q=0;Q<6;Q++){at=_t[Q].mipmaps;for(let Tt=0;Tt<at.length;Tt++){const Ht=at[Tt];b.format!==yn?Ct!==null?U?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Ht.width,Ht.height,Ct,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Ht.width,Ht.height,Ct,mt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Xt,Ht.width,Ht.height,0,Ct,mt,Ht.data)}}}else{if(at=b.mipmaps,U&&ct){at.length>0&&St++;const Q=Dt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){U?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Ct,mt,_t[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,_t[Q].width,_t[Q].height,0,Ct,mt,_t[Q].data);for(let Tt=0;Tt<at.length;Tt++){const de=at[Tt].image[Q].image;U?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,de.width,de.height,Ct,mt,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Xt,de.width,de.height,0,Ct,mt,de.data)}}else{U?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,mt,_t[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,Ct,mt,_t[Q]);for(let Tt=0;Tt<at.length;Tt++){const Ht=at[Tt];U?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,Ct,mt,Ht.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Xt,Ct,mt,Ht.image[Q])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),K.__version=st.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function xt(R,b,z,j,st,K){const At=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),wt=M(z.internalFormat,At,ut,z.colorSpace),Et=n.get(b),ot=n.get(z);if(ot.__renderTarget=b,!Et.__hasExternalTextures){const _t=Math.max(1,b.width>>K),zt=Math.max(1,b.height>>K);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,K,wt,_t,zt,b.depth,0,At,ut,null):e.texImage2D(st,K,wt,_t,zt,0,At,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),tt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,st,ot.__webglTexture,0,J(b)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,st,ot.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(R,b,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const j=b.depthTexture,st=j&&j.isDepthTexture?j.type:null,K=v(b.stencilBuffer,st),At=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=J(b);tt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,K,b.width,b.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,R)}else{const j=b.textures;for(let st=0;st<j.length;st++){const K=j[st],At=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),wt=M(K.internalFormat,At,ut,K.colorSpace),Et=J(b);z&&tt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,wt,b.width,b.height):tt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,wt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,wt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const st=j.__webglTexture,K=J(b);if(b.depthTexture.format===Cs)tt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(b.depthTexture.format===Ps)tt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Wt(R){const b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?yt(b.__webglFramebuffer[0],R):yt(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),Rt(b.__webglDepthbuffer[j],R,!1);else{const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,K)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Rt(b.__webglDepthbuffer,R,!1);else{const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,K)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,b,z){const j=n.get(R);b!==void 0&&xt(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Wt(R)}function L(R){const b=R.texture,z=n.get(R),j=n.get(b);R.addEventListener("dispose",C);const st=R.textures,K=R.isWebGLCubeRenderTarget===!0,At=st.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let wt=0;wt<b.mipmaps.length;wt++)z.__webglFramebuffer[ut][wt]=s.createFramebuffer()}else z.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)z.__webglFramebuffer[ut]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(At)for(let ut=0,wt=st.length;ut<wt;ut++){const Et=n.get(st[ut]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&tt(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<st.length;ut++){const wt=st[ut];z.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Et=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),_t=M(wt.internalFormat,Et,ot,wt.colorSpace,R.isXRRenderTarget===!0),zt=J(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,_t,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)xt(z.__webglFramebuffer[ut][wt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,wt);else xt(z.__webglFramebuffer[ut],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ut=0,wt=st.length;ut<wt;ut++){const Et=st[ut],ot=n.get(Et);let _t=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_t=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,ot.__webglTexture),Nt(_t,Et),xt(z.__webglFramebuffer,R,Et,s.COLOR_ATTACHMENT0+ut,_t,0),m(Et)&&p(_t)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),Nt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)xt(z.__webglFramebuffer[wt],R,b,s.COLOR_ATTACHMENT0,ut,wt);else xt(z.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,ut,0);m(b)&&p(ut),e.unbindTexture()}R.depthBuffer&&Wt(R)}function W(R){const b=R.textures;for(let z=0,j=b.length;z<j;z++){const st=b[z];if(m(st)){const K=S(R),At=n.get(st).__webglTexture;e.bindTexture(K,At),p(K),e.unbindTexture()}}}const k=[],$=[];function Y(R){if(R.samples>0){if(tt(R)===!1){const b=R.textures,z=R.width,j=R.height;let st=s.COLOR_BUFFER_BIT;const K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(R),ut=b.length>1;if(ut)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const wt=R.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);const ot=n.get(b[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,z,j,0,0,z,j,st,s.NEAREST),l===!0&&(k.length=0,$.length=0,k.push(s.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(k.push(K),$.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);const ot=n.get(b[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function J(R){return Math.min(i.maxSamples,R.samples)}function tt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function it(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Lt(R,b){const z=R.colorSpace,j=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==es&&z!==qn&&(ee.getTransfer(z)===he?(j!==yn||st!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=et,this.setTextureCube=G,this.rebindTextures=oe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=tt}function i_(s,t){function e(n,i=qn){let r;const o=ee.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===za)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return s.BYTE;if(n===sh)return s.SHORT;if(n===As)return s.UNSIGNED_SHORT;if(n===Oa)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===gi)return s.HALF_FLOAT;if(n===ah)return s.ALPHA;if(n===lh)return s.RGB;if(n===yn)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===Ba)return s.RED;if(n===Ha)return s.RED_INTEGER;if(n===ch)return s.RG;if(n===Va)return s.RG_INTEGER;if(n===Ga)return s.RGBA_INTEGER;if(n===vr||n===xr||n===yr||n===Mr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===xa||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ma||n===Sa||n===ba||n===wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`;class o_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Eh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Re({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a_ extends os{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new o_,p={},S=e.getContextAttributes();let M=null,v=null;const T=[],w=[],C=new rt;let A=null;const x=new tn;x.viewport=new ie;const y=new tn;y.viewport=new ie;const P=[x,y],I=new Tf;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=T[Z];return nt===void 0&&(nt=new fo,T[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=T[Z];return nt===void 0&&(nt=new fo,T[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=T[Z];return nt===void 0&&(nt=new fo,T[Z]=nt),nt.getHandSpace()};function H(Z){const nt=w.indexOf(Z.inputSource);if(nt===-1)return;const xt=T[nt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||o),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",et);for(let Z=0;Z<T.length;Z++){const nt=w[Z];nt!==null&&(w[Z]=null,T[Z].disconnect(nt))}N=null,B=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(M),f=null,d=null,u=null,i=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",q),i.addEventListener("inputsourceschange",et),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Rt=null,yt=null;S.depth&&(yt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=S.stencil?Ps:Cs,Rt=S.stencil?Rs:pi);const Wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qe(d.textureWidth,d.textureHeight,{format:yn,type:Tn,depthTexture:new wh(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new qe(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Z){for(let nt=0;nt<Z.removed.length;nt++){const xt=Z.removed[nt],Rt=w.indexOf(xt);Rt>=0&&(w[Rt]=null,T[Rt].disconnect(xt))}for(let nt=0;nt<Z.added.length;nt++){const xt=Z.added[nt];let Rt=w.indexOf(xt);if(Rt===-1){for(let Wt=0;Wt<T.length;Wt++)if(Wt>=w.length){w.push(xt),Rt=Wt;break}else if(w[Wt]===null){w[Wt]=xt,Rt=Wt;break}if(Rt===-1)break}const yt=T[Rt];yt&&yt.connect(xt)}}const G=new D,ht=new D;function pt(Z,nt,xt){G.setFromMatrixPosition(nt.matrixWorld),ht.setFromMatrixPosition(xt.matrixWorld);const Rt=G.distanceTo(ht),yt=nt.projectionMatrix.elements,Wt=xt.projectionMatrix.elements,oe=yt[14]/(yt[10]-1),L=yt[14]/(yt[10]+1),W=(yt[9]+1)/yt[5],k=(yt[9]-1)/yt[5],$=(yt[8]-1)/yt[0],Y=(Wt[8]+1)/Wt[0],J=oe*$,tt=oe*Y,it=Rt/(-$+Y),Lt=it*-$;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Lt),Z.translateZ(it),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),yt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Dt=oe+it,R=L+it,b=J-Lt,z=tt+(Rt-Lt),j=W*L/R*Dt,st=k*L/R*Dt;Z.projectionMatrix.makePerspective(b,z,j,st,Dt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function vt(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let nt=Z.near,xt=Z.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),I.near=y.near=x.near=nt,I.far=y.far=x.far=xt,(N!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,B=I.far),I.layers.mask=Z.layers.mask|6,x.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const Rt=Z.parent,yt=I.cameras;vt(I,Rt);for(let Wt=0;Wt<yt.length;Wt++)vt(yt[Wt],Rt);yt.length===2?pt(I,x,y):I.projectionMatrix.copy(x.projectionMatrix),Nt(Z,I,Rt)};function Nt(Z,nt,xt){xt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ds*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return p[Z]};let Gt=null;function Jt(Z,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Rt=!1;xt.length!==I.cameras.length&&(I.cameras.length=0,Rt=!0);for(let L=0;L<xt.length;L++){const W=xt[L];let k=null;if(f!==null)k=f.getViewport(W);else{const Y=u.getViewSubImage(d,W);k=Y.viewport,L===0&&(t.setRenderTargetTextures(v,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(v))}let $=P[L];$===void 0&&($=new tn,$.layers.enable(L),$.viewport=new ie,P[L]=$),$.matrix.fromArray(W.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(W.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(k.x,k.y,k.width,k.height),L===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Rt===!0&&I.cameras.push($)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(xt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<xt.length;L++){const W=xt[L].camera;if(W){let k=p[W];k||(k=new Eh,p[W]=k);const $=u.getCameraImage(W);k.sourceTexture=$}}}}for(let xt=0;xt<T.length;xt++){const Rt=w[xt],yt=T[xt];Rt!==null&&yt!==void 0&&yt.update(Rt,nt,c||o)}Gt&&Gt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const jt=new kh;jt.setAnimationLoop(Jt),this.setAnimationLoop=function(Z){Gt=Z},this.dispose=function(){}}}const si=new An,l_=new le;function c_(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(m.envMap.value=M,si.copy(v),si.x*=-1,si.y*=-1,si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(si)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h_(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const v=M.program;n.uniformBlockBinding(S,v)}function c(S,M){let v=i[S.id];v===void 0&&(g(S),v=h(S),i[S.id]=v,S.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(S,T);const w=t.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){const M=u();S.__bindingPointIndex=M;const v=s.createBuffer(),T=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=i[S.id],v=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,C=v.length;w<C;w++){const A=Array.isArray(v[w])?v[w]:[v[w]];for(let x=0,y=A.length;x<y;x++){const P=A[x];if(f(P,w,x,T)===!0){const I=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let H=0;H<N.length;H++){const q=N[H],et=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,I+B,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,B),B+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,M,v,T){const w=S.value,C=M+"_"+v;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const A=T[C];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[C]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(S){const M=S.uniforms;let v=0;const T=16;for(let C=0,A=M.length;C<A;C++){const x=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,P=x.length;y<P;y++){const I=x[y],N=Array.isArray(I.value)?I.value:[I.value];for(let B=0,H=N.length;B<H;B++){const q=N[B],et=_(q),G=v%T,ht=G%et.boundary,pt=G+ht;v+=ht,pt!==0&&T-pt<et.storage&&(v+=T-pt),I.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=et.storage}}}const w=v%T;return w>0&&(v+=T-w),S.__size=v,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class u_{constructor(t={}){const{canvas:e=cd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Ue;let w=0,C=0,A=null,x=-1,y=null;const P=new ie,I=new ie;let N=null;const B=new Pt(0);let H=0,q=e.width,et=e.height,G=1,ht=null,pt=null;const vt=new ie(0,0,q,et),Nt=new ie(0,0,q,et);let Gt=!1;const Jt=new Za;let jt=!1,Z=!1;const nt=new le,xt=new D,Rt=new ie,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function oe(){return A===null?G:1}let L=n;function W(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){const F="webgl2";if(L=W(F,E),L===null)throw W(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let k,$,Y,J,tt,it,Lt,Dt,R,b,z,j,st,K,At,ut,wt,Et,ot,_t,zt,Ct,mt,Xt;function U(){k=new M0(L),k.init(),Ct=new i_(L,k),$=new p0(L,k,t,Ct),Y=new e_(L,k),$.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),J=new w0(L),tt=new Vg,it=new n_(L,k,Y,tt,$,Ct,J),Lt=new g0(v),Dt=new y0(v),R=new Pf(L),mt=new d0(L,R),b=new S0(L,R,J,mt),z=new T0(L,b,R,J),ot=new E0(L,$,it),ut=new m0(tt),j=new Hg(v,Lt,Dt,k,$,mt,ut),st=new c_(v,tt),K=new Wg,At=new Kg(k),Et=new u0(v,Lt,Dt,Y,z,f,l),wt=new Qg(v,z,$),Xt=new h_(L,J,$,Y),_t=new f0(L,k,J),zt=new b0(L,k,J),J.programs=j.programs,v.capabilities=$,v.extensions=k,v.properties=tt,v.renderLists=K,v.shadowMap=wt,v.state=Y,v.info=J}U();const ct=new a_(v,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=k.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=k.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(q,et,!1))},this.getSize=function(E){return E.set(q,et)},this.setSize=function(E,F,V=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,et=F,e.width=Math.floor(E*G),e.height=Math.floor(F*G),V===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(q*G,et*G).floor()},this.setDrawingBufferSize=function(E,F,V){q=E,et=F,G=V,e.width=Math.floor(E*V),e.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,F,V,X){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,F,V,X),Y.viewport(P.copy(vt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,F,V,X){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,F,V,X),Y.scissor(I.copy(Nt).multiplyScalar(G).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(E){Y.setScissorTest(Gt=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,V=!0){let X=0;if(E){let O=!1;if(A!==null){const lt=A.texture.format;O=lt===Ga||lt===Va||lt===Ha}if(O){const lt=A.texture.type,gt=lt===Tn||lt===pi||lt===As||lt===Rs||lt===za||lt===ka,bt=Et.getClearColor(),Mt=Et.getClearAlpha(),Ot=bt.r,kt=bt.g,It=bt.b;gt?(g[0]=Ot,g[1]=kt,g[2]=It,g[3]=Mt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ot,_[1]=kt,_[2]=It,_[3]=Mt,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),V&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Et.dispose(),K.dispose(),At.dispose(),tt.dispose(),Lt.dispose(),Dt.dispose(),z.dispose(),mt.dispose(),Xt.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Mn),ct.removeEventListener("sessionend",ml),Zn.stop()};function dt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=J.autoReset,F=wt.enabled,V=wt.autoUpdate,X=wt.needsUpdate,O=wt.type;U(),J.autoReset=E,wt.enabled=F,wt.autoUpdate=V,wt.needsUpdate=X,wt.type=O}function at(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const F=E.target;F.removeEventListener("dispose",Q),Tt(F)}function Tt(E){Ht(E),tt.remove(E)}function Ht(E){const F=tt.get(E).programs;F!==void 0&&(F.forEach(function(V){j.releaseProgram(V)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,X,O,lt){F===null&&(F=yt);const gt=O.isMesh&&O.matrixWorld.determinant()<0,bt=iu(E,F,V,X,O);Y.setMaterial(X,gt);let Mt=V.index,Ot=1;if(X.wireframe===!0){if(Mt=b.getWireframeAttribute(V),Mt===void 0)return;Ot=2}const kt=V.drawRange,It=V.attributes.position;let Kt=kt.start*Ot,ce=(kt.start+kt.count)*Ot;lt!==null&&(Kt=Math.max(Kt,lt.start*Ot),ce=Math.min(ce,(lt.start+lt.count)*Ot)),Mt!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,Mt.count)):It!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,It.count));const ve=ce-Kt;if(ve<0||ve===1/0)return;mt.setup(O,X,bt,V,Mt);let fe,ue=_t;if(Mt!==null&&(fe=R.get(Mt),ue=zt,ue.setIndex(fe)),O.isMesh)X.wireframe===!0?(Y.setLineWidth(X.wireframeLinewidth*oe()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(O.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),Y.setLineWidth(Ft*oe()),O.isLineSegments?ue.setMode(L.LINES):O.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else O.isPoints?ue.setMode(L.POINTS):O.isSprite&&ue.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))ue.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,pe=O._multiDrawCounts,te=O._multiDrawCount,Ke=Mt?R.get(Mt).bytesPerElement:1,Si=tt.get(X).currentProgram.getUniforms();for(let Ze=0;Ze<te;Ze++)Si.setValue(L,"_gl_DrawID",Ze),ue.render(Ft[Ze]/Ke,pe[Ze])}else if(O.isInstancedMesh)ue.renderInstances(Kt,ve,O.count);else if(V.isInstancedBufferGeometry){const Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,pe=Math.min(V.instanceCount,Ft);ue.renderInstances(Kt,ve,pe)}else ue.render(Kt,ve)};function de(E,F,V){E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,Vs(E,F,V),E.side=jn,E.needsUpdate=!0,Vs(E,F,V),E.side=Ne):Vs(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),p=At.get(V),p.init(F),M.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==V&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const lt=O.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){const bt=lt[gt];de(bt,V,O),X.add(bt)}else de(lt,V,O),X.add(lt)}),p=M.pop(),X},this.compileAsync=function(E,F,V=null){const X=this.compile(E,F,V);return new Promise(O=>{function lt(){if(X.forEach(function(gt){tt.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){O(E);return}setTimeout(lt,10)}k.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let se=null;function Cn(E){se&&se(E)}function Mn(){Zn.stop()}function ml(){Zn.start()}const Zn=new kh;Zn.setAnimationLoop(Cn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(E){se=E,ct.setAnimationLoop(E),E===null?Zn.stop():Zn.start()},ct.addEventListener("sessionstart",Mn),ct.addEventListener("sessionend",ml),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,A),p=At.get(E,M.length),p.init(F),M.push(p),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Jt.setFromProjectionMatrix(nt,wn,F.reversedDepth),Z=this.localClippingEnabled,jt=ut.init(this.clippingPlanes,Z),m=K.get(E,S.length),m.init(),S.push(m),ct.enabled===!0&&ct.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&Vr(lt,F,-1/0,v.sortObjects)}Vr(E,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,pt),Wt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Wt&&Et.addToRenderList(m,E),this.info.render.frame++,jt===!0&&ut.beginShadows();const V=p.state.shadowsArray;wt.render(V,E,F),jt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(O.length>0)for(let gt=0,bt=lt.length;gt<bt;gt++){const Mt=lt[gt];_l(X,O,E,Mt)}Wt&&Et.render(E);for(let gt=0,bt=lt.length;gt<bt;gt++){const Mt=lt[gt];gl(m,E,Mt,Mt.viewport)}}else O.length>0&&_l(X,O,E,F),Wt&&Et.render(E),gl(m,E,F);A!==null&&C===0&&(it.updateMultisampleRenderTarget(A),it.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,F),mt.resetDefaultState(),x=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],jt===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Vr(E,F,V,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Jt.intersectsSprite(E)){X&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(nt);const gt=z.update(E),bt=E.material;bt.visible&&m.push(E,gt,bt,V,Rt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Jt.intersectsObject(E))){const gt=z.update(E),bt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Rt.copy(gt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(nt)),Array.isArray(bt)){const Mt=gt.groups;for(let Ot=0,kt=Mt.length;Ot<kt;Ot++){const It=Mt[Ot],Kt=bt[It.materialIndex];Kt&&Kt.visible&&m.push(E,gt,Kt,V,Rt.z,It)}}else bt.visible&&m.push(E,gt,bt,V,Rt.z,null)}}const lt=E.children;for(let gt=0,bt=lt.length;gt<bt;gt++)Vr(lt[gt],F,V,X)}function gl(E,F,V,X){const O=E.opaque,lt=E.transmissive,gt=E.transparent;p.setupLightsView(V),jt===!0&&ut.setGlobalState(v.clippingPlanes,V),X&&Y.viewport(P.copy(X)),O.length>0&&Hs(O,F,V),lt.length>0&&Hs(lt,F,V),gt.length>0&&Hs(gt,F,V),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function _l(E,F,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new qe(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?gi:Tn,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const lt=p.state.transmissionRenderTarget[X.id],gt=X.viewport||P;lt.setSize(gt.z*v.transmissionResolutionScale,gt.w*v.transmissionResolutionScale);const bt=v.getRenderTarget(),Mt=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(B),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&Et.render(V);const kt=v.toneMapping;v.toneMapping=Yn;const It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),jt===!0&&ut.setGlobalState(v.clippingPlanes,X),Hs(E,V,X),it.updateMultisampleRenderTarget(lt),it.updateRenderTargetMipmap(lt),k.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ce=0,ve=F.length;ce<ve;ce++){const fe=F[ce],ue=fe.object,Ft=fe.geometry,pe=fe.material,te=fe.group;if(pe.side===Ne&&ue.layers.test(X.layers)){const Ke=pe.side;pe.side=Xe,pe.needsUpdate=!0,vl(ue,V,X,Ft,pe,te),pe.side=Ke,pe.needsUpdate=!0,Kt=!0}}Kt===!0&&(it.updateMultisampleRenderTarget(lt),it.updateRenderTargetMipmap(lt))}v.setRenderTarget(bt,Mt,Ot),v.setClearColor(B,H),It!==void 0&&(X.viewport=It),v.toneMapping=kt}function Hs(E,F,V){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=E.length;O<lt;O++){const gt=E[O],bt=gt.object,Mt=gt.geometry,Ot=gt.group;let kt=gt.material;kt.allowOverride===!0&&X!==null&&(kt=X),bt.layers.test(V.layers)&&vl(bt,F,V,Mt,kt,Ot)}}function vl(E,F,V,X,O,lt){E.onBeforeRender(v,F,V,X,O,lt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,F,V,X,E,lt),O.transparent===!0&&O.side===Ne&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,v.renderBufferDirect(V,F,X,O,E,lt),O.side=jn,O.needsUpdate=!0,v.renderBufferDirect(V,F,X,O,E,lt),O.side=Ne):v.renderBufferDirect(V,F,X,O,E,lt),E.onAfterRender(v,F,V,X,O,lt)}function Vs(E,F,V){F.isScene!==!0&&(F=yt);const X=tt.get(E),O=p.state.lights,lt=p.state.shadowsArray,gt=O.state.version,bt=j.getParameters(E,O.state,lt,F,V),Mt=j.getProgramCacheKey(bt);let Ot=X.programs;X.environment=E.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(E.isMeshStandardMaterial?Dt:Lt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Q),Ot=new Map,X.programs=Ot);let kt=Ot.get(Mt);if(kt!==void 0){if(X.currentProgram===kt&&X.lightsStateVersion===gt)return yl(E,bt),kt}else bt.uniforms=j.getUniforms(E),E.onBeforeCompile(bt,v),kt=j.acquireProgram(bt,Mt),Ot.set(Mt,kt),X.uniforms=bt.uniforms;const It=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ut.uniform),yl(E,bt),X.needsLights=ru(E),X.lightsStateVersion=gt,X.needsLights&&(It.ambientLightColor.value=O.state.ambient,It.lightProbe.value=O.state.probe,It.directionalLights.value=O.state.directional,It.directionalLightShadows.value=O.state.directionalShadow,It.spotLights.value=O.state.spot,It.spotLightShadows.value=O.state.spotShadow,It.rectAreaLights.value=O.state.rectArea,It.ltc_1.value=O.state.rectAreaLTC1,It.ltc_2.value=O.state.rectAreaLTC2,It.pointLights.value=O.state.point,It.pointLightShadows.value=O.state.pointShadow,It.hemisphereLights.value=O.state.hemi,It.directionalShadowMap.value=O.state.directionalShadowMap,It.directionalShadowMatrix.value=O.state.directionalShadowMatrix,It.spotShadowMap.value=O.state.spotShadowMap,It.spotLightMatrix.value=O.state.spotLightMatrix,It.spotLightMap.value=O.state.spotLightMap,It.pointShadowMap.value=O.state.pointShadowMap,It.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=kt,X.uniformsList=null,kt}function xl(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function yl(E,F){const V=tt.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function iu(E,F,V,X,O){F.isScene!==!0&&(F=yt),it.resetTextureUnits();const lt=F.fog,gt=X.isMeshStandardMaterial?F.environment:null,bt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:es,Mt=(X.isMeshStandardMaterial?Dt:Lt).get(X.envMap||gt),Ot=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,kt=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,ce=!!V.morphAttributes.color;let ve=Yn;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=v.toneMapping);const fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ue=fe!==void 0?fe.length:0,Ft=tt.get(X),pe=p.state.lights;if(jt===!0&&(Z===!0||E!==y)){const He=E===y&&X.id===x;ut.setState(X,E,He)}let te=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==pe.state.version||Ft.outputColorSpace!==bt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Mt||X.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ut.numPlanes||Ft.numIntersection!==ut.numIntersection)||Ft.vertexAlphas!==Ot||Ft.vertexTangents!==kt||Ft.morphTargets!==It||Ft.morphNormals!==Kt||Ft.morphColors!==ce||Ft.toneMapping!==ve||Ft.morphTargetsCount!==ue)&&(te=!0):(te=!0,Ft.__version=X.version);let Ke=Ft.currentProgram;te===!0&&(Ke=Vs(X,F,O));let Si=!1,Ze=!1,cs=!1;const me=Ke.getUniforms(),sn=Ft.uniforms;if(Y.useProgram(Ke.program)&&(Si=!0,Ze=!0,cs=!0),X.id!==x&&(x=X.id,Ze=!0),Si||y!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(L,"projectionMatrix",E.projectionMatrix),me.setValue(L,"viewMatrix",E.matrixWorldInverse);const $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(L,xt.setFromMatrixPosition(E.matrixWorld)),$.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ze=!0,cs=!0)}if(O.isSkinnedMesh){me.setOptional(L,O,"bindMatrix"),me.setOptional(L,O,"bindMatrixInverse");const He=O.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),me.setValue(L,"boneTexture",He.boneTexture,it))}O.isBatchedMesh&&(me.setOptional(L,O,"batchingTexture"),me.setValue(L,"batchingTexture",O._matricesTexture,it),me.setOptional(L,O,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",O._indirectTexture,it),me.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",O._colorsTexture,it));const rn=V.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&ot.update(O,V,Ke),(Ze||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,me.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(sn.envMap.value=Mt,sn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),Ze&&(me.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&su(sn,cs),lt&&X.fog===!0&&st.refreshFogUniforms(sn,lt),st.refreshMaterialUniforms(sn,X,G,et,p.state.transmissionRenderTarget[E.id]),Sr.upload(L,xl(Ft),sn,it)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Sr.upload(L,xl(Ft),sn,it),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(L,"center",O.center),me.setValue(L,"modelViewMatrix",O.modelViewMatrix),me.setValue(L,"normalMatrix",O.normalMatrix),me.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const He=X.uniformsGroups;for(let $e=0,Gr=He.length;$e<Gr;$e++){const Jn=He[$e];Xt.update(Jn,Ke),Xt.bind(Jn,Ke)}}return Ke}function su(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ru(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,F,V){const X=tt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),tt.get(E.texture).__webglTexture=F,tt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const V=tt.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const ou=L.createFramebuffer();this.setRenderTarget=function(E,F=0,V=0){A=E,w=F,C=V;let X=!0,O=null,lt=!1,gt=!1;if(E){const Mt=tt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)it.setupRenderTarget(E);else if(Mt.__hasExternalTextures)it.rebindTextures(E,tt.get(E.texture).__webglTexture,tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(Mt.__boundDepthTexture!==It){if(It!==null&&tt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(gt=!0);const kt=tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?O=kt[F][V]:O=kt[F],lt=!0):E.samples>0&&it.useMultisampledRTT(E)===!1?O=tt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[V]:O=kt,P.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else P.copy(vt).multiplyScalar(G).floor(),I.copy(Nt).multiplyScalar(G).floor(),N=Gt;if(V!==0&&(O=ou),Y.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&Y.drawBuffers(E,O),Y.viewport(P),Y.scissor(I),Y.setScissorTest(N),lt){const Mt=tt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,V)}else if(gt){const Mt=F;for(let Ot=0;Ot<E.textures.length;Ot++){const kt=tt.get(E.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,kt.__webglTexture,V,Mt)}}else if(E!==null&&V!==0){const Mt=tt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,V)}x=-1},this.readRenderTargetPixels=function(E,F,V,X,O,lt,gt,bt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Mt=Mt[gt]),Mt){Y.bindFramebuffer(L.FRAMEBUFFER,Mt);try{const Ot=E.textures[bt],kt=Ot.format,It=Ot.type;if(!$.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&V>=0&&V<=E.height-O&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),L.readPixels(F,V,X,O,Ct.convert(kt),Ct.convert(It),lt))}finally{const Ot=A!==null?tt.get(A).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,F,V,X,O,lt,gt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Mt=Mt[gt]),Mt)if(F>=0&&F<=E.width-X&&V>=0&&V<=E.height-O){Y.bindFramebuffer(L.FRAMEBUFFER,Mt);const Ot=E.textures[bt],kt=Ot.format,It=Ot.type;if(!$.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),L.readPixels(F,V,X,O,Ct.convert(kt),Ct.convert(It),0);const ce=A!==null?tt.get(A).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,ce);const ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hd(L,ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.deleteBuffer(Kt),L.deleteSync(ve),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,V=0){const X=Math.pow(2,-V),O=Math.floor(E.image.width*X),lt=Math.floor(E.image.height*X),gt=F!==null?F.x:0,bt=F!==null?F.y:0;it.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,gt,bt,O,lt),Y.unbindTexture()};const au=L.createFramebuffer(),lu=L.createFramebuffer();this.copyTextureToTexture=function(E,F,V=null,X=null,O=0,lt=null){lt===null&&(O!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let gt,bt,Mt,Ot,kt,It,Kt,ce,ve;const fe=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(V!==null)gt=V.max.x-V.min.x,bt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,kt=V.min.y,It=V.isBox3?V.min.z:0;else{const rn=Math.pow(2,-O);gt=Math.floor(fe.width*rn),bt=Math.floor(fe.height*rn),E.isDataArrayTexture?Mt=fe.depth:E.isData3DTexture?Mt=Math.floor(fe.depth*rn):Mt=1,Ot=0,kt=0,It=0}X!==null?(Kt=X.x,ce=X.y,ve=X.z):(Kt=0,ce=0,ve=0);const ue=Ct.convert(F.format),Ft=Ct.convert(F.type);let pe;F.isData3DTexture?(it.setTexture3D(F,0),pe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(it.setTexture2DArray(F,0),pe=L.TEXTURE_2D_ARRAY):(it.setTexture2D(F,0),pe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const te=L.getParameter(L.UNPACK_ROW_LENGTH),Ke=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Si=L.getParameter(L.UNPACK_SKIP_PIXELS),Ze=L.getParameter(L.UNPACK_SKIP_ROWS),cs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,It);const me=E.isDataArrayTexture||E.isData3DTexture,sn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const rn=tt.get(E),He=tt.get(F),$e=tt.get(rn.__renderTarget),Gr=tt.get(He.__renderTarget);Y.bindFramebuffer(L.READ_FRAMEBUFFER,$e.__webglFramebuffer),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let Jn=0;Jn<Mt;Jn++)me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(E).__webglTexture,O,It+Jn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(F).__webglTexture,lt,ve+Jn)),L.blitFramebuffer(Ot,kt,gt,bt,Kt,ce,gt,bt,L.DEPTH_BUFFER_BIT,L.NEAREST);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||tt.has(E)){const rn=tt.get(E),He=tt.get(F);Y.bindFramebuffer(L.READ_FRAMEBUFFER,au),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,lu);for(let $e=0;$e<Mt;$e++)me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,O,It+$e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,O),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.__webglTexture,lt,ve+$e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,He.__webglTexture,lt),O!==0?L.blitFramebuffer(Ot,kt,gt,bt,Kt,ce,gt,bt,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(pe,lt,Kt,ce,ve+$e,Ot,kt,gt,bt):L.copyTexSubImage2D(pe,lt,Kt,ce,Ot,kt,gt,bt);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(pe,lt,Kt,ce,ve,gt,bt,Mt,ue,Ft,fe.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(pe,lt,Kt,ce,ve,gt,bt,Mt,ue,fe.data):L.texSubImage3D(pe,lt,Kt,ce,ve,gt,bt,Mt,ue,Ft,fe):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,lt,Kt,ce,gt,bt,ue,Ft,fe.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,lt,Kt,ce,fe.width,fe.height,ue,fe.data):L.texSubImage2D(L.TEXTURE_2D,lt,Kt,ce,gt,bt,ue,Ft,fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,te),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Si),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,cs),lt===0&&F.generateMipmaps&&L.generateMipmap(pe),Y.unbindTexture()},this.initRenderTarget=function(E){tt.get(E).__webglFramebuffer===void 0&&it.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?it.setTextureCube(E,0):E.isData3DTexture?it.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?it.setTexture2DArray(E,0):it.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){w=0,C=0,A=null,Y.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Ac=["quests","npcs","places","zone_plan","classes","creatures","ai_players","items","lines","races","npc_spots","water","terrain"];async function d_(s){const t={};let e=0;const n=Ac.length+2,i=a=>s(++e/n,a);await Promise.all(Ac.map(async a=>{const l=await fetch(`data/${a}.json`);if(!l.ok)throw new Error(`data/${a}.json: ${l.status}`);t[a]=await l.json(),i(a)}));const[r,o]=await Promise.all(["height.bin.gz","ground.bin.gz"].map(async a=>{const l=await fetch(`data/${a}`);if(!l.ok)throw new Error(`data/${a}: ${l.status}`);const c=await l.arrayBuffer(),h=new Uint8Array(c,0,2),u=h[0]===31&&h[1]===139?await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():c;return i(a),u}));return t.height=new Uint16Array(r),t.ground=new Uint8Array(o),f_(t),t}function f_(s){const t=e=>Object.fromEntries(e.map(n=>[n.id,n]));s.quest=t(s.quests.quests),s.npc=t(s.npcs.npcs),s.place=t(s.places.places),s.object=t(s.places.objects),s.creature=t(s.creatures.creatures),s.class=t(s.classes.classes),s.race=t(s.races.races),s.item=t(s.items.items),s.spot=t(s.npc_spots.spots),s.scene=t(s.lines.scenes)}class p_{constructor(t,e){const n=t.terrain;this.n=n.size,this.extent=n.extent_m,this.step=2*this.extent/(this.n-1),this.h=new Float32Array(this.n*this.n);for(let i=0;i<this.h.length;i++)this.h[i]=t.height[i]/100-200;this.ground=t.ground,this.scene=e,this.chunks=new Map,this.chunkSize=128,this.material=E_()}height(t,e){const n=(t+this.extent)/this.step,i=(e+this.extent)/this.step,r=Math.max(0,Math.min(this.n-2,Math.floor(n))),o=Math.max(0,Math.min(this.n-2,Math.floor(i))),a=Math.min(1,Math.max(0,n-r)),l=Math.min(1,Math.max(0,i-o)),c=this.n,h=this.h,u=o*c+r;return(h[u]*(1-a)+h[u+1]*a)*(1-l)+(h[u+c]*(1-a)+h[u+c+1]*a)*l}normal(t,e,n=new D){return n.set(this.height(t-1.5,e)-this.height(t+1.5,e),2*1.5,this.height(t,e-1.5)-this.height(t,e+1.5)).normalize()}mask(t,e){const n=Math.round((t+this.extent)/this.step),i=Math.round((e+this.extent)/this.step);if(n<0||i<0||n>=this.n||i>=this.n)return[0,0,0,0];const r=(i*this.n+n)*4,o=this.ground;return[o[r]/255,o[r+1]/255,o[r+2]/255,o[r+3]/255]}update(t,e){const n=this.chunkSize,i=1500,r=new Map,o=Math.floor((t-i)/n),a=Math.floor((t+i)/n),l=Math.floor((e-i)/n),c=Math.floor((e+i)/n);for(let u=l;u<=c;u++)for(let d=o;d<=a;d++){const f=(d+.5)*n,g=(u+.5)*n;if(Math.abs(f)>this.extent+n||Math.abs(g)>this.extent+n)continue;const _=Math.hypot(f-t,g-e);if(_>i)continue;const m=_<260?2:_<600?4:_<1e3?8:16;r.set(`${d},${u}`,m)}for(const[u,d]of this.chunks)r.get(u)!==d.step&&(this.scene.remove(d.mesh),d.mesh.geometry.dispose(),this.chunks.delete(u));let h=0;for(const[u,d]of r){if(this.chunks.has(u))continue;if(h++>6)break;const[f,g]=u.split(",").map(Number),_=this.buildChunk(f*n,g*n,n,d);this.scene.add(_),this.chunks.set(u,{mesh:_,step:d})}}buildChunk(t,e,n,i){const r=Math.round(n/i)+1,o=new Float32Array((r*r+8*r)*3),a=new Float32Array((r*r+8*r)*3),l=new Float32Array((r*r+8*r)*3),c=new Float32Array((r*r+8*r)*2),h=[],u=new D,d=new Pt;let f=0;const g=(v,T,w)=>(o.set([v,T,w],f*3),this.normal(v,w,u),l.set([u.x,u.y,u.z],f*3),w_(this,v,w,T,u.y,d),a.set([d.r,d.g,d.b],f*3),c.set([v/4,w/4],f*2),f++);for(let v=0;v<r;v++)for(let T=0;T<r;T++){const w=t+T*i,C=e+v*i;g(w,this.height(w,C),C)}for(let v=0;v<r-1;v++)for(let T=0;T<r-1;T++){const w=v*r+T,C=w+1,A=w+r,x=A+1;h.push(w,A,C,C,A,x)}const _=v=>{for(let T=0;T<v.length-1;T++){const w=v[T],C=v[T+1],A=g(o[w*3],o[w*3+1]-i*1.5,o[w*3+2]),x=g(o[C*3],o[C*3+1]-i*1.5,o[C*3+2]);h.push(w,C,A,C,x,A,w,A,C,C,A,x)}},m=v=>Array.from({length:r},(T,w)=>v*r+w),p=v=>Array.from({length:r},(T,w)=>w*r+v);_(m(0)),_(m(r-1)),_(p(0)),_(p(r-1));const S=new Me;S.setAttribute("position",new ke(o.subarray(0,f*3),3)),S.setAttribute("normal",new ke(l.subarray(0,f*3),3)),S.setAttribute("color",new ke(a.subarray(0,f*3),3)),S.setAttribute("uv",new ke(c.subarray(0,f*2),2)),S.setIndex(h),S.computeBoundingSphere();const M=new Ut(S,this.material);return M.receiveShadow=!0,M.matrixAutoUpdate=!1,M}}const m_=new Pt("#6f8f3e"),g_=new Pt("#8a9c46"),__=new Pt("#a79a5a"),v_=new Pt("#a38a64"),x_=new Pt("#c9b261"),y_=new Pt("#8b8478"),M_=new Pt("#4f6a31"),S_=new Pt("#e8ecef"),b_=new Pt("#6b6450");function w_(s,t,e,n,i,r){const[o,a,l,c]=s.mask(t,e),h=Rc(t*.05,e*.05);r.copy(m_).lerp(g_,h),n>150&&r.lerp(__,Math.min(1,(n-150)/80)*.6),l&&r.lerp(M_,.7),a&&r.lerp(x_,.75+.2*Rc(t*.4,e*.02)),o&&r.lerp(v_,o),c&&r.lerp(b_,.8);const u=1-i;return u>.25&&r.lerp(y_,Math.min(1,(u-.25)*4)),n>330&&r.lerp(S_,Math.min(1,(n-330)/40)),r}function Rc(s,t){return .5+.5*(Math.sin(s*1.7+Math.sin(t*1.3))*Math.cos(t*1.1-Math.sin(s*.7)))}function E_(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<256*256;r++){const o=200+Math.random()*55;n.data.set([o,o,o,255],r*4)}e.putImageData(n,0,0);const i=new Ja(t);return i.wrapS=i.wrapT=an,i.colorSpace=Ue,i.anisotropy=4,new Ee({vertexColors:!0,map:i,roughness:.95,metalness:0})}const T_=([s,t])=>({x:(s-800)*2.5,z:(t-500)*2.5}),je=(s,t=.85)=>new Ee({color:s,roughness:t}),Wh=je("#e4d6b8"),Ki=je("#5a3b24"),br=je("#8e4b33"),A_=je("#5d6670"),Gi=je("#9d978b"),ri=je("#7a5434");function be(s,t,e,n){const i=new Ut(new Ae(s,t,e),n);return i.castShadow=i.receiveShadow=!0,i}function Cc(s,t,e,n=br){const i=new Zt,r=be(s,e,t,Wh);r.position.y=e/2,i.add(r);for(const d of[-1,1]){const f=be(s+.1,.18,.12,Ki);f.position.set(0,e*.55,d*(t/2+.03)),i.add(f);for(let g=-1;g<=1;g++){const _=be(.16,e,.12,Ki);_.position.set(g*s*.45,e/2,d*(t/2+.03)),i.add(_)}}const o=Math.min(s,t)*.55,a=new Ph([new rt(-t/2-.5,0),new rt(t/2+.5,0),new rt(0,o)]),l=new Ut(new nl(a,{depth:s+.8,bevelEnabled:!1}),n);l.rotation.y=Math.PI/2,l.position.set(-(s+.8)/2,e,0),l.castShadow=l.receiveShadow=!0,i.add(l);const c=be(1.1,2.1,.15,Ki);c.position.set(0,1.05,t/2+.05),i.add(c);const h=je("#2b3440",.3);for(const d of[-1,1]){const f=be(.8,.8,.1,h);f.position.set(d*s*.28,e*.4,t/2+.05),i.add(f)}const u=be(.7,o+1.2,.7,Gi);return u.position.set(s*.3,e+(o+1.2)/2,-t*.15),i.add(u),i}function R_(s,t,e){const n=new Zt;s.add(n);const i=[],r=t.place.pl_dawnglade_square,o={x:r.cm[0]/100,z:r.cm[1]/100},a=(W,k)=>e.height(W,k),l=(W,k,$,Y,J)=>{W.rotation.y=Math.atan2(Y-k,J-$)};for(const W of t.places.dawnglade_houses){const k=T_(W.px),$=/Sixth Chair|Bannerhouse|trainers|Stable|granary/.test(W.use),Y=$?12:8+W.plan_house%3,J=$?9:6.5,it=Cc(Y,J,$?5:3.6,/Bannerhouse|Reeve/.test(W.use)?A_:br),Lt=Math.min(a(k.x-Y/2,k.z-J/2),a(k.x+Y/2,k.z+J/2),a(k.x-Y/2,k.z+J/2),a(k.x+Y/2,k.z-J/2)),Dt=Math.max(a(k.x-Y/2,k.z-J/2),a(k.x+Y/2,k.z+J/2),a(k.x-Y/2,k.z+J/2),a(k.x+Y/2,k.z-J/2)),R=be(Y+.4,Dt-Lt+.6,J+.4,Gi);R.position.y=-(Dt-Lt+.6)/2+.3,it.add(R),it.position.set(k.x,Dt,k.z),l(it,k.x,k.z,o.x,o.z),/Stable/.test(W.use)&&l(it,k.x,k.z,k.x-10,k.z),n.add(it),i.push({x:k.x,z:k.z,r:Math.hypot(Y,J)/2*.85}),it.userData.use=W.use}const c=t.place.pl_five_hands_fountain,h=c.cm[0]/100,u=c.cm[1]/100,d=a(h,u),f=new Ut(new Te(2.6,2.8,.7,24),Gi);f.position.set(h,d+.35,u),f.castShadow=f.receiveShadow=!0,n.add(f);const g=new Ut(new Te(2.3,2.3,.05,24),new Ee({color:"#4a7f95",roughness:.1,metalness:.2}));g.position.set(h,d+.62,u),n.add(g);const _=new Ut(new Te(.35,.5,2.4,10),Gi);_.position.set(h,d+1.2,u),_.castShadow=!0,n.add(_);for(let W=0;W<5;W++){const k=W/5*Math.PI*2,$=new Ut(new Kn(.22,10,8),je(["#d8a780","#f1d8c4","#8c7f9e","#7d9a5a","#b0743c"][W]));$.position.set(h+Math.cos(k)*.45,d+2.45,u+Math.sin(k)*.45),n.add($)}i.push({x:h,z:u,r:2.8});const m=t.zone_plan.places.dawnglade_stream_bridge,p=m.cm[0]/100,S=m.cm[1]/100,M=be(13,.6,6.6,Gi);M.position.set(p,m.deck_m-.3,S),n.add(M);for(const W of[-1,1]){const k=be(13,.7,.4,Gi);k.position.set(p,m.deck_m+.35,S+W*3.1),n.add(k)}const v=t.place.pl_old_wheel,T=v.cm[0]/100,w=v.cm[1]/100,C=Cc(9,7,5,br);C.position.set(T-6,a(T-6,w),w),n.add(C),i.push({x:T-6,z:w,r:5});const A=new Ut(new Te(2.4,2.4,.8,16,1,!0),ri);A.rotation.z=Math.PI/2,A.position.set(T-.6,a(T,w)+2,w),n.add(A);const x=t.place.pl_tall_sails,y=x.cm[0]/100,P=x.cm[1]/100,I=a(y,P),N=new Ut(new Te(2.2,3.2,10,12),Wh);N.position.set(y,I+5,P),N.castShadow=!0,n.add(N);const B=new Ut(new dn(2.8,2.5,12),br);B.position.set(y,I+11.2,P),n.add(B);const H=new Zt;H.position.set(y,I+9.5,P+2.6),n.add(H);for(let W=0;W<4;W++){const k=be(.9,7,.08,je("#efe3c8"));k.position.y=3.6;const $=new Zt;$.rotation.z=W*Math.PI/2,$.add(k),H.add($)}i.push({x:y,z:P,r:3.3});const q=t.place.pl_valley_gate,et=q.cm[0]/100,G=q.cm[1]/100,ht=a(et,G);for(const W of[-1,1]){const k=be(.6,5,.6,Ki);k.position.set(et,ht+2.5,G+W*3.5),n.add(k),i.push({x:et,z:G+W*3.5,r:.5})}const pt=be(.7,.7,8.4,Ki);pt.position.set(et,ht+5,G),n.add(pt);for(const W of[t.object.ob_training_dummy])for(const k of W.points){const $=k.cm[0]/100,Y=k.cm[1]/100,J=a($,Y),tt=be(.2,1.6,.2,ri);tt.position.set($,J+.8,Y),n.add(tt);const it=new Ut(new Ur(.3,.5,4,8),je("#b39a6a",1));it.position.set($,J+1.4,Y),it.castShadow=!0,n.add(it)}const vt=t.place.pl_oswins_stable,Nt=vt.cm[0]/100,Gt=vt.cm[1]/100,Jt=(W,k,$,Y)=>{const J=Math.ceil(Math.hypot($-W,Y-k)/2.5);for(let tt=0;tt<=J;tt++){const it=W+($-W)*tt/J,Lt=k+(Y-k)*tt/J,Dt=a(it,Lt),R=be(.15,1.3,.15,ri);if(R.position.set(it,Dt+.65,Lt),n.add(R),tt<J){const b=W+($-W)*(tt+1)/J,z=k+(Y-k)*(tt+1)/J,j=be(.08,.1,Math.hypot(b-it,z-Lt),ri);j.position.set((it+b)/2,(Dt+a(b,z))/2+1,(Lt+z)/2),j.rotation.y=Math.atan2(b-it,z-Lt),n.add(j)}}};Jt(Nt+6,Gt-14,Nt+26,Gt-14),Jt(Nt+26,Gt-14,Nt+26,Gt+10),Jt(Nt+26,Gt+10,Nt+6,Gt+10);const jt=t.place.pl_market_row,Z=jt.cm[0]/100,nt=jt.cm[1]/100,xt=["#a33b2b","#2f6b8f","#d2a43a","#5d7d3a"];for(let W=0;W<4;W++){const k=Z-6+W*4,$=nt+3,Y=a(k,$),J=new Zt,tt=be(2.6,.9,1.2,ri);tt.position.y=.45,J.add(tt);const it=be(3,.08,1.8,je(xt[W]));it.position.y=2.3,it.rotation.x=.15,J.add(it);for(const Lt of[-1.3,1.3]){const Dt=be(.1,2.3,.1,ri);Dt.position.set(Lt,1.15,-.7),J.add(Dt)}J.position.set(k,Y,$),n.add(J),i.push({x:k,z:$,r:1.3})}const Rt=t.object.ob_notice_board.points[0],yt=Rt.cm[0]/100,Wt=Rt.cm[1]/100,oe=be(1.6,1.1,.12,ri);oe.position.set(yt,a(yt,Wt)+1.6,Wt),n.add(oe);const L=be(.12,2,.12,Ki);return L.position.set(yt,a(yt,Wt)+1,Wt),n.add(L),{group:n,colliders:i,sails:H}}function C_(s,t,e){const n=new Zt;s.add(n);const i=t.zone_plan.massing.highcrown,r=je("#c8c0ae"),o=i.spire,a=o.cm[0]/100,l=o.cm[1]/100,c=e.height(a,l),h=new Ut(new Te(4,o.base_radius_m*.6,o.height_m,12),r);h.position.set(a,c+o.height_m/2,l),n.add(h);const u=new Ut(new dn(6,30,12),je("#5d6670"));u.position.set(a,c+o.height_m+15,l),n.add(u);for(const f of i.towers){const g=f.cm[0]/100,_=f.cm[1]/100,m=e.height(g,_),p=new Ut(new Te(f.radius_m,f.radius_m*1.1,f.height_m,12),r);p.position.set(g,m+f.height_m/2,_),p.castShadow=!0,n.add(p);const S=new Ut(new dn(f.radius_m*1.2,f.radius_m*1.6,12),je("#5d6670"));S.position.set(g,m+f.height_m+f.radius_m*.8,_),n.add(S)}const d=i.towers.slice(0,4).map(f=>new D(f.cm[0]/100,0,f.cm[1]/100));for(let f=0;f<d.length;f++){const g=d[f],_=d[(f+1)%d.length],m=g.distanceTo(_),p=new Ut(new Ae(i.wall_thickness_m,i.wall_height_m,m),r),S=(g.x+_.x)/2,M=(g.z+_.z)/2;p.position.set(S,e.height(S,M)+i.wall_height_m/2,M),p.rotation.y=Math.atan2(_.x-g.x,_.z-g.z),n.add(p)}return n}function P_(s,t,e){const n=new Ee({color:"#3f6f86",roughness:.08,metalness:.1,transparent:!0,opacity:.86}),i=[];for(const o of t.water.water){const a=o.points;if(a.length<2)continue;const l=[],c=[],h=[];let u=0;for(let g=0;g<a.length;g++){const[_,m,p]=a[g],[S,M]=a[Math.min(a.length-1,g+1)],[v,T]=a[Math.max(0,g-1)],w=S-v,C=M-T,A=Math.hypot(w,C)||1,x=-C/A,y=w/A,P=o.width/2+.6,I=p||Math.min(e.height(_+x*P,m+y*P),e.height(_-x*P,m-y*P))-.35;if(l.push(_+x*P,I,m+y*P,_-x*P,I,m-y*P),g&&(u+=Math.hypot(_-a[g-1][0],m-a[g-1][1])),h.push(0,u/8,1,u/8),g<a.length-1){const N=g*2;c.push(N,N+2,N+1,N+1,N+2,N+3)}}const d=new Me;d.setAttribute("position",new $t(l,3)),d.setAttribute("uv",new $t(h,2)),d.setIndex(c),d.computeVertexNormals();const f=new Ut(d,n);f.receiveShadow=!0,s.add(f),i.push(f)}let r=0;return{meshes:i,update(o){r+=o,n.color.setHSL(.55,.36,.38+Math.sin(r*.7)*.01)}}}const D_=new Or(-1,1,1,-1,0,1);class L_ extends Me{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const I_=new L_;class ui{constructor(t){this._mesh=new Ut(I_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,D_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const un={u:{tAtmoTrans:{value:null},tAtmoSky:{value:null},tAtmoClouds:{value:null},uSunDir:{value:new D(0,1,0)},uMoonDir:{value:new D(0,-1,0)},uSkyScale:{value:6},uFogDensity:{value:1/6e3},uFogFalloff:{value:1/120},uFogY0:{value:0},uFogLight:{value:1},uFogTint:{value:new Pt(1,1,1)},uFlash:{value:0},uNight:{value:0},uWet:{value:0},uRain:{value:0},uEnvTime:{value:0},uWindVec:{value:new rt(1,0)}}},ol=`
#define PI 3.14159265
const float Rg = 6360.0, Rt = 6460.0;
const vec3 RAY_S = vec3(5.802, 13.558, 33.1) * 1e-3;
const vec3 OZO_A = vec3(0.650, 1.881, 0.085) * 1e-3;
uniform float uMie;
vec3 mieS(){ return vec3(3.996e-3) * uMie; }
vec3 mieE(){ return vec3(4.40e-3) * uMie; }
void dens(float h, out float r, out float m, out float o){ r = exp(-h / 8.0); m = exp(-h / 1.2); o = max(0.0, 1.0 - abs(h - 25.0) / 15.0); }
vec3 extinction(float h){ float r, m, o; dens(h, r, m, o); return RAY_S * r + mieE() * m + OZO_A * o; }
// nearest positive hit of a sphere centred at the origin, -1 if none
float hitSphere(vec3 ro, vec3 rd, float R){
  float b = dot(ro, rd), c = dot(ro, ro) - R * R, d = b * b - c;
  if (d < 0.0) return -1.0;
  d = sqrt(d); float t1 = -b - d, t2 = -b + d;
  if (t1 > 0.0) return t1; if (t2 > 0.0) return t2; return -1.0;
}
vec2 transUV(float r, float mu){ return vec2(0.5 + 0.5 * sign(mu) * sqrt(abs(mu)), sqrt(clamp((r - Rg) / (Rt - Rg), 0.0, 1.0))); }
float rayPhase(float c){ return 3.0 / (16.0 * PI) * (1.0 + c * c); }
float miePhase(float c){ const float g = 0.8; float g2 = g * g; return 3.0 / (8.0 * PI) * ((1.0 - g2) * (1.0 + c * c)) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
`,U_=`
${ol}
varying vec2 vUv;
void main(){
  float r = Rg + vUv.y * vUv.y * (Rt - Rg) + 1e-3;
  float u = vUv.x * 2.0 - 1.0, mu = sign(u) * u * u;
  vec3 ro = vec3(0.0, r, 0.0), rd = vec3(sqrt(max(0.0, 1.0 - mu * mu)), mu, 0.0);
  if (hitSphere(ro, rd, Rg) > 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float t = hitSphere(ro, rd, Rt);
  vec3 od = vec3(0.0); const int N = 40;
  for (int i = 0; i < N; i++) { float s = (float(i) + 0.5) / float(N) * t; od += extinction(length(ro + rd * s) - Rg) * (t / float(N)); }
  gl_FragColor = vec4(exp(-od), 1.0);
}`,N_=`
${ol}
uniform sampler2D tTrans;
varying vec2 vUv;
vec3 T(float r, float mu){ return texture2D(tTrans, transUV(r, mu)).rgb; }
void main(){
  float sunMu = vUv.x * 2.0 - 1.0, r = Rg + vUv.y * (Rt - Rg) + 1e-3;
  vec3 ro = vec3(0.0, r, 0.0), sun = vec3(sqrt(max(0.0, 1.0 - sunMu * sunMu)), sunMu, 0.0);
  vec3 L2 = vec3(0.0), F = vec3(0.0); const int D = 64, N = 20;
  for (int k = 0; k < D; k++) {
    float y = 1.0 - (float(k) + 0.5) / float(D) * 2.0, rad = sqrt(1.0 - y * y), ph = float(k) * 2.39996;
    vec3 rd = vec3(cos(ph) * rad, y, sin(ph) * rad);
    float tg = hitSphere(ro, rd, Rg), tt = hitSphere(ro, rd, Rt), t = tg > 0.0 ? tg : tt;
    vec3 tr = vec3(1.0), Ls = vec3(0.0), Fs = vec3(0.0); float dt = t / float(N);
    for (int i = 0; i < N; i++) {
      vec3 p = ro + rd * ((float(i) + 0.5) * dt); float h = length(p) - Rg, rr, m, o; dens(h, rr, m, o);
      vec3 sS = RAY_S * rr + mieS() * m, ex = RAY_S * rr + mieE() * m + OZO_A * o, seg = exp(-ex * dt);
      vec3 up = p / length(p); vec3 ts = T(length(p), dot(up, sun));
      vec3 sInt = (sS - sS * seg) / max(ex, vec3(1e-6));
      Ls += tr * sInt * ts / (4.0 * PI); Fs += tr * sInt;
      tr *= seg;
    }
    if (tg > 0.0) { vec3 p = ro + rd * tg, up = normalize(p); Ls += tr * T(Rg, dot(up, sun)) * max(dot(up, sun), 0.0) * 0.3 / PI; }
    L2 += Ls; F += Fs;
  }
  L2 /= float(D); F /= float(D);   // isotropic phase × 4π sphere = the plain average over directions
  gl_FragColor = vec4(L2 / (1.0 - F), 1.0);
}`,F_=`
${ol}
uniform sampler2D tTrans, tMulti;
uniform vec3 uSun, uMoon; uniform float uCamH, uMoonE;
varying vec2 vUv;
vec3 T(float r, float mu){ return texture2D(tTrans, transUV(r, mu)).rgb; }
vec3 MS(float r, float mu){ return texture2D(tMulti, vec2(mu * 0.5 + 0.5, (r - Rg) / (Rt - Rg))).rgb; }
void main(){
  float lon = (vUv.x - 0.5) * 2.0 * PI, v = vUv.y * 2.0 - 1.0, lat = sign(v) * v * v * 0.5 * PI;
  vec3 rd = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
  vec3 ro = vec3(0.0, Rg + uCamH, 0.0);
  float tg = hitSphere(ro, rd, Rg), tt = hitSphere(ro, rd, Rt), t = tg > 0.0 ? tg : tt;
  t = min(t, 400.0);
  float cs = dot(rd, uSun), cm = dot(rd, uMoon);
  vec3 tr = vec3(1.0), L = vec3(0.0); const int N = 32;
  float prev = 0.0;
  for (int i = 0; i < N; i++) {
    float f = (float(i) + 0.3) / float(N), s = t * f * f, dt = s - prev; prev = s;
    vec3 p = ro + rd * s; float r = length(p), h = r - Rg, rr, m, o; dens(h, rr, m, o);
    vec3 up = p / r;
    vec3 sR = RAY_S * rr, sM = mieS() * m, ex = sR + mieE() * m + OZO_A * o, seg = exp(-ex * dt);
    float ms = dot(up, uSun), mm = dot(up, uMoon);
    vec3 S = T(r, ms) * (sR * rayPhase(cs) + sM * miePhase(cs)) + (sR + sM) * MS(r, ms);
    S += uMoonE * (T(r, mm) * (sR * rayPhase(cm) + sM * miePhase(cm)) + (sR + sM) * MS(r, mm));
    L += tr * (S - S * seg) / max(ex, vec3(1e-6));
    tr *= seg;
  }
  gl_FragColor = vec4(L, 1.0);
}`,al=`
#ifndef ATMO_READ_DONE
#define ATMO_READ_DONE
uniform sampler2D tAtmoTrans, tAtmoSky, tAtmoClouds;
uniform vec3 uSunDir, uMoonDir, uFogTint; uniform float uSkyScale, uFogDensity, uFogFalloff, uFogY0, uFogLight, uFlash, uNight, uWet, uRain, uEnvTime; uniform vec2 uWindVec;
vec2 atmoSkyUV(vec3 d){
  d = normalize(d);
  float lat = asin(clamp(d.y, -1.0, 1.0)), v = sign(lat) * sqrt(abs(lat) / 1.5707963);
  return vec2(atan(d.z, d.x) / 6.2831853 + 0.5, v * 0.5 + 0.5);
}
vec3 atmoSky(vec3 d){ return texture2D(tAtmoSky, atmoSkyUV(d)).rgb * uSkyScale; }
vec3 atmoTrans(vec3 d){ float mu = d.y; return texture2D(tAtmoTrans, vec2(0.5 + 0.5 * sign(mu) * sqrt(abs(mu)), sqrt(0.25 / 100.0))).rgb; }
vec2 atmoCloudUV(vec3 d){ return vec2(atan(d.z, d.x) / 6.2831853 + 0.5, sqrt(clamp(asin(clamp(d.y, 0.0, 1.0)) / 1.5707963, 0.0, 1.0))); }
// what the sky dome shows in direction d (sky behind the clouds, then the clouds)
vec3 atmoDome(vec3 d){
  vec3 s = atmoSky(vec3(d.x, max(d.y, 0.0), d.z));
  vec4 c = texture2D(tAtmoClouds, atmoCloudUV(vec3(d.x, max(d.y, 0.002), d.z)));
  return s * c.a + c.rgb * uSkyScale;
}
#endif
`,O_=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`,z_=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;
#endif`,k_=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
  uniform vec3 fogColor;
  uniform float fogDensity;
  ${al}
  // optical depth of the height fog between the camera and p
  float atmoFogDepth(vec3 p){
    vec3 d = p - cameraPosition; float L = length(d);
    float a = (cameraPosition.y - uFogY0) * uFogFalloff, k = d.y * uFogFalloff;
    float integ = abs(k) > 1e-3 ? (1.0 - exp(-k)) / k : 1.0 - 0.5 * k;
    return uFogDensity * exp(-a) * L * integ + L * 1.2e-5;   // + thin haze everywhere
  }
  vec3 atmoFogColor(vec3 d){
    vec3 c = atmoDome(vec3(d.x, max(d.y, 0.015), d.z));
    return c * uFogLight * uFogTint + uFlash * vec3(0.55, 0.6, 0.8);
  }
#endif`,B_=`
#ifdef USE_FOG
  {
    float fogT = exp(-atmoFogDepth(vFogWorld));
    gl_FragColor.rgb = mix(atmoFogColor(normalize(vFogWorld - cameraPosition)), gl_FragColor.rgb, fogT);
  }
#endif`;function H_(){Bt.fog_pars_vertex=O_,Bt.fog_vertex=z_,Bt.fog_pars_fragment=k_,Bt.fog_fragment=B_,vi.prototype.onBeforeCompile=Xh}function Xh(s){Object.assign(s.uniforms,un.u)}const Ao=6360,V_=6460,G_=[.005802,.013558,.0331],W_=[65e-5,.001881,85e-6];function Pc(s,t,e){const n=s[0]*t[0]+s[1]*t[1]+s[2]*t[2],i=s[0]**2+s[1]**2+s[2]**2-e*e,r=n*n-i;if(r<0)return-1;const o=Math.sqrt(r),a=-n-o,l=-n+o;return a>0?a:l>0?l:-1}function Dc(s,t,e=1){const n=[0,Ao+t,0],i=[s.x,s.y,s.z];if(Pc(n,i,Ao)>0)return[0,0,0];const r=Pc(n,i,V_),o=48,a=[0,0,0];for(let l=0;l<o;l++){const c=(l+.5)/o*r,h=i[0]*c,u=n[1]+i[1]*c,d=i[2]*c,f=Math.hypot(h,u,d)-Ao,g=Math.exp(-f/8),_=Math.exp(-f/1.2),m=Math.max(0,1-Math.abs(f-25)/15);for(let p=0;p<3;p++)a[p]+=(G_[p]*g+.0044*e*_+W_[p]*m)*r/o}return a.map(l=>Math.exp(-l))}class X_{constructor(t,{skyW:e=256,skyH:n=128}={}){this.renderer=t;const i={type:gi,minFilter:ye,magFilter:ye,depthBuffer:!1,wrapS:vn,wrapT:vn};this.trans=new qe(256,64,i),this.multi=new qe(32,32,i),this.sky=new qe(e,n,{...i,wrapS:an});const r="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",o={value:1};this.mie=o,this.qTrans=new ui(new Re({vertexShader:r,fragmentShader:U_,uniforms:{uMie:o}})),this.qMulti=new ui(new Re({vertexShader:r,fragmentShader:N_,uniforms:{uMie:o,tTrans:{value:this.trans.texture}}})),this.skyU={uMie:o,tTrans:{value:this.trans.texture},tMulti:{value:this.multi.texture},uSun:{value:new D(0,1,0)},uMoon:{value:new D(0,-1,0)},uCamH:{value:.25},uMoonE:{value:0}},this.qSky=new ui(new Re({vertexShader:r,fragmentShader:F_,uniforms:this.skyU})),un.u.tAtmoTrans.value=this.trans.texture,un.u.tAtmoSky.value=this.sky.texture,this._key="",this.bakeStatic()}_draw(t,e){const n=this.renderer,i=n.getRenderTarget();n.setRenderTarget(e),t.render(n),n.setRenderTarget(i)}bakeStatic(){this._draw(this.qTrans,this.trans),this._draw(this.qMulti,this.multi),this._mie=this.mie.value}update(t,e,n,i){const r=`${t.x.toFixed(4)},${t.y.toFixed(4)},${t.z.toFixed(4)},${e.y.toFixed(3)},${n.toFixed(5)},${i.toFixed(3)}`;return r===this._key?!1:(this._key=r,this.mie.value=i,Math.abs(this._mie-i)>.02&&this.bakeStatic(),this.skyU.uSun.value.copy(t),this.skyU.uMoon.value.copy(e),this.skyU.uMoonE.value=n,this._draw(this.qSky,this.sky),un.u.uSunDir.value.copy(t),un.u.uMoonDir.value.copy(e),!0)}}function q_(s,t={sun:new D,moon:new D}){const e=35*Math.PI/180,n=-4*Math.PI/180,i=(o,a,l)=>{const c=Math.asin(Math.sin(e)*Math.sin(a)+Math.cos(e)*Math.cos(a)*Math.cos(o)),h=Math.atan2(Math.sin(o),Math.cos(o)*Math.sin(e)-Math.tan(a)*Math.cos(e));return l.set(Math.cos(c)*Math.sin(h),Math.sin(c),Math.cos(c)*Math.cos(h))},r=(s-12)/24*Math.PI*2;return i(r,n,t.sun),i(r+Math.PI*.92,8*Math.PI/180,t.moon),t}const Ro="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ll=`
vec3 hash33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
// tiling gradient noise, period P cells
float perlin(vec3 x, float P){
  vec3 i = floor(x), f = fract(x), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n = 0.0;
  for (int k = 0; k < 8; k++) {
    vec3 o = vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1));
    vec3 g = normalize(hash33(mod(i + o, P)) * 2.0 - 1.0);
    float w = (o.x > 0.5 ? u.x : 1.0 - u.x) * (o.y > 0.5 ? u.y : 1.0 - u.y) * (o.z > 0.5 ? u.z : 1.0 - u.z);
    n += w * dot(g, f - o);
  }
  return n * 0.5 + 0.5;
}
// tiling Worley (1 - distance to the nearest feature point), N cells per period
float worley(vec3 x, float N){
  vec3 p = x * N, i = floor(p), f = fract(p); float d = 1.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int xx = -1; xx <= 1; xx++) {
    vec3 o = vec3(float(xx), float(y), float(z));
    vec3 h = hash33(mod(i + o, N) + 17.0);
    d = min(d, length(o + h - f));
  }
  return 1.0 - d;
}
float worleyFbm(vec3 x, float N){ return worley(x, N) * 0.625 + worley(x, N * 2.0) * 0.25 + worley(x, N * 4.0) * 0.125; }
float remap(float v, float a, float b, float c, float d){ return c + (v - a) / (b - a) * (d - c); }
`,$_=`
${ll}
uniform float uZ; varying vec2 vUv;
void main(){
  vec3 p = vec3(vUv, uZ);
  float pf = 0.0, a = 1.0, s = 0.0;
  for (int o = 0; o < 5; o++) { float P = 4.0 * pow(2.0, float(o)); pf += a * perlin(p * P, P); s += a; a *= 0.5; }
  pf /= s;
  float w1 = worleyFbm(p, 4.0), w2 = worleyFbm(p, 8.0), w3 = worleyFbm(p, 16.0);
  float pw = clamp(remap(pf, w1 - 1.0, 1.0, 0.0, 1.0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w1, w2, w3);
}`,Y_=`
${ll}
varying vec2 vUv;
void main(){
  vec3 p = vec3(vUv, 0.37);
  float c = 0.0, a = 1.0, s = 0.0;
  for (int o = 0; o < 5; o++) { float P = 3.0 * pow(2.0, float(o)); c += a * perlin(p * P, P); s += a; a *= 0.55; }
  c /= s;
  float w = worleyFbm(p, 5.0);
  float cov = clamp((c - 0.5) * 2.4 + 0.5 + (w - 0.5) * 0.6, 0.0, 1.0);
  float kind = clamp(perlin(p * 2.0 + 5.0, 2.0) * 1.4 - 0.2, 0.0, 1.0);
  gl_FragColor = vec4(cov, kind, w, 1.0);
}`,j_=`
precision highp sampler3D;
${ll}
uniform sampler3D tNoise; uniform sampler2D tWeather, tAtmoSky;
uniform float uCoverage, uType, uBase, uTop, uDensity, uSteps, uTime, uHaze, uFlash, uSoft;
uniform vec2 uWind;
uniform vec3 uLightDir, uLightCol, uAmbTop, uAmbBot;
varying vec2 vUv;
const float Rg = 6360.0;
float hitSphere(vec3 ro, vec3 rd, float R){
  float b = dot(ro, rd), c = dot(ro, ro) - R * R, d = b * b - c;
  if (d < 0.0) return -1.0; d = sqrt(d); float t1 = -b - d, t2 = -b + d; return t1 > 0.0 ? t1 : t2;
}
float hg(float c, float g){ float g2 = g * g; return (1.0 - g2) / (12.566 * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
float heightFrac(vec3 p){ return (length(p) - Rg - uBase) / (uTop - uBase); }
float profile(float h, float kind){
  float top = mix(0.42, 1.0, kind);
  return smoothstep(0.0, 0.08 + 0.1 * kind, h) * smoothstep(top, top * 0.55, h);
}
float density(vec3 p, bool detail){
  float h = heightFrac(p);
  if (h < 0.0 || h > 1.0) return 0.0;
  vec2 q = p.xz + uWind;
  vec4 w = texture2D(tWeather, q / 46.0);
  float kind = clamp(uType + (w.g - 0.5) * 0.35, 0.0, 1.0);
  float cov = clamp(remap(w.r, 1.0 - uCoverage, 1.0, 0.0, 1.0), 0.0, 1.0);
  cov = max(cov, smoothstep(0.82, 1.0, uCoverage));
  vec3 sp = vec3(q.x, length(p) - Rg, q.y) / 9.0 + vec3(0.0, 0.0, uTime * 0.002);
  vec4 n = texture(tNoise, sp);
  float low = n.g * 0.625 + n.b * 0.25 + n.a * 0.125;
  float base = clamp(remap(n.r, low - 1.0, 1.0, 0.0, 1.0), 0.0, 1.0) * profile(h, kind);
  float d = clamp(remap(base, 1.0 - cov, 1.0, 0.0, 1.0), 0.0, 1.0) * cov;
  if (detail && d > 0.0) {
    vec4 e = texture(tNoise, sp * 7.3 + vec3(uTime * 0.01, 0.0, 0.0));
    float hf = e.g * 0.625 + e.b * 0.25 + e.a * 0.125;
    hf = mix(hf, 1.0 - hf, clamp(h * 6.0, 0.0, 1.0));
    d = clamp(remap(d, hf * (0.32 + 0.1 * uSoft), 1.0, 0.0, 1.0), 0.0, 1.0);
  }
  return d * uDensity;
}
vec2 skyUV(vec3 d){ float lat = asin(clamp(d.y, -1.0, 1.0)), v = sign(lat) * sqrt(abs(lat) / 1.5707963); return vec2(atan(d.z, d.x) / 6.2831853 + 0.5, v * 0.5 + 0.5); }
void main(){
  float az = (vUv.x - 0.5) * 6.2831853, el = vUv.y * vUv.y * 1.5707963;
  vec3 rd = vec3(cos(el) * cos(az), max(sin(el), 0.0015), cos(el) * sin(az)); rd = normalize(rd);
  vec3 ro = vec3(0.0, Rg + 0.25, 0.0);
  float t0 = hitSphere(ro, rd, Rg + uBase), t1 = hitSphere(ro, rd, Rg + uTop);
  if (t0 > 90.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  t1 = min(t1, t0 + 40.0);
  float len = t1 - t0, n = uSteps, dt = len / n;
  float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float T = 1.0; vec3 L = vec3(0.0); float cosT = dot(rd, uLightDir);
  float phase = mix(hg(cosT, 0.78), hg(cosT, -0.25), 0.28) + 0.35 * hg(cosT, 0.96);
  float sigma = 32.0, firstHit = -1.0;
  for (int i = 0; i < 128; i++) {
    if (float(i) >= n || T < 0.01) break;
    float t = t0 + (float(i) + jitter) * dt;
    vec3 p = ro + rd * t;
    float d = density(p, true);
    if (d > 0.002) {
      if (firstHit < 0.0) firstHit = t;
      // light march toward the sun: 6 growing steps
      float od = 0.0, ls = 0.06;
      vec3 lp = p;
      for (int k = 0; k < 6; k++) { lp += uLightDir * ls; od += density(lp, false) * ls; ls *= 1.7; }
      // multiple scattering by octaves: each octave sees a thinner cloud and a softer phase
      float light = 0.0, a = 1.0, b = 1.0, c = 1.0;
      for (int o = 0; o < 3; o++) {
        light += a * exp(-od * sigma * 0.5 * b) * (mix(hg(cosT, 0.78 * c), hg(cosT, -0.25 * c), 0.25) + 0.3 * c * hg(cosT, 0.96));
        a *= 0.5; b *= 0.28; c *= 0.5;
      }
      light *= 1.0 - 0.6 * exp(-od * sigma * 1.5);   // powder: the sunlit edges, darker where the light just enters
      float h = heightFrac(p);
      vec3 amb = mix(uAmbBot, uAmbTop, clamp(h, 0.0, 1.0)) * (0.55 + 0.45 * h);
      vec3 S = uLightCol * light * 1.4 + amb + uFlash * vec3(1.6, 1.7, 2.2) * (1.0 - h);
      float ex = d * sigma, seg = exp(-ex * dt);
      L += T * S * (1.0 - seg);
      T *= seg;
    }
  }
  // far clouds fade into the sky's own haze
  float dist = firstHit < 0.0 ? t0 : firstHit;
  float fa = exp(-dist / uHaze);
  vec3 sky = texture2D(tAtmoSky, skyUV(rd)).rgb;
  L = L * fa + sky * (1.0 - T) * (1.0 - fa);
  gl_FragColor = vec4(L, T);
}`;class K_{constructor(t,{width:e=1024,height:n=256,steps:i=64,tilesX:r=8,tilesY:o=4,perFrame:a=4}={}){this.renderer=t;const l=64;this.noise=new gd(l,l,l,{depthBuffer:!1}),Object.assign(this.noise.texture,{wrapS:an,wrapT:an,wrapR:an,minFilter:ye,magFilter:ye,generateMipmaps:!1});const c=new ui(new Re({vertexShader:Ro,fragmentShader:$_,uniforms:{uZ:{value:0}}})),h=t.getRenderTarget();for(let d=0;d<l;d++)c.material.uniforms.uZ.value=(d+.5)/l,t.setRenderTarget(this.noise,d),c.render(t);c.material.dispose(),this.weather=new qe(512,512,{depthBuffer:!1,wrapS:an,wrapT:an,minFilter:ye,magFilter:ye});const u=new ui(new Re({vertexShader:Ro,fragmentShader:Y_}));t.setRenderTarget(this.weather),u.render(t),u.material.dispose(),t.setRenderTarget(h),this.pano=new qe(e,n,{type:gi,depthBuffer:!1,wrapS:an,wrapT:vn,minFilter:ye,magFilter:ye}),this.u={tNoise:{value:this.noise.texture},tWeather:{value:this.weather.texture},tAtmoSky:un.u.tAtmoSky,uCoverage:{value:.4},uType:{value:.5},uBase:{value:1.5},uTop:{value:3.4},uDensity:{value:1},uSoft:{value:0},uSteps:{value:i},uTime:{value:0},uHaze:{value:32},uFlash:{value:0},uWind:{value:new rt},uLightDir:{value:new D(0,1,0)},uLightCol:{value:new Pt(1,1,1)},uAmbTop:{value:new Pt(.1,.12,.16)},uAmbBot:{value:new Pt(.05,.05,.06)}},this.q=new ui(new Re({vertexShader:Ro,fragmentShader:j_,uniforms:this.u})),this.tiles=[];for(let d=0;d<o;d++)for(let f=0;f<r;f++)this.tiles.push([f,d]);this.order=this.tiles.map((d,f)=>f*11%this.tiles.length),this.tw=e/r,this.th=n/o,this.next=0,this.perFrame=a,un.u.tAtmoClouds.value=this.pano.texture,this.full()}_tile(t){const e=this.renderer,[n,i]=this.tiles[this.order[t]];e.setScissor(n*this.tw,i*this.th,this.tw,this.th),this.q.render(e)}step(t=this.perFrame){const e=this.renderer,n=e.getRenderTarget(),i=e.getScissorTest();e.setRenderTarget(this.pano),e.setScissorTest(!0);for(let r=0;r<t;r++)this._tile(this.next),this.next=(this.next+1)%this.tiles.length;e.setScissorTest(i),e.setRenderTarget(n)}full(){this.step(this.tiles.length)}}const Z_=`
${al}
uniform float uSunDisc, uMoonPhase, uStars, uTime;
varying vec3 vDir;
vec3 hash33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float stars(vec3 d){
  vec3 p = d * 260.0, i = floor(p), f = fract(p);
  vec3 h = hash33(i);
  float on = step(0.985, h.x);
  float r = length(f - (0.25 + 0.5 * h.yzx));
  float tw = 0.75 + 0.25 * sin(uTime * (2.0 + h.y * 4.0) + h.z * 40.0);
  return on * smoothstep(0.09, 0.0, r) * (0.3 + 2.5 * h.y * h.y) * tw;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = atmoDome(d);
  vec4 cl = texture2D(tAtmoClouds, atmoCloudUV(vec3(d.x, max(d.y, 0.002), d.z)));
  float up = smoothstep(-0.02, 0.03, d.y);
  // sun: limb-darkened disc seen through the air and the clouds
  float cs = dot(d, uSunDir);
  float disc = smoothstep(0.99996, 0.999985, cs);
  if (disc > 0.0) {
    float mu = clamp((cs - 0.99996) / 0.00004, 0.0, 1.0);
    col += atmoTrans(uSunDir) * uSunDisc * disc * (0.55 + 0.45 * sqrt(mu)) * cl.a * up * uSkyScale;
  }
  // moon: a lit sphere (phase from the sun's side), seen through clouds
  float cm = dot(d, uMoonDir);
  if (cm > 0.99993) {
    vec3 mx = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0))), my = cross(mx, uMoonDir);
    vec2 q = vec2(dot(d, mx), dot(d, my)) / 0.0118;
    float r2 = dot(q, q);
    if (r2 < 1.0) {
      vec3 n = normalize(mx * q.x + my * q.y - uMoonDir * sqrt(1.0 - r2));   // the face turned to us
      float lit = max(dot(n, uSunDir), 0.0) * 0.85 + 0.03;                     // lit from the sun's side: the phase
      float mare = 0.75 + 0.25 * fract(sin(dot(floor(q * 6.0), vec2(12.9, 78.2))) * 437.5);
      col += vec3(1.0, 0.97, 0.9) * lit * mare * 1.6 * cl.a * up * (0.25 + 0.75 * uNight);
    }
  }
  col += vec3(0.85, 0.9, 1.0) * stars(d) * uStars * cl.a * up * smoothstep(0.0, 0.25, d.y);
  col += uFlash * vec3(0.5, 0.55, 0.75) * (1.0 - cl.a * 0.6);
  // below the horizon: the haze colour (the terrain hides it)
  col = mix(atmoFogColor0(d), col, up);
  gl_FragColor = vec4(col, 1.0);
}`,J_=`
${al}
varying vec2 vUv;
void main(){
  int k = int(gl_FragCoord.x);
  if (k == 0) {
    // irradiance on an upward surface (cosine weighted over the upper hemisphere)
    vec3 E = vec3(0.0); const int N = 96;
    for (int i = 0; i < N; i++) {
      float u = (float(i) + 0.5) / float(N), r = sqrt(u), a = float(i) * 2.39996;
      vec3 dir = vec3(cos(a) * r, sqrt(1.0 - u), sin(a) * r);
      E += atmoDome(dir);
    }
    gl_FragColor = vec4(E / float(N) * 3.14159265, 1.0);
  } else if (k == 1) {
    // the horizon ring (light bounced back up by the valley)
    vec3 E = vec3(0.0);
    for (int i = 0; i < 16; i++) { float a = float(i) / 16.0 * 6.2831853; E += atmoDome(vec3(cos(a), 0.06, sin(a))); }
    gl_FragColor = vec4(E / 16.0, 1.0);
  } else if (k == 2) {
    gl_FragColor = vec4(texture2D(tAtmoClouds, atmoCloudUV(vec3(uSunDir.x, max(uSunDir.y, 0.002), uSunDir.z))).a,
                        texture2D(tAtmoClouds, atmoCloudUV(vec3(uMoonDir.x, max(uMoonDir.y, 0.002), uMoonDir.z))).a, 0.0, 1.0);
  } else {
    gl_FragColor = vec4(0.0);
  }
}`;class Q_{constructor(t,e){this.renderer=t;const n="vec3 atmoFogColor0(vec3 d){ return atmoDome(vec3(d.x, 0.015, d.z)) * uFogLight * uFogTint; }";this.u={uSunDisc:{value:60},uMoonPhase:{value:0},uStars:{value:0},uTime:{value:0}},this.material=new Re({side:Xe,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{...un.u,...this.u},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:Z_.replace("void main(){",`${n}
void main(){`)}),this.mesh=new Ut(new Kn(100,64,32),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.mesh.onBeforeRender=(r,o,a)=>this.mesh.position.copy(a.position),e.add(this.mesh),this.probeRT=new qe(4,1,{type:xn,depthBuffer:!1}),this.probe=new ui(new Re({uniforms:{...un.u},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:J_})),this.probeData=new Float32Array(16),this.measured={sky:new Pt(.3,.35,.45),horizon:new Pt(.3,.3,.3),sunT:1,moonT:1,ready:!1},this._busy=!1,this.envScene=new ja;const i=new Ut(new Kn(50,48,24),this.material);i.frustumCulled=!1,this.envScene.add(i),this.pmrem=new Da(t),this.envRT=null}measure(t=!1){if(this._busy)return;const e=this.renderer,n=e.getRenderTarget();e.setRenderTarget(this.probeRT),this.probe.render(e),e.setRenderTarget(n);const i=r=>{this.measured.sky.setRGB(r[0],r[1],r[2]),this.measured.horizon.setRGB(r[4],r[5],r[6]),this.measured.sunT=r[8],this.measured.moonT=r[9],this.measured.ready=!0};if(t||!e.readRenderTargetPixelsAsync){e.readRenderTargetPixels(this.probeRT,0,0,4,1,this.probeData),i(this.probeData);return}this._busy=!0,e.readRenderTargetPixelsAsync(this.probeRT,0,0,4,1,this.probeData).then(r=>{i(r),this._busy=!1},()=>{this._busy=!1})}rebuildEnv(t){const e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,100),t.environment=this.envRT.texture,e&&e.dispose()}}const _r={clair:{label:"Clair",cov:.34,type:.55,base:1.5,top:3.8,dens:1,soft:0,mie:1,fog:1/9e3,falloff:1/160,rain:0,storm:0,wind:2.5,tint:[1,1,1]},nuageux:{label:"Nuageux",cov:.58,type:.75,base:1.3,top:4.4,dens:1.15,soft:.2,mie:1.4,fog:1/6500,falloff:1/150,rain:0,storm:0,wind:4.5,tint:[1,1,1]},couvert:{label:"Couvert",cov:.96,type:.15,base:.9,top:2.5,dens:1.5,soft:.6,mie:2.2,fog:1/2600,falloff:1/140,rain:0,storm:0,wind:5.5,tint:[.98,1,1.02]},pluie:{label:"Pluie",cov:1,type:.22,base:.6,top:2.8,dens:2,soft:.8,mie:3,fog:1/1100,falloff:1/110,rain:1,storm:0,wind:7,tint:[.95,.99,1.04]},orage:{label:"Orage",cov:1,type:1,base:.55,top:7.5,dens:2.6,soft:.4,mie:3,fog:1/900,falloff:1/110,rain:1.6,storm:1,wind:12,tint:[.92,.97,1.06]},brouillard:{label:"Brouillard",cov:.8,type:.08,base:.45,top:1.5,dens:1.2,soft:1,mie:4,fog:1/110,falloff:1/28,rain:0,storm:0,wind:1.2,tint:[1,1,1]}},Co=["clair","nuageux","couvert","pluie","orage","brouillard"],tv=new Set(["fog","falloff","mie"]),qh={low:{cloudW:512,cloudH:128,cloudSteps:36,tiles:2,skyW:192,skyH:96,rain:2500},medium:{cloudW:768,cloudH:192,cloudSteps:48,tiles:3,skyW:256,skyH:128,rain:5e3},high:{cloudW:1024,cloudH:256,cloudSteps:64,tiles:4,skyW:256,skyH:128,rain:9e3}};class ev{constructor(t,e,{quality:n=qh.high,sun:i,hemi:r,hour:o=17.4,weather:a="clair"}={}){this.renderer=t,this.scene=e,this.q=n,this.atmo=new X_(t,{skyW:n.skyW,skyH:n.skyH}),this.clouds=new K_(t,{width:n.cloudW,height:n.cloudH,steps:n.cloudSteps,perFrame:n.tiles}),this.sky=new Q_(t,e),this.sun=i,this.hemi=r,this.hour=o,this.speed=0,this.name=a,this.cur={..._r[a]},this.from={...this.cur},this.to=_r[a],this.blend=1,this.time=0,this.wet=0,this.windOff=new rt,this.dirs={sun:new D,moon:new D},this.exposure=1,this.listeners=[],this.flash=0,this.nextStrike=6,this.strikes=[],this.rain=new nv(e,n.rain),this.bolt=new iv(e),this._envClock=0,this._probeClock=0,this._lastEnvKey="",this.update(0,new D,!0)}set(t){!_r[t]||t===this.name||(this.name=t,this.from={...this.cur},this.to=_r[t],this.blend=0)}next(){const t=Co.indexOf(this.name);return this.set(Co[(t+1)%Co.length]),this.name}on(t){this.listeners.push(t)}_mix(t){const e=t*t*(3-2*t),n=this.from,i=this.to,r=this.cur;for(const o of Object.keys(i))typeof i[o]=="number"?r[o]=tv.has(o)?Math.exp(Math.log(n[o])+(Math.log(i[o])-Math.log(n[o]))*e):n[o]+(i[o]-n[o])*e:Array.isArray(i[o])&&(r[o]=i[o].map((a,l)=>n[o][l]+(a-n[o][l])*e))}update(t,e,n=!1){this.time+=t,this.hour=(this.hour+t*this.speed+24)%24,this.blend<1?(this.blend=Math.min(1,this.blend+t/8),this._mix(this.blend)):n&&this._mix(1);const i=this.cur,r=un.u,{sun:o,moon:a}=q_(this.hour,this.dirs),l=ze.smoothstep(-o.y,.02,.2),c=.014*Math.max(0,a.y+.05)*l;this.atmo.update(o,a,c,i.mie);const h=i.wind;this.windOff.x+=t*h*.001*.9,this.windOff.y+=t*h*.001*.45,r.uWindVec.value.set(.9,.45).multiplyScalar(h);const u=this.clouds.u;u.uCoverage.value=i.cov,u.uType.value=i.type,u.uBase.value=i.base,u.uTop.value=i.top,u.uDensity.value=i.dens,u.uSoft.value=i.soft,u.uTime.value=this.time,u.uWind.value.copy(this.windOff);const d=o.y>-.08?o:a,f=o.y>-.08?1:.014,g=Dc(d,i.base,i.mie);u.uLightDir.value.copy(d),u.uLightCol.value.setRGB(g[0]*f,g[1]*f,g[2]*f).multiplyScalar(ze.smoothstep(d.y,-.08,.02));const _=this.sky.measured,m=r.uSkyScale.value;u.uAmbTop.value.copy(_.sky).multiplyScalar(1.1/(Math.PI*m)),u.uAmbBot.value.copy(_.horizon).multiplyScalar(.55/m),u.uFlash.value=this.flash,n?this.clouds.full():this.clouds.step(),r.uFogDensity.value=i.fog,r.uFogFalloff.value=i.falloff,r.uFogY0.value=0,r.uFogLight.value=1,r.uFogTint.value.setRGB(...i.tint),r.uNight.value=l,r.uFlash.value=this.flash,r.uEnvTime.value=this.time,this.sky.u.uStars.value=l*1.5,this.sky.u.uTime.value=this.time,this._probeClock-=t,(n||this._probeClock<=0)&&(this.sky.measure(n),this._probeClock=.2);const p=m,S=Dc(o,.25,i.mie),M=ze.smoothstep(o.y,-.02,.03),v=ze.lerp(1,_.sunT,.92),T=ze.lerp(1,_.moonT,.9),w=this.sun;o.y>-.02?(w.color.setRGB(S[0],S[1],S[2]),w.intensity=p*M*v,w.userData.dir=o):(w.color.setRGB(.62,.72,1),w.intensity=p*.016*ze.smoothstep(a.y,0,.15)*T,w.userData.dir=a),w.position.copy(e).addScaledVector(w.userData.dir,40),w.target.position.copy(e),this.hemi.color.copy(_.sky).multiplyScalar(1/Math.PI),this.hemi.groundColor.copy(_.horizon).multiplyScalar(.35),this.hemi.intensity=Math.PI;const C=I=>.2126*I.r+.7152*I.g+.0722*I.b,A=(C(w.color)*w.intensity*Math.max(.25,w.userData.dir.y)+C(_.sky))/Math.PI,x=ze.clamp(.42/Math.max(1e-4,A)**.82,.5,9);this.exposure=n?x:this.exposure+(x-this.exposure)*Math.min(1,t*1.5);const y=i.rain;if(this.wet=ze.clamp(this.wet+(y>.1?t/25:-t/90),0,1),n&&(this.wet=y>.1?1:0),r.uWet.value=this.wet,r.uRain.value=y,this.rain.update(t,this.rainCenter||e,y,r.uWindVec.value,this.time),this.flash=Math.max(0,this.flash-t*5.5),i.storm>.5&&(this.nextStrike-=t,this.nextStrike<=0)){this.nextStrike=5+Math.random()*14;const I=Math.random()*Math.PI*2,N=600+Math.random()*2200,B=new D(e.x+Math.cos(I)*N,0,e.z+Math.sin(I)*N);this.bolt.strike(B,i.base*1e3),this.flash=1.4*(1-N/3400)+.2;for(const H of this.listeners)H({type:"lightning",distance:N})}this.bolt.update(t),this._envClock-=t;const P=`${this.hour*4|0}|${this.name}|${this.blend<1?this.blend*6|0:"x"}`;(n||this._envClock<=0&&P!==this._lastEnvKey)&&(this.sky.rebuildEnv(this.scene),this._lastEnvKey=P,this._envClock=.5)}}class nv{constructor(t,e){const n=new zh;n.setAttribute("position",new $t([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new Float32Array(e*4);for(let o=0;o<e;o++)i[o*4]=Math.random(),i[o*4+1]=Math.random(),i[o*4+2]=Math.random(),i[o*4+3]=Math.random();n.setAttribute("aSeed",new Is(i,4)),n.instanceCount=e,this.u={uTime:{value:0},uCenter:{value:new D},uWind:{value:new rt},uAmount:{value:0}};const r=new Re({uniforms:{...$a.clone(ft.fog),...un.u,...this.u},transparent:!0,depthWrite:!1,fog:!0,vertexShader:`
        attribute vec4 aSeed; uniform float uTime, uAmount; uniform vec3 uCenter; uniform vec2 uWind;
        varying float vA; varying float vU;
        #include <fog_pars_vertex>
        void main(){
          const float B = 22.0, H = 16.0;
          float speed = 8.0 + aSeed.w * 3.0;
          vec3 base = vec3(aSeed.x * B, aSeed.y * H, aSeed.z * B);
          vec3 vel = vec3(uWind.x * 0.6, -speed, uWind.y * 0.6);
          vec3 p = base + vel * uTime;
          p = mod(p - (uCenter - vec3(B, H, B) * 0.5), vec3(B, H, B)) + uCenter - vec3(B, H, B) * 0.5;
          vec3 dir = normalize(vel);
          vec3 side = normalize(cross(dir, normalize(cameraPosition - p)));
          float len = 0.38 + aSeed.w * 0.2;
          vec3 w = p + side * position.x * 0.012 + dir * position.y * len;
          vA = step(aSeed.x * 0.999, uAmount * 0.62) * (1.0 - smoothstep(6.0, 11.0, length(p.xz - uCenter.xz)));
          vU = position.x;
          vec4 mvPosition = viewMatrix * vec4(w, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        varying float vA; varying float vU;
        #include <fog_pars_fragment>
        void main(){
          if (vA < 0.01) discard;
          vec3 c = atmoDome(vec3(0.0, 1.0, 0.0)) * 0.9 + uFlash * 0.8;
          gl_FragColor = vec4(c, vA * 0.32 * (1.0 - abs(vU) * 1.6));
          #include <fog_fragment>
        }`});this.mesh=new Ut(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh)}update(t,e,n,i,r){this.u.uTime.value=r,this.u.uCenter.value.set(e.x,e.y+5,e.z),this.u.uWind.value.copy(i),this.u.uAmount.value=n,this.mesh.visible=n>.01}}class iv{constructor(t){this.max=600;const e=new Me;e.setAttribute("position",new $t(new Float32Array(this.max*6*3),3)),this.mat=new xi({color:new Pt(3,3.4,5),transparent:!0,opacity:0,blending:zo,depthWrite:!1,side:Ne,fog:!1}),this.mesh=new Ut(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh),this.life=0}strike(t,e){const n=[],i=(r,o,a,l)=>{if(a===0){n.push([r,o,l]);return}const c=r.clone().lerp(o,.5),h=r.distanceTo(o);if(c.x+=(Math.random()-.5)*h*.35,c.z+=(Math.random()-.5)*h*.35,c.y+=(Math.random()-.5)*h*.1,i(r,c,a-1,l),i(c,o,a-1,l),Math.random()<.09&&a>2){const u=c.clone().add(new D((Math.random()-.5)*h,-h*.6,(Math.random()-.5)*h));i(c,u,a-2,l*.5)}};i(new D(t.x,e,t.z),new D(t.x+(Math.random()-.5)*200,0,t.z+(Math.random()-.5)*200),7,4+Math.random()*3),this.segs=n.slice(0,this.max),this.life=.45,this.mesh.visible=!0}update(t,e){if(this.life<=0){this.mesh.visible=!1;return}this.life-=t;const n=this.life>.3?1:this.life>.2?.25:this.life>.12?.9:.3;this.mat.opacity=Math.max(0,n);const i=this.mesh.geometry.attributes.position,r=this.camPos||new D,o=new D,a=new D,l=new D;let c=0;for(const[h,u,d]of this.segs){a.subVectors(u,h),l.subVectors(h,r),o.crossVectors(a,l).normalize().multiplyScalar(d);const f=[h.clone().add(o),h.clone().sub(o),u.clone().add(o),u.clone().sub(o)];for(const g of[0,1,2,1,3,2])i.setXYZ(c++,f[g].x,f[g].y,f[g].z)}for(;c<i.count;c++)i.setXYZ(c,0,0,0);i.needsUpdate=!0}}const di={cedar:0,fir:1,pine:2,maple:3,beech:4,fern:5,sasa:6},qi={cedar:0,pine:1,smooth:2};function $h(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}const cn=(s,t,e,n=1)=>`hsla(${s},${t}%,${e}%,${n})`;function Lc(s,t,e,{hue:n,sat:i,light:r,len:o,density:a,flat:l}){const c=[],h=(f,g,_,m,p)=>{const S=[];let M=_,v=f,T=g;for(let w=0;w<=12;w++)S.push([v,T]),M+=(e()-.5)*.08+(l?0:.012),v+=Math.cos(M)*m/12,T+=Math.sin(M)*m/12;if(c.push({pts:S,depth:p,L:m}),p<2)for(let w=2;w<11;w+=1+(e()*2|0)){const[C,A]=S[w],x=w%2?1:-1,y=_+x*(.75+e()*.35);h(C,A,y,m*(.48-w*.022)*(.8+e()*.4),p+1)}};h(t*.5,t*.97,-Math.PI/2+(e()-.5)*.2,t*.9,0),s.lineCap="round",s.lineJoin="round";for(const f of c)s.strokeStyle=cn(n,i,r*.7),s.lineWidth=o*(f.depth===2?1.5:1.9)*(l?1.1:1.3),s.beginPath(),f.pts.forEach(([g,_],m)=>m?s.lineTo(g,_):s.moveTo(g,_)),s.stroke();for(const f of c)s.strokeStyle=cn(n-50,30,22),s.lineWidth=f.depth===0?5:f.depth===1?2.6:1.4,s.beginPath(),f.pts.forEach(([g,_],m)=>m?s.lineTo(g,_):s.moveTo(g,_)),s.stroke();const u=5,d=Array.from({length:u},()=>new Path2D);for(const f of c){const g=Math.round(f.L/t*a*(f.depth===2?1.4:1));for(let _=0;_<g;_++){const m=_/g,p=Math.min(11,Math.floor(m*12)),S=m*12-p,[M,v]=f.pts[p],[T,w]=f.pts[p+1],C=M+(T-M)*S,A=v+(w-v)*S,x=Math.atan2(w-v,T-M);for(const y of l?[-1,1]:[-1,1,0]){const P=x+y*(l?1.25:.65)+(e()-.5)*.35,I=o*(.7+e()*.5)*(1-m*.35),N=d[Math.min(u-1,Math.floor(e()*u*(.4+.6*m)))];N.moveTo(C,A),N.lineTo(C+Math.cos(P)*I,A+Math.sin(P)*I)}}}for(let f=0;f<u;f++)s.strokeStyle=cn(n+f*3,i,r+f*5),s.lineWidth=l?3.2:2.8,s.stroke(d[f])}function sv(s,t,e){for(let n=0;n<9;n++){const i=t*(.2+e()*.6),r=t*(.2+e()*.6),o=-Math.PI/2+(e()-.5)*1.6;s.strokeStyle=cn(25,35,25),s.lineWidth=4,s.beginPath(),s.moveTo(t*.5,t*.98),s.quadraticCurveTo(t*.5,(t+r)/2,i,r+20),s.stroke();for(let a=0;a<4;a++){const l=new Path2D;s.strokeStyle=cn(95+a*4,34,18+a*7),s.lineWidth=2.6;for(let c=0;c<120;c++){const h=o+(e()-.5)*2.8,u=t*(.1+e()*.12);l.moveTo(i,r),l.quadraticCurveTo(i+Math.cos(h)*u*.5,r+Math.sin(h)*u*.5-6,i+Math.cos(h)*u,r+Math.sin(h)*u)}s.stroke(l)}}}function rv(s,t,e,n,i,r,o,a){if(s.save(),s.translate(t,e),s.rotate(n),s.scale(i,i),s.beginPath(),r==="maple")for(let c=0;c<=14;c++){const h=-Math.PI/2+(c/14-.5)*Math.PI*1.75,u=c%2?.32:c===7?1:.78+.18*Math.cos(h+Math.PI/2),d=Math.cos(h)*u,f=Math.sin(h)*u;c?s.lineTo(d,f):s.moveTo(d,f)}else r==="beech"?(s.moveTo(0,.05),s.bezierCurveTo(.42,-.15,.35,-.75,0,-1),s.bezierCurveTo(-.35,-.75,-.42,-.15,0,.05)):(s.moveTo(0,0),s.bezierCurveTo(.16,-.25,.14,-.8,0,-1.3),s.bezierCurveTo(-.14,-.8,-.16,-.25,0,0));if(s.closePath(),s.fillStyle=o,s.fill(),s.strokeStyle=a,s.lineWidth=.035,s.beginPath(),s.moveTo(0,0),s.lineTo(0,r==="sasa"?-1.2:-.9),s.stroke(),r==="maple")for(const l of[-1.1,-.5,.5,1.1])s.beginPath(),s.moveTo(0,0),s.lineTo(Math.sin(l)*.7,-Math.cos(l)*.7),s.stroke();s.restore()}function Po(s,t,e,n){const i=n==="maple"?34:n==="beech"?44:22;s.strokeStyle=n==="sasa"?cn(70,35,30):cn(20,25,24),s.lineWidth=3;const r=[];for(let o=0;o<(n==="sasa"?5:6);o++){const a=-Math.PI/2+(e()-.5)*1.9,l=t*(.32+e()*.16),c=t*.5+Math.cos(a)*l,h=t*.96+Math.sin(a)*l;s.beginPath(),s.moveTo(t*.5,t*.98),s.quadraticCurveTo(t*.5+Math.cos(a)*l*.3,t*.8,c,h),s.stroke(),r.push([c,h,a])}for(let o=0;o<i;o++){const[a,l,c]=r[o%r.length],h=e(),u=t*.5+(a-t*.5)*(.35+.65*h)+(e()-.5)*t*.12,d=t*.96+(l-t*.96)*(.35+.65*h)+(e()-.5)*t*.1,f=o/i;let g;if(n==="maple"){const m=[2,8,14,22,30][e()*5|0];g=cn(m,70+e()*15,30+f*18+e()*6)}else n==="beech"?g=cn(78+e()*18,45+e()*15,24+f*16+e()*5):g=cn(85+e()*15,38,26+f*14+e()*5);const _=t*(n==="maple"?.075:n==="beech"?.07:.15)*(.75+e()*.5);rv(s,u,d,c+Math.PI/2+(e()-.5)*1.2,_,n,g,"rgba(0,0,0,0.25)")}}function ov(s,t,e){for(let n=0;n<3;n++){const i=-Math.PI/2+(n-1)*.5+(e()-.5)*.2,r=t*(.78-Math.abs(n-1)*.12);let o=t*.5,a=t*.98,l=i;const c=[];for(let h=0;h<=24;h++)c.push([o,a,l]),l+=.018*(n-1||.6),o+=Math.cos(l)*r/24,a+=Math.sin(l)*r/24;s.strokeStyle=cn(80,35,24),s.lineWidth=2.5,s.beginPath(),c.forEach(([h,u],d)=>d?s.lineTo(h,u):s.moveTo(h,u)),s.stroke();for(let h=2;h<24;h++){const[u,d,f]=c[h],g=t*.16*Math.sin(h/24*Math.PI)*(1-h/30);for(const _ of[-1,1]){const m=f+_*1.15;s.fillStyle=cn(92+e()*10,42,24+e()*14),s.beginPath(),s.moveTo(u,d);for(let p=0;p<=6;p++){const S=p/6,M=Math.sin(S*Math.PI)*g*.22*(p%2?.7:1);s.lineTo(u+Math.cos(m)*g*S+Math.cos(m+1.57)*M,d+Math.sin(m)*g*S+Math.sin(m+1.57)*M)}for(let p=6;p>=0;p--){const S=p/6,M=Math.sin(S*Math.PI)*g*.22;s.lineTo(u+Math.cos(m)*g*S-Math.cos(m+1.57)*M,d+Math.sin(m)*g*S-Math.sin(m+1.57)*M)}s.fill()}}}}function av(s,t){const e=s.data,n=t*t,i=new Float32Array(n*3),r=new Float32Array(n);for(let a=0;a<n;a++){const l=e[a*4+3]/255;r[a]=l>.5?1:0,i[a*3]=e[a*4]*r[a],i[a*3+1]=e[a*4+1]*r[a],i[a*3+2]=e[a*4+2]*r[a]}const o=[{s:t,c:i,w:r}];for(;o[o.length-1].s>1;){const{s:a,c:l,w:c}=o[o.length-1],h=a>>1,u=new Float32Array(h*h*3),d=new Float32Array(h*h);for(let f=0;f<h;f++)for(let g=0;g<h;g++){let _=0,m=0,p=0,S=0;for(const[v,T]of[[0,0],[1,0],[0,1],[1,1]]){const w=(f*2+T)*a+g*2+v;_+=c[w],m+=l[w*3],p+=l[w*3+1],S+=l[w*3+2]}const M=f*h+g;d[M]=_,u[M*3]=m,u[M*3+1]=p,u[M*3+2]=S}o.push({s:h,c:u,w:d})}{const a=o[o.length-1];a.w[0]>0&&(a.c[0]/=a.w[0],a.c[1]/=a.w[0],a.c[2]/=a.w[0])}for(let a=o.length-2;a>=0;a--){const{s:l,c,w:h}=o[a],u=o[a+1];for(let d=0;d<l;d++)for(let f=0;f<l;f++){const g=d*l+f;if(h[g]>0){c[g*3]/=h[g],c[g*3+1]/=h[g],c[g*3+2]/=h[g],h[g]=1;continue}const _=(d>>1)*u.s+(f>>1);c[g*3]=u.c[_*3],c[g*3+1]=u.c[_*3+1],c[g*3+2]=u.c[_*3+2],h[g]=1}}for(let a=0;a<n;a++)e[a*4+3]<128&&(e[a*4]=i[a*3],e[a*4+1]=i[a*3+1],e[a*4+2]=i[a*3+2])}function lv(s=512){const t=[(o,a)=>Lc(o,s,a,{hue:100,sat:38,light:14,len:s*.04,density:220,flat:!1}),(o,a)=>Lc(o,s,a,{hue:120,sat:30,light:13,len:s*.055,density:190,flat:!0}),(o,a)=>sv(o,s,a),(o,a)=>Po(o,s,a,"maple"),(o,a)=>Po(o,s,a,"beech"),(o,a)=>ov(o,s,a),(o,a)=>Po(o,s,a,"sasa")],e=new Uint8Array(s*s*4*t.length),n=document.createElement("canvas");n.width=n.height=s;const i=n.getContext("2d",{willReadFrequently:!0});t.forEach((o,a)=>{i.clearRect(0,0,s,s),o(i,$h(101+a*17));const l=i.getImageData(0,0,s,s);av(l,s),e.set(l.data,a*s*s*4)});const r=new Ir(e,s,s,t.length);return r.colorSpace=Ue,r.generateMipmaps=!0,r.minFilter=bn,r.magFilter=ye,r.wrapS=r.wrapT=vn,r.anisotropy=4,r.needsUpdate=!0,r}function cv(s=256,t=512){const e=new Uint8Array(s*t*4*3),n=$h(7),i=64,r=new Float32Array(i*i);for(let c=0;c<i*i;c++)r[c]=n();const o=(c,h,u,d)=>{const f=Math.floor(c),g=Math.floor(h),_=c-f,m=h-g,p=_*_*(3-2*_),S=m*m*(3-2*m),M=(A,x)=>r[(x%d+d)%d%i*i+(A%u+u)%u%i],v=M(f,g),T=M(f+1,g),w=M(f,g+1),C=M(f+1,g+1);return v+(T-v)*p+(w-v)*S+(v-T-w+C)*p*S},a=[(c,h)=>{const u=o(c*24,h*3,24,3)*.6+o(c*64,h*6,64,6)*.4,d=Math.pow(u,1.4);return[[.36+d*.2,.2+d*.12,.13+d*.08],d]},(c,h)=>{const u=c*6,d=h*5+o(c*6,h*5,6,5)*.8,f=Math.floor(u),g=Math.floor(d+f%2*.5),_=u-f,m=d+f%2*.5-g,p=Math.min(_,1-_,m*.6,(1-m)*.6),S=Math.min(1,p*9),M=o(c*40,h*40,40,40),v=S*(.6+.4*M);return[[.2+v*.36,.13+v*.2,.1+v*.12],v]},(c,h)=>{const u=o(c*8,h*8,8,8)*.6+o(c*32,h*16,32,16)*.4,d=o(c*48,h*90,48,90)>.86?.15:0,f=.5+u*.3-d;return[[.33+u*.12-d,.32+u*.11-d,.29+u*.1-d],f]}];a.forEach((c,h)=>{for(let u=0;u<t;u++)for(let d=0;d<s;d++){const[f,g]=c(d/s,u/t),_=(h*s*t+u*s+d)*4;e[_]=Math.min(255,f[0]*255),e[_+1]=Math.min(255,f[1]*255),e[_+2]=Math.min(255,f[2]*255),e[_+3]=Math.max(0,Math.min(255,g*255))}});const l=new Ir(e,s,t,a.length);return l.colorSpace=Ue,l.wrapS=l.wrapT=an,l.generateMipmaps=!0,l.minFilter=bn,l.magFilter=ye,l.anisotropy=4,l.needsUpdate=!0,l}function kr(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}const hv=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},ne=(s=0,t=0,e=0)=>new D(s,t,e);class cl{constructor(){this.p=[],this.n=[],this.uv=[],this.a=[],this.b=[],this.idx=[]}get count(){return this.p.length/3}vert(t,e,n,i,r,o){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,i),this.a.push(...r),this.b.push(...o),this.count-1}geometry(){const t=new Me;return t.setAttribute("position",new $t(this.p,3)),t.setAttribute("normal",new $t(this.n,3)),t.setAttribute("uv",new $t(this.uv,2)),t.setAttribute("aInfo",new $t(this.a,4)),t.setAttribute("aWind",new $t(this.b,4)),t.setIndex(this.idx),t}}function Ia(s,t,e,n,i,r,o,a){let l=t[1].clone().sub(t[0]).normalize(),c=Math.abs(l.y)<.9?ne(0,1,0).cross(l).normalize():ne(1,0,0).cross(l).normalize();const h=s.count;let u=0;const d=Math.max(1,Math.round(2*Math.PI*e[0]/.45));for(let f=0;f<t.length;f++){if(f>0){const _=(f<t.length-1?t[f+1].clone().sub(t[f-1]):t[f].clone().sub(t[f-1])).normalize(),m=l.clone().cross(_),p=m.length();p>1e-6&&c.applyAxisAngle(m.normalize(),Math.asin(Math.min(1,p))),l=_,u+=t[f].distanceTo(t[f-1])}const g=l.clone().cross(c).normalize();for(let _=0;_<=n;_++){const m=_/n*Math.PI*2,p=Math.cos(m),S=Math.sin(m),M=c.clone().multiplyScalar(p).addScaledVector(g,S),v=t[f].clone().addScaledVector(M,e[f]);s.vert(v,M,_/n*d,u/1.2,[-1-i,1,0,0],[a,r[f],0,t[f].y/o])}}for(let f=0;f<t.length-1;f++)for(let g=0;g<n;g++){const _=h+f*(n+1)+g,m=_+n+1;s.idx.push(_,m,_+1,_+1,m,m+1)}}function Cr(s,t,e,n,i,r,o,a,l,c,h,u,d){const f=e.clone().normalize(),g=f.clone().cross(n).normalize();g.lengthSq()<1e-6&&g.set(1,0,0);const _=g.clone().cross(f).normalize(),m=[[-.5,0],[.5,0],[.5,1],[-.5,1]],p=s.count;for(const[S,M]of m){const v=t.clone().addScaledVector(g,S*i).addScaledVector(f,M*r),T=v.clone().sub(a.c);T.y*=a.ry>0?a.rx/a.ry:1;const w=_.clone().multiplyScalar(.25).addScaledVector(T.normalize(),.9).normalize();s.vert(v,w,S+.5,1-M,[o,l,1,d],[h,c,.6+M*.4,v.y/u])}s.idx.push(p,p+1,p+2,p,p+2,p+3)}function Yh(s,t){const e=s.clone().sub(t.c);return e.x/=t.rx,e.z/=t.rx,e.y/=t.ry,ze.clamp(.3+.75*e.length()**1.6,.3,1)*(.75+.25*hv(t.c.y-t.ry,t.c.y+t.ry,s.y))}function Ic(s,t,e){const n=kr(s),i=new cl,r=t==="fir",o=r?15+n()*6:19+n()*7,a=o*(r?.021:.019),l=o*(r?.14:.3),c=o*(r?.27:.17),h=n()*6.28,u=ne((n()-.5)*.4,0,(n()-.5)*.4),d=[],f=[],g=[];for(let S=0;S<=8;S++){const M=S/8;d.push(ne(u.x*M*M,o*M,u.z*M*M)),f.push(a*(1-M*.92)*(S===0?1.35:1)),g.push(M*M*.35)}Ia(i,d,f,e?6:9,r?qi.smooth:qi.cedar,g,o,h);const _={c:ne(0,(l+o)/2,0),rx:c*.8,ry:(o-l)/2},m=r?di.fir:di.cedar,p=Math.round((r?70:90)*(e?.5:1));for(let S=0;S<p;S++){const M=S/p,v=l+(o*.97-l)*M,T=r?Math.floor(S/5)*.7+S%5*(Math.PI*2/5)+n()*.3:S*2.39996+n()*.2,w=c*Math.pow(1-M,.85)*(.75+n()*.4)+.3,C=ze.lerp(r?-.12:-.3,.55,M)+(n()-.5)*.15,A=ne(Math.cos(T)*Math.cos(C),Math.sin(C),Math.sin(T)*Math.cos(C)),x=ne(u.x*(v/o)**2,v,u.z*(v/o)**2),y=r?.15:.28,P=[x,x.clone().addScaledVector(A,w*.5).add(ne(0,-y*w*.25,0)),x.clone().addScaledVector(A,w).add(ne(0,-y*w,0))],I=(v/o)**2*.35;(!e||w>1.6)&&Ia(i,P,[a*.28*(1-M*.6),a*.14,.015],e?3:4,r?qi.smooth:qi.cedar,[I,I+.3,I+.6],o,h);const N=Math.max(1,Math.round(w/(e?1.2:.7)));for(let B=0;B<N;B++){const H=(B+.5)/N,q=P[0].clone().lerp(P[1],Math.min(1,H*2)).lerp(P[2],Math.max(0,H*2-1)),et=A.clone().add(ne((n()-.5)*.5,-y*.6+(n()-.5)*.3,(n()-.5)*.5)),G=ne((n()-.5)*.4,1,(n()-.5)*.4).normalize(),ht=(r?1.9:1.6)*(.8+n()*.45)*(1-M*.4)*(e?1.45:1);q.addScaledVector(et,-ht*.25);const pt=e?[-.75,.75]:[-.95,0,.95];for(const vt of pt){const Nt=G.clone().applyAxisAngle(et.clone().normalize(),vt+(n()-.5)*.3);Cr(i,q,et,Nt,ht*(r?.8:.85),ht,m,_,Yh(q,_)*(vt===0?1:.88),I+.4+H*.5,h+B+vt,o,n()*.12-.06)}}}for(let S=0;S<4;S++){const M=S*1.57+n();Cr(i,ne(u.x,o*.9,u.z),ne(Math.cos(M)*.25,1,Math.sin(M)*.25),ne(Math.cos(M+1.57),0,Math.sin(M+1.57)),.9,o*.12,m,_,1,.5,h,o,0)}return{geometry:i.geometry(),H:o,R:_.rx+.4,trunk:a*1.3}}function Do(s,t,e){const n=kr(s),i=new cl,r=t==="pine",o=t==="maple",a=r?14+n()*6:o?6+n()*3:12+n()*5,l=a*(r?.022:o?.03:.028),c=r?qi.pine:qi.smooth,h=r?di.pine:o?di.maple:di.beech,u=n()*6.28,d={c:ne(0,a*(r?.82:.62),0),rx:a*(r?.3:o?.55:.36),ry:a*(r?.16:o?.3:.36)},f=[],g=(m,p,S,M,v,T)=>{const w=[m],C=[M],A=[T];let x=m.clone(),y=p.clone();const P=v===0?7:4;for(let B=1;B<=P;B++)y.add(ne((n()-.5)*.35,(r&&v===0?.05:.08)*(1-v*.3),(n()-.5)*.35)).normalize(),r&&v===0&&(y.x+=Math.sin(B*.9+s)*.12),x=x.clone().addScaledVector(y,S/P),w.push(x),C.push(M*(1-B/P*.7)),A.push(T+(x.y/a)**2*.3+B/P*.25*v);if(Ia(i,w,C,e?v?3:6:v?5:9,c,A,a,u),v>=(e?2:3)||S<.8){f.push([x,y,A[A.length-1]]);return}const N=v===0?r?5:4:3;for(let B=0;B<N;B++){const H=Math.floor(P*(r&&v===0?.6+.4*B/N:.35+.6*(B+n())/N)),q=B*2.39996+n(),et=ne(Math.cos(q),0,Math.sin(q)),G=y.clone().multiplyScalar(r?.35:.55).addScaledVector(et,r?.9:.75).add(ne(0,r?.15:.35,0)).normalize();g(w[Math.min(H,P)],G,S*(r?.55:.6)*(.8+n()*.4),C[Math.min(H,P)]*.6,v+1,A[Math.min(H,P)])}v>0&&f.push([x,y,A[A.length-1]])};if(o&&n()<.7)for(let m=0;m<2+(n()<.4?1:0);m++){const p=m*2.2+n();g(ne(),ne(Math.cos(p)*.35,1,Math.sin(p)*.35).normalize(),a*.55,l*.75,0,0)}else g(ne(),ne((n()-.5)*(r?.3:.1),1,(n()-.5)*(r?.3:.1)).normalize(),a*(r?.78:.6),l,0,0);const _=Math.round((r?12:o?9:10)*(e?.45:1));for(const[m,p,S]of f)for(let M=0;M<_;M++){const v=ne((n()-.5)*2,(n()-.5)*(r?.6:1.6),(n()-.5)*2).multiplyScalar(r?1.1:.9),T=m.clone().add(v),w=T.clone().sub(d.c),C=Math.hypot(w.x/d.rx,w.y/d.ry,w.z/d.rx);C>1.05&&T.copy(d.c).add(w.multiplyScalar(1.05/C));const A=r?ne((n()-.5)*.6,1,(n()-.5)*.6):p.clone().add(ne((n()-.5)*1.4,.4+n()*.5,(n()-.5)*1.4)),x=ne(n()-.5,r?2:.6+n(),n()-.5).normalize(),y=(r?1.3:o?1.25:1.45)*(.8+n()*.4)*(e?1.5:1);T.addScaledVector(A.clone().normalize(),-y*.35),Cr(i,T,A,x,y,y,h,d,Yh(T,d),S+.5,u+M,a,n()*.16-.08)}return{geometry:i.geometry(),H:a,R:d.rx+.8,trunk:l*1.2}}function Lo(s,t){const e=kr(s),n=new cl,i=t==="fern",r=i?9:12,o={c:ne(0,.2,0),rx:1,ry:.6};for(let a=0;a<r;a++){const l=a/r*Math.PI*2+e()*.4,c=ne(Math.cos(l),0,Math.sin(l)),h=c.clone().multiplyScalar(i?.9:.4).add(ne(0,i?.55+e()*.3:1,0)),u=ne(0,1,0).addScaledVector(c,i?-.3:.8).normalize(),d=i?.8+e()*.35:.7+e()*.3;Cr(n,c.clone().multiplyScalar(.05),h,u,d*(i?.6:.8),d,i?di.fern:di.sasa,o,.55+e()*.35,.35,e()*6,1,e()*.1)}return{geometry:n.geometry(),H:1,R:.8,trunk:0}}const uv=`
  // wind: the whole tree sways (∝ height²), branches lag, leaves flutter; phase per instance from its position
  {
    #ifdef USE_INSTANCING
      vec3 ip = instanceMatrix[3].xyz; mat3 im = mat3(instanceMatrix);
    #else
      vec3 ip = vec3(0.0); mat3 im = mat3(1.0);
    #endif
    float strength = length(uWindVec);
    vec3 wdir = strength > 0.01 ? vec3(uWindVec.x, 0.0, uWindVec.y) / strength : vec3(1.0, 0.0, 0.0);
    vec3 wo = transpose(im) * wdir; wo /= max(dot(wo, wo), 1e-4);   // world direction in the tree's own axes
    float k = clamp(strength / 12.0, 0.0, 1.2);
    float ph = aWind.x + dot(ip.xz, vec2(0.071, 0.053));
    float t = uEnvTime;
    float gust = 0.55 + 0.45 * sin(t * 0.37 + ip.x * 0.013) * sin(t * 0.23 + ip.z * 0.011);
    float sway = (sin(t * 1.1 + ph) * 0.35 + 0.65) * gust;
    transformed += wo * aWind.y * sway * k * 0.9;
    transformed.y -= aWind.y * aWind.y * sway * k * 0.25;
    transformed += normal * aWind.z * sin(t * (6.0 + 3.0 * k) + ph * 7.0 + position.y * 2.0) * 0.045 * k;
  }`;function jh(s,t,e,n){Xh(s),s.uniforms.tLeaves={value:t},s.uniforms.tBark={value:e},s.uniforms.uSunView=Pr.uSunView,s.uniforms.uSunCol=Pr.uSunCol,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 aInfo; attribute vec4 aWind;
      uniform vec2 uWindVec; uniform float uEnvTime;
      varying vec4 vInfo; varying vec2 vUv2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vInfo = aInfo; vUv2 = uv;
      ${uv}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
    precision highp sampler2DArray;
    uniform sampler2DArray tLeaves, tBark; uniform vec3 uSunView, uSunCol;
    varying vec4 vInfo; varying vec2 vUv2;
    float leafAlpha(){
      if (vInfo.x < -0.5) return 1.0;
      float a = texture(tLeaves, vec3(vUv2, vInfo.x)).a;
      return a;
    }`)}const Pr={uSunView:{value:new D(0,1,0)},uSunCol:{value:new Pt(1,1,1)}};function dv(s,t){const e=new Ee({roughness:.85,metalness:0,side:Ne,alphaToCoverage:!0});return e.onBeforeCompile=n=>{jh(n,s,t),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
        float isLeaf = step(-0.5, vInfo.x);
        vec4 tex;
        if (isLeaf > 0.5) {
          tex = texture(tLeaves, vec3(vUv2, vInfo.x));
          // crisp, coverage-preserving alpha at every distance (alpha to coverage under MSAA)
          tex.a = clamp((tex.a - 0.42) / max(fwidth(tex.a), 1e-4) + 0.5, 0.0, 1.0);
          if (tex.a < 0.02) discard;
          tex.rgb *= 1.0 + vInfo.w * vec3(1.6, 0.6, -0.8);   // a little hue drift per card
          tex.rgb *= mix(0.32, 1.0, vInfo.y);                 // darker inside the crown
        } else {
          tex = texture(tBark, vec3(vUv2, -1.0 - vInfo.x));
          tex.a = 1.0;
        }
        diffuseColor *= tex;`).replace("#include <normal_fragment_begin>",`
        float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
        vec3 normal = normalize(vNormal);
        if (vInfo.x < -0.5) normal *= faceDirection;   // bark: as usual; leaves keep their crown normal on both sides
        vec3 nonPerturbedNormal = normal;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        // leaves are matt and scatter light: little mirror-like sheen (it whitened the crowns against the light)
        if (vInfo.x > -0.5) { reflectedLight.directSpecular *= 0.2; reflectedLight.indirectSpecular *= 0.15; }`).replace("#include <opaque_fragment>",`
        // light through the leaves when the sun is behind them
        if (vInfo.x > -0.5) {
          float back = pow(clamp(dot(normalize(vViewPosition), uSunView), 0.0, 1.0), 3.0);
          outgoingLight += diffuseColor.rgb * uSunCol * back * (0.25 + 0.75 * vInfo.y) * 0.55;
        }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"forest-tree",e}function fv(s,t){const e=new Nh({depthPacking:hh,side:Ne});return e.onBeforeCompile=n=>{jh(n,s,t),n.fragmentShader=n.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      if (leafAlpha() < 0.5) discard;`)},e.customProgramCacheKey=()=>"forest-depth",e}const pv=`
  attribute vec4 aInfo; varying vec4 vInfo; varying vec2 vUv2; varying vec3 vN;
  void main(){ vInfo = aInfo; vUv2 = uv; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,mv=`
  precision highp sampler2DArray;
  uniform sampler2DArray tLeaves, tBark;
  in vec4 vInfo; in vec2 vUv2; in vec3 vN;
  layout(location = 0) out vec4 gColor;
  layout(location = 1) out vec4 gNormal;
  void main(){
    vec4 tex;
    if (vInfo.x > -0.5) {
      tex = texture(tLeaves, vec3(vUv2, vInfo.x));
      if (tex.a < 0.5) discard;
      tex.rgb *= (1.0 + vInfo.w * vec3(1.6, 0.6, -0.8)) * mix(0.32, 1.0, vInfo.y);
    } else tex = texture(tBark, vec3(vUv2, -1.0 - vInfo.x));
    vec3 n = normalize(vN); if (vInfo.x < -0.5 && !gl_FrontFacing) n = -n;
    gColor = vec4(tex.rgb, 1.0);
    gNormal = vec4(n * 0.5 + 0.5, vInfo.x > -0.5 ? 1.0 : 0.0);
  }`,gv=`
  attribute vec4 aPos;      // x, y, z, scale
  attribute vec4 aData;     // yaw, variant, tint, fade
  uniform vec4 uVar[16];    // per variant: half width, height, row, 0
  uniform vec4 uStrip[128]; // per variant, 8 bands fitted to the tree: x0, x1, y0, y1 in the cell (0..1)
  uniform float uFrames;
  varying vec2 vUvA, vUvB; varying float vMix, vTint, vYaw; varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main(){
    vec4 V = uVar[int(aData.y + 0.5)];
    vec3 base = aPos.xyz; float s = aPos.w;
    vec3 toCam = cameraPosition - base; vec2 tc = normalize(toCam.xz + 1e-5);
    vec3 right = vec3(tc.y, 0.0, -tc.x);
    // position: x, y = corner of the band (0/1), z = band; the band hugs the tree's outline in every photograph
    vec4 S = uStrip[int(aData.y + 0.5) * 8 + int(position.z + 0.5)];
    vec2 cell = vec2(mix(S.x, S.y, position.x), mix(S.z, S.w, position.y));
    vec3 w = base + right * (cell.x * 2.0 - 1.0) * V.x * s + vec3(0.0, cell.y * V.y * s, 0.0);
    // which photographs: the view azimuth in the tree's own frame
    float az = atan(tc.x, tc.y) - aData.x;
    float f = fract(az / 6.2831853) * uFrames, f0 = floor(f);
    vMix = f - f0;
    float c0 = mod(f0, uFrames), c1 = mod(f0 + 1.0, uFrames);
    vUvA = vec2((c0 + cell.x) / uFrames, V.z + cell.y * V.w);
    vUvB = vec2((c1 + cell.x) / uFrames, V.z + cell.y * V.w);
    vTint = aData.z; vYaw = aData.x; vWorld = w;
    vec4 mvPosition = viewMatrix * vec4(w, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`,_v=`
  uniform sampler2D tColor, tNormal; uniform vec3 uSunW, uSunCol, uSkyUp, uSkyDown;
  varying vec2 vUvA, vUvB; varying float vMix, vTint, vYaw; varying vec3 vWorld;
  #include <fog_pars_fragment>
  void main(){
    vec4 ca = texture2D(tColor, vUvA), cb = texture2D(tColor, vUvB);
    vec4 na = texture2D(tNormal, vUvA), nb = texture2D(tNormal, vUvB);
    float a = mix(ca.a, cb.a, vMix);
    a = clamp((a - 0.5) / max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    vec3 col = mix(ca.rgb, cb.rgb, vMix) * (1.0 + vTint * vec3(1.2, 0.5, -0.6));
    vec3 n = normalize(mix(na.rgb, nb.rgb, vMix) * 2.0 - 1.0);
    float cy = cos(vYaw), sy = sin(vYaw); n = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z);
    float leaf = mix(na.a, nb.a, vMix);
    float ndl = dot(n, uSunW);
    float diff = leaf > 0.5 ? clamp(ndl * 0.6 + 0.4, 0.0, 1.0) : max(ndl, 0.0);
    vec3 V = normalize(cameraPosition - vWorld);
    float back = pow(clamp(dot(-V, uSunW), 0.0, 1.0), 3.0) * leaf * 0.55;
    vec3 amb = mix(uSkyDown, uSkyUp, n.y * 0.5 + 0.5);
    vec3 light = uSunCol * (diff * 0.82 + back) / 3.14159 + amb;
    gl_FragColor = vec4(col * light, a);
    #include <fog_fragment>
  }`,vv=[{name:"cedar",make:(s,t)=>Ic(s,"cedar",t),n:3},{name:"fir",make:(s,t)=>Ic(s,"fir",t),n:3},{name:"pine",make:(s,t)=>Do(s,"pine",t),n:3},{name:"maple",make:(s,t)=>Do(s,"maple",t),n:2},{name:"beech",make:(s,t)=>Do(s,"beech",t),n:3}],Kh={low:{near:30,mid:90,far:650,spacingNear:6.5,spacingFar:17,cell:[64,128],under:45,underStep:2.2},medium:{near:40,mid:120,far:1e3,spacingNear:5.8,spacingFar:14,cell:[96,192],under:60,underStep:1.8},high:{near:55,mid:150,far:1400,spacingNear:5.2,spacingFar:12,cell:[128,256],under:75,underStep:1.5}};class xv{constructor(t,e,n,i,r=Kh.high){this.q=r,this.scene=e;const o=lv(512),a=cv();this.mat=dv(o,a),this.depth=fv(o,a),this.variants=[];let l=11;for(const h of vv)for(let u=0;u<h.n;u++,l+=7){const d=h.make(l,0),f=h.make(l,1);this.variants.push({species:h.name,full:d,light:f,H:d.H,R:d.R,trunk:d.trunk})}this.under=[Lo(3,"fern"),Lo(5,"fern"),Lo(9,"sasa")],this._bakeImpostors(t,o,a);const c=(h,u)=>{const d=new Od(h,this.mat,4096);return d.customDepthMaterial=this.depth,d.castShadow=u,d.receiveShadow=!0,d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(Xr),e.add(d),d};for(const h of this.variants)h.imFull=c(h.full.geometry,!0),h.imLight=c(h.light.geometry,!1);this.underMeshes=this.under.map(h=>c(h.geometry,!1)),this.trees=[],this.obstacles=[],this._place(n,i),this._impostorMesh(e),this._last=new D(1e9,0,0),this._m=new le,this._q=new as,this._s=new D,this._p=new D,this._c=new Pt}_place(t,e){const n=kr(2026),i=this.q,r=this.trees,o=i.centre?.x||0,a=i.centre?.z||0,l=(u,d,f,g,_)=>{const m=e.edge(u,d),p=n();return m>.5&&f<60?p<.6?"maple":p<.85?"beech":"cedar":f>210?p<.65?"pine":"fir":f>120?p<.45?"fir":p<.8?"cedar":"pine":g>.3?p<.5?"pine":"cedar":p<.55?"cedar":p<.75?"beech":p<.88?"fir":p<.95?"maple":"pine"},c={};this.variants.forEach((u,d)=>(c[u.species]=c[u.species]||[]).push(d));const h=(u,d,f)=>{for(let g=-d;g<=d;g+=f)for(let _=-d;_<=d;_+=f){const m=o+_+(n()-.5)*f*.9,p=a+g+(n()-.5)*f*.9,S=Math.hypot(m-o,p-a);if(S<u||S>d)continue;const M=e.density(m,p);if(n()>M)continue;const v=e.height(m,p),T=e.slope(m,p);if(T>.62||v>330+(n()-.5)*60)continue;const w=l(m,p,v,T),C=c[w],A=C[n()*C.length|0],x=this.variants[A],y=(.78+n()*.45)*(v>200?.8:1);e.blocked(m,p,x.trunk*y+.6)||(r.push({x:m,y:v-.15,z:p,s:y,yaw:n()*Math.PI*2,v:A,tint:(n()-.5)*.14}),S<175&&this.obstacles.push({x:m,z:p,r:x.trunk*y+.15}))}};h(0,260,i.spacingNear),h(260,i.far,i.spacingFar),this.undergrowthSpots=[];for(let u=-i.under;u<=i.under;u+=i.underStep)for(let d=-i.under;d<=i.under;d+=i.underStep){const f=o+d+(n()-.5)*i.underStep,g=a+u+(n()-.5)*i.underStep;if(Math.hypot(f-o,g-a)>i.under)continue;const _=e.density(f,g)*.85+e.edge(f,g)*.2;n()>_*.75||e.blocked(f,g,.4)||e.slope(f,g)>.4||this.undergrowthSpots.push({x:f,y:e.height(f,g)-.05,z:g,s:.7+n()*.7,yaw:n()*6.28,k:n()<.6?n()<.5?0:1:2})}}_bakeImpostors(t,e,n){const[i,r]=this.q.cell,o=8,a=this.variants.length,l=new qe(i*o,r*a,{count:2,depthBuffer:!0,generateMipmaps:!0,minFilter:bn,magFilter:ye}),c=new Re({glslVersion:Ta,vertexShader:pv,fragmentShader:mv,uniforms:{tLeaves:{value:e},tBark:{value:n}},side:Ne}),h=new ja,u=new Or(-1,1,1,0,.1,200),d=t.getRenderTarget(),f=t.getClearColor(new Pt),g=t.getClearAlpha();t.setRenderTarget(l),t.setClearColor(2240540,0),t.clear();const _=t.getScissorTest();t.setScissorTest(!0),this.varUniform=[],this.variants.forEach((m,p)=>{const S=new Ut(m.light.geometry,c);h.add(S);const M=m.R,v=m.H*1.04;u.left=-M,u.right=M,u.top=v,u.bottom=0,u.updateProjectionMatrix();for(let T=0;T<o;T++){const w=T/o*Math.PI*2;u.position.set(Math.sin(w)*100,0,Math.cos(w)*100),u.lookAt(0,0,0),u.position.y=0,u.updateMatrixWorld(),t.setViewport(T*i,p*r,i,r),t.setScissor(T*i,p*r,i,r),t.render(h,u)}h.remove(S),this.varUniform.push(new ie(M,v,p/a,1/a))}),t.setScissorTest(_),t.setRenderTarget(d),t.setClearColor(f,g),t.setViewport(0,0,t.domElement.width/t.getPixelRatio(),t.domElement.height/t.getPixelRatio()),this.atlas=l,c.dispose(),this._fitStrips(t,l,i,r,o,a)}_fitStrips(t,e,n,i,r,o,a=8){this.strips=Array.from({length:128},()=>new ie(0,0,0,0)),this.stripRatio=[];const l=new URLSearchParams(location.search).get("strips")==="0",c=n*r,h=l?null:new Uint8Array(c*i*o*4);h&&t.readRenderTargetPixels(e,0,0,c,i*o,h);const u=2;for(let d=0;d<o;d++){if(l){this.strips[d*8].set(0,1,0,1),this.stripRatio.push(1);continue}const f=new Int32Array(i).fill(n),g=new Int32Array(i).fill(-1);for(let A=0;A<i;A++){const x=(d*i+A)*c;for(let y=0;y<r;y++)for(let P=0;P<n;P++)h[(x+y*n+P)*4+3]>4&&(P<f[A]&&(f[A]=P),P>g[A]&&(g[A]=P))}const _=Int32Array.from(f),m=Int32Array.from(g);for(let A=0;A<i;A++)for(let x=-u;x<=u;x++){const y=A+x;y<0||y>=i||(_[A]=Math.min(_[A],f[y]),m[A]=Math.max(m[A],g[y]))}const p=new Float64Array((i+1)*(i+1));for(let A=0;A<i;A++){let x=n,y=-1;for(let P=A+1;P<=i;P++)_[P-1]<x&&(x=_[P-1]),m[P-1]>y&&(y=m[P-1]),p[A*(i+1)+P]=y<x?0:(P-A)*(Math.min(n-1,y+u)-Math.max(0,x-u)+1)}const S=1e18,M=Array.from({length:a+1},()=>new Float64Array(i+1).fill(S)),v=Array.from({length:a+1},()=>new Int32Array(i+1));M[0][0]=0;for(let A=1;A<=a;A++)for(let x=1;x<=i;x++)for(let y=A-1;y<x;y++){const P=M[A-1][y]+p[y*(i+1)+x];P<M[A][x]&&(M[A][x]=P,v[A][x]=y)}const T=[];let w=i;for(let A=a;A>=1;A--){const x=v[A][w];T.unshift([x,w]),w=x}let C=0;T.forEach(([A,x],y)=>{let P=n,I=-1;for(let H=A;H<x;H++)P=Math.min(P,_[H]),I=Math.max(I,m[H]);if(I<P){this.strips[d*8+y].set(.5,.5,A/i,x/i);return}const N=Math.max(0,P-u),B=Math.min(n,I+u+1);this.strips[d*8+y].set(N/n,B/n,A/i,x/i),C+=(x-A)*(B-N)}),this.stripRatio.push(C/(n*i))}}_impostorMesh(t){const e=this.trees.length,n=new zh,i=[],r=[];for(let l=0;l<8;l++){const c=l*4;i.push(0,0,l,1,0,l,1,1,l,0,1,l),r.push(c,c+1,c+2,c,c+2,c+3)}n.setAttribute("position",new $t(i,3)),n.setIndex(r),this.impPos=new Is(new Float32Array(e*4),4).setUsage(Xr),this.impData=new Is(new Float32Array(e*4),4).setUsage(Xr),n.setAttribute("aPos",this.impPos),n.setAttribute("aData",this.impData),n.instanceCount=0;const o=this.varUniform.concat(Array.from({length:16-this.varUniform.length},()=>new ie));this.impU={tColor:{value:this.atlas.textures[0]},tNormal:{value:this.atlas.textures[1]},uVar:{value:o},uStrip:{value:this.strips},uFrames:{value:8},uSunW:{value:new D(0,1,0)},uSunCol:{value:new Pt},uSkyUp:{value:new Pt},uSkyDown:{value:new Pt}};const a=new Re({uniforms:{...$a.clone(ft.fog),...un.u,...this.impU},vertexShader:gv,fragmentShader:_v,fog:!0,alphaToCoverage:!0,side:Ne});this.impostors=new Ut(n,a),this.impostors.frustumCulled=!1,t.add(this.impostors)}setLight(t,e,n){const i=t.userData.dir||t.position.clone().sub(t.target.position).normalize();this.impU.uSunW.value.copy(i),this.impU.uSunCol.value.copy(t.color).multiplyScalar(t.intensity),this.impU.uSkyUp.value.copy(e.color).multiplyScalar(e.intensity/Math.PI),this.impU.uSkyDown.value.copy(e.groundColor).multiplyScalar(e.intensity/Math.PI),Pr.uSunCol.value.copy(t.color).multiplyScalar(t.intensity/Math.PI),Pr.uSunView.value.copy(i).transformDirection(n.matrixWorldInverse)}update(t,e=!1){const n=t.position;if(!e&&n.distanceToSquared(this._last)<9)return;this._last.copy(n);const i=this.q,r=i.near**2,o=i.mid**2,a=i.far**2;for(const v of this.variants)v.imFull.count=0,v.imLight.count=0;let l=0;const c=this.impPos.array,h=this.impData.array,u=this._m,d=this._q,f=this._s,g=this._p,_=ne(0,1,0),m=this._c;for(const v of this.trees){const T=v.x-n.x,w=v.z-n.z,C=T*T+w*w;if(!(C>a))if(C<o){const A=this.variants[v.v],x=C<r?A.imFull:A.imLight;if(x.count>=4096)continue;d.setFromAxisAngle(_,v.yaw),u.compose(g.set(v.x,v.y,v.z),d,f.set(v.s,v.s,v.s)),x.setMatrixAt(x.count,u),x.setColorAt(x.count,m.setRGB(1+v.tint,1+v.tint*.4,1-v.tint*.5)),x.count++}else c[l*4]=v.x,c[l*4+1]=v.y,c[l*4+2]=v.z,c[l*4+3]=v.s,h[l*4]=v.yaw,h[l*4+1]=v.v,h[l*4+2]=v.tint,h[l*4+3]=1,l++}for(const v of this.variants)for(const T of[v.imFull,v.imLight])T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0);this.impostors.geometry.instanceCount=l,this.impPos.needsUpdate=!0,this.impData.needsUpdate=!0;const p=i.under**2;for(const v of this.underMeshes)v.count=0;for(const v of this.undergrowthSpots){const T=v.x-n.x,w=v.z-n.z;if(T*T+w*w>p)continue;const C=this.underMeshes[v.k];C.count>=4096||(d.setFromAxisAngle(_,v.yaw),u.compose(g.set(v.x,v.y,v.z),d,f.set(v.s,v.s,v.s)),C.setMatrixAt(C.count,u),C.count++)}for(const v of this.underMeshes)v.instanceMatrix.needsUpdate=!0;let S=0;for(let v=0;v<l;v++)S+=this.stripRatio[h[v*4+1]|0]*c[v*4+3]*c[v*4+3]*this.variants[h[v*4+1]|0].R*this.variants[h[v*4+1]|0].H;let M=0;for(let v=0;v<l;v++)M+=c[v*4+3]*c[v*4+3]*this.variants[h[v*4+1]|0].R*this.variants[h[v*4+1]|0].H;this.stats={trees:this.trees.length,impostors:l,stripArea:+(S/Math.max(1e-9,M)).toFixed(3)}}}class yv{constructor(t){this.keys=new Set,this.pressed=new Set,this.look={dx:0,dy:0,zoom:0},this.mouse={left:!1,right:!1,x:0,y:0,moved:0},this.stick={x:0,y:0},this.clicks=[],this.touch=matchMedia("(pointer: coarse)").matches,addEventListener("keydown",e=>{e.target.closest?.("input, textarea")||(["Tab","Space"].includes(e.code)&&e.preventDefault(),this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.keys.clear()),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")return this.touchStart(e);t.setPointerCapture(e.pointerId),e.button===0&&(this.mouse.left=!0),e.button===2&&(this.mouse.right=!0),this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.moved=0}),t.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return this.touchMove(e);(this.mouse.left||this.mouse.right)&&(this.look.dx+=e.movementX,this.look.dy+=e.movementY,this.mouse.moved+=Math.abs(e.movementX)+Math.abs(e.movementY)),this.hover={x:e.clientX,y:e.clientY}}),t.addEventListener("pointerup",e=>{if(e.pointerType==="touch")return this.touchEnd(e);this.mouse.moved<6&&this.clicks.push({x:e.clientX,y:e.clientY,button:e.button}),e.button===0&&(this.mouse.left=!1),e.button===2&&(this.mouse.right=!1)}),t.addEventListener("wheel",e=>{this.look.zoom+=Math.sign(e.deltaY),e.preventDefault()},{passive:!1}),this.touches=new Map}touchStart(t){this.touches.set(t.pointerId,{x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,left:t.clientX<innerWidth*.4,t:performance.now()})}touchMove(t){const e=this.touches.get(t.pointerId);if(!e)return;const n=t.clientX-e.x,i=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,e.left){const o=(e.x-e.x0)/50,a=(e.y-e.y0)/50,l=Math.hypot(o,a);this.stick.x=l>1?o/l:o,this.stick.y=l>1?a/l:a,this.stickAt={x0:e.x0,y0:e.y0,x:e.x,y:e.y}}else this.look.dx+=n*1.4,this.look.dy+=i*1.4}touchEnd(t){const e=this.touches.get(t.pointerId);e&&(this.touches.delete(t.pointerId),e.left&&(this.stick.x=this.stick.y=0,this.stickAt=null),Math.hypot(e.x-e.x0,e.y-e.y0)<12&&performance.now()-e.t<350&&this.clicks.push({x:e.x,y:e.y,button:0}))}down(...t){return t.some(e=>this.keys.has(e))}hit(...t){return t.some(e=>this.pressed.has(e))}press(t){this.pressed.add(t)}endFrame(){this.pressed.clear(),this.look.dx=this.look.dy=this.look.zoom=0,this.clicks.length=0}}const Vi=([s,t])=>s+Math.random()*(t-s);class Mv{constructor(t){this.world=t,this.fx=[],this.projectiles=[],this.areas=[],this.levels=t.data.classes.levels,this.gcd=t.data.classes.global_cooldown_s}maxHealthFor(t,e){const n=this.levels,i=this.world.data.class[e];return Math.round((n.health_at_level_1+n.health_per_level*(t-1))*(1+(i?.health_bonus||0)))}power(t){return 1+this.levels.power_per_level*(t.level-1)}skillsOf(t){const e=this.world.data.class[t.cls];return e?e.skills.filter(n=>n.learned_at_level<=t.level&&(n.slot<=2||t.trained?.has(n.slot))):[]}check(t,e,n){if(!t.canAct)return"You cannot act right now.";if(t.cast)return"You are busy.";if((t.cooldowns[e.id]||0)>0)return`${e.name} is not ready yet.`;if((t.cooldowns.gcd||0)>0&&e.cooldown_s>=0)return"Not ready yet.";if(["enemy"].includes(e.target)){if(!n||n.dead||!n.attackable)return"You need a target.";const i=t.distTo(n);if(i>e.range_cm/100+n.radius+.6)return"Out of range.";if(e.min_range_cm&&i<e.min_range_cm/100)return"Too close."}return e.target==="ground"&&(!n||!n.attackable)?"You need a target.":null}use(t,e,n){const i=this.check(t,e,n);if(i)return i;(e.target==="enemy"||e.target==="ground")&&t.faceTo(n.pos.x,n.pos.z),t.cooldowns.gcd=this.gcd;const r=Sv(t.cls,e);return e.cast_time_s>0?(t.cast={skill:e,target:n,t:0,dur:e.cast_time_s,anim:r},null):(this.resolve(t,e,n,r),null)}tickCast(t,e){if(t.cast){if(!t.canAct||t.cast.target&&t.cast.target.dead&&t.cast.skill.target==="enemy"){t.cast=null;return}if(t.speed>.5&&!t.cast.skill.power.channel){t.cast=null,this.world.say?.(t,"Interrupted.");return}if(t.cast.t+=e,t.cast.skill.power.channel&&t.cast.t>(t.cast.skill.power.lead_in_s||0)){const n=t.cast.skill.power.hits,i=(t.cast.dur-(t.cast.skill.power.lead_in_s||0))/n;for(t.cast.done=t.cast.done||0;t.cast.done<n&&t.cast.t>=(t.cast.skill.power.lead_in_s||0)+i*(t.cast.done+1);)t.cast.done++,t.play("swing",.25,{both:t.cast.done%2===0}),t.cast.target&&!t.cast.target.dead&&this.hit(t,t.cast.target,Vi(t.cast.skill.power.damage),t.cast.skill)}if(t.cast.t>=t.cast.dur){const{skill:n,target:i,anim:r}=t.cast;t.cast=null,n.power.channel||this.resolve(t,n,i,r),t.cooldowns[n.id]=n.cooldown_s}}}resolve(t,e,n,i){const r=e.power,o=this.world;switch(e.power.channel||(t.cooldowns[e.id]=e.cooldown_s),i==="swing"?t.play("swing",.4,{both:t.cls==="cl_skirmisher"}):i==="shoot"?t.play("shoot",.45):t.play("cast",.5),e.target){case"enemy":{if(e.id==="sk_shield_rush"||r.move==="through target, ends behind it"){const a=n.pos.x-t.pos.x,l=n.pos.z-t.pos.z,c=Math.hypot(a,l)||1,h=e.id==="sk_shield_rush"?-1.2:1.5;this.dash(t,n.pos.x+a/c*h,n.pos.z+l/c*h,.25),this.fx.push(Nc(o,t.pos))}i==="shoot"||["sk_rune_bolt","sk_dawn_spark"].includes(e.id)?this.projectiles.push(Uc(o,t,n,e,i==="shoot"?"#e8dcc0":e.id==="sk_dawn_spark"?"#ffd56a":"#7cc7ff",()=>this.applyEnemy(t,n,e))):e.id==="sk_falling_shard"?this.fx.push(bv(o,n.pos,()=>{for(const a of o.enemiesNear(t,n.pos,(r.radius_cm||300)/100))this.hit(t,a,Vi(r.damage),e)})):this.applyEnemy(t,n,e);break}case"cone":{const a=new rt(Math.sin(t.yaw),Math.cos(t.yaw));let l=0;for(const c of o.enemiesNear(t,t.pos,e.range_cm/100)){const h=new rt(c.pos.x-t.pos.x,c.pos.z-t.pos.z).normalize();a.dot(h)>Math.cos(ze.degToRad(r.cone_deg/2))&&l++<r.max_targets&&this.projectiles.push(Uc(o,t,c,e,"#e8dcc0",()=>this.hit(t,c,Vi(r.damage),e)))}break}case"self_area":{this.fx.push(Fn(o,t.pos,r.radius_cm/100,"#9fd0ff"));for(const a of o.enemiesNear(t,t.pos,r.radius_cm/100))this.hit(t,a,Vi(r.damage),e),r.knockback_cm&&this.push(a,t.pos,r.knockback_cm/100);break}case"self":{if(r.move_cm){const a=r.move_cm/100;this.dash(t,t.pos.x+Math.sin(t.yaw)*a,t.pos.z+Math.cos(t.yaw)*a,.3),this.fx.push(Nc(o,t.pos))}r.damage_taken_multiplier&&(t.effects.push({kind:"guard",amount:r.damage_taken_multiplier,left:r.duration_s}),this.fx.push(Fn(o,t.pos,1.4,"#ffffff")));break}case"ally_or_self":{const a=n&&!n.hostile&&!n.dead&&n.kind!=="creature"?n:t;r.heal&&this.heal(t,a,Vi(r.heal)),r.absorb&&(a.effects.push({kind:"absorb",amount:r.absorb,left:r.duration_s}),this.fx.push(Fn(o,a.pos,1.2,"#ffe9a0")));break}case"ground":{const a=n.pos.clone();this.fx.push(Fn(o,a,r.radius_cm/100,"#ffe9a0",r.duration_s)),this.areas.push({by:t,at:a,r:r.radius_cm/100,left:r.duration_s,tick:1,P:r,s:e});break}}}applyEnemy(t,e,n){const i=n.power,r=i.hits&&!i.channel?i.hits:1;for(let o=0;o<r;o++)this.hit(t,e,Vi(i.damage),n);i.stun_s&&e.effects.push({kind:"stun",left:i.stun_s}),i.root_s&&(e.effects.push({kind:"root",left:i.root_s}),this.fx.push(Fn(this.world,e.pos,1.2,"#a58f6a",i.root_s))),i.slow&&e.effects.push({kind:"slow",amount:i.slow,left:i.slow_s})}dash(t,e,n,i){t.dash={x0:t.pos.x,z0:t.pos.z,x:e,z:n,t:0,dur:i}}push(t,e,n){const i=t.pos.x-e.x,r=t.pos.z-e.z,o=Math.hypot(i,r)||1;this.dash(t,t.pos.x+i/o*n,t.pos.z+r/o*n,.25)}hit(t,e,n,i=null){if(e.dead)return;let r=n*this.power(t);const o=Math.random()<.05+(t.crit||0);o&&(r*=1.5);for(const a of e.effects)a.kind==="guard"&&(r*=a.amount);for(const a of e.effects)if(a.kind==="absorb"&&r>0){const l=Math.min(a.amount,r);a.amount-=l,r-=l,a.amount<=0&&(a.left=0)}r=Math.max(0,Math.round(r)),e.health-=r,e.play("hit",.25),this.world.onDamage?.(t,e,r,o,i),!e.threat&&e!==t&&(e.threat=t),e.health<=0&&(e.health=0,e.dead=!0,e.cast=null,this.world.onKill?.(t,e))}heal(t,e,n){const i=Math.round(n*this.power(t));e.health=Math.min(e.maxHealth,e.health+i),this.fx.push(Fn(this.world,e.pos,1,"#fff2a8")),this.world.onHeal?.(t,e,i)}killXp(t,e){const n=e.level-t.level,i=this.levels.kill_xp,r=n>=0?1+Math.min(n,i.above_most_levels)*i.above_per_level:Math.max(0,1+n/i.below_zero_at);return Math.round((e.xp||5)*r)}update(t){const e=this.world;for(const n of e.units){if(n.dash){n.dash.t+=t/n.dash.dur;const i=Math.min(1,n.dash.t),r=n.dash.x0+(n.dash.x-n.dash.x0)*i,o=n.dash.z0+(n.dash.z-n.dash.z0)*i;e.walkable(r,o)&&(n.pos.x=r,n.pos.z=o),n.dash.t>=1&&(n.dash=null)}this.tickCast(n,t)}for(const n of this.areas)if(n.left-=t,n.tick-=t,n.tick<=0){n.tick+=1;for(const i of e.enemiesNear(n.by,n.at,n.r))this.hit(n.by,i,n.P.damage_per_s,n.s);for(const i of e.friendsNear(n.by,n.at,n.r))i.health=Math.min(i.maxHealth,i.health+n.P.heal_per_s)}this.areas=this.areas.filter(n=>n.left>0);for(const n of this.projectiles)n.update(t);this.projectiles=this.projectiles.filter(n=>!n.done);for(const n of this.fx)n.update(t);this.fx=this.fx.filter(n=>!n.done)}}function Sv(s,t){return s==="cl_archer"&&t.target!=="self"?"shoot":s==="cl_knight"||s==="cl_skirmisher"?t.target==="self"?"cast":"swing":"cast"}function Uc(s,t,e,n,i,r){const o=i==="#e8dcc0"?new Te(.02,.02,.8,4).rotateX(Math.PI/2):new Kn(.18,10,8),a=new Ut(o,new xi({color:i})),l=i!=="#e8dcc0"?new Oh(i,3,6):null;l&&a.add(l),a.position.copy(t.pos).add(new D(0,t.height*.7,0)),s.scene.add(a);const c=i==="#e8dcc0"?45:22;return{done:!1,update(h){const u=e.pos.clone().add(new D(0,e.height*.6,0)),d=u.clone().sub(a.position);if(d.length()<c*h||e.dead){this.done=!0,s.scene.remove(a),e.dead||r();return}a.position.addScaledVector(d.normalize(),c*h),a.lookAt(u)}}}function Fn(s,t,e,n,i=.6){const r=new Ut(new il(e*.85,e,40).rotateX(-Math.PI/2),new xi({color:n,transparent:!0,opacity:.8,depthWrite:!1,side:Ne}));r.position.copy(t),r.position.y=s.groundAt(t.x,t.z)+.08,s.scene.add(r);let o=0;return{done:!1,update(a){o+=a,r.material.opacity=.8*(1-o/i),i<1&&r.scale.setScalar(.6+.4*(o/i)),o>=i&&(this.done=!0,s.scene.remove(r))}}}function Nc(s,t){const e=new Zt;s.scene.add(e);const n=new xi({color:"#c9b38c",transparent:!0,opacity:.6,depthWrite:!1}),i=Array.from({length:8},()=>{const o=new Ut(new Kn(.3,6,4),n);return o.position.set(t.x+(Math.random()-.5),t.y+.2,t.z+(Math.random()-.5)),e.add(o),o});let r=0;return{done:!1,update(o){r+=o;for(const a of i)a.position.y+=o*.8,a.scale.multiplyScalar(1+o);n.opacity=.6*(1-r/.8),r>.8&&(this.done=!0,s.scene.remove(e))}}}function bv(s,t,e){const n=new Ut(new yi(.5).scale(.6,1.6,.6),new Ee({color:"#bfe7ff",emissive:"#5fb6ff",emissiveIntensity:1.5})),i=t.y+14;n.position.set(t.x,i,t.z),s.scene.add(n);let r=0;return{done:!1,update(o){r+=o,n.position.y=i-14*Math.min(1,(r/.45)**2),r>=.45&&!this.landed&&(this.landed=!0,e(),s.combat.fx.push(Fn(s,t,3,"#bfe7ff"))),r>.9&&(this.done=!0,s.scene.remove(n))}}}const ss="dawnglade";class wv{constructor(t){this.world=t,this.data=t.data,this.state={},this.tracked=[]}list(){return this.data.quests.quests.filter(t=>t.region===ss)}status(t){return this.state[t]?.status||(this.canTake(this.data.quest[t])?"available":"locked")}canTake(t){if(!t||t.region!==ss||this.state[t.id])return!1;const e=t.prerequisites||{};return e.min_level&&this.world.player.level<e.min_level?!1:(e.quests_done||[]).every(n=>this.state[n]?.status==="done")}offersOf(t){const e=this.list().filter(o=>o.turn_in===t&&this.state[o.id]?.status==="ready"),n=this.list().filter(o=>o.giver===t&&this.canTake(o)),i=this.list().filter(o=>(o.turn_in===t||o.giver===t)&&this.state[o.id]?.status==="active"),r=this.list().filter(o=>o.giver===t&&!this.state[o.id]&&!this.canTake(o)&&(o.prerequisites?.quests_done||[]).every(a=>this.state[a]?.status==="done"));return{ready:e,take:n,busy:i,soon:r}}markFor(t){const e=this.offersOf(t);return e.ready.length?"?":e.take.length?"!":e.busy.some(n=>n.turn_in===t)?"…":null}accept(t){const e=this.data.quest[t];this.state[t]={status:"active",step:0,counts:{}},this.tracked.unshift(t),this.world.ui.toast(`Quest accepted: ${e.title}`),this.world.audio?.play("quest"),this.onStep(e),this.check(e),this.world.ui.refresh()}notify(t,e,n={}){let i=!1;for(const r of this.list()){const o=this.state[r.id];if(o?.status!=="active")continue;const a=r.steps[o.step];for(const l of a.objectives){if((o.counts[l.id]||0)>=l.count||(l.type==="choose_mount"?"choose_mount":l.type)!==t)continue;let h=l.target.id===e;l.target.kind==="npc_role"&&l.target.id==="class_trainer"&&(h=n.trainerOf===this.world.player.cls),h&&(n.only&&n.only!==l.id||(o.counts[l.id]=(o.counts[l.id]||0)+1,i=!0,this.world.ui.toast(`${l.tracker}: ${o.counts[l.id]}/${l.count}`,"progress"),this.check(r)))}}return i&&this.world.ui.refresh(),i}wants(t,e){for(const n of this.list()){const i=this.state[n.id];if(i?.status==="active"){for(const r of n.steps[i.step].objectives)if(r.type===t&&r.target.id===e&&(i.counts[r.id]||0)<r.count)return{q:n,o:r}}}return null}check(t){const e=this.state[t.id];if(t.steps[e.step].objectives.every(i=>(e.counts[i.id]||0)>=i.count)){if(e.step<t.steps.length-1){e.step++,e.counts={},this.onStep(t),this.world.ui.refresh();return}e.status="ready",this.world.ui.toast(`${t.title}: return to ${this.data.npc[t.turn_in]?.name||"the giver"}`),this.world.audio?.play("ready"),this.world.ui.refresh()}}onStep(t){this.world.questHooks?.onStep(t,this.state[t.id].step)}complete(t){const e=this.data.quest[t],n=this.state[t],i=e.rewards||{};n.status="done",this.tracked=this.tracked.filter(o=>o!==t);const r=this.world.player;i.silver&&(r.silver+=i.silver);for(const o of i.items||[])this.world.giveItem(o.item,o.count);this.world.ui.toast(`Quest complete: ${e.title}`,"done"),this.world.audio?.play("done"),i.xp&&this.world.giveXp(i.xp),this.world.questHooks?.onComplete(e),this.world.ui.refresh()}progressText(t){const e=this.state[t.id];return e?e.status==="ready"?[`Return to ${this.data.npc[t.turn_in]?.name}`]:t.steps[e.step].objectives.map(n=>`${n.tracker}${n.count>1?` ${e.counts[n.id]||0}/${n.count}`:e.counts[n.id]?" ✓":""}`):[]}waypoint(t){const e=this.state[t.id],n=this.data;if(!e)return null;if(e.status==="ready")return this.world.npcPos(t.turn_in);const i=t.steps[e.step].objectives.find(r=>(e.counts[r.id]||0)<r.count);return i?i.target.kind==="npc"?this.world.npcPos(i.target.id):i.target.kind==="npc_role"?this.world.trainerPos(this.world.player.cls):i.where&&n.place[i.where]?{x:n.place[i.where].cm[0]/100,z:n.place[i.where].cm[1]/100}:i.target.kind==="object"&&n.object[i.target.id]?this.world.nextObjectPoint(i.target.id):null:null}save(){return{state:this.state,tracked:this.tracked}}load(t){t&&(this.state=t.state||{},this.tracked=t.tracked||[])}}const Fc={human:"#d8a780",light_elf:"#f1d8c4",dark_elf:"#8c7f9e",orc:"#7d9a5a",draconid:"#b0743c",war_pig:"#d79a8f"},Ev={human:1.8,light_elf:1.95,dark_elf:1.85,orc:2,draconid:2.05,war_pig:1.75},Oc={cl_knight:["#8d96a3","#40618e"],cl_archer:["#5e6b3c","#7b5a35"],cl_mage:["#4c3f7a","#c9a64b"],cl_mender:["#e7dcc0","#c38b3a"],cl_skirmisher:["#3a3533","#8c2f2f"],npc:["#7a6a55","#4f6a7a"]},Zi=new Map,hi=(s,t)=>{const e=`c${s},${t}`;return Zi.has(e)||Zi.set(e,new Ur(s,t,4,10)),Zi.get(e)},Ua=s=>{const t=`s${s}`;return Zi.has(t)||Zi.set(t,new Kn(s,16,12)),Zi.get(t)},Io=new Map,xe=(s,t=.8)=>{const e=s+t;return Io.has(e)||Io.set(e,new Ee({color:s,roughness:t})),Io.get(e)},Qt=(s,t,e=0)=>{const n=new Ut(s,t);return n.position.y=e,n.castShadow=!0,n};function Tv({race:s="human",cls:t="npc",tint:e=null,scale:n=1}={}){const i=(Ev[s]||1.8)*n,r=i/1.8,o=xe(Fc[s]||Fc.human,.7),[a,l]=Oc[t]||Oc.npc,c=xe(e||a),h=xe(l),u=xe("#3b2c20"),d=new Zt,f=new Zt;f.position.y=.95*r,d.add(f);const g=new Zt;f.add(g),g.add(Qt(hi(.2*r,.38*r),c,.3*r)),g.add(Qt(new Te(.21*r,.24*r,.12*r,12),h,.08*r));const _=new Zt;_.position.y=.72*r,g.add(_);const m=Qt(Ua(.13*r),o,.02*r);if(_.add(m),s==="orc"||s==="war_pig"){const C=new dn(.018*r,.07*r,6);for(const A of[-1,1]){const x=Qt(C,xe("#efe6d0"),-.03*r);x.position.set(.05*A*r,-.03*r,.11*r),_.add(x)}}if(s==="light_elf"||s==="dark_elf"){const C=new dn(.03*r,.16*r,6);for(const A of[-1,1]){const x=Qt(C,o);x.position.set(.13*A*r,.04*r,-.01*r),x.rotation.z=-A*1.1,_.add(x)}}if(s==="draconid"){const C=new dn(.035*r,.2*r,6);for(const x of[-1,1]){const y=Qt(C,xe("#5a4130"));y.position.set(.07*x*r,.12*r,-.06*r),y.rotation.x=-.7,_.add(y)}const A=Qt(new Ae(.12*r,.08*r,.12*r),o);A.position.set(0,-.02*r,.12*r),_.add(A)}if(s==="war_pig"){const C=Qt(new Te(.05*r,.06*r,.07*r,10),xe("#c98579"));C.rotation.x=Math.PI/2,C.position.set(0,-.01*r,.13*r),_.add(C)}for(const C of[-1,1]){const A=Qt(Ua(.018*r),xe("#1d1a18",.3));A.position.set(.045*C*r,.04*r,.115*r),_.add(A)}const p=(C,A,x,y,P,I)=>{const N=new Zt;N.position.set(C,A,0);const B=Qt(hi(y,x*.45),P,-x*.27);N.add(B);const H=new Zt;return H.position.y=-x*.52,N.add(H),H.add(Qt(hi(y*.9,x*.42),I||P,-x*.25)),N.userData.lower=H,N},S=p(.27*r,.55*r,.62*r,.065*r,c,o),M=p(-.27*r,.55*r,.62*r,.065*r,c,o);g.add(S,M);const v=p(.11*r,0,.9*r,.085*r,h,u),T=p(-.11*r,0,.9*r,.085*r,h,u);f.add(v,T);const w=new Zt;return w.position.y=-.55*r,M.userData.lower.add(w),Av(w,t,r,S),d.userData.rig={hips:f,torso:g,head:_,armL:S,armR:M,legL:v,legR:T,k:r,H:i},d.userData.phase=Math.random()*6,d}function Av(s,t,e,n){const i=xe("#c9ccd2",.35),r=xe("#6b4a2c");if(t==="cl_knight"){const o=Qt(new Ae(.05*e,.8*e,.015*e),i,-.35*e);s.add(o);const a=Qt(new Te(.28*e,.28*e,.04*e,16),xe("#40618e",.5));a.rotation.z=Math.PI/2,a.position.set(.08*e,-.45*e,.05*e),n.userData.lower.add(a)}else if(t==="cl_archer"){const o=Qt(new Fr(.5*e,.015*e,6,20,Math.PI*.9),r);o.rotation.y=Math.PI/2,o.position.set(0,-.5*e,0),n.userData.lower.add(o)}else if(t==="cl_mage"){s.add(Qt(new Te(.02*e,.025*e,1.6*e,6),r,-.1*e));const o=Qt(new yi(.06*e),new Ee({color:"#8fd3ff",emissive:"#2a77b8",emissiveIntensity:1.5}));o.position.y=.72*e,s.add(o)}else if(t==="cl_mender"){s.add(Qt(new Te(.02*e,.025*e,1.4*e,6),r,0));const o=Qt(Ua(.05*e),new Ee({color:"#ffe7a8",emissive:"#ffb84a",emissiveIntensity:1.2}));o.position.y=.72*e,s.add(o)}else if(t==="cl_skirmisher"){s.add(Qt(new Ae(.04*e,.45*e,.012*e),i,-.2*e));const o=new Zt;o.position.y=-.55*e,n.userData.lower.add(o),o.add(Qt(new Ae(.04*e,.45*e,.012*e),i,-.2*e))}}function Rv(s,t,e,n=null,i=!1){const r=s.userData.rig;if(!r)return;const o=Math.min(1,e/6.5);s.userData.phase+=t*(e>.1?1.6+e*1.15:1.2);const a=s.userData.phase,l=e>.1?Math.sin(a)*(.35+o*.5):0;if(i){r.hips.position.y=.5*r.k,r.legL.rotation.x=r.legR.rotation.x=-1.5,r.legL.userData.lower.rotation.x=r.legR.userData.lower.rotation.x=1.5,r.armL.rotation.x=r.armR.rotation.x=-.4,r.torso.rotation.x=.05*Math.sin(a*.5);return}if(r.hips.position.y=.95*r.k+(e>.1?Math.abs(Math.cos(a))*.05*o:Math.sin(a*.8)*.006),r.legL.rotation.x=l,r.legR.rotation.x=-l,r.legL.userData.lower.rotation.x=Math.max(0,-Math.sin(a-.6))*(.3+o),r.legR.userData.lower.rotation.x=Math.max(0,Math.sin(a-.6))*(.3+o),r.armL.rotation.x=-l*.8,r.armR.rotation.x=l*.8,r.armL.rotation.z=.08,r.armR.rotation.z=-.08,r.armL.userData.lower.rotation.x=r.armR.userData.lower.rotation.x=-.25-o*.5,r.torso.rotation.x=o*.12,r.torso.rotation.y=0,n){const c=n.t;if(n.kind==="swing"){const h=c<.35?c/.35:1-(c-.35)/.65;r.armR.rotation.x=-2.4*h+.6*(1-h),r.armR.rotation.z=-.5*h,r.torso.rotation.y=-.5*h,n.both&&(r.armL.rotation.x=-2.2*h,r.armL.rotation.z=.5*h)}else n.kind==="shoot"?(r.armL.rotation.x=-1.55,r.armL.rotation.z=0,r.armR.rotation.x=-1.5,r.armR.userData.lower.rotation.x=-1.6*Math.min(1,c*2),r.torso.rotation.y=.35):n.kind==="cast"?(r.armR.rotation.x=-1.2-Math.sin(c*Math.PI)*.9,r.armL.rotation.x=-.9,r.armL.rotation.z=.4):n.kind==="hit"?r.torso.rotation.x=-.25*(1-c):n.kind==="wave"?(r.armR.rotation.z=-2.6,r.armR.userData.lower.rotation.z=Math.sin(c*20)*.5):n.kind==="gather"&&(r.torso.rotation.x=.7*Math.sin(Math.min(1,c)*Math.PI),r.armR.rotation.x=r.armL.rotation.x=-.9*Math.sin(Math.min(1,c)*Math.PI))}}const Dr={boar:{len:1.3,h:.85,col:"#5d4636",head:.32,tusks:!0,legs:.38},piglet:{len:.6,h:.4,col:"#8a6a4e",head:.18,legs:.18,stripes:!0},sheep:{len:1,h:.75,col:"#ece6d6",head:.2,legs:.35,face:"#2e2a26",wool:!0},horse:{len:1.9,h:1.55,col:"#7a4a2a",head:.3,legs:.85,neck:!0,mane:"#2a1d14"},stag:{len:1.6,h:1.3,col:"#a77c4e",head:.26,legs:.8,neck:!0,antlers:!0},wolf:{len:1.2,h:.8,col:"#77736c",head:.25,legs:.45,tail:!0},driftstone:{len:.9,h:1,col:"#8c8578",head:0,legs:0,stone:!0},wyrm:{len:1.6,h:.9,col:"#a06a2e",head:.3,legs:.35,tail:!0,wings:!0},lizard:{len:1.6,h:.6,col:"#3c4740",head:.25,legs:.25,tail:!0}};function Zh(s,{scale:t=1,col:e=null}={}){const n=Dr[s]||Dr.boar,i=new Zt,r=new Zt;i.add(r);const o=xe(e||n.col,n.wool?1:.85);if(n.stone){const g=Qt(new Qa(.55*t,1),xe("#8c8578",.95));g.position.y=1.1*t,r.add(g);const _=Qt(new yi(.16*t),new Ee({color:"#bfe7ff",emissive:"#5fb6ff",emissiveIntensity:2}));return _.position.set(0,1.1*t,.5*t),r.add(_),i.userData.beast={body:r,legs:[],kind:s,float:!0,scale:t},i}const a=n.len*t,l=n.h*t,c=n.legs*t,h=Qt(hi(l*.28,a*.55),o);h.rotation.x=Math.PI/2,h.position.y=c+l*.22,r.add(h),n.wool&&h.scale.set(1.25,1,1.25);const u=new Zt;if(u.position.set(0,c+l*(n.neck?.62:.3),a*(n.neck?.5:.48)),r.add(u),n.neck){const g=Qt(hi(l*.11,l*.35),o);if(g.position.set(0,-l*.15,-a*.07),g.rotation.x=.6,u.add(g),n.mane){const _=Qt(new Ae(.06*t,l*.4,.3*t),xe(n.mane));_.position.set(0,-l*.05,-a*.13),_.rotation.x=.6,u.add(_)}}const d=Qt(hi(n.head*t*.55,n.head*t),xe(n.face||e||n.col));if(d.rotation.x=Math.PI/2-.5,d.position.z=n.head*t*.4,u.add(d),n.tusks)for(const g of[-1,1]){const _=Qt(new dn(.03*t,.16*t,6),xe("#efe6d0"));_.position.set(.09*g*t,-.05*t,n.head*t*1.05),_.rotation.x=-1,u.add(_)}if(n.antlers)for(const g of[-1,1]){const _=new Zt;_.position.set(.08*g*t,.15*t,0),_.rotation.z=-g*.5,u.add(_);const m=xe("#d9c9a6");_.add(Qt(new Te(.015*t,.025*t,.5*t,5),m,.25*t));for(let p=0;p<3;p++){const S=Qt(new Te(.01*t,.015*t,.2*t,5),m);S.position.set(0,(.18+p*.12)*t,.05*t),S.rotation.x=.8,_.add(S)}}if(n.tail){const g=Qt(new dn(l*.08,a*.55,6),o);g.rotation.x=-Math.PI/2-.3,g.position.set(0,c+l*.25,-a*.6),r.add(g)}if(n.wings)for(const g of[-1,1]){const _=Qt(new dn(a*.35,.03,3),xe("#c28a3e"));_.rotation.set(0,0,g*1.2),_.position.set(g*a*.25,c+l*.5,0),r.add(_)}const f=[];for(const[g,_]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const m=new Zt;m.position.set(g*l*.17,c+l*.05,_*a*.32),r.add(m),m.add(Qt(hi(.045*t+l*.03,c*.8),xe(n.face&&!n.mane?n.face:e||n.col),-c*.5)),f.push(m)}return n.stripes&&(h.material=xe("#7b5c42")),i.userData.beast={body:r,legs:f,head:u,kind:s,scale:t},i}function hl(s,t,e,n=null){const i=s.userData.beast;if(!i)return;s.userData.phase=(s.userData.phase||Math.random()*6)+t*(e>.05?2+e*1.4:1);const r=s.userData.phase;if(i.float){i.body.position.y=Math.sin(r*1.3)*.12,i.body.rotation.y+=t*.4;return}const o=e>.05?Math.min(.9,.25+e*.08):0;i.legs.forEach((a,l)=>{a.rotation.x=Math.sin(r+(l===0||l===3?0:Math.PI))*o}),i.body.position.y=e>.05?Math.abs(Math.sin(r))*.04*i.scale:0,i.head&&(i.head.rotation.x=n?.kind==="graze"?.9:n?.kind==="attack"?-.3+Math.sin(n.t*Math.PI)*.8:0)}function Jh(s="horse",t){const e=Zh(s,{scale:s==="boar"?1.6:1,col:t}),n=Qt(new Ae(.45,.12,.6),xe("#5b3a22")),i=Dr[s]||Dr.horse;return n.position.y=(i.legs+i.h*.5)*(s==="boar"?1.6:1),e.userData.beast.body.add(n),e.userData.seat=n.position.y+.1,e}function Cv(s,t="",e="#ffe9a8"){const n=document.createElement("canvas"),i=2;n.width=512*i,n.height=96*i;const r=n.getContext("2d");r.scale(i,i),r.font='600 30px "Alegreya Sans", system-ui, sans-serif',r.textAlign="center",r.lineWidth=6,r.strokeStyle="rgba(0,0,0,0.8)",r.fillStyle=e,r.strokeText(s,256,38),r.fillText(s,256,38),t&&(r.font='italic 22px "Alegreya Sans", system-ui, sans-serif',r.fillStyle="#d8d2c2",r.strokeText(`<${t}>`,256,72),r.fillText(`<${t}>`,256,72));const o=new Ja(n);o.colorSpace=Ue;const a=new bh(new Ka({map:o,depthWrite:!1,transparent:!0}));return a.scale.set(2.6,.49,1),a.renderOrder=10,a}function Pv(){const s=(n,i)=>{const r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d");o.font="bold 110px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.strokeStyle="#3a2400",o.strokeText(n,64,70),o.fillStyle=i,o.fillText(n,64,70);const a=new Ja(r);return a.colorSpace=Ue,a},t={"!":s("!","#ffd23a"),"?":s("?","#ffd23a"),"…":s("?","#9a9a9a")},e=new bh(new Ka({map:t["!"],depthWrite:!1,transparent:!0}));return e.scale.set(.9,.9,1),e.renderOrder=11,e.visible=!1,e.userData.set=n=>{if(!n){e.visible=!1;return}e.visible=!0,e.material.map=t[n]},e}let Dv=1;class Br{constructor(t,e){if(this.uid=Dv++,this.world=t,Object.assign(this,{id:null,name:"?",kind:"npc",race:"human",cls:"npc",level:1,sex:"female",hostile:!1,attackable:!1,title:"",speed:0,yaw:0,radius:.45},e),this.pos=new D(e.x||0,0,e.z||0),this.pos.y=t.groundAt(this.pos.x,this.pos.z),this.vel=new D,this.maxHealth=this.maxHealth||100,this.health=this.maxHealth,this.dead=!1,this.action=null,this.effects=[],this.cooldowns={},this.cast=null,this.threat=null,this.object=new Zt,this.body=this.beast?Zh(this.beast,{scale:this.scale||1,col:this.colour}):Tv({race:this.race,cls:this.cls,tint:this.colour,scale:this.scale||1}),this.object.add(this.body),this.height=this.beast?(this.beast==="horse"?2.2:this.beast==="driftstone"?1.8:1.3)*(this.scale||1):this.body.userData.rig.H,this.kind!=="player"){const n=this.hostile?"#ff6a4a":this.kind==="creature"?"#ffd97a":this.kind==="adventurer"?"#a8d8ff":"#9cff8a";this.label=Cv(this.name,this.title,n),this.label.position.y=this.height+.45,this.object.add(this.label)}this.mark=Pv(),this.mark.position.y=this.height+1.15,this.object.add(this.mark),this.object.position.copy(this.pos),this.object.userData.unit=this,this.object.traverse(n=>{n.userData.unit=this}),t.scene.add(this.object)}has(t){return this.effects.some(e=>e.kind===t)}get canAct(){return!this.dead&&!this.has("stun")}get canMove(){return!this.dead&&!this.has("stun")&&!this.has("root")}moveFactor(){return this.effects.reduce((t,e)=>e.kind==="slow"?t*e.amount:t,1)}play(t,e=.5,n={}){this.action={kind:t,t:0,dur:e,...n}}faceTo(t,e){this.yaw=Math.atan2(t-this.pos.x,e-this.pos.z)}distTo(t){return Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z)}steer(t,e,n,i,r=.3){const o=t-this.pos.x,a=e-this.pos.z,l=Math.hypot(o,a);if(l<=r)return this.speed=0,!0;if(!this.canMove)return this.speed=0,!1;const c=Math.min(l-r*.5,n*this.moveFactor()*i);this.pos.x+=o/l*c,this.pos.z+=a/l*c;const h=Math.atan2(o,a);return this.yaw=Qh(this.yaw,h,i*8),this.speed=c/i,!1}update(t){for(const e of this.effects)e.left-=t;this.effects=this.effects.filter(e=>e.left>0);for(const e in this.cooldowns)this.cooldowns[e]=Math.max(0,this.cooldowns[e]-t);if(this.action&&(this.action.t+=t/this.action.dur,this.action.t>=1&&(this.action=null)),this.flying||(this.pos.y=this.world.groundAt(this.pos.x,this.pos.z,this)),this.object.position.copy(this.pos),this.object.rotation.y=this.yaw,this.dead){this.body.rotation.z=ze.lerp(this.body.rotation.z,Math.PI/2,Math.min(1,t*6)),this.body.position.y=ze.lerp(this.body.position.y,this.beast?0:.25,Math.min(1,t*6));return}this.body.rotation.z=0,this.body.position.y=0,this.beast?hl(this.body,t,this.speed,this.action):Rv(this.body,t,this.speed,this.action||(this.cast?{kind:this.cast.anim,t:this.cast.t/this.cast.dur}:null),this.sitting)}remove(){this.world.scene.remove(this.object)}}function Qh(s,t,e){let n=((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*Math.min(1,e)}const Lv=7,Iv=4,Uv=15,Nv=5.2,Fv=16;class Ov extends Br{constructor(t,e){super(t,{kind:"player",name:e.name,race:e.race,cls:e.cls,sex:e.sex,colour:e.colour,x:e.x,z:e.z,attackable:!1}),this.xp=0,this.silver=0,this.bag={},this.trained=new Set,this.vy=0,this.airborne=!1,this.mounted=!1,this.mountKind=null,this.mount=null,this.target=null,this.camYaw=e.yaw||0,this.level=1,this.maxHealth=t.combat.maxHealthFor(1,this.cls),this.health=this.maxHealth,this.crit=t.data.race[this.race]?.trait?.crit_chance_add||0,this.outOfCombat=99}setMount(t){this.mount&&(this.object.remove(this.mount),this.mount=null),this.mountKind=t}toggleMount(){if(!this.mountKind)return this.world.ui.toast("You have no mount yet. Oswin at the stable can help.","error");if(this.mounted){this.dismount();return}if(this.outOfCombat<3)return this.world.ui.toast("Not while fighting.","error");const t=fi[this.mountKind]||fi.mount_riding_horse;this.mount=Jh(t.beast,t.col),this.mount.rotation.y=0,this.object.add(this.mount),this.mounted=!0,this.body.position.y=this.mount.userData.seat-.55,this.world.audio?.play("mount")}dismount(){this.mounted&&(this.mounted=!1,this.mount&&this.object.remove(this.mount),this.mount=null,this.body.position.y=0)}control(t,e,n){const i=this.world;if(this.outOfCombat+=t,this.dead)return;this.outOfCombat>5&&(this.health=Math.min(this.maxHealth,this.health+this.maxHealth*.04*t));let r=0,o=0;e.down("KeyW","ArrowUp")&&(r+=1),e.down("KeyS","ArrowDown")&&(r-=1),e.down("KeyA")&&(o+=1),e.down("KeyD")&&(o-=1),e.down("KeyQ")&&(o+=1),e.down("KeyE")&&(o-=1),e.mouse.left&&e.mouse.right&&(r=Math.max(r,1)),(e.stick.x||e.stick.y)&&(r=-e.stick.y,o=-e.stick.x);const a=(e.down("ArrowLeft")?1:0)-(e.down("ArrowRight")?1:0);this.camYaw+=a*t*2.4;const l=Math.hypot(r,o)>.1;if(l&&this.sitting&&(this.sitting=!1,i.onStand?.()),l&&this.cast&&!this.cast.skill.power.channel&&(this.cast=null,i.ui.toast("Interrupted.","error")),l&&this.canMove){const h=Math.atan2(o,r)+this.camYaw,u=(this.mounted?Uv:r<0&&Math.abs(o)<.3?Iv:Lv)*Math.min(1,Math.hypot(r,o))*this.moveFactor(),d=this.pos.x+Math.sin(h)*u*t,f=this.pos.z+Math.cos(h)*u*t;i.walkable(d,f,this)?(this.pos.x=d,this.pos.z=f):i.walkable(d,this.pos.z,this)?this.pos.x=d:i.walkable(this.pos.x,f,this)&&(this.pos.z=f),this.yaw=Qh(this.yaw,r<0&&Math.abs(o)<.3?this.camYaw:h,t*12),this.speed=u}else this.speed=0;e.hit("Space")&&!this.airborne&&this.canMove&&(this.vy=Nv,this.airborne=!0,this.sitting=!1);const c=i.groundAt(this.pos.x,this.pos.z,this);this.airborne?(this.vy-=Fv*t,this.pos.y+=this.vy*t,this.pos.y<=c&&(this.pos.y=c,this.airborne=!1,this.vy=0)):c<this.pos.y-1.2?(this.airborne=!0,this.vy=0):this.pos.y=c,this.flying=this.airborne,this.mount&&hl(this.mount,t,this.speed)}update(t){if(super.update(t),this.mounted&&this.body.userData.rig){const e=this.body.userData.rig;e.legL.rotation.x=e.legR.rotation.x=-.9,e.legL.rotation.z=.5,e.legR.rotation.z=-.5,e.legL.userData.lower.rotation.x=e.legR.userData.lower.rotation.x=1.2,e.hips.position.y=.95*e.k,this.action||(e.armL.rotation.x=e.armR.rotation.x=-.7)}}levelUp(){const t=this.world.data.classes.levels;for(;this.level<t.zone_top_level&&this.xp>=t.xp_to_next[this.level-1];){this.xp-=t.xp_to_next[this.level-1],this.level++,this.maxHealth=this.world.combat.maxHealthFor(this.level,this.cls),this.health=this.maxHealth,this.world.ui.banner(`Level ${this.level}!`),this.world.audio?.play("level"),this.world.combat.fx.push(zv(this.world,this.pos));const n=this.world.data.class[this.cls].skills.find(i=>i.learned_at_level===this.level&&i.slot>2);n&&this.world.ui.toast(`Your trainer at the Yard can now teach you ${n.name}.`)}}}const fi={mount_riding_horse:{beast:"horse",col:"#7a4a2a",name:"Riding Horse"},mount_white_stag:{beast:"stag",col:"#eeeae0",name:"White Stag"},mount_war_boar:{beast:"boar",col:"#4e3a2c",name:"War Boar"},mount_wyrmling:{beast:"wyrm",col:"#b0743c",name:"Wyrmling"},mount_dusk_lizard:{beast:"lizard",col:"#3c4740",name:"Dusk Lizard"},mount_rift_strider:{beast:"horse",col:"#6f6a62",name:"Rift Strider"}};function zv(s,t){const e=new Ut(new Te(1.2,1.2,6,24,1,!0),new xi({color:"#ffe38a",transparent:!0,opacity:.6,side:Ne,depthWrite:!1}));e.position.copy(t).add(new D(0,3,0)),s.scene.add(e);let n=0;return{done:!1,update(i){n+=i,e.position.copy(s.player.pos).add(new D(0,3,0)),e.material.opacity=.6*(1-n/1.6),e.scale.x=e.scale.z=1+n*.4,n>1.6&&(this.done=!0,s.scene.remove(e))}}}const Uo=s=>s[Math.random()*s.length|0],zc={npc_haathek:"cl_knight",npc_tirenne:"cl_archer",npc_vorzen:"cl_mage",npc_edda:"cl_mender",npc_zorna:"cl_skirmisher"};class kv{constructor(t){this.world=t;const e=t.data;this.units={};for(const n of e.npcs.npcs){const i=e.place[n.place];if(!i||i.region!==ss||n.race==="any")continue;const r=e.spot[n.id],o=r?.cm||n.cm||i.cm,a=new Br(t,{kind:"npc",id:n.id,name:n.name,title:n.title||"",race:n.race,sex:n.sex,cls:zc[n.id]||"npc",x:o[0]/100,z:o[1]/100,colour:Bv(n)});a.yaw=r?Math.PI/2-ze.degToRad(r.yaw):Math.random()*6,a.home={x:a.pos.x,z:a.pos.z,yaw:a.yaw},a.def=n,a.trainerOf=zc[n.id]||null,t.units.push(a),this.units[n.id]=a}for(const n of["npc_jhaveth"])this.units[n]&&(this.units[n].sitting=!0);this.talkTimer=6,this.objects=new Vv(t)}update(t){const e=this.world,n=e.player;for(const i of Object.values(this.units)){i.mark.userData.set(e.quests.markFor(i.id));const r=i.distTo(n);r<6&&!i.sitting?i.yaw=kc(i.yaw,Math.atan2(n.pos.x-i.pos.x,n.pos.z-i.pos.z),t*3):i.sitting||(i.yaw=kc(i.yaw,i.home.yaw,t*1.5)),r<10&&!i.greeted&&(i.greeted=!0,e.quests.markFor(i.id)==="!"&&this.bark(i,"greeting")),r>25&&(i.greeted=!1),i.speed=0}if(this.talkTimer-=t,this.talkTimer<=0){this.talkTimer=18+Math.random()*20;const i=e.data.lines.talks.filter(r=>e.data.place[r.place]?.region===ss&&r.lines.every(o=>this.units[o.speaker])&&this.near(r.place,30));i.length&&this.playTalk(Uo(i))}this.objects.update(t)}near(t,e){const n=this.world.data.place[t];return n&&Math.hypot(n.cm[0]/100-this.world.player.pos.x,n.cm[1]/100-this.world.player.pos.z)<e+(n.radius_cm||0)/100}playTalk(t){t.lines.forEach((e,n)=>setTimeout(()=>{const i=this.units[e.speaker];i&&this.world.ui.bubble(i,e.text)},n*4200))}lineFor(t,e){const n=this.world.data.lines.npc,i=n.filter(o=>o.kind===e&&o.npc===t.id);if(i.length)return Uo(i).text;const r=n.filter(o=>o.kind===e&&o.race===t.def.race);return r.length?Uo(r).text:null}bark(t,e){const n=this.lineFor(t,e);n&&this.world.ui.bubble(t,n)}talk(t){const e=this.world,n=e.quests;t.faceTo(e.player.pos.x,e.player.pos.z),n.notify("talk",t.id,{trainerOf:t.trainerOf}),n.notify("deliver",t.id);const i=n.offersOf(t.id),r=[];for(const a of i.ready)r.push({label:`✔ ${a.title}`,kind:"ready",run:()=>e.ui.questWindow(a,"complete",t)});for(const a of i.take)r.push({label:`! ${a.title}`,kind:"take",run:()=>e.ui.questWindow(a,"offer",t)});for(const a of i.busy.filter(l=>l.giver===t.id&&l.turn_in===t.id))r.push({label:`… ${a.title}`,kind:"busy",run:()=>e.ui.questWindow(a,"progress",t)});t.trainerOf&&r.push({label:"Train me",kind:"train",run:()=>this.train(t)}),t.id==="npc_oswin"&&e.player.mountKind&&r.push({label:"Show me the paddock",run:()=>e.ui.mountWindow(!1)});let o=this.lineFor(t,"greeting")||"Good day.";!r.length&&i.soon.length&&(o+=`

(${i.soon[0].title} — come back when you are level ${i.soon[0].prerequisites.min_level||""}.)`),e.ui.dialog(t,o,r)}train(t){const e=this.world,n=e.player;if(t.trainerOf!==n.cls)return e.ui.dialog(t,this.lineFor(t,"trainer_other_class")||"That is not your path. Find your own trainer.",[]);const i=e.data.class[n.cls],r=i.skills.filter(o=>o.slot>2&&o.learned_at_level<=n.level&&!n.trained.has(o.slot));if(!r.length){const o=i.skills.find(a=>a.slot>2&&!n.trained.has(a.slot));return e.ui.dialog(t,(this.lineFor(t,"trainer_nothing_new")||"Nothing new yet.")+(o?`

${o.name} at level ${o.learned_at_level}.`:""),[])}for(const o of r)n.trained.add(o.slot),e.ui.toast(`You learned ${o.name}.`,"done");e.audio?.play("level"),e.ui.refresh(),e.ui.dialog(t,this.lineFor(t,"trainer_teach")||"Like this. Again. Good.",[])}}function Bv(s){const t=[...s.id].reduce((e,n)=>e+n.charCodeAt(0),0);return["#7a5a3a","#4f6a7a","#6b3f4f","#55703f","#8a7240","#3f4f6b","#7a3f2f"][t%7]}function kc(s,t,e){let n=((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*Math.min(1,e)}const Bc={ob_sky_shard:()=>Hv("#bfe7ff","#5fb6ff",new yi(.25).scale(.7,1.6,.7)),ob_sweetgrass:()=>{const s=new Zt,t=new Ee({color:"#d6b45a"});for(let n=0;n<9;n++){const i=new Ut(new dn(.05,1.1,4),t);i.position.set((Math.random()-.5)*.4,.55,(Math.random()-.5)*.4),i.rotation.z=(Math.random()-.5)*.4,s.add(i)}const e=new Ut(new Fr(.17,.03,6,12),new Ee({color:"#8a3a2a"}));return e.rotation.x=Math.PI/2,e.position.y=.4,s.add(e),s},ob_sixth_chair:()=>{const s=new Zt,t=new Ee({color:"#6b4a2c"}),e=new Ut(new Ae(.6,.08,.6),t);e.position.y=.5,s.add(e);const n=new Ut(new Ae(.6,.8,.08),t);n.position.set(0,.9,-.27),s.add(n);for(const[i,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const o=new Ut(new Ae(.06,.5,.06),t);o.position.set(i*.26,.25,r*.26),s.add(o)}return s},ob_guild_ledger:()=>{const s=new Zt,t=new Ut(new Ae(.6,1.1,.5),new Ee({color:"#5a3b24"}));t.position.y=.55,s.add(t);const e=new Ut(new Ae(.5,.06,.36),new Ee({color:"#e9dcc0"}));return e.position.y=1.14,e.rotation.x=-.25,s.add(e),s},ob_paddock_gate:()=>{const s=new Zt,t=new Ee({color:"#7a5434"});for(let e=0;e<3;e++){const n=new Ut(new Ae(3,.1,.08),t);n.position.y=.4+e*.4,s.add(n)}return s},ob_ride_post:()=>Hc(),ob_lap_finish:()=>Hc("#e6c13a"),ob_fountain_bowl:()=>new Zt,ob_notice_board:()=>new Zt,ob_training_dummy:()=>new Zt};function Hv(s,t,e){const n=new Ut(e,new Ee({color:s,emissive:t,emissiveIntensity:1.5}));n.position.y=.3;const i=new Zt;i.add(n);const r=new Oh(t,2,5);return r.position.y=.6,i.add(r),i}function Hc(s="#3a7fd1"){const t=new Zt,e=new Ut(new Te(.06,.06,4,6),new Ee({color:"#e9e1cc"}));e.position.y=2,t.add(e);const n=new Ut(new ks(1,.6),new Ee({color:s,side:Ne}));return n.position.set(.5,3.6,0),t.add(n),t}class Vv{constructor(t){this.world=t,this.items=[];const e=t.data;for(const n of e.places.objects)!Bc[n.id]||e.place[n.place]?.region!==ss||n.points.forEach((i,r)=>{const o=i.cm[0]/100,a=i.cm[1]/100,l=Bc[n.id]();l.position.set(o,t.groundAt(o,a),a),t.scene.add(l);const c={def:n,i:r,x:o,z:a,mesh:l,ready:!0,timer:0};l.traverse(h=>{h.castShadow=!0,h.userData.object=c}),l.userData.object=c,this.items.push(c)})}visible(t){const e=this.world.quests,n=t.def.id;if(n==="ob_sky_shard"||n==="ob_sweetgrass")return t.ready&&!!e.wants("collect",n);if(n==="ob_ride_post"){const i=e.wants("ride",n);return!!i&&(e.state[i.q.id].counts[i.o.id]||0)===t.i}return n==="ob_lap_finish"?!!e.wants("ride",n):!0}update(t){const e=this.world,n=e.player;for(const i of this.items)i.ready||(i.timer-=t,i.timer<=0&&(i.ready=!0)),i.mesh.visible=this.visible(i),i.def.id==="ob_sky_shard"&&i.mesh.visible&&(i.mesh.children[0].rotation.y+=t),i.mesh.visible&&(i.def.id==="ob_ride_post"||i.def.id==="ob_lap_finish")&&n.mounted&&Math.hypot(n.pos.x-i.x,n.pos.z-i.z)<6&&(e.quests.notify("ride",i.def.id),e.audio?.play("pick"))}use(t){const e=this.world,n=e.player,i=t.def.id;t.mesh.visible&&(i==="ob_sky_shard"||i==="ob_sweetgrass"?(n.play("gather",1),e.channel("Gathering…",1,()=>{t.ready=!1,t.timer=30,e.giveItem(i==="ob_sky_shard"?"it_sky_shard":"it_sweetgrass_bundle",1),e.quests.notify("collect",i),e.audio?.play("pick")})):i==="ob_sixth_chair"?(n.pos.x=t.x,n.pos.z=t.z,n.sitting=!0,n.dismount(),e.quests.notify("interact",i),e.questHooks.startTale()):i==="ob_guild_ledger"?e.ui.guildWindow():i==="ob_paddock_gate"?e.quests.wants("choose_mount",i)?e.ui.mountWindow(!0):n.mountKind?e.ui.mountWindow(!1):e.ui.toast("The paddock is shut. Oswin decides who rides.","error"):i==="ob_fountain_bowl"?(n.health=n.maxHealth,e.ui.toast("You drink from the Five Hands Fountain. Cold, and good.")):i==="ob_notice_board"&&e.ui.toast("The notices are for another day. (The board is not in this chapter yet.)"))}nextPoint(t){const e=this.world.player,n=this.items.filter(i=>i.def.id===t&&this.visible(i));return n.sort((i,r)=>Math.hypot(i.x-e.pos.x,i.z-e.pos.z)-Math.hypot(r.x-e.pos.x,r.z-e.pos.z)),n[0]?{x:n[0].x,z:n[0].z}:null}}class Gv{constructor(t){this.world=t,this.tale=null,this.lamb=null}onStep(t,e){this.world,t.id==="q_home_before_dark"&&e===0&&this.spawnLamb()}onComplete(t){const e=this.world;if(t.id==="q_a_banner_to_stand_under"&&e.ui.refresh(),t.id==="q_home_before_dark"&&this.lamb){const n=this.lamb;n.escort=!1,n.home={x:n.pos.x,z:n.pos.z,r:15},this.lamb=null}t.id==="q_word_for_highcrown"&&e.ui.banner("Chapter 1 complete")}startTale(){const t=this.world,e=t.data.scene.sc_sixth_chair_tale;!t.quests.wants("listen","sc_sixth_chair_tale")&&!t.quests.wants("interact","ob_sixth_chair")||(this.tale={i:0,t:1.5,scene:e})}spawnLamb(){const t=this.world,e=t.data.creature.cr_lost_lamb,n=t.data.place.pl_low_wood_edge;if(this.lamb&&!this.lamb.dead)return;const i=t.creatures.spawn(e,{x:n.cm[0]/100,z:n.cm[1]/100,r:4},{hostile:!1,attackable:!1,name:"Lost Lamb"});i.noRespawn=!0,i.escort="waiting",this.lamb=i,this.ambushes=[.25,.55,.85]}update(t){const e=this.world,n=e.player;if(this.tale){if(!n.sitting){this.tale.t=2;return}if(this.tale.t-=t,this.tale.t<=0){const r=this.tale.scene.lines[this.tale.i];if(!r){this.tale=null,e.quests.notify("listen","sc_sixth_chair_tale");return}const o=e.npcs.units[r.speaker];o&&e.ui.bubble(o,r.text,7),e.ui.subtitle(`${e.data.npc[r.speaker]?.name}: ${r.text}`),this.tale.i++,this.tale.t=7.5}}const i=this.lamb;if(i){if(i.dead){e.ui.toast("The lamb is lost. It runs back to the wood.","error");const o=e.quests.state.q_home_before_dark;o&&(o.step=0,o.counts={}),this.lamb=null,setTimeout(()=>this.spawnLamb(),3e3);return}const r=i.distTo(n);if(i.escort==="waiting")i.speed=0,r<4&&(e.ui.toast("The lamb looks at you, then follows."),i.escort="follow",e.quests.notify("interact","cr_lost_lamb"));else if(i.escort==="follow"){const o=e.data.place.pl_pasture,a=o.cm[0]/100,l=o.cm[1]/100;r>40||n.mounted?(i.speed=0,Math.random()<t*.2&&e.ui.bubble(i,"Baa!",2)):i.steer(n.pos.x,n.pos.z,4.2,t,2.5);const c=e.data.place.pl_low_wood_edge,h=Math.hypot(a-c.cm[0]/100,l-c.cm[1]/100),u=1-Math.hypot(a-i.pos.x,l-i.pos.z)/h;if(this.ambushes.length&&u>this.ambushes[0]&&!(this.wolves||[]).some(d=>!d.dead)){this.ambushes.shift();const d=e.data.creature.cr_grey_wolf;this.wolves=[0,1].map(f=>{const g=Math.random()*6.28,_=e.creatures.spawn(d,{x:i.pos.x+Math.cos(g)*22,z:i.pos.z+Math.sin(g)*22,r:3},{level:2});return _.noRespawn=!0,_.threat=i,_.home={x:i.pos.x,z:i.pos.z,r:60},_}),e.ui.toast("Wolves! Keep them off the lamb.","warn"),e.audio?.play("howl")}Math.hypot(a-i.pos.x,l-i.pos.z)<(o.radius_cm||3e3)/100*.6&&(i.escort="home",e.quests.notify("escort","cr_lost_lamb"))}else i.speed=0;i.attackable=!!(this.wolves||[]).some(o=>!o.dead&&o.threat===i)&&!1}}}const Vc={cr_meadow_horse:{beast:"horse",cols:["#7a4a2a","#b08a52","#9a9a96"]},cr_dapple_stag:{beast:"stag"},cr_pale_hind:{beast:"stag",col:"#c9b08a",scale:.85},cr_wild_white_stag:{beast:"stag",col:"#eeeae0",scale:1.2},cr_furrow_boar:{beast:"boar"},cr_furrowling:{beast:"piglet"},cr_grandmother_tusk:{beast:"boar",scale:1.5,col:"#6e5a4a"},cr_cliff_wyrmling:{beast:"wyrm"},cr_old_brasscrest:{beast:"wyrm",scale:1.6,col:"#c79a3a"},cr_shade_lizard:{beast:"lizard"},cr_wild_rift_strider:{beast:"horse",col:"#6f6a62",scale:1.5},cr_cragback:{beast:"horse",col:"#5d5850",scale:2.4},cr_driftstone:{beast:"driftstone"},cr_greater_driftstone:{beast:"driftstone",scale:1.6},cr_glade_sheep:{beast:"sheep"},cr_lost_lamb:{beast:"sheep",scale:.6},cr_grey_wolf:{beast:"wolf"},cr_tame_hind:{beast:"stag",col:"#c9b08a",scale:.85},cr_clover:{beast:"sheep",col:"#f0e8d8"},cr_bramble_ewe:{beast:"sheep"}},No={x:-1375,z:525,r:1100};class Wv{constructor(t){this.world=t,this.list=[];const e=t.data;for(const n of e.creatures.creatures)if(!(!Vc[n.id]||n.id==="cr_lost_lamb"))for(const i of n.spawns||[]){if(!i.cm)continue;const r=i.cm[0]/100,o=i.cm[1]/100;if(!(Math.hypot(r-No.x,o-No.z)>No.r))for(let a=0;a<(i.count||1);a++)this.spawn(n,{x:r,z:o,r:(i.radius_cm||2e3)/100})}}spawn(t,e,n={}){const i=Vc[t.id]||{beast:"boar"},r=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*e.r*.8;let a=e.x+Math.cos(r)*o,l=e.z+Math.sin(r)*o;this.world.walkable(a,l)||(a=e.x,l=e.z);const c=t.behaviour==="hostile"||t.behaviour==="territorial",h=new Br(this.world,{kind:"creature",id:t.id,name:t.name,level:t.level,beast:i.beast,scale:i.scale||1,colour:i.cols?i.cols[Math.random()*i.cols.length|0]:i.col,x:a,z:l,hostile:c,attackable:!0,maxHealth:t.health,radius:.7*(i.scale||1),...n});return h.def=t,h.home=e,h.xp=t.xp,h.state="idle",h.timer=Math.random()*4,h.yaw=Math.random()*6.28,h.attackTimer=0,h.abilityTimer=4+Math.random()*4,this.world.units.push(h),this.list.push(h),h}update(t){const e=this.world,n=e.player;for(const i of this.list){if(i.dead){i.deadFor=(i.deadFor||0)+t,i.deadFor>25&&!i.removed&&(i.removed=!0,i.remove()),i.deadFor>(i.def.respawn_s||60)&&!i.noRespawn&&this.respawn(i);continue}if(i.escort)continue;const r=i.def,o=i.threat&&!i.threat.dead?i.threat:null,a=Math.hypot(i.pos.x-i.home.x,i.pos.z-i.home.z);!o&&!n.dead&&i.hostile&&r.behaviour==="hostile"&&i.distTo(n)<14&&(i.threat=n),!o&&!n.dead&&r.behaviour==="territorial"&&i.distTo(n)<6+r.level&&(i.threat=n);for(const l of e.adventurers?.fighting||[])!i.threat&&l.target===i&&(i.threat=l);if(i.threat&&(i.threat.dead||a>i.home.r+45)&&(i.threat=null,i.state="leash"),i.state==="leash"){i.health=Math.min(i.maxHealth,i.health+i.maxHealth*t),i.steer(i.home.x,i.home.z,9,t,2)&&(i.state="idle");continue}if(i.threat){if(!r.attack){const l=i.threat,c=i.pos.x-l.pos.x,h=i.pos.z-l.pos.z,u=Math.hypot(c,h)||1;i.steer(i.pos.x+c/u*6,i.pos.z+h/u*6,(r.speeds?.run_cm_s||700)/100,t,.1),u>30&&(i.threat=null);continue}this.fight(i,i.threat,t);continue}if(r.behaviour==="skittish"&&i.distTo(n)<12&&!n.dead){const l=i.pos.x-n.pos.x,c=i.pos.z-n.pos.z,h=Math.hypot(l,c)||1;i.steer(i.pos.x+l/h*5,i.pos.z+c/h*5,6,t,.1);continue}if(i.timer-=t,i.goal)(i.steer(i.goal.x,i.goal.z,(r.speeds?.walk_cm_s||150)/100,t,.4)||i.timer<-8)&&(i.goal=null,i.timer=3+Math.random()*6);else if(i.speed=0,!i.action&&Math.random()<t*.3&&["horse","sheep","stag","boar","piglet"].includes(i.beast)&&i.play("graze",2.5),i.timer<=0){const l=Math.random()*6.28,c=Math.sqrt(Math.random())*i.home.r,h=i.home.x+Math.cos(l)*c,u=i.home.z+Math.sin(l)*c;e.walkable(h,u)&&(i.goal={x:h,z:u}),i.timer=4}}}fight(t,e,n){const i=t.def,r=i.attack,o=this.world,a=r.range_cm/100+e.radius;if(t.telling){if(t.telling.t-=n,t.speed=0,t.telling.t<=0){const c=t.telling.ab;t.telling=null,this.ability(t,e,c)}return}if(t.abilityTimer-=n,t.abilityTimer<=0&&r.abilities?.length&&t.canAct){const c=o.data.creatures.abilities.find(h=>h.id===r.abilities[Math.random()*r.abilities.length|0]);if(t.abilityTimer=8+Math.random()*5,c){t.telling={ab:c,t:c.tell_s||.6},t.faceTo(e.pos.x,e.pos.z),o.combat.fx.push(Fn(o,t.pos,1.6,"#ff9a4a",c.tell_s||.6)),e===o.player&&o.ui.toast(`${t.name} ${c.tell}`,"warn");return}}if(t.distTo(e)>a){t.steer(e.pos.x,e.pos.z,(i.speeds?.run_cm_s||600)/100*.8,n,a*.8);return}t.speed=0,t.faceTo(e.pos.x,e.pos.z),t.attackTimer-=n,t.attackTimer<=0&&t.canAct&&(t.attackTimer=r.interval_s,t.play("attack",.5),r.range_cm>600?o.combat.projectiles.push(Gc(o,t,e,()=>o.combat.hit(t,e,ys(r.damage)))):o.combat.hit(t,e,ys(r.damage)))}ability(t,e,n){const i=this.world,r=t.def.attack,o=[r.damage[0]*1.8,r.damage[1]*1.8];if(/rush|lunge|stamp/.test(n.id)){const a=e.pos.x-t.pos.x,l=e.pos.z-t.pos.z,c=Math.hypot(a,l)||1,h=Math.min(8,c+1),u=t.pos.x+a/c*h,d=t.pos.z+l/c*h;i.combat.dash(t,u,d,.35),setTimeout(()=>{!t.dead&&!e.dead&&Math.hypot(e.pos.x-u,e.pos.z-d)<2.4&&i.combat.hit(t,e,ys(o))},350)}else/toss|spit|shot/.test(n.id)?i.combat.projectiles.push(Gc(i,t,e,()=>i.combat.hit(t,e,ys(o)))):(i.combat.fx.push(Fn(i,t.pos,3,"#ff7a3a")),t.distTo(e)<3.5&&i.combat.hit(t,e,ys(o)))}respawn(t){const e=this.list.indexOf(t);t.removed||t.remove(),this.world.units=this.world.units.filter(n=>n!==t),this.list.splice(e,1),this.spawn(t.def,t.home)}}const ys=([s,t])=>s+Math.random()*(t-s);function Gc(s,t,e,n){const i=new Ut(new yi(.2),new Ee({color:"#bfe7ff",emissive:"#5fb6ff",emissiveIntensity:1.2}));return i.position.copy(t.pos).add(new D(0,t.height*.7,0)),s.scene.add(i),{done:!1,update(r){const o=e.pos.clone().add(new D(0,e.height*.6,0)),a=o.clone().sub(i.position),l=a.length();if(i.rotation.x+=r*8,i.rotation.y+=r*6,l<18*r||e.dead){this.done=!0,s.scene.remove(i),e.dead||n();return}i.position.addScaledVector(a.normalize(),18*r)}}}const Xn=s=>s[Math.random()*s.length|0],Wc=([s,t])=>s+Math.random()*(t-s),Xv=36,qv=new Set(["skysteps","waterfall_view","glide_before","glide_landed","ledge_view","first_sight_highcrown","player_landed"]);class $v{constructor(t){this.world=t;const e=t.data,n=e.ai_players;this.inChapter=r=>e.place[r]?.region===ss,this.archetypes={};for(const r of n.archetypes){const o=r.routine.filter(a=>this.inChapter(a.place)&&!["glide","queue"].includes(a.activity));o.length>=1&&(this.archetypes[r.id]={...r,routine:o})}this.roster=n.roster.filter(r=>this.archetypes[r.archetype]),this.list=[],this.fighting=[],this.chatTimer=8,this.swapTimer=200;const i=[...this.roster].sort(()=>Math.random()-.5).slice(0,Xv);for(const r of i)this.add(r,!1)}add(t,e){const n=this.world,i=n.data,r=this.archetypes[t.archetype],o=e?0:Math.random()*r.routine.length|0,a=e?i.place.pl_valley_gate:i.place[r.routine[o].place],l=this.spotIn(a),c=new Br(n,{kind:"adventurer",id:t.id,name:t.name,race:t.race,sex:t.sex,cls:t.class,level:t.level,x:l.x,z:l.z,title:i.guildName?.[t.guild]||"",attackable:!1});c.def=t,c.arch=r,c.step=o,c.timer=e?3:Wc([5,60]),c.maxHealth=c.health=n.combat.maxHealthFor(t.level,t.class),c.trained=new Set([3,4]),c.nextGreet=0,t.mount&&fi[t.mount]&&(c.mountKind=t.mount),this.startActivity(c),n.units.push(c),this.list.push(c),e&&this.say(c,"arriving","zone")}spotIn(t,e=0){const n=(t.radius_cm||1e3)/100*.8;for(let i=0;i<12;i++){const r=Math.random()*6.28,o=e||3+Math.sqrt(Math.random())*(n-3),a=t.cm[0]/100+Math.cos(r)*o,l=t.cm[1]/100+Math.sin(r)*o;if(this.world.walkable(a,l))return{x:a,z:l}}return{x:t.cm[0]/100,z:t.cm[1]/100}}startActivity(t){const e=t.arch.routine[t.step];t.activity=e.activity,t.goal=this.spotIn(this.world.data.place[e.place],e.spot==="rim"?3.4:0),t.travelling=!0,t.sitting=!1,t.timer=Wc(e.seconds||[30,60]),t.says=e.says||[],t.target=null}say(t,e,n=null){const i=this.world;if(qv.has(e))return;const r=i.data.lines.ai.filter(c=>c.situation===e);if(!r.length)return;const o=r.filter(c=>c.voice===t.def.voice),a=Xn(o.length?o:r),l=n||a.channel;l==="say"||l==="yell"?i.ui.bubble(t,a.text):i.ui.chat(l==="guild"?"guild":l,t.name,a.text,t)}update(t){const e=this.world,n=e.player;this.fighting=this.list.filter(i=>i.target&&!i.target.dead);for(const i of this.list){if(i.dead){i.deadFor=(i.deadFor||0)+t,i.deadFor>8&&(i.dead=!1,i.health=i.maxHealth,i.deadFor=0,i.threat=null,i.step=(i.step+1)%i.arch.routine.length,this.startActivity(i));continue}if(i.travelling){this.travel(i,t);continue}i.timer-=t,this.act(i,t),i.timer<=0&&!i.target&&(i.step=(i.step+1)%i.arch.routine.length,this.startActivity(i),Math.random()<.25&&i.says.length&&this.say(i,Xn(i.says))),!n.dead&&i.distTo(n)<6&&e.time>i.nextGreet&&!i.target&&(i.nextGreet=e.time+180,Math.random()<.35&&(i.faceTo(n.pos.x,n.pos.z),i.play("wave",1.2),this.say(i,"greet_player","say")))}if(this.chatTimer-=t,this.chatTimer<=0&&this.list.length){this.chatTimer=12+Math.random()*25;const i=Xn(this.list);if(Math.random()<.25){const r=Xn(e.data.lines.conversations.filter(a=>a.channel==="zone")),o=[i,Xn(this.list)];r?.turns.forEach((a,l)=>setTimeout(()=>e.ui.chat("zone",o[l%2].name,a.text,o[l%2]),l*3500))}else this.say(i,Xn(["nothing_in_particular","lfg","selling","quest_chatter","buying","guild_recruit"]),"zone")}if(this.swapTimer-=t,this.swapTimer<=0){this.swapTimer=180+Math.random()*180;const i=Xn(this.list.filter(r=>r.distTo(n)>40));if(i){this.say(i,"leaving","zone"),i.remove(),this.list=this.list.filter(a=>a!==i),e.units=e.units.filter(a=>a!==i);const r=new Set(this.list.map(a=>a.id)),o=Xn(this.roster.filter(a=>!r.has(a.id)));o&&this.add(o,!0)}}}travel(t,e){const n=this.world,i=Math.hypot(t.goal.x-t.pos.x,t.goal.z-t.pos.z),r=t.mountKind&&i>60;if(r&&!t.mount){const d=fi[t.mountKind];t.mount=Jh(d.beast,d.col),t.object.add(t.mount),t.body.position.y=t.mount.userData.seat-.55}!r&&t.mount&&i<20&&(t.object.remove(t.mount),t.mount=null,t.body.position.y=0);const o=t.mount?13:6.2,a=t.goal.x-t.pos.x,l=t.goal.z-t.pos.z,c=Math.hypot(a,l)||1;let h=a/c,u=l/c;for(const d of[0,.7,-.7,1.4,-1.4]){const f=Math.cos(d),g=Math.sin(d),_=h*f-u*g,m=h*g+u*f;if(n.walkable(t.pos.x+_*2,t.pos.z+m*2,t)){h=_,u=m;break}}t.steer(t.pos.x+h*Math.min(c,3),t.pos.z+u*Math.min(c,3),o,e,.2)&&c<1.2&&(t.travelling=!1),c<1.2&&(t.travelling=!1),t.mount&&hl(t.mount,e,t.speed)}act(t,e){switch(this.world,t.speed=0,t.activity){case"sit":case"sit_mounted":t.sitting=t.activity==="sit";break;case"dance":t.yaw+=e*3,t.action||t.play("wave",.8);break;case"train":!t.action&&Math.random()<e&&t.play(t.cls==="cl_archer"?"shoot":"swing",.5);break;case"collect":!t.action&&Math.random()<e*.4&&t.play("gather",1.2);break;case"browse_stalls":case"sell":case"look":case"stand":case"talk_to_npc":case"arrive":case"wander":Math.random()<e*.05&&(t.yaw+=(Math.random()-.5)*2);break;case"fight":this.hunt(t,e);break}}hunt(t,e){const n=this.world;if(!t.target||t.target.dead){t.target?.dead&&Math.random()<.3&&this.say(t,"kill_react"),t.target=null;let a=null,l=30;for(const c of n.creatures.list){if(c.dead||!c.attackable||!c.hostile||c.level>t.level+2||n.adventurers.fighting.some(u=>u!==t&&u.target===c))continue;const h=t.distTo(c);h<l&&(l=h,a=c)}if(!a){t.timer=Math.min(t.timer,2);return}t.target=a,a.threat=a.threat||t}const i=t.target,r=n.combat.skillsOf(t).filter(a=>a.target==="enemy"||a.target==="self_area"),o=Math.min(...r.map(a=>a.range_cm/100))+i.radius;if(t.distTo(i)>o){t.steer(i.pos.x,i.pos.z,6.2,e,o*.8);return}if(t.faceTo(i.pos.x,i.pos.z),t.health<t.maxHealth*.4&&t.cls==="cl_mender"){const a=n.data.class.cl_mender.skills[1];if(!n.combat.use(t,a,t))return}for(const a of[...r].sort((l,c)=>c.cooldown_s-l.cooldown_s))if(!n.combat.use(t,a,i))break;t.health<t.maxHealth*.3&&(t.health+=t.maxHealth*.2*e)}}const Fo="broken-sky-dawnglade-v1";class tu{constructor({data:t,scene:e,terrain:n,colliders:i,ui:r,audio:o,hero:a}){Object.assign(this,{data:t,scene:e,terrain:n,colliders:i,ui:r,audio:o}),this.units=[],this.time=0,t.guildName=Object.fromEntries(t.ai_players.guilds.map(l=>[l.id,l.name])),this.combat=new Mv(this),this.quests=new wv(this),this.player=new Ov(this,a),this.units.push(this.player),this.questHooks=new Gv(this),this.npcs=new kv(this),this.creatures=new Wv(this),this.adventurers=new $v(this),this.channelling=null,a.save&&this.load(a.save)}groundAt(t,e){return this.terrain.height(t,e)}walkable(t,e,n=null){const i=this.terrain;if(Math.abs(t)>i.extent-5||Math.abs(e)>i.extent-5)return!1;const[,,,r]=i.mask(t,e);if(r&&this.terrain.height(t,e)<this.terrain.height(t+6,e)-1.5&&r>.5&&n?.kind!=="player")return!1;if(n){const o=i.height(t,e)-i.height(n.pos.x,n.pos.z),a=Math.hypot(t-n.pos.x,e-n.pos.z)||.01;if(o/a>1.3)return!1}for(const o of this.colliders)if(Math.abs(o.x-t)<o.r+1&&Math.abs(o.z-e)<o.r+1&&Math.hypot(o.x-t,o.z-e)<o.r)return!1;return!0}enemiesNear(t,e,n){return this.units.filter(i=>!i.dead&&i!==t&&i.attackable&&i.kind==="creature"&&i.hostile!==!1&&Math.hypot(i.pos.x-e.x,i.pos.z-e.z)<n+i.radius)}friendsNear(t,e,n){return this.units.filter(i=>!i.dead&&(i.kind==="player"||i.kind==="adventurer")&&Math.hypot(i.pos.x-e.x,i.pos.z-e.z)<n)}npcPos(t){const e=this.npcs.units[t];return e?{x:e.pos.x,z:e.pos.z}:null}trainerPos(t){const e=Object.values(this.npcs.units).find(n=>n.trainerOf===t);return e?{x:e.pos.x,z:e.pos.z}:null}nextObjectPoint(t){return this.npcs.objects.nextPoint(t)}giveItem(t,e=1){const n=this.player;n.bag[t]=(n.bag[t]||0)+e;const i=this.data.item[t];this.ui.loot(`${i?.name||t}${e>1?` ×${e}`:""}`)}giveXp(t){const e=this.player;e.level>=this.data.classes.levels.zone_top_level||(e.xp+=t,this.ui.floating(e,`+${t} XP`,"#c6a7ff"),e.levelUp(),this.ui.refresh())}channel(t,e,n){this.channelling={label:t,dur:e,t:0,done:n,x:this.player.pos.x,z:this.player.pos.z}}onDamage(t,e,n,i){(e===this.player||t===this.player)&&(this.player.outOfCombat=0),(t===this.player||e===this.player||t.kind==="adventurer"&&this.player.distTo(e)<25)&&this.ui.floating(e,`${n}${i?"!":""}`,e===this.player?"#ff6a5a":i?"#ffd23a":"#ffffff",i),t===this.player&&e.kind==="creature"&&!e.threat&&(e.threat=t),e===this.player?this.audio?.play("hurt"):t===this.player&&this.audio?.play("hit")}onHeal(t,e,n){(e===this.player||t===this.player)&&this.ui.floating(e,`+${n}`,"#7dff8a")}onKill(t,e){if(e===this.player){this.ui.death(),this.audio?.play("death");return}e.kind==="creature"&&((t===this.player||e.tappedBy===this.player)&&(this.giveXp(this.combat.killXp(this.player,e)),this.quests.notify("kill",e.id),Math.random()<.6&&(this.player.silver+=1)),this.player.target===e&&(this.player.target=null))}revive(){const t=this.player,e=this.data.place.pl_five_hands_fountain;t.dead=!1,t.health=Math.round(t.maxHealth*.6),t.pos.set(e.cm[0]/100+3,0,e.cm[1]/100+3),t.pos.y=this.groundAt(t.pos.x,t.pos.z),t.body.rotation.z=0,t.target=null;for(const n of this.creatures.list)n.threat===t&&(n.threat=null)}update(t){this.time+=t;const e=this.player;if(this.channelling){const n=this.channelling;n.t+=t,Math.hypot(e.pos.x-n.x,e.pos.z-n.z)>.3||e.dead?(this.channelling=null,this.ui.toast("Interrupted.","error")):n.t>=n.dur&&(this.channelling=null,n.done())}for(const n of this.creatures.list)!n.tappedBy&&n.threat&&(n.tappedBy=n.threat);this.npcs.update(t),this.creatures.update(t),this.adventurers.update(t),this.questHooks.update(t),this.combat.update(t);for(const n of this.units){const i=Math.abs(n.pos.x-e.pos.x)+Math.abs(n.pos.z-e.pos.z)>260;n.object.visible=!i||n.kind==="player",!i||n===e?n.update(t):n.kind!=="player"&&(n.pos.y=this.groundAt(n.pos.x,n.pos.z),n.object.position.copy(n.pos))}}save(){const t=this.player,e={hero:{name:t.name,race:t.race,cls:t.cls,sex:t.sex,colour:t.colour},level:t.level,xp:t.xp,silver:t.silver,bag:t.bag,trained:[...t.trained],mountKind:t.mountKind,guild:t.guild||null,pos:[t.pos.x,t.pos.z],quests:this.quests.save()};try{localStorage.setItem(Fo,JSON.stringify(e))}catch{}}load(t){const e=this.player;e.level=t.level||1,e.xp=t.xp||0,e.silver=t.silver||0,e.bag=t.bag||{},e.trained=new Set(t.trained||[]),e.guild=t.guild,t.mountKind&&e.setMount(t.mountKind),e.maxHealth=this.combat.maxHealthFor(e.level,e.cls),e.health=e.maxHealth,t.pos&&(e.pos.x=t.pos[0],e.pos.z=t.pos[1]),this.quests.load(t.quests),this.quests.state.q_home_before_dark?.status==="active"&&this.questHooks.spawnLamb()}static saved(){try{return JSON.parse(localStorage.getItem(Fo))}catch{return null}}static forget(){try{localStorage.removeItem(Fo)}catch{}}}const Ge=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},Vt=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Yv={sk_hew:"⚔️",sk_shield_rush:"🛡️",sk_ringing_blow:"🔨",sk_stand_fast:"🗿",sk_quick_shot:"🏹",sk_drawn_shot:"🎯",sk_splitting_volley:"🌠",sk_leap_back:"↩️",sk_rune_bolt:"🔹",sk_falling_shard:"💎",sk_rune_ring:"⭕",sk_stonehold:"🪨",sk_dawn_spark:"☀️",sk_mending_light:"💛",sk_quiet_ground:"🌿",sk_warding_glow:"🔆",sk_twin_cut:"✂️",sk_slip_step:"💨",sk_low_cut:"🦵",sk_six_cuts:"🌪️"};class jv{constructor(t,e){this.root=t,this.camera=e,this.world=null,t.innerHTML=`
      <div id="me" class="frame"><div class="who"></div><div class="bar hp"><i></i><span></span></div><div class="bar xp"><i></i><span></span></div></div>
      <div id="target" class="frame" hidden><div class="who"></div><div class="bar hp"><i></i><span></span></div><div class="fx"></div></div>
      <div id="tracker"></div>
      <div id="castbar" hidden><i></i><span></span></div>
      <div id="actions"></div>
      <div id="chat"><div class="log"></div><div class="tabs"><b data-c="all" class="on">All</b><b data-c="zone">Zone</b><b data-c="guild">Guild</b></div></div>
      <canvas id="minimap" width="200" height="200"></canvas>
      <div id="arrow">➤</div>
      <div id="toasts"></div>
      <div id="banner"></div>
      <div id="subtitle"></div>
      <div id="layer"></div>
      <div id="window" hidden></div>
      <div id="menu"><button data-k="KeyL" title="Quest log (L)">📜</button><button data-k="KeyB" title="Bag (B)">🎒</button><button data-k="KeyC" title="Character (C)">👤</button><button data-k="KeyH" title="Help (H)">❔</button></div>
      <div id="stick" hidden><i></i></div>`,this.$=n=>t.querySelector(n),this.chatFilter="all",this.$("#chat .tabs").addEventListener("click",n=>{const i=n.target.dataset.c;if(i){this.chatFilter=i;for(const r of this.$("#chat .tabs").children)r.classList.toggle("on",r.dataset.c===i);for(const r of this.$("#chat .log").children)r.hidden=i!=="all"&&r.dataset.c!==i}}),this.$("#menu").addEventListener("click",n=>{const i=n.target.closest("button")?.dataset.k;i&&this.world.input.press(i)}),this.floaters=[],this.bubbles=[],this.v=new D}attach(t){this.world=t,this.buildActions(),this.refresh()}buildActions(){const t=this.world,e=t.player,n=this.$("#actions");n.innerHTML="";const i=t.data.class[e.cls];for(const c of i.skills){const h=Ge("button","skill",`<span class="ico">${Yv[c.id]||"•"}</span><kbd>${c.slot}</kbd><i class="cd"></i>`);h.title=`${c.name} — ${c.does}${c.cast_time_s?` (${c.cast_time_s} s cast)`:""}${c.cooldown_s?`, ${c.cooldown_s} s cooldown`:""}`,h.dataset.skill=c.id,h.addEventListener("click",()=>t.input.press(`Digit${c.slot}`)),n.appendChild(h)}const r=Ge("button","skill util",'<span class="ico">🐎</span><kbd>M</kbd>');r.title="Mount / dismount (M)",r.addEventListener("click",()=>t.input.press("KeyM")),n.appendChild(r);const o=Ge("button","skill util",'<span class="ico">✋</span><kbd>F</kbd>');o.title="Talk / use (F)",o.addEventListener("click",()=>t.input.press("KeyF")),n.appendChild(o);const a=Ge("button","skill util touch-only",'<span class="ico">⤒</span>');a.addEventListener("click",()=>t.input.press("Space")),n.appendChild(a);const l=Ge("button","skill util touch-only",'<span class="ico">🎯</span>');l.addEventListener("click",()=>t.input.press("Tab")),n.appendChild(l)}update(t){const e=this.world,n=e.player,i=this.$("#me");i.querySelector(".who").textContent=`${n.name} · level ${n.level} ${e.data.class[n.cls].name}`,Oo(i.querySelector(".hp"),n.health/n.maxHealth,`${Math.ceil(n.health)} / ${n.maxHealth}`);const r=e.data.classes.levels,o=r.xp_to_next[n.level-1];Oo(i.querySelector(".xp"),n.level>=r.zone_top_level?1:n.xp/o,n.level>=r.zone_top_level?"top level for this valley":`${n.xp} / ${o} XP · ${n.silver} silver`);const a=n.target,l=this.$("#target");l.hidden=!a,a&&(l.querySelector(".who").innerHTML=`${Vt(a.name)} <small>${a.kind==="creature"?`level ${a.level}`:Vt(a.title||(a.kind==="adventurer"?`level ${a.level} ${e.data.class[a.cls]?.name||""}`:""))}</small>`,l.classList.toggle("hostile",!!(a.hostile&&a.attackable)),Oo(l.querySelector(".hp"),a.health/a.maxHealth,a.dead?"dead":`${Math.ceil(a.health)} / ${a.maxHealth}`),l.querySelector(".fx").textContent=a.effects.map(d=>({stun:"💫 stunned",root:"🪨 held",slow:"🐌 slowed",guard:"🗿 guarded",absorb:"🔆 warded"})[d.kind]||"").join(" "));for(const d of this.$("#actions").querySelectorAll("[data-skill]")){const f=e.data.class[n.cls].skills.find(S=>S.id===d.dataset.skill),g=e.combat.skillsOf(n).includes(f);d.classList.toggle("locked",!g);const _=Math.max(n.cooldowns[f.id]||0,n.cooldowns.gcd||0),m=(n.cooldowns[f.id]||0)>0?f.cooldown_s:e.data.classes.global_cooldown_s;d.querySelector(".cd").style.height=`${_>0?Math.min(1,_/m)*100:0}%`;const p=f.target==="enemy"&&a&&!a.dead&&n.distTo(a)>f.range_cm/100+a.radius+.6;d.classList.toggle("far",!!p)}const c=this.$("#castbar"),h=n.cast||e.channelling&&{skill:{name:e.channelling.label},t:e.channelling.t,dur:e.channelling.dur};c.hidden=!h,h&&(c.querySelector("i").style.width=`${Math.min(1,h.t/h.dur)*100}%`,c.querySelector("span").textContent=h.skill.name),this.updateFloaters(t),this.updateMinimap(),this.updateArrow();const u=this.$("#stick");if(u.hidden=!e.input.stickAt,e.input.stickAt){const d=e.input.stickAt;u.style.left=`${d.x0}px`,u.style.top=`${d.y0}px`,u.firstChild.style.transform=`translate(${d.x-d.x0}px, ${d.y-d.y0}px)`}}refresh(){const t=this.world;if(!t)return;const e=t.quests,n=this.$("#tracker"),i=Object.keys(e.state).filter(r=>e.state[r].status!=="done");n.innerHTML=i.length?"<h3>Quests</h3>":"";for(const r of i.slice(0,5)){const o=t.data.quest[r],a=Ge("div","q"+(e.state[r].status==="ready"?" ready":""),`<b>${Vt(o.title)}</b>${e.progressText(o).map(l=>`<p>${Vt(l.replace("({n}/4)",""))}</p>`).join("")}`);a.addEventListener("click",()=>{e.tracked=[r,...e.tracked.filter(l=>l!==r)],this.refresh()}),e.tracked[0]===r&&a.classList.add("on"),n.appendChild(a)}t.save()}toast(t,e=""){const n=Ge("div",`toast ${e}`,Vt(t));for(this.$("#toasts").appendChild(n),setTimeout(()=>n.classList.add("out"),2600),setTimeout(()=>n.remove(),3200);this.$("#toasts").children.length>5;)this.$("#toasts").firstChild.remove()}loot(t){this.toast(`You receive: ${t}`,"loot")}banner(t){const e=this.$("#banner");e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}subtitle(t){const e=this.$("#subtitle");e.textContent=t,e.classList.add("show"),clearTimeout(this._sub),this._sub=setTimeout(()=>e.classList.remove("show"),7e3)}chat(t,e,n,i){const r=this.$("#chat .log"),o=Ge("p",t,`<b>[${t==="zone"?"Zone":t==="guild"?"Guild":t==="say"?"Say":t}] ${Vt(e)}:</b> ${Vt(n)}`);for(o.dataset.c=t,o.hidden=this.chatFilter!=="all"&&this.chatFilter!==t,r.appendChild(o);r.children.length>60;)r.firstChild.remove();r.scrollTop=r.scrollHeight}bubble(t,e,n=5){const i=Ge("div","bubble",Vt(e));this.$("#layer").appendChild(i),this.bubbles=this.bubbles.filter(r=>r.u===t?(r.e.remove(),!1):!0),this.bubbles.push({u:t,e:i,life:n}),t.kind!=="player"&&t.distTo(this.world.player)<30&&t.kind!=="creature"&&this.chat("say",t.name,e,t)}floating(t,e,n,i=!1){const r=Ge("div","floater"+(i?" big":""),Vt(e));r.style.color=n,this.$("#layer").appendChild(r),this.floaters.push({u:t,e:r,t:0,dx:(Math.random()-.5)*40})}project(t,e){return this.v.copy(t.pos),this.v.y+=e,this.v.project(this.camera),this.v.z>1?null:{x:(this.v.x*.5+.5)*innerWidth,y:(-this.v.y*.5+.5)*innerHeight}}updateFloaters(t){for(const e of this.floaters){e.t+=t;const n=this.project(e.u,e.u.height+.6);if(!n){e.e.style.display="none";continue}e.e.style.display="",e.e.style.transform=`translate(${n.x+e.dx}px, ${n.y-e.t*60}px) translate(-50%, -50%)`,e.e.style.opacity=1-Math.max(0,e.t-.6)/.6}this.floaters=this.floaters.filter(e=>e.t>1.2?(e.e.remove(),!1):!0);for(const e of this.bubbles){e.life-=t;const n=this.project(e.u,e.u.height+.95),i=e.u.distTo(this.world.player)>45;if(!n||i){e.e.style.display="none";continue}e.e.style.display="",e.e.style.transform=`translate(${n.x}px, ${n.y}px) translate(-50%, -100%)`}this.bubbles=this.bubbles.filter(e=>e.life<=0?(e.e.remove(),!1):!0)}updateMinimap(){const t=this.world,e=t.player,n=this.$("#minimap"),i=n.getContext("2d"),r=120,o=n.width/(2*r);if(!this.mapBg||Math.hypot(e.pos.x-this.mapAt.x,e.pos.z-this.mapAt.z)>20){this.mapAt={x:e.pos.x,z:e.pos.z};const u=document.createElement("canvas");u.width=u.height=160;const d=u.getContext("2d"),f=d.createImageData(160,160),g=r+40;for(let _=0;_<160;_++)for(let m=0;m<160;m++){const p=this.mapAt.x+(m/160-.5)*2*g,S=this.mapAt.z+(_/160-.5)*2*g,[M,v,T,w]=t.terrain.mask(p,S),C=t.terrain.height(p,S);let A=[96,128,62];T&&(A=[62,92,46]),v&&(A=[190,168,92]),M>.3&&(A=[170,140,100]),w&&(A=[70,120,160]);const x=.85+Math.max(-.15,Math.min(.15,(C-t.terrain.height(p+3,S+3))*.1));f.data.set([A[0]*x,A[1]*x,A[2]*x,255],(_*160+m)*4)}d.putImageData(f,0,0),this.mapBg=u,this.mapR=g}i.save(),i.clearRect(0,0,n.width,n.height),i.beginPath(),i.arc(100,100,98,0,Math.PI*2),i.clip();const a=n.width/(2*r),l=2*this.mapR*a;i.drawImage(this.mapBg,100+(this.mapAt.x-e.pos.x-this.mapR)*a,100+(this.mapAt.z-e.pos.z-this.mapR)*a,l,l);for(const u of t.colliders)u.r>2&&(i.fillStyle="#6b4a3a",i.fillRect(100+(u.x-e.pos.x)*o-u.r*o*.7,100+(u.z-e.pos.z)*o-u.r*o*.7,u.r*o*1.4,u.r*o*1.4));const c=(u,d,f,g=3)=>{const _=100+(u-e.pos.x)*o,m=100+(d-e.pos.z)*o;i.fillStyle=f,i.beginPath(),i.arc(_,m,g,0,6.3),i.fill()};for(const u of t.units)if(!(u===e||u.dead||Math.abs(u.pos.x-e.pos.x)>r||Math.abs(u.pos.z-e.pos.z)>r))if(u.kind==="npc"){const d=t.quests.markFor(u.id);d==="!"||d==="?"?(i.fillStyle="#ffd23a",i.font="bold 14px Georgia",i.fillText(d,100+(u.pos.x-e.pos.x)*o-3,100+(u.pos.z-e.pos.z)*o+5)):c(u.pos.x,u.pos.z,"#9cff8a",2)}else u.kind==="adventurer"?c(u.pos.x,u.pos.z,"#a8d8ff",2):u.hostile&&c(u.pos.x,u.pos.z,"#ff6a4a",2);const h=this.waypoint();h&&c(Math.max(e.pos.x-r,Math.min(e.pos.x+r,h.x)),Math.max(e.pos.z-r,Math.min(e.pos.z+r,h.z)),"#ffd23a",4),i.restore(),i.save(),i.translate(100,100),i.rotate(-e.yaw+Math.PI),i.fillStyle="#fff",i.beginPath(),i.moveTo(0,-8),i.lineTo(5,6),i.lineTo(0,3),i.lineTo(-5,6),i.fill(),i.restore(),i.strokeStyle="#c9a85a",i.lineWidth=3,i.beginPath(),i.arc(100,100,98,0,6.3),i.stroke(),i.fillStyle="#e8dcc0",i.font="bold 13px Georgia",i.fillText("N",95,16)}waypoint(){const t=this.world.quests,e=t.tracked.find(n=>t.state[n]&&t.state[n].status!=="done");return e?t.waypoint(this.world.data.quest[e]):null}updateArrow(){const t=this.world,e=t.player,n=this.$("#arrow"),i=this.waypoint();if(!i){n.hidden=!0;return}const r=Math.hypot(i.x-e.pos.x,i.z-e.pos.z);n.hidden=r<8;const o=Math.atan2(i.x-e.pos.x,i.z-e.pos.z)-t.cam.yaw;n.style.transform=`translateX(-50%) rotate(${-o-Math.PI/2}rad)`,n.dataset.d=`${Math.round(r)} m`}open(t,e=""){const n=this.$("#window");return n.className=e,n.innerHTML=`<button class="x" title="Close">✕</button>${t}`,n.hidden=!1,n.querySelector(".x").onclick=()=>this.close(),n}close(){this.$("#window").hidden=!0}get isOpen(){return!this.$("#window").hidden}dialog(t,e,n){const r=this.open(`<h2>${Vt(t.name)}</h2>${t.title?`<p class="sub">${Vt(t.title)}</p>`:""}<p class="say">${Vt(e).replace(/\n/g,"<br>")}</p><div class="opts"></div>`,"dialog").querySelector(".opts");for(const a of n){const l=Ge("button",a.kind||"",Vt(a.label));l.onclick=()=>a.run(),r.appendChild(l)}const o=Ge("button","bye","Goodbye");o.onclick=()=>this.close(),r.appendChild(o)}questWindow(t,e,n){const i=this.world,r=t.text,o=t.rewards||{},a=e==="offer"?r.offer:e==="complete"?r.completion:r.progress,l=(o.items||[]).map(f=>`<li>${Vt(i.data.item[f.item]?.name||f.item)}${f.count>1?` ×${f.count}`:""}</li>`).join(""),c=e==="offer"?`<h4>Objectives</h4><ul>${t.steps.flatMap(f=>f.objectives).map(f=>`<li>${Vt(f.tracker.replace("({n}/4)",""))}</li>`).join("")}</ul>`:"",u=this.open(`<h2>${Vt(t.title)}</h2><p class="sub">Level ${t.level} · ${Vt(n.name)}</p><p class="say">${Vt(a)}</p>${c}
      <h4>Rewards</h4><p>${o.xp?`${o.xp} XP`:""}${o.silver?` · ${o.silver} silver`:""}</p><ul>${l}</ul><div class="opts"></div>`,"quest").querySelector(".opts"),d=(f,g,_="take")=>{const m=Ge("button",_,f);m.onclick=g,u.appendChild(m)};e==="offer"&&d("Accept",()=>{i.quests.accept(t.id),this.close()}),e==="complete"&&d("Complete quest",()=>{i.quests.complete(t.id),this.close()}),d(e==="offer"?"Decline":"Close",()=>this.close(),"bye")}mountWindow(t){const e=this.world,n=["mount_riding_horse","mount_white_stag","mount_war_boar","mount_wyrmling","mount_dusk_lizard","mount_rift_strider"],i=e.data.quest.q_a_mount_of_your_own.steps[1].objectives[0].say,o=this.open(`<h2>Oswin's paddock</h2><p class="say">${Vt(i)}</p><div class="mounts"></div>`,"mountwin").querySelector(".mounts");for(const a of n){const l=Ge("button",e.player.mountKind===a?"on":"",`<span>${{mount_riding_horse:"🐎",mount_white_stag:"🦌",mount_war_boar:"🐗",mount_wyrmling:"🐉",mount_dusk_lizard:"🦎",mount_rift_strider:"🪨"}[a]}</span>${fi[a].name}`);l.onclick=()=>{e.player.dismount(),e.player.setMount(a),t&&e.quests.notify("choose_mount","ob_paddock_gate"),this.toast(`${fi[a].name} is yours. Press M to ride.`,"done"),this.close()},o.appendChild(l)}}guildWindow(){const t=this.world,e=t.player,n=this.open(`<h2>The Ledger of Banners</h2><p class="sub">Yrvane's book. Sign under a banner, or raise your own.</p><div class="guilds"></div>
      <h4>Found a guild</h4><div class="found"><input maxlength="24" placeholder="A name of 3 to 24 letters"><button class="take">Found</button></div>`,"guildwin"),i=n.querySelector(".guilds");for(const o of t.data.ai_players.guilds){const a=Ge("button",e.guild===o.id?"on":"",`<b>${Vt(o.name)}</b> <small>${o.members} members · ${Vt(o.colour)}</small><br><i>${Vt(o.motto)}</i>`);a.onclick=()=>this.joinGuild(o.id,o.name),i.appendChild(a)}const r=n.querySelector(".found input");n.querySelector(".found button").onclick=()=>{const o=r.value.trim();if(!/^[A-Za-z][A-Za-z ]{2,23}$/.test(o))return this.toast("Yrvane frowns: 3 to 24 letters and spaces.","error");this.joinGuild("g_own",o)}}joinGuild(t,e){const n=this.world,i=n.player;i.guild=t,i.guildName=e,n.quests.notify("guild","ob_guild_ledger"),this.toast(`You sign the ledger under ${e}.`,"done");const r=n.adventurers.list.filter(o=>o.def.guild===t);r.length&&setTimeout(()=>this.chat("guild",r[0].name,["welcome!","Welcome to the banner.","o/ new face","welcome welcome"][Math.random()*4|0]),1500),this.close()}questLog(){const t=this.world,e=t.quests,n=e.list().map(i=>{const r=e.status(i.id);return`<li class="${r}"><b>${Vt(i.title)}</b> <small>level ${i.level} · ${{available:"can be taken",locked:"not yet",active:"in progress",ready:"ready to hand in",done:"done"}[r]}</small>${e.state[i.id]&&r!=="done"?`<p>${Vt(i.text.log)}</p>`:""}</li>`}).join("");this.open(`<h2>Quest log — Dawnglade</h2><ul class="log">${n}</ul>`,"questlog")}bag(){const t=this.world,e=t.player,n=Object.entries(e.bag).filter(([,i])=>i>0).map(([i,r])=>{const o=t.data.item[i];return`<li><b>${Vt(o?.name||i)}</b>${r>1?` ×${r}`:""}<br><small>${Vt(o?.description||"")}</small></li>`}).join("");this.open(`<h2>Bag</h2><p class="sub">${e.silver} silver</p><ul class="bag">${n||"<li>Empty.</li>"}</ul>`,"bagwin")}character(){const t=this.world,e=t.player,n=t.data.race[e.race],i=t.data.class[e.cls];this.open(`<h2>${Vt(e.name)}</h2><p class="sub">Level ${e.level} ${Vt(n.name)} ${Vt(i.name)}${e.guildName?` · ${Vt(e.guildName)}`:""}${e.mountKind?` · rides a ${fi[e.mountKind].name}`:""}</p>
      <p>${Vt(i.description)}</p><h4>${Vt(n.trait?.name||"")}</h4><p>${Vt(n.trait?.does||"")}</p>
      <h4>Skills</h4><ul>${i.skills.map(r=>`<li class="${t.combat.skillsOf(e).includes(r)?"":"locked"}"><b>${r.slot}. ${Vt(r.name)}</b> — ${Vt(r.does)}${r.learned_at_level>1?` <small>(level ${r.learned_at_level}, from your trainer)</small>`:""}</li>`).join("")}</ul>
      <p><button class="bye" id="restart">Start a new hero</button></p>`,"charwin"),this.$("#restart").onclick=()=>{confirm("Forget this hero and start again?")&&(localStorage.removeItem("broken-sky-dawnglade-v1"),location.reload())}}help(){this.open(`<h2>How to play</h2><ul class="help">
      <li><b>Move</b>: W A S D (or Z Q S D), arrows. Hold both mouse buttons to run forward. <b>Look</b>: drag with the mouse. <b>Zoom</b>: wheel.</li>
      <li><b>Jump</b>: Space. <b>Mount</b>: M (after Oswin's quest).</li>
      <li><b>Target</b>: click a creature or press Tab. <b>Skills</b>: 1, 2, 3, 4. Learn 3 and 4 from your trainer at the Yard.</li>
      <li><b>Talk / use</b>: click a person or a thing, or press F next to it.</li>
      <li><b>Quest log</b>: L. <b>Bag</b>: B. <b>Character</b>: C. Esc closes a window.</li>
      <li>On a phone: left thumb moves, right thumb looks, tap to target or talk.</li>
      <li>Yellow <b>!</b>: a quest to take. Yellow <b>?</b>: a quest to hand in. The golden arrow points to your tracked quest.</li></ul>
      <p class="sub">The other heroes you meet are simulated adventurers from the original game. Nobody else is online.</p>`,"helpwin")}death(){const t=this.open('<h2>You have fallen</h2><p class="say">The valley is kind to the careless, mostly. You wake by the Five Hands Fountain.</p><div class="opts"><button class="take">Wake at the fountain</button></div>',"deathwin");t.querySelector(".x").remove(),t.querySelector(".take").onclick=()=>{this.world.revive(),this.close()}}}function Oo(s,t,e){s.querySelector("i").style.width=`${Math.max(0,Math.min(1,t))*100}%`,s.querySelector("span").textContent=e}class Kv{constructor(){this.ctx=null,this.amb=null}unlock(){if(this.ctx)return;try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination);const t=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),e=t.getChannelData(0);let n=0;for(let o=0;o<e.length;o++)n=.98*n+.02*(Math.random()*2-1),e[o]=n*4;const i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=600,this.amb=this.ctx.createGain(),this.amb.gain.value=.06,i.connect(r).connect(this.amb).connect(this.master),i.start(),addEventListener("pointerdown",()=>this.ctx.resume(),{once:!0})}tone(t,e,n="sine",i=.2,r=0,o=0){const a=this.ctx;if(!a)return;const l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=n,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t+r),l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(i,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.05)}noise(t,e=1500,n=.25){const i=this.ctx;if(!i)return;const r=i.createBuffer(1,i.sampleRate*t,i.sampleRate),o=r.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=(Math.random()*2-1)*(1-h/o.length);const a=i.createBufferSource();a.buffer=r;const l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=e;const c=i.createGain();c.gain.value=n,a.connect(l).connect(c).connect(this.master),a.start()}play(t){switch(t){case"hit":this.noise(.12,2200,.3),this.tone(140,.1,"square",.08,-60);break;case"hurt":this.noise(.15,700,.35);break;case"quest":this.tone(523,.18,"triangle",.15),this.tone(784,.3,"triangle",.15,0,.12);break;case"ready":this.tone(659,.2,"triangle",.15),this.tone(880,.35,"triangle",.15,0,.15);break;case"done":[523,659,784,1047].forEach((e,n)=>this.tone(e,.35,"triangle",.14,0,n*.09));break;case"level":[392,523,659,784,1047,1319].forEach((e,n)=>this.tone(e,.5,"sine",.13,0,n*.07));break;case"pick":this.tone(1200,.12,"sine",.1,400);break;case"mount":this.noise(.3,400,.2),this.tone(220,.25,"sawtooth",.04,-80);break;case"death":this.tone(220,1.2,"sine",.2,-150);break;case"howl":this.tone(420,1.4,"sine",.08,260),this.tone(410,1.6,"sine",.05,180,.2);break}}update(t,e,n){if(!this.amb)return;const i=n.cur?.rain||0,r=n.cur?.wind||2;this.amb.gain.value+=(.03+r*.006+i*.08-this.amb.gain.value)*Math.min(1,t)}}const Zv={cl_knight:"🛡️",cl_archer:"🏹",cl_mage:"✨",cl_mender:"🕯️",cl_skirmisher:"🗡️"},Xc=["#40618e","#7a3f2f","#3f6b4a","#6b3f6b","#8a7240","#2f2f3a"];function Jv(s){return new Promise(t=>{const e=s.races.races.filter(h=>h.playable!==!1),n=s.classes.classes,i={race:e[0].id,cls:n[0].id,sex:"female",colour:Xc[0]},r=document.createElement("div");r.id="heroScreen",r.innerHTML=`
      <h1>The Broken Sky</h1><p class="sub">Chapter 1: Dawnglade · make your hero</p>
      <div class="cols">
        <section><h3>People</h3><div class="choices races"></div><p class="about race"></p></section>
        <section><h3>Class</h3><div class="choices classes"></div><p class="about cls"></p></section>
        <section><h3>Name</h3><input id="heroName" maxlength="16" placeholder="Your hero's name" autocomplete="off">
          <h3>Body</h3><div class="choices sex"><button data-v="female" class="on">Woman</button><button data-v="male">Man</button></div>
          <h3>Colour</h3><div class="choices colours">${Xc.map((h,u)=>`<button data-v="${h}" style="background:${h}" class="${u?"":"on"}"></button>`).join("")}</div>
          <button id="heroGo">Enter Dawnglade</button></section>
      </div>`,document.body.appendChild(r);const o=h=>r.querySelector(h),a=(h,u,d,f)=>{const g=o(h);for(const _ of u){const m=document.createElement("button");m.innerHTML=f(_),m.dataset.v=_.id,m.onclick=()=>{i[d]=_.id,l()},g.appendChild(m)}};a(".races",e,"race",h=>Vt(h.name)),a(".classes",n,"cls",h=>`${Zv[h.id]||""} ${Vt(h.name)}`);for(const h of o(".sex").children)h.onclick=()=>{i.sex=h.dataset.v,l()};for(const h of o(".colours").children)h.onclick=()=>{i.colour=h.dataset.v,l()};const l=()=>{for(const d of o(".races").children)d.classList.toggle("on",d.dataset.v===i.race);for(const d of o(".classes").children)d.classList.toggle("on",d.dataset.v===i.cls);for(const d of o(".sex").children)d.classList.toggle("on",d.dataset.v===i.sex);for(const d of o(".colours").children)d.classList.toggle("on",d.dataset.v===i.colour);const h=s.race[i.race],u=s.class[i.cls];o(".about.race").innerHTML=`${Vt(h.fits||"")}<br><b>${Vt(h.trait?.name||"")}</b>: ${Vt(h.trait?.does||"")}`,o(".about.cls").innerHTML=`<i>${Vt(u.role)} · ${Vt(u.weapon)}</i><br>${Vt(u.description)}`};l();const c=s.names?.heroes||["Aster","Brannoc","Ilse","Tamsin","Varro","Oriel"];o("#heroName").value="",o("#heroGo").onclick=()=>{let h=o("#heroName").value.trim().replace(/[^A-Za-zÀ-ÿ' -]/g,"");h.length<2&&(h=c[Math.random()*c.length|0]),h=h[0].toUpperCase()+h.slice(1),r.remove(),t({name:h,...i})}})}const ul=new URLSearchParams(location.search),rs=s=>document.querySelector(s),eu=rs("#scene"),Os=matchMedia("(pointer: coarse)").matches,nu=ul.get("q")||(Os?"low":"high"),Bs=(s,t)=>{rs("#progress").style.width=`${Math.round(s*100)}%`,rs("#status").textContent=t},qc=["view_05_dawnglade","view_02_gate_court","view_04_long_look","view_06_hewnwood","view_09_sheafton","view_10_crownwater"];rs("#loadingPicture").src=`data/pictures/${qc[Math.random()*qc.length|0]}.jpg`;const nn=new u_({canvas:eu,antialias:!Os,powerPreference:"high-performance"});nn.setPixelRatio(Math.min(devicePixelRatio,Os?1.5:2));nn.setSize(innerWidth,innerHeight,!1);nn.shadowMap.enabled=!0;nn.shadowMap.type=Qc;nn.toneMapping=eh;nn.toneMappingExposure=1.05;const fn=new ja,hn=new tn(60,innerWidth/innerHeight,.3,9e3);H_();fn.fog=new Ya(10466248,1/9e3);const Mi=await d_((s,t)=>Bs(s*.6,`Reading ${t}…`));Bs(.62,"Raising the valley…");await Hr();const Ye=new p_(Mi,fn),zn=new Ef(16777215,3);zn.castShadow=!0;zn.shadow.mapSize.set(Os?1024:2048,Os?1024:2048);Object.assign(zn.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:200});zn.shadow.bias=-4e-4;zn.shadow.normalBias=.04;fn.add(zn,zn.target);const dl=new Sf(12374783,5917232,1);fn.add(dl);const Qv=Number(ul.get("heure"))||16.5,$i=new ev(nn,fn,{quality:qh[nu==="low"?"low":"high"],sun:zn,hemi:dl,hour:Qv,weather:ul.get("meteo")||"clair"});$i.speed=1/120;Bs(.7,"Building Dawnglade…");await Hr();const fl=R_(fn,Mi,Ye);C_(fn,Mi,Ye);const tx=P_(fn,Mi,Ye);Bs(.78,"Growing the woods…");await Hr();const ex={x:-1250,z:450},nx={height:(s,t)=>Ye.height(s,t),slope:(s,t)=>1-Ye.normal(s,t).y,edge:(s,t)=>{const[,,e]=Ye.mask(s,t);return e?0:.6},density:(s,t)=>{const[e,n,i,r]=Ye.mask(s,t);if(e>.1||n||r)return 0;const o=Ye.height(s,t);return Math.hypot(s+1375,t-525)<190?.02:i?.95:o>120?.35:.1},blocked:(s,t,e)=>{for(const n of fl.colliders)if(Math.hypot(n.x-s,n.z-t)<n.r+e+1.5)return!0;return Ye.mask(s,t)[0]>.05}},Na=new xv(nn,fn,Ye,nx,{...Kh[nu==="low"?"low":"medium"],centre:ex}),ix=[...fl.colliders,...Na.obstacles.map(s=>({x:s.x,z:s.z,r:s.r+.2}))];Bs(.9,"Waking the village…");await Hr();rs("#loading").classList.add("done");const ge=new jv(rs("#ui"),hn),pl=new Kv,we=new yv(eu),wr=tu.saved(),$c=Mi.place.pl_valley_gate,sx=wr?.hero?{...wr.hero,save:wr}:await Jv(Mi);pl.unlock();const re=new tu({data:Mi,scene:fn,terrain:Ye,colliders:ix,ui:ge,audio:pl,hero:{x:$c.cm[0]/100+3,z:$c.cm[1]/100,yaw:Math.PI/2,...sx}});re.input=we;ge.attach(re);wr||(ge.banner("Dawnglade"),setTimeout(()=>ge.toast("Hegga, by the Valley Gate, has a word for you. Click her, or walk up and press F."),2500));const Le={yaw:re.player.camYaw,pitch:.32,dist:9,want:9};re.cam=Le;const Yc=new Rf;function rx(s){const t=re.player,e=(we.mouse.right||we.touch,.005);Le.yaw-=we.look.dx*e,Le.pitch=ze.clamp(Le.pitch+we.look.dy*e,-.4,1.35),we.mouse.right&&!t.dead&&(t.yaw=Le.yaw),t.camYaw=Le.yaw,Le.want=ze.clamp(Le.want+we.look.zoom*1.4,2.5,28),Le.dist+=(Le.want-Le.dist)*Math.min(1,s*8);const n=t.pos.clone().add(new D(0,t.mounted?2.8:1.7,0)),i=new D(-Math.sin(Le.yaw)*Math.cos(Le.pitch),Math.sin(Le.pitch),-Math.cos(Le.yaw)*Math.cos(Le.pitch));let r=Le.dist;for(let o=1;o<=8;o++){const a=n.clone().addScaledVector(i,r*o/8);if(Ye.height(a.x,a.z)+.4>a.y){r=r*(o-1)/8+.5;break}}hn.position.copy(n).addScaledVector(i,r),hn.lookAt(n)}function ox(s,t){Yc.setFromCamera(new rt(s/innerWidth*2-1,-(t/innerHeight)*2+1),hn);const e=[];for(const i of re.units)i!==re.player&&i.object.visible&&e.push(i.object);for(const i of re.npcs.objects.items)i.mesh.visible&&e.push(i.mesh);const n=Yc.intersectObjects(e,!0);for(const i of n){let r=i.object;for(;r&&!r.userData.unit&&!r.userData.object;)r=r.parent;if(r?.userData.unit&&!r.userData.unit.dead)return{unit:r.userData.unit};if(r?.userData.object)return{object:r.userData.object}}return null}function jc(s){const t=re.player;if(s.unit){const e=s.unit;t.target=e,e.kind==="npc"?t.distTo(e)<6?re.npcs.talk(e):ge.toast(`${e.name} is too far away.`,"error"):e.kind==="adventurer"&&t.distTo(e)<8&&(e.faceTo(t.pos.x,t.pos.z),e.play("wave",1),re.adventurers.say(e,"greet_player","say"));return}s.object&&(Math.hypot(s.object.x-t.pos.x,s.object.z-t.pos.z)<5?re.npcs.objects.use(s.object):ge.toast("Too far away.","error"))}function ax(){const s=re.player;let t=null,e=5;for(const n of Object.values(re.npcs.units)){const i=s.distTo(n);i<e&&(e=i,t={unit:n})}for(const n of re.npcs.objects.items){if(!n.mesh.visible)continue;const i=Math.hypot(n.x-s.pos.x,n.z-s.pos.z);i<e-1&&(e=i+1,t={object:n})}return t}function Kc(){const s=re.player,t=re.creatures.list.filter(n=>!n.dead&&n.attackable&&n.distTo(s)<40).map(n=>{const i=Math.atan2(n.pos.x-s.pos.x,n.pos.z-s.pos.z)-Le.yaw;return{u:n,s:n.distTo(s)+Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))*12-(n.hostile?8:0)}}).sort((n,i)=>n.s-i.s);if(!t.length)return;const e=t.findIndex(n=>n.u===s.target);s.target=t[(e+1)%t.length].u}function lx(){const s=re.player;for(const e of we.clicks){const n=ox(e.x,e.y);n?jc(n):e.button===0&&!we.touch&&(s.target=null)}if(we.hit("Escape")&&(ge.isOpen?ge.close():s.target=null),we.hit("Tab")&&Kc(),we.hit("KeyF")){const e=ax();e&&jc(e)}we.hit("KeyM")&&s.toggleMount(),we.hit("KeyL")&&(ge.isOpen?ge.close():ge.questLog()),we.hit("KeyB")&&(ge.isOpen?ge.close():ge.bag()),we.hit("KeyC")&&(ge.isOpen?ge.close():ge.character()),we.hit("KeyH")&&(ge.isOpen?ge.close():ge.help());const t=re.data.class[s.cls].skills;for(const e of t){if(!we.hit(`Digit${e.slot}`,`Numpad${e.slot}`))continue;if(!re.combat.skillsOf(s).includes(e)){ge.toast(`Your trainer at the Yard teaches ${e.name} at level ${e.learned_at_level}.`,"error");continue}e.target==="enemy"&&(!s.target||s.target.dead||!s.target.attackable)&&Kc(),s.mounted&&s.dismount();const n=e.target==="ally_or_self"?s.target&&!s.target.attackable?s.target:s:s.target,i=re.combat.use(s,e,n);i?ge.toast(i,"error"):n&&n.kind==="creature"&&(n.threat=n.threat||s,s.outOfCombat=0)}}const cx=new Af;let Zc=10;addEventListener("resize",()=>{nn.setSize(innerWidth,innerHeight,!1),hn.aspect=innerWidth/innerHeight,hn.updateProjectionMatrix()});addEventListener("beforeunload",()=>re.save());nn.setAnimationLoop(()=>{const s=Math.min(.05,cx.getDelta());lx(),re.player.control(s,we,hn),re.update(s),rx(s),Ye.update(re.player.pos.x,re.player.pos.z),$i.rainCenter=hn.position,$i.update(s,re.player.pos),nn.toneMappingExposure=$i.exposure,Na.setLight(zn,dl,hn),Na.update(hn),tx.update(s),fl.sails.rotation.z+=s*.4,ge.update(s),pl.update(s,re,$i),we.endFrame(),nn.render(fn,hn),(Zc-=s)<0&&(Zc=10,re.save())});window.game={world:re,camera:hn,weather:$i,terrain:Ye,renderer:nn,scene:fn};function Hr(){return new Promise(s=>requestAnimationFrame(()=>s()))}
