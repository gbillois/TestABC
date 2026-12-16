(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const il="180",lh=0,Nl=1,ch=2,ru=1,uh=2,fi=3,gi=0,on=1,Le=2,Pi=0,Es=1,ro=2,Fl=3,zl=4,hh=5,Yi=100,fh=101,dh=102,ph=103,mh=104,gh=200,vh=201,xh=202,_h=203,la=204,ca=205,Mh=206,yh=207,Sh=208,bh=209,wh=210,Eh=211,Th=212,Ah=213,Rh=214,ua=0,ha=1,fa=2,Rs=3,da=4,pa=5,ma=6,ga=7,ou=0,Ch=1,Ph=2,Di=0,Dh=1,Lh=2,Ih=3,au=4,Uh=5,Nh=6,Fh=7,lu=300,Cs=301,Ps=302,va=303,xa=304,mo=306,Vn=1e3,Zi=1001,_a=1002,xn=1003,zh=1004,yr=1005,Xe=1006,bo=1007,Dn=1008,Jn=1009,cu=1010,uu=1011,rr=1012,sl=1013,Ji=1014,En=1015,In=1016,rl=1017,ol=1018,or=1020,hu=35902,fu=35899,du=1021,pu=1022,rn=1023,ar=1026,lr=1027,es=1028,al=1029,ll=1030,cl=1031,ul=1033,Kr=33776,Jr=33777,Qr=33778,to=33779,Ma=35840,ya=35841,Sa=35842,ba=35843,wa=36196,Ea=37492,Ta=37496,Aa=37808,Ra=37809,Ca=37810,Pa=37811,Da=37812,La=37813,Ia=37814,Ua=37815,Na=37816,Fa=37817,za=37818,Oa=37819,Ba=37820,ka=37821,Ha=36492,Va=36494,Ga=36495,Wa=36283,Xa=36284,qa=36285,Ya=36286,Oh=3200,Bh=3201,mu=0,kh=1,Ti="",fn="srgb",Ds="srgb-linear",oo="linear",we="srgb",rs=7680,Ol=519,Hh=512,Vh=513,Gh=514,gu=515,Wh=516,Xh=517,qh=518,Yh=519,Bl=35044,Js=35048,kl="300 es",$n=2e3,ao=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hl=1234567;const Qs=Math.PI/180,cr=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function hl(n,t){return(n%t+t)%t}function jh(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $h(n,t,e){return n!==t?(e-n)/(t-n):0}function tr(n,t,e){return(1-e)*n+e*t}function Zh(n,t,e,i){return tr(n,t,1-Math.exp(-e*i))}function Kh(n,t=1){return t-Math.abs(hl(n,t*2)-t)}function Jh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function tf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ef(n,t){return n+Math.random()*(t-n)}function nf(n){return n*(.5-Math.random())}function sf(n){n!==void 0&&(Hl=n);let t=Hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rf(n){return n*Qs}function of(n){return n*cr}function af(n){return(n&n-1)===0&&n!==0}function lf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function uf(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*v,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*v,a*c);break;case"ZYZ":n.set(l*v,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const We={DEG2RAD:Qs,RAD2DEG:cr,generateUUID:ns,clamp:he,euclideanModulo:hl,mapLinear:jh,inverseLerp:$h,lerp:tr,damp:Zh,pingpong:Kh,smoothstep:Jh,smootherstep:Qh,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:sf,degToRad:rf,radToDeg:of,isPowerOfTwo:af,ceilPowerOfTwo:lf,floorPowerOfTwo:cf,setQuaternionFromProperEuler:uf,normalize:mn,denormalize:Ss};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ii{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const d=r[o+0],f=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(h!==g||l!==d||c!==f||u!==v){let m=1-a;const p=l*d+c*f+u*v+h*g,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const S=Math.sqrt(_),b=Math.atan2(S,p*x);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}const M=a*x;if(l=l*m+d*M,c=c*m+f*M,u=u*m+v*M,h=h*m+g*M,m===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],v=r[o+3];return t[e]=a*v+u*h+l*f-c*d,t[e+1]=l*v+u*d+c*h-a*f,t[e+2]=c*v+u*f+a*d-l*h,t[e+3]=u*v-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"YXZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"ZXY":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"ZYX":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"YZX":this._x=d*u*h+c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h-d*f*v;break;case"XZY":this._x=d*u*h-c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,i=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new X,Vl=new Ii;class ue{constructor(t,e,i,s,r,o,a,l,c){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],v=i[8],g=s[0],m=s[3],p=s[6],x=s[1],_=s[4],M=s[7],S=s[2],b=s[5],E=s[8];return r[0]=o*g+a*x+l*S,r[3]=o*m+a*_+l*b,r[6]=o*p+a*M+l*E,r[1]=c*g+u*x+h*S,r[4]=c*m+u*_+h*b,r[7]=c*p+u*M+h*E,r[2]=d*g+f*x+v*S,r[5]=d*m+f*_+v*b,r[8]=d*p+f*M+v*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,v=e*h+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=h*g,t[1]=(s*c-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Eo=new ue;function vu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hf(){const n=ur("canvas");return n.style.display="block",n}const Gl={};function hr(n){n in Gl||(Gl[n]=!0,console.warn(n))}function ff(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Wl=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){const n={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ds]:{primaries:t,whitePoint:i,transfer:oo,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}const xe=df();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let os;class pf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=ur("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mf=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(To(s[o].image)):r.push(To(s[o]))}else r=To(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function To(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gf=0;const Ao=new X;class an extends Os{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,i=Zi,s=Zi,r=Xe,o=Dn,a=rn,l=Jn,c=an.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ns(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=lu;an.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,i=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(f+1)/2,S=(p+1)/2,b=(u+d)/4,E=(h+g)/4,A=(v+m)/4;return _>M&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=E/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=E/r,s=A/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(h-g)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends Os{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new an(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends vf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class xu extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xf extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),br.subVectors(this.max,Hs),as.subVectors(t.a,Hs),ls.subVectors(t.b,Hs),cs.subVectors(t.c,Hs),_i.subVectors(ls,as),Mi.subVectors(cs,ls),Oi.subVectors(as,cs);let e=[0,-_i.z,_i.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,_i.z,0,-_i.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-_i.y,_i.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return!Ro(e,as,ls,cs,br)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,as,ls,cs,br))?!1:(wr.crossVectors(_i,Mi),e=[wr.x,wr.y,wr.z],Ro(e,as,ls,cs,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new X,new X,new X,new X,new X,new X,new X,new X],zn=new X,Sr=new is,as=new X,ls=new X,cs=new X,_i=new X,Mi=new X,Oi=new X,Hs=new X,br=new X,wr=new X,Bi=new X;function Ro(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);const a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const _f=new is,Vs=new X,Co=new X;class ti{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):_f.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Co)),this.expandByPoint(Vs.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const oi=new X,Po=new X,Er=new X,yi=new X,Do=new X,Tr=new X,Lo=new X;class _u{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Po.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Po);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=yi.dot(this.direction),l=-yi.dot(Er),c=yi.lengthSq(),u=Math.abs(1-o*o);let h,d,f,v;if(u>0)if(h=o*l-a,d=o*a-l,v=r*u,h>=0)if(d>=-v)if(d<=v){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Po).addScaledVector(Er,d),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){Do.subVectors(e,t),Tr.subVectors(i,t),Lo.crossVectors(Do,Tr);let o=this.direction.dot(Lo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);const l=a*this.direction.dot(Tr.crossVectors(yi,Tr));if(l<0)return null;const c=a*this.direction.dot(Do.cross(yi));if(c<0||l+c>o)return null;const u=-a*yi.dot(Lo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,o,a,l,c,u,h,d,f,v,g,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,d,f,v,g,m)}set(t,e,i,s,r,o,a,l,c,u,h,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,v=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,v=c*u,g=c*h;e[0]=d+g*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-v,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,v=c*u,g=c*h;e[0]=d-g*a,e[4]=-o*h,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,v=a*u,g=a*h;e[0]=l*u,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*h,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*u,e[4]=g-d*h,e[8]=v*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+v,e[10]=d-g*h}else if(t.order==="XZY"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+g,e[5]=o*u,e[9]=f*h-v,e[2]=v*h-f,e[6]=a*u,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,yf)}lookAt(t,e,i){const s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Si.crossVectors(i,Mn),Si.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Si.crossVectors(i,Mn)),Si.normalize(),Ar.crossVectors(Mn,Si),s[0]=Si.x,s[4]=Ar.x,s[8]=Mn.x,s[1]=Si.y,s[5]=Ar.y,s[9]=Mn.y,s[2]=Si.z,s[6]=Ar.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],x=i[3],_=i[7],M=i[11],S=i[15],b=s[0],E=s[4],A=s[8],y=s[12],w=s[1],R=s[5],L=s[9],B=s[13],k=s[2],P=s[6],I=s[10],D=s[14],F=s[3],Y=s[7],et=s[11],lt=s[15];return r[0]=o*b+a*w+l*k+c*F,r[4]=o*E+a*R+l*P+c*Y,r[8]=o*A+a*L+l*I+c*et,r[12]=o*y+a*B+l*D+c*lt,r[1]=u*b+h*w+d*k+f*F,r[5]=u*E+h*R+d*P+f*Y,r[9]=u*A+h*L+d*I+f*et,r[13]=u*y+h*B+d*D+f*lt,r[2]=v*b+g*w+m*k+p*F,r[6]=v*E+g*R+m*P+p*Y,r[10]=v*A+g*L+m*I+p*et,r[14]=v*y+g*B+m*D+p*lt,r[3]=x*b+_*w+M*k+S*F,r[7]=x*E+_*R+M*P+S*Y,r[11]=x*A+_*L+M*I+S*et,r[15]=x*y+_*B+M*D+S*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+g*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+e*c*h-e*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-i*o*d+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],x=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,_=v*d*c-u*m*c-v*l*f+o*m*f+u*l*p-o*d*p,M=u*g*c-v*h*c+v*a*f-o*g*f-u*a*p+o*h*p,S=v*h*l-u*g*l-v*a*d+o*g*d+u*a*m-o*h*m,b=e*x+i*_+s*M+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=x*E,t[1]=(g*d*r-h*m*r-g*s*f+i*m*f+h*s*p-i*d*p)*E,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*p+i*l*p)*E,t[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*E,t[4]=_*E,t[5]=(u*m*r-v*d*r+v*s*f-e*m*f-u*s*p+e*d*p)*E,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*E,t[8]=M*E,t[9]=(v*h*r-u*g*r-v*i*f+e*g*f+u*i*p-e*h*p)*E,t[10]=(o*g*r-v*a*r+v*i*c-e*g*c-o*i*p+e*a*p)*E,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*f-e*a*f)*E,t[12]=S*E,t[13]=(u*g*s-v*h*s+v*i*d-e*g*d-u*i*m+e*h*m)*E,t[14]=(v*a*s-o*g*s-v*i*l+e*g*l+o*i*m-e*a*m)*E,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*d+e*a*d)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,v=r*h,g=o*u,m=o*h,p=a*h,x=l*c,_=l*u,M=l*h,S=i.x,b=i.y,E=i.z;return s[0]=(1-(g+p))*S,s[1]=(f+M)*S,s[2]=(v-_)*S,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+p))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(v+_)*E,s[9]=(m-x)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=us.set(s[0],s[1],s[2]).length();const o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);const c=1/r,u=1/o,h=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,e.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=$n,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let v,g;if(l)v=r/(o-r),g=o*r/(o-r);else if(a===$n)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ao)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$n,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let v,g;if(l)v=1/(o-r),g=o/(o-r);else if(a===$n)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===ao)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const us=new X,On=new _e,Mf=new X(0,0,0),yf=new X(1,1,1),Si=new X,Ar=new X,Mn=new X,ql=new _e,Yl=new Ii;class Wn{constructor(t=0,e=0,i=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ql,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class Mu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sf=0;const jl=new X,hs=new Ii,ai=new _e,Rr=new X,Gs=new X,bf=new X,wf=new Ii,$l=new X(1,0,0),Zl=new X(0,1,0),Kl=new X(0,0,1),Jl={type:"added"},Ef={type:"removed"},fs={type:"childadded",child:null},Io={type:"childremoved",child:null};class tn extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new X,e=new Wn,i=new Ii,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ue}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(Kl,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(Kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rr.copy(t):Rr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Gs,Rr,this.up):ai.lookAt(Rr,Gs,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ai),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ef),Io.child=t,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}tn.DEFAULT_UP=new X(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new X,li=new X,Uo=new X,ci=new X,ds=new X,ps=new X,Ql=new X,No=new X,Fo=new X,zo=new X,Oo=new Ee,Bo=new Ee,ko=new Ee;class Hn{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),li.subVectors(i,e),Uo.subVectors(t,e);const o=Bn.dot(Bn),a=Bn.dot(li),l=Bn.dot(Uo),c=li.dot(li),u=li.dot(Uo),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,v=(o*u-a*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Oo.setScalar(0),Bo.setScalar(0),ko.setScalar(0),Oo.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,i),ko.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Oo,r.x),o.addScaledVector(Bo,r.y),o.addScaledVector(ko,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),li.subVectors(t,e),Bn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Bn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ds.subVectors(s,i),ps.subVectors(r,i),No.subVectors(t,i);const l=ds.dot(No),c=ps.dot(No);if(l<=0&&c<=0)return e.copy(i);Fo.subVectors(t,s);const u=ds.dot(Fo),h=ps.dot(Fo);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(ds,o);zo.subVectors(t,r);const f=ds.dot(zo),v=ps.dot(zo);if(v>=0&&f<=v)return e.copy(r);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(ps,a);const m=u*v-f*h;if(m<=0&&h-u>=0&&f-v>=0)return Ql.subVectors(r,s),a=(h-u)/(h-u+(f-v)),e.copy(s).addScaledVector(Ql,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(ds,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Ho(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Nt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=hl(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ho(o,r,t+1/3),this.g=Ho(o,r,t),this.b=Ho(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){const i=yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return xe.workingToColorSpace(hn.copy(this),t),Math.round(he(hn.r*255,0,255))*65536+Math.round(he(hn.g*255,0,255))*256+Math.round(he(hn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(hn.copy(this),e);const i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=fn){xe.workingToColorSpace(hn.copy(this),t);const e=hn.r,i=hn.g,s=hn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Cr);const i=tr(bi.h,Cr.h,e),s=tr(bi.s,Cr.s,e),r=tr(bi.l,Cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Nt;Nt.NAMES=yu;let Tf=0;class Bs extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Es,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==la&&(i.blendSrc=this.blendSrc),this.blendDst!==ca&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class dl extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const di=Af();function Af(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Rf(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=he(n,-65504,65504),di.floatView[0]=n;const t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function Cf(n){const t=n>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(n&1023)]+di.exponentTable[t],di.floatView[0]}class xr{static toHalfFloat(t){return Rf(t)}static fromHalfFloat(t){return Cf(t)}}const Oe=new X,Pr=new wt;let Pf=0;class He{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}}class Su extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class bu extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Yt extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Df=0;const An=new _e,Vo=new tn,ms=new X,yn=new is,Ws=new is,Je=new X;class ye extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?bu:Su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(yn.min,Ws.min),yn.expandByPoint(Je),Je.addVectors(yn.max,Ws.max),yn.expandByPoint(Je)):(yn.expandByPoint(Ws.min),yn.expandByPoint(Ws.max))}yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Je.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(t,c),Je.add(ms)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new X,l[A]=new X;const c=new X,u=new X,h=new X,d=new wt,f=new wt,v=new wt,g=new X,m=new X;function p(A,y,w){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,w),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,y),v.fromBufferAttribute(r,w),u.sub(c),h.sub(c),f.sub(d),v.sub(d);const R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(R),a[A].add(g),a[y].add(g),a[w].add(g),l[A].add(m),l[y].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,y=x.length;A<y;++A){const w=x[A],R=w.start,L=w.count;for(let B=R,k=R+L;B<k;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new X,M=new X,S=new X,b=new X;function E(A){S.fromBufferAttribute(s,A),b.copy(S);const y=a[A];_.copy(y),_.sub(S.multiplyScalar(S.dot(y))).normalize(),M.crossVectors(b,y);const R=M.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,y=x.length;A<y;++A){const w=x[A],R=w.start,L=w.count;for(let B=R,k=R+L;B<k;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,u=new X,h=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[v++]=c[f++]}return new He(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new _e,ki=new _u,Dr=new ti,ec=new X,Lr=new X,Ir=new X,Ur=new X,Go=new X,Nr=new X,nc=new X,Fr=new X;class Kt extends tn{constructor(t=new ye,e=new dl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Go.fromBufferAttribute(h,t),o?Nr.addScaledVector(Go,u):Nr.addScaledVector(Go.sub(e),u))}e.add(Nr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Dr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Dr,ec)===null||ki.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(r).invert(),ki.copy(t.ray).applyMatrix4(tc),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,S=_;M<S;M+=3){const b=a.getX(M),E=a.getX(M+1),A=a.getX(M+2);s=zr(this,p,t,i,c,u,h,b,E,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=zr(this,o,t,i,c,u,h,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,S=_;M<S;M+=3){const b=M,E=M+1,A=M+2;s=zr(this,p,t,i,c,u,h,b,E,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,_=m+1,M=m+2;s=zr(this,o,t,i,c,u,h,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Lf(n,t,e,i,s,r,o,a){let l;if(t.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Fr.copy(a),Fr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:n}}function zr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Lr),n.getVertexPosition(l,Ir),n.getVertexPosition(c,Ur);const u=Lf(n,t,e,i,Lr,Ir,Ur,nc);if(u){const h=new X;Hn.getBarycoord(nc,Lr,Ir,Ur,h),s&&(u.uv=Hn.getInterpolatedAttribute(s,a,l,c,h,new wt)),r&&(u.uv1=Hn.getInterpolatedAttribute(r,a,l,c,h,new wt)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,l,c,h,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new X,materialIndex:0};Hn.getNormal(Lr,Ir,Ur,d.normal),u.face=d,u.barycoord=h}return u}class nn extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function v(g,m,p,x,_,M,S,b,E,A,y){const w=M/E,R=S/A,L=M/2,B=S/2,k=b/2,P=E+1,I=A+1;let D=0,F=0;const Y=new X;for(let et=0;et<I;et++){const lt=et*R-B;for(let ft=0;ft<P;ft++){const St=ft*w-L;Y[g]=St*x,Y[m]=lt*_,Y[p]=k,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[p]=b>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(ft/E),h.push(1-et/A),D+=1}}for(let et=0;et<A;et++)for(let lt=0;lt<E;lt++){const ft=d+lt+P*et,St=d+lt+P*(et+1),Mt=d+(lt+1)+P*(et+1),it=d+(lt+1)+P*et;l.push(ft,St,it),l.push(St,Mt,it),F+=6}a.addGroup(f,F,y),f+=F,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){const t={};for(let e=0;e<n.length;e++){const i=Ls(n[e]);for(const s in i)t[s]=i[s]}return t}function If(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const _r={clone:Ls,merge:gn};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=If(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pl extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new X,ic=new wt,sc=new wt;class bn extends pl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,ic,sc),e.subVectors(sc,ic)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,vs=1;class Ff extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(gs,vs,t,e);s.layers=this.layers,this.add(s);const r=new bn(gs,vs,t,e);r.layers=this.layers,this.add(r);const o=new bn(gs,vs,t,e);o.layers=this.layers,this.add(o);const a=new bn(gs,vs,t,e);a.layers=this.layers,this.add(a);const l=new bn(gs,vs,t,e);l.layers=this.layers,this.add(l);const c=new bn(gs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Eu extends an{constructor(t=[],e=Cs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zf extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Eu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Pi});r.uniforms.tEquirect.value=e;const o=new Kt(s,r),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Xe),new Ff(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Ne extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Of={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class ml{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bf extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qn extends an{constructor(t=null,e=1,i=1,s,r,o,a,l,c=xn,u=xn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new _e,rc=new _e,Or=[],oc=new is,kf=new _e,Xs=new Kt,qs=new ti;class Tu extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),oc.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),qs.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(i),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),rc.multiplyMatrices(i,xs),Xs.matrixWorld=rc,Xs.raycast(t,Or);for(let o=0,a=Or.length;o<a;o++){const l=Or[o];l.instanceId=r,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,es,En));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xo=new X,Hf=new X,Vf=new ue;class Ei{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Xo.subVectors(i,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Xo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new ti,Gf=new wt(.5,.5),Br=new X;class gl{constructor(t=new Ei,e=new Ei,i=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],v=r[8],g=r[9],m=r[10],p=r[11],x=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,p-v,S-x).normalize(),s[1].setComponents(c+o,f+u,p+v,S+x).normalize(),s[2].setComponents(c+a,f+h,p+g,S+_).normalize(),s[3].setComponents(c-a,f-h,p-g,S-_).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,S-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,S-M).normalize(),e===$n)s[5].setComponents(c+l,f+d,p+m,S+M).normalize();else if(e===ao)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=Gf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wf extends Bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ac=new _e,ja=new _u,kr=new ti,Hr=new X;class Xf extends tn{constructor(t=new ye,e=new Wf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;ac.copy(s).invert(),ja.copy(t.ray).applyMatrix4(ac);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Hr.fromBufferAttribute(h,m),lc(Hr,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let v=d,g=f;v<g;v++)Hr.fromBufferAttribute(h,v),lc(Hr,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lc(n,t,e,i,s,r,o){const a=ja.distanceSqToPoint(n);if(a<e){const l=new X;ja.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qf extends an{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Au extends an{constructor(t,e,i=Ji,s,r,o,a=xn,l=xn,c,u=ar,h=1){if(u!==ar&&u!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ru extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zn extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let v=0;const g=[],m=i/2;let p=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function x(){const M=new X,S=new X;let b=0;const E=(e-t)/i;for(let A=0;A<=r;A++){const y=[],w=A/r,R=w*(e-t)+t;for(let L=0;L<=s;L++){const B=L/s,k=B*l+a,P=Math.sin(k),I=Math.cos(k);S.x=R*P,S.y=-w*i+m,S.z=R*I,h.push(S.x,S.y,S.z),M.set(P,E,I).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-w),y.push(v++)}g.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){const w=g[y][A],R=g[y+1][A],L=g[y+1][A+1],B=g[y][A+1];(t>0||y!==0)&&(u.push(w,R,B),b+=3),(e>0||y!==r-1)&&(u.push(R,L,B),b+=3)}c.addGroup(p,b,0),p+=b}function _(M){const S=v,b=new wt,E=new X;let A=0;const y=M===!0?t:e,w=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),v++;const R=v;for(let L=0;L<=s;L++){const k=L/s*l+a,P=Math.cos(k),I=Math.sin(k);E.x=y*I,E.y=m*w,E.z=y*P,h.push(E.x,E.y,E.z),d.push(0,w,0),b.x=P*.5+.5,b.y=I*.5*w+.5,f.push(b.x,b.y),v++}for(let L=0;L<s;L++){const B=S+L,k=R+L;M===!0?u.push(k,k+1,B):u.push(k+1,k,B),A+=3}c.addGroup(p,A,M===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vl extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new X,M=new X,S=new X;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],M),f(e[b+2],S),l(_,M,S,x)}function l(x,_,M,S){const b=S+1,E=[];for(let A=0;A<=b;A++){E[A]=[];const y=x.clone().lerp(M,A/b),w=_.clone().lerp(M,A/b),R=b-A;for(let L=0;L<=R;L++)L===0&&A===b?E[A][L]=y:E[A][L]=y.clone().lerp(w,L/R)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){const w=Math.floor(y/2);y%2===0?(d(E[A][w+1]),d(E[A+1][w]),d(E[A][w])):(d(E[A][w+1]),d(E[A+1][w+1]),d(E[A+1][w]))}}function c(x){const _=new X;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function u(){const x=new X;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const M=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(M,1-S)}v(),h()}function h(){for(let x=0;x<o.length;x+=6){const _=o[x+0],M=o[x+2],S=o[x+4],b=Math.max(_,M,S),E=Math.min(_,M,S);b>.9&&E<.1&&(_<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){const M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function v(){const x=new X,_=new X,M=new X,S=new X,b=new wt,E=new wt,A=new wt;for(let y=0,w=0;y<r.length;y+=9,w+=6){x.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),b.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),S.copy(x).add(_).add(M).divideScalar(3);const R=m(S);g(b,w+0,x,R),g(E,w+2,_,R),g(A,w+4,M,R)}}function g(x,_,M,S){S<0&&x.x===1&&(o[_]=x.x-1),M.x===0&&M.z===0&&(o[_]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.vertices,t.indices,t.radius,t.details)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new X,s=[],r=[],o=[],a=new X,l=new _e;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xl extends ei{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yf extends xl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _l(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Vr=new X,qo=new _l,Yo=new _l,jo=new _l;class go extends ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Vr.subVectors(s[0],s[1]).add(s[0]),c=Vr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),qo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,v,g,m),Yo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,v,g,m),jo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,v,g,m)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Yo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),jo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(qo.calc(l),Yo.calc(l),jo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function jf(n,t){const e=1-n;return e*e*t}function $f(n,t){return 2*(1-n)*n*t}function Zf(n,t){return n*n*t}function er(n,t,e,i){return jf(n,t)+$f(n,e)+Zf(n,i)}function Kf(n,t){const e=1-n;return e*e*e*t}function Jf(n,t){const e=1-n;return 3*e*e*n*t}function Qf(n,t){return 3*(1-n)*n*n*t}function td(n,t){return n*n*n*t}function nr(n,t,e,i,s){return Kf(n,t)+Jf(n,e)+Qf(n,i)+td(n,s)}class Cu extends ei{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ed extends ei{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pu extends ei{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends ei{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Du extends ei{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lu extends ei{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iu extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(cc(a,l.x,c.x,u.x,h.x),cc(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var lo=Object.freeze({__proto__:null,ArcCurve:Yf,CatmullRomCurve3:go,CubicBezierCurve:Cu,CubicBezierCurve3:ed,EllipseCurve:xl,LineCurve:Pu,LineCurve3:nd,QuadraticBezierCurve:Du,QuadraticBezierCurve3:Lu,SplineCurve:Iu});class id extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new lo[s.type]().fromJSON(s))}return this}}class $a extends id{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Pu(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Du(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Cu(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Iu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new xl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let fr=class extends $a{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new $a().fromJSON(s))}return this}};function sd(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Uu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=cd(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){const f=n[d],v=n[d+1];f<a&&(a=f),v<l&&(l=v),f>u&&(u=f),v>h&&(h=v)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return dr(r,o,e,a,l,c,0),o}function Uu(n,t,e,i,s){let r;if(s===Md(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=uc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=uc(o/i|0,n[o],n[o+1],r);return r&&Is(r,r.next)&&(mr(r),r=r.next),r}function Qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Is(e,e.next)||Pe(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function dr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&pd(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?od(n,i,s,r):rd(n)){t.push(l.i,n.i,c.i),mr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=ad(Qi(n),t),dr(n,t,e,i,s,r,2)):o===2&&ld(n,t,e,i,s,r):dr(Qi(n),t,e,i,s,r,1);break}}}function rd(n){const t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=h&&v.y<=f&&$s(s,a,r,l,o,c,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function od(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),v=Math.min(u,h,d),g=Math.max(a,l,c),m=Math.max(u,h,d),p=Za(f,v,t,e,i),x=Za(g,m,t,e,i);let _=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=x;){if(_.x>=f&&_.x<=g&&_.y>=v&&_.y<=m&&_!==s&&_!==o&&$s(a,u,l,h,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=g&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&$s(a,u,l,h,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=g&&_.y>=v&&_.y<=m&&_!==s&&_!==o&&$s(a,u,l,h,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=g&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&$s(a,u,l,h,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ad(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Is(i,s)&&Fu(i,e,e.next,s)&&pr(i,s)&&pr(s,i)&&(t.push(i.i,e.i,s.i),mr(e),mr(e.next),e=n=s),e=e.next}while(e!==n);return Qi(e)}function ld(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vd(o,a)){let l=zu(o,a);o=Qi(o,o.next),l=Qi(l,l.next),dr(o,t,e,i,s,r,0),dr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function cd(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Uu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(gd(c))}s.sort(ud);for(let r=0;r<s.length;r++)e=hd(s[r],e);return e}function ud(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function hd(n,t){const e=fd(n,t);if(!e)return t;const i=zu(e,n);return Qi(i,i.next),Qi(e,e.next)}function fd(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Is(n,e))return e;do{if(Is(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Nu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);pr(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&dd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function dd(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function pd(n,t,e,i){let s=n;do s.z===0&&(s.z=Za(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,md(s)}function md(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Za(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function gd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Nu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function $s(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Nu(n,t,e,i,s,r,o,a)}function vd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!xd(n,t)&&(pr(n,t)&&pr(t,n)&&_d(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Is(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Is(n,t){return n.x===t.x&&n.y===t.y}function Fu(n,t,e,i){const s=Wr(Pe(n,t,e)),r=Wr(Pe(n,t,i)),o=Wr(Pe(e,i,n)),a=Wr(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Gr(n,e,t)||r===0&&Gr(n,i,t)||o===0&&Gr(e,n,i)||a===0&&Gr(e,t,i))}function Gr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wr(n){return n>0?1:n<0?-1:0}function xd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Fu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function pr(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function _d(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function zu(n,t){const e=Ka(n.i,n.x,n.y),i=Ka(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function uc(n,t,e,i){const s=Ka(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ka(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Md(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class yd{static triangulate(t,e,i=2){return sd(t,e,i)}}class Gn{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Gn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];hc(t),fc(i,t);let o=t.length;e.forEach(hc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,fc(i,e[l]);const a=yd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function hc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function fc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class co extends ye{constructor(t=new fr([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Sd;let _,M=!1,S,b,E,A;p&&(_=p.getSpacedPoints(u),M=!0,d=!1,S=p.computeFrenetFrames(u,!1),b=new X,E=new X,A=new X),d||(m=0,f=0,v=0,g=0);const y=a.extractPoints(c);let w=y.shape;const R=y.holes;if(!Gn.isClockWise(w)){w=w.reverse();for(let H=0,W=R.length;H<W;H++){const G=R[H];Gn.isClockWise(G)&&(R[H]=G.reverse())}}function B(H){const G=10000000000000001e-36;let J=H[0];for(let ht=1;ht<=H.length;ht++){const ut=ht%H.length,pt=H[ut],Et=pt.x-J.x,Rt=pt.y-J.y,U=Et*Et+Rt*Rt,C=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(J.x),Math.abs(J.y)),Z=G*C*C;if(U<=Z){H.splice(ut,1),ht--;continue}J=pt}}B(w),R.forEach(B);const k=R.length,P=w;for(let H=0;H<k;H++){const W=R[H];w=w.concat(W)}function I(H,W,G){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(W,G)}const D=w.length;function F(H,W,G){let J,ht,ut;const pt=H.x-W.x,Et=H.y-W.y,Rt=G.x-H.x,U=G.y-H.y,C=pt*pt+Et*Et,Z=pt*U-Et*Rt;if(Math.abs(Z)>Number.EPSILON){const ot=Math.sqrt(C),mt=Math.sqrt(Rt*Rt+U*U),dt=W.x-Et/ot,Ot=W.y+pt/ot,bt=G.x-U/mt,Bt=G.y+Rt/mt,Vt=((bt-dt)*U-(Bt-Ot)*Rt)/(pt*U-Et*Rt);J=dt+pt*Vt-H.x,ht=Ot+Et*Vt-H.y;const gt=J*J+ht*ht;if(gt<=2)return new wt(J,ht);ut=Math.sqrt(gt/2)}else{let ot=!1;pt>Number.EPSILON?Rt>Number.EPSILON&&(ot=!0):pt<-Number.EPSILON?Rt<-Number.EPSILON&&(ot=!0):Math.sign(Et)===Math.sign(U)&&(ot=!0),ot?(J=-Et,ht=pt,ut=Math.sqrt(C)):(J=pt,ht=Et,ut=Math.sqrt(C/2))}return new wt(J/ut,ht/ut)}const Y=[];for(let H=0,W=P.length,G=W-1,J=H+1;H<W;H++,G++,J++)G===W&&(G=0),J===W&&(J=0),Y[H]=F(P[H],P[G],P[J]);const et=[];let lt,ft=Y.concat();for(let H=0,W=k;H<W;H++){const G=R[H];lt=[];for(let J=0,ht=G.length,ut=ht-1,pt=J+1;J<ht;J++,ut++,pt++)ut===ht&&(ut=0),pt===ht&&(pt=0),lt[J]=F(G[J],G[ut],G[pt]);et.push(lt),ft=ft.concat(lt)}let St;if(m===0)St=Gn.triangulateShape(P,R);else{const H=[],W=[];for(let G=0;G<m;G++){const J=G/m,ht=f*Math.cos(J*Math.PI/2),ut=v*Math.sin(J*Math.PI/2)+g;for(let pt=0,Et=P.length;pt<Et;pt++){const Rt=I(P[pt],Y[pt],ut);tt(Rt.x,Rt.y,-ht),J===0&&H.push(Rt)}for(let pt=0,Et=k;pt<Et;pt++){const Rt=R[pt];lt=et[pt];const U=[];for(let C=0,Z=Rt.length;C<Z;C++){const ot=I(Rt[C],lt[C],ut);tt(ot.x,ot.y,-ht),J===0&&U.push(ot)}J===0&&W.push(U)}}St=Gn.triangulateShape(H,W)}const Mt=St.length,it=v+g;for(let H=0;H<D;H++){const W=d?I(w[H],ft[H],it):w[H];M?(E.copy(S.normals[0]).multiplyScalar(W.x),b.copy(S.binormals[0]).multiplyScalar(W.y),A.copy(_[0]).add(E).add(b),tt(A.x,A.y,A.z)):tt(W.x,W.y,0)}for(let H=1;H<=u;H++)for(let W=0;W<D;W++){const G=d?I(w[W],ft[W],it):w[W];M?(E.copy(S.normals[H]).multiplyScalar(G.x),b.copy(S.binormals[H]).multiplyScalar(G.y),A.copy(_[H]).add(E).add(b),tt(A.x,A.y,A.z)):tt(G.x,G.y,h/u*H)}for(let H=m-1;H>=0;H--){const W=H/m,G=f*Math.cos(W*Math.PI/2),J=v*Math.sin(W*Math.PI/2)+g;for(let ht=0,ut=P.length;ht<ut;ht++){const pt=I(P[ht],Y[ht],J);tt(pt.x,pt.y,h+G)}for(let ht=0,ut=R.length;ht<ut;ht++){const pt=R[ht];lt=et[ht];for(let Et=0,Rt=pt.length;Et<Rt;Et++){const U=I(pt[Et],lt[Et],J);M?tt(U.x,U.y+_[u-1].y,_[u-1].x+G):tt(U.x,U.y,h+G)}}}O(),q();function O(){const H=s.length/3;if(d){let W=0,G=D*W;for(let J=0;J<Mt;J++){const ht=St[J];j(ht[2]+G,ht[1]+G,ht[0]+G)}W=u+m*2,G=D*W;for(let J=0;J<Mt;J++){const ht=St[J];j(ht[0]+G,ht[1]+G,ht[2]+G)}}else{for(let W=0;W<Mt;W++){const G=St[W];j(G[2],G[1],G[0])}for(let W=0;W<Mt;W++){const G=St[W];j(G[0]+D*u,G[1]+D*u,G[2]+D*u)}}i.addGroup(H,s.length/3-H,0)}function q(){const H=s.length/3;let W=0;$(P,W),W+=P.length;for(let G=0,J=R.length;G<J;G++){const ht=R[G];$(ht,W),W+=ht.length}i.addGroup(H,s.length/3-H,1)}function $(H,W){let G=H.length;for(;--G>=0;){const J=G;let ht=G-1;ht<0&&(ht=H.length-1);for(let ut=0,pt=u+m*2;ut<pt;ut++){const Et=D*ut,Rt=D*(ut+1),U=W+J+Et,C=W+ht+Et,Z=W+ht+Rt,ot=W+J+Rt;ct(U,C,Z,ot)}}}function tt(H,W,G){l.push(H),l.push(W),l.push(G)}function j(H,W,G){vt(H),vt(W),vt(G);const J=s.length/3,ht=x.generateTopUV(i,s,J-3,J-2,J-1);T(ht[0]),T(ht[1]),T(ht[2])}function ct(H,W,G,J){vt(H),vt(W),vt(J),vt(W),vt(G),vt(J);const ht=s.length/3,ut=x.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);T(ut[0]),T(ut[1]),T(ut[3]),T(ut[1]),T(ut[2]),T(ut[3])}function vt(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function T(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return bd(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lo[s.type]().fromJSON(s)),new co(i,t.options)}}const Sd={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],v=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-h),new wt(d,1-v),new wt(g,1-p)]:[new wt(a,1-l),new wt(u,1-h),new wt(f,1-v),new wt(m,1-p)]}};function bd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ml extends vl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ml(t.radius,t.detail)}}class yl extends ye{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new X,d=new wt,f=new X,v=new X,g=new X;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let x=0;x<=e;x++){const _=i+x*u*s,M=Math.sin(_),S=Math.cos(_);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*M,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),d.x=x/e,d.y=b/(t.length-1),a.push(d.x,d.y);const E=l[3*b+0]*M,A=l[3*b+1],y=l[3*b+0]*S;c.push(E,A,y)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const M=_+x*t.length,S=M,b=M+t.length,E=M+t.length+1,A=M+1;r.push(S,b,A),r.push(E,A,b)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ni extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const x=p*d-o;for(let _=0;_<c;_++){const M=_*h-r;v.push(M,-x,0),g.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const _=x+c*p,M=x+c*(p+1),S=x+1+c*(p+1),b=x+1+c*p;f.push(_,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Yt(v,3)),this.setAttribute("normal",new Yt(g,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sl extends ye{constructor(t=new fr([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const v=d.holes;Gn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=v.length;m<p;m++){const x=v[m];Gn.isClockWise(x)===!0&&(v[m]=x.reverse())}const g=Gn.triangulateShape(f,v);for(let m=0,p=v.length;m<p;m++){const x=v[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){const x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=g.length;m<p;m++){const x=g[m],_=x[0]+h,M=x[1]+h,S=x[2]+h;i.push(_,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return wd(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Sl(i,t.curveSegments)}}function wd(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Us extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new X,d=new X,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const x=[],_=p/i;let M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const b=S/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),v.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(b+M,1-_),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const _=u[p][x+1],M=u[p][x],S=u[p+1][x],b=u[p+1][x+1];(p!==0||o>0)&&f.push(_,M,b),(p!==i-1||l<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Yt(v,3)),this.setAttribute("normal",new Yt(g,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vo extends ye{constructor(t=new Lu(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new X,l=new X,c=new wt;let u=new X;const h=[],d=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function g(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),p()}function m(_){u=t.getPointAt(_/e,u);const M=o.normals[_],S=o.binormals[_];for(let b=0;b<=s;b++){const E=b/s*Math.PI*2,A=Math.sin(E),y=-Math.cos(E);l.x=y*M.x+A*S.x,l.y=y*M.y+A*S.y,l.z=y*M.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){const S=(s+1)*(_-1)+(M-1),b=(s+1)*_+(M-1),E=(s+1)*_+M,A=(s+1)*(_-1)+M;v.push(S,b,A),v.push(b,E,A)}}function x(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vo(new lo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class sn extends Bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _s extends sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ed extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Td extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $o={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ad{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],v=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Rd=new Ad;class bl{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}bl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ms=new WeakMap;class Cd extends bl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=$o.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Ms.get(o);h===void 0&&(h=[],Ms.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=ur("img");function l(){u(),e&&e(this);const h=Ms.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),$o.remove(`image:${t}`);const d=Ms.get(this)||[];for(let f=0;f<d.length;f++){const v=d[f];v.onError&&v.onError(h)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$o.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Pd extends bl{constructor(t){super(t)}load(t,e,i,s){const r=new an,o=new Cd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Ou extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dd extends Ou{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zo=new _e,dc=new X,pc=new X;class Ld{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(dc),pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pc),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bu extends pl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Id extends Ld{constructor(){super(new Bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends Ou{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ns extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Nd extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class wl{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function mc(n,t,e,i){const s=Fd(i);switch(e){case du:return n*t;case es:return n*t/s.components*s.byteLength;case al:return n*t/s.components*s.byteLength;case ll:return n*t*2/s.components*s.byteLength;case cl:return n*t*2/s.components*s.byteLength;case pu:return n*t*3/s.components*s.byteLength;case rn:return n*t*4/s.components*s.byteLength;case ul:return n*t*4/s.components*s.byteLength;case Kr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qr:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ya:case ba:return Math.max(n,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(n,8)*Math.max(t,8)/2;case wa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Va:case Ga:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qa:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(n){switch(n){case Jn:case cu:return{byteLength:1,components:1};case rr:case uu:case In:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Ji:case sl:case En:return{byteLength:4,components:1};case hu:case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function ku(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zd(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<h.length;f++){const v=h[d],g=h[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,v=h.length;f<v;f++){const g=h[f];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Fp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,u0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Od,alphahash_pars_fragment:Bd,alphamap_fragment:kd,alphamap_pars_fragment:Hd,alphatest_fragment:Vd,alphatest_pars_fragment:Gd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:Yd,begin_vertex:jd,beginnormal_vertex:$d,bsdfs:Zd,iridescence_fragment:Kd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:ep,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:op,common:ap,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:up,displacementmap_vertex:hp,emissivemap_fragment:fp,emissivemap_pars_fragment:dp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:vp,envmap_pars_fragment:xp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:yp,fog_pars_vertex:Sp,fog_fragment:bp,fog_pars_fragment:wp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Up,lights_physical_fragment:Np,lights_physical_pars_fragment:Fp,lights_fragment_begin:zp,lights_fragment_maps:Op,lights_fragment_end:Bp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Zp,morphcolor_vertex:Kp,morphnormal_vertex:Jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:um,opaque_fragment:hm,packing:fm,premultiplied_alpha_fragment:dm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:vm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:Mm,shadowmap_vertex:ym,shadowmask_pars_fragment:Sm,skinbase_vertex:bm,skinning_pars_vertex:wm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Dm,transmission_pars_fragment:Lm,uv_pars_fragment:Im,uv_pars_vertex:Um,uv_vertex:Nm,worldpos_vertex:Fm,background_vert:zm,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:km,cube_vert:Hm,cube_frag:Vm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:qm,equirect_vert:Ym,equirect_frag:jm,linedashed_vert:$m,linedashed_frag:Zm,meshbasic_vert:Km,meshbasic_frag:Jm,meshlambert_vert:Qm,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:o0,meshphysical_vert:a0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:u0,points_vert:h0,points_frag:f0,shadow_vert:d0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},Ht={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},jn={basic:{uniforms:gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:gn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:gn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:gn([Ht.points,Ht.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:gn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:gn([Ht.common,Ht.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:gn([Ht.sprite,Ht.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:gn([Ht.common,Ht.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:gn([Ht.lights,Ht.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};jn.physical={uniforms:gn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Xr={r:0,b:0,g:0},Vi=new Wn,v0=new _e;function x0(n,t,e,i,s,r,o){const a=new Nt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function v(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1;const S=v(_);S===null?p(a,l):S&&S.isColor&&(p(S,1),M=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){const S=v(M);S&&(S.isCubeTexture||S.mapping===mo)?(u===void 0&&(u=new Kt(new nn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ls(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Vi.copy(M.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(Vi)),u.material.toneMapped=xe.getTransfer(S.colorSpace)!==we,(h!==S||d!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Kt(new Ni(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ls(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=xe.getTransfer(S.colorSpace)!==we,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Xr,wu(n)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:g,addToRenderList:m,dispose:x}}function _0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(w,R,L,B,k){let P=!1;const I=h(B,L,R);r!==I&&(r=I,c(r.object)),P=f(w,B,L,k),P&&v(w,B,L,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(w,R,L,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,R,L){const B=L.wireframe===!0;let k=i[w.id];k===void 0&&(k={},i[w.id]=k);let P=k[R.id];P===void 0&&(P={},k[R.id]=P);let I=P[B];return I===void 0&&(I=d(l()),P[B]=I),I}function d(w){const R=[],L=[],B=[];for(let k=0;k<e;k++)R[k]=0,L[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,R,L,B){const k=r.attributes,P=R.attributes;let I=0;const D=L.getAttributes();for(const F in D)if(D[F].location>=0){const et=k[F];let lt=P[F];if(lt===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;I++}return r.attributesNum!==I||r.index!==B}function v(w,R,L,B){const k={},P=R.attributes;let I=0;const D=L.getAttributes();for(const F in D)if(D[F].location>=0){let et=P[F];et===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));const lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),k[F]=lt,I++}r.attributes=k,r.attributesNum=I,r.index=B}function g(){const w=r.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){const L=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;L[w]=1,B[w]===0&&(n.enableVertexAttribArray(w),B[w]=1),k[w]!==R&&(n.vertexAttribDivisor(w,R),k[w]=R)}function x(){const w=r.newAttributes,R=r.enabledAttributes;for(let L=0,B=R.length;L<B;L++)R[L]!==w[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function _(w,R,L,B,k,P,I){I===!0?n.vertexAttribIPointer(w,R,L,k,P):n.vertexAttribPointer(w,R,L,B,k,P)}function M(w,R,L,B){g();const k=B.attributes,P=L.getAttributes(),I=R.defaultAttributeValues;for(const D in P){const F=P[D];if(F.location>=0){let Y=k[D];if(Y===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),Y!==void 0){const et=Y.normalized,lt=Y.itemSize,ft=t.get(Y);if(ft===void 0)continue;const St=ft.buffer,Mt=ft.type,it=ft.bytesPerElement,O=Mt===n.INT||Mt===n.UNSIGNED_INT||Y.gpuType===sl;if(Y.isInterleavedBufferAttribute){const q=Y.data,$=q.stride,tt=Y.offset;if(q.isInstancedInterleavedBuffer){for(let j=0;j<F.locationSize;j++)p(F.location+j,q.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);n.bindBuffer(n.ARRAY_BUFFER,St);for(let j=0;j<F.locationSize;j++)_(F.location+j,lt/F.locationSize,Mt,et,$*it,(tt+lt/F.locationSize*j)*it,O)}else{if(Y.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)p(F.location+q,Y.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let q=0;q<F.locationSize;q++)m(F.location+q);n.bindBuffer(n.ARRAY_BUFFER,St);for(let q=0;q<F.locationSize;q++)_(F.location+q,lt/F.locationSize,Mt,et,lt*it,lt/F.locationSize*q*it,O)}}else if(I!==void 0){const et=I[D];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(F.location,et);break;case 3:n.vertexAttrib3fv(F.location,et);break;case 4:n.vertexAttrib4fv(F.location,et);break;default:n.vertexAttrib1fv(F.location,et)}}}}x()}function S(){A();for(const w in i){const R=i[w];for(const L in R){const B=R[L];for(const k in B)u(B[k].object),delete B[k];delete R[L]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;const R=i[w.id];for(const L in R){const B=R[L];for(const k in B)u(B[k].object),delete B[k];delete R[L]}delete i[w.id]}function E(w){for(const R in i){const L=i[R];if(L[w.id]===void 0)continue;const B=L[w.id];for(const k in B)u(B[k].object),delete B[k];delete L[w.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function M0(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let v=0;v<h;v++)f+=u[v];e.update(f,i,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],u[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*d[g];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==rn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Jn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==En&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=v>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:S,maxSamples:b}}function S0(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ei,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{const x=r?0:i,_=x*4;let M=p.clippingState||null;l.value=M,M=u(v,d,_,f);for(let S=0;S!==_;++S)M[S]=e[S];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=f;_!==g;++_,M+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function b0(n){let t=new WeakMap;function e(o,a){return a===va?o.mapping=Cs:a===xa&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===va||a===xa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new zf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ws=4,gc=[.125,.215,.35,.446,.526,.582],ji=20,Ko=new Bu,vc=new Nt;let Jo=null,Qo=0,ta=0,ea=!1;const qi=(1+Math.sqrt(5))/2,ys=1/qi,xc=[new X(-qi,ys,0),new X(qi,ys,0),new X(-ys,0,qi),new X(ys,0,qi),new X(0,qi,-ys),new X(0,qi,ys),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],w0=new X;class _c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=w0}=r;Jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jo,Qo,ta),this._renderer.xr.enabled=ea,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:In,format:rn,colorSpace:Ds,depthBuffer:!1},s=Mc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(r)),this._blurMaterial=T0(r,t,e)}return s}_compileMaterial(t){const e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,i,s,r){const l=new bn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(vc),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const g=new dl({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new Kt(new nn,g);let p=!1;const x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,p=!0):(g.color.copy(vc),p=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));const S=this._cubeSize;qr(s,M*S,_>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;qr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ko)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xc[(s-r-1)%xc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Kt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),g=r/v,m=isFinite(r)?1+Math.floor(u*g):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const p=[];let x=0;for(let E=0;E<ji;++E){const A=E/g,y=Math.exp(-A*A/2);p.push(y),E===0?x+=y:E<m&&(x+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-i;const M=this._sizeLods[s],S=3*M*(s>_-ws?s-_+ws:0),b=4*(this._cubeSize-M);qr(e,S,b,3*M,2*M),l.setRenderTarget(e),l.render(h,Ko)}}function E0(n){const t=[],e=[],i=[];let s=n;const r=n-ws+1+gc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ws?l=gc[o-n+ws-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),_=new Float32Array(m*v*f),M=new Float32Array(p*v*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,A=b>2?0:-1,y=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(y,g*v*b),_.set(d,m*v*b);const w=[b,b,b,b,b,b];M.set(w,p*v*b)}const S=new ye;S.setAttribute("position",new He(x,g)),S.setAttribute("uv",new He(_,m)),S.setAttribute("faceIndex",new He(M,p)),t.push(S),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Mc(n,t,e){const i=new vi(n,t,e);return i.texture.mapping=mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function T0(n,t,e){const i=new Float32Array(ji),s=new X(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function yc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Sc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function A0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===va||l===xa,u=l===Cs||l===Ps;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new _c(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new _c(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function R0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,t,e,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,v=h.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let _=0,M=x.length;_<M;_+=3){const S=x[_+0],b=x[_+1],E=x[_+2];d.push(S,b,b,E,E,S)}}else if(v!==void 0){const x=v.array;g=v.version;for(let _=0,M=x.length/3-1;_<M;_+=3){const S=_+0,b=_+1,E=_+2;d.push(S,b,b,E,E,S)}}else return;const m=new(vu(d)?bu:Su)(d,1);m.version=g;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function P0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,d*o,v),e.update(f,i,v))}function u(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function h(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function D0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function L0(n,t,e){const i=new WeakMap,s=new Ee;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let S=a.attributes.position.count*M,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const E=new Float32Array(S*b*4*h),A=new xu(E,S,b,h);A.type=En,A.needsUpdate=!0;const y=M*4;for(let R=0;R<h;R++){const L=p[R],B=x[R],k=_[R],P=S*b*4*R;for(let I=0;I<L.count;I++){const D=I*y;v===!0&&(s.fromBufferAttribute(L,I),E[P+D+0]=s.x,E[P+D+1]=s.y,E[P+D+2]=s.z,E[P+D+3]=0),g===!0&&(s.fromBufferAttribute(B,I),E[P+D+4]=s.x,E[P+D+5]=s.y,E[P+D+6]=s.z,E[P+D+7]=0),m===!0&&(s.fromBufferAttribute(k,I),E[P+D+8]=s.x,E[P+D+9]=s.y,E[P+D+10]=s.z,E[P+D+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new wt(S,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function I0(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Hu=new an,bc=new Au(1,1),Vu=new xu,Gu=new xf,Wu=new Eu,wc=[],Ec=[],Tc=new Float32Array(16),Ac=new Float32Array(9),Rc=new Float32Array(4);function ks(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=wc[s];if(r===void 0&&(r=new Float32Array(s),wc[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xo(n,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function U0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function F0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function O0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Rc.set(i),n.uniformMatrix2fv(this.addr,!1,Rc),je(e,i)}}function B0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Ac.set(i),n.uniformMatrix3fv(this.addr,!1,Ac),je(e,i)}}function k0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Tc.set(i),n.uniformMatrix4fv(this.addr,!1,Tc),je(e,i)}}function H0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function V0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function G0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function W0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function X0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Y0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function j0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function $0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bc.compareFunction=gu,r=bc):r=Hu,e.setTexture2D(t||r,s)}function Z0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gu,s)}function K0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wu,s)}function J0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vu,s)}function Q0(n){switch(n){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return z0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return H0;case 35667:case 35671:return V0;case 35668:case 35672:return G0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}function tg(n,t){n.uniform1fv(this.addr,t)}function eg(n,t){const e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function ng(n,t){const e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function ig(n,t){const e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function sg(n,t){const e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rg(n,t){const e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function og(n,t){const e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ag(n,t){n.uniform1iv(this.addr,t)}function lg(n,t){n.uniform2iv(this.addr,t)}function cg(n,t){n.uniform3iv(this.addr,t)}function ug(n,t){n.uniform4iv(this.addr,t)}function hg(n,t){n.uniform1uiv(this.addr,t)}function fg(n,t){n.uniform2uiv(this.addr,t)}function dg(n,t){n.uniform3uiv(this.addr,t)}function pg(n,t){n.uniform4uiv(this.addr,t)}function mg(n,t,e){const i=this.cache,s=t.length,r=xo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hu,r[o])}function gg(n,t,e){const i=this.cache,s=t.length,r=xo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gu,r[o])}function vg(n,t,e){const i=this.cache,s=t.length,r=xo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wu,r[o])}function xg(n,t,e){const i=this.cache,s=t.length,r=xo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vu,r[o])}function _g(n){switch(n){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class Mg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}}class yg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class Sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Cc(n,t){n.seq.push(t),n.map[t.id]=t}function bg(n,t,e){const i=n.name,s=i.length;for(na.lastIndex=0;;){const r=na.exec(i),o=na.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cc(e,c===void 0?new Mg(a,n,t):new yg(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Sg(a),Cc(e,h)),e=h}}}class eo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bg(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Pc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const wg=37297;let Eg=0;function Tg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Dc=new ue;function Ag(n){xe._getMatrix(Dc,xe.workingColorSpace,n);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case oo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tg(n.getShaderSource(t),a)}else return r}function Rg(n,t){const e=Ag(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cg(n,t){let e;switch(t){case Dh:e="Linear";break;case Lh:e="Reinhard";break;case Ih:e="Cineon";break;case au:e="ACESFilmic";break;case Nh:e="AgX";break;case Fh:e="Neutral";break;case Uh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new X;function Pg(){xe.getLuminanceCoefficients(Yr);const n=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Lg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ig(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Zs(n){return n!==""}function Ic(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(n){return n.replace(Ug,Fg)}const Ng=new Map;function Fg(n,t){let e=ce[t];if(e===void 0){const i=Ng.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ja(e)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(n){return n.replace(zg,Og)}function Og(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Bg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function kg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Vg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Ph:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Wg(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Bg(e),c=kg(e),u=Hg(e),h=Vg(e),d=Gg(e),f=Dg(e),v=Lg(r),g=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(m=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ce.tonemapping_pars_fragment:"",e.toneMapping!==Di?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=Ja(o),o=Ic(o,e),o=Uc(o,e),a=Ja(a),a=Ic(a,e),a=Uc(a,e),o=Nc(o),a=Nc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=x+m+o,M=x+p+a,S=Pc(s,s.VERTEX_SHADER,_),b=Pc(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(b)||"",P=L.trim(),I=B.trim(),D=k.trim();let F=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,b);else{const et=Lc(s,S,"vertex"),lt=Lc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+et+`
`+lt)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||D==="")&&(Y=!1);Y&&(R.diagnostics={runnable:F,programLog:P,vertexShader:{log:I,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(S),s.deleteShader(b),A=new eo(s,g),y=Ig(s,g)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,wg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=b,this}let Xg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Yg(t),e.set(t,i)),i}}class Yg{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}}function jg(n,t,e,i,s,r,o){const a=new Mu,l=new qg,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,w,R,L,B){const k=L.fog,P=B.geometry,I=y.isMeshStandardMaterial?L.environment:null,D=(y.isMeshStandardMaterial?e:t).get(y.envMap||I),F=D&&D.mapping===mo?D.image.height:null,Y=v[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,lt=et!==void 0?et.length:0;let ft=0;P.morphAttributes.position!==void 0&&(ft=1),P.morphAttributes.normal!==void 0&&(ft=2),P.morphAttributes.color!==void 0&&(ft=3);let St,Mt,it,O;if(Y){const fe=jn[Y];St=fe.vertexShader,Mt=fe.fragmentShader}else St=y.vertexShader,Mt=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),O=l.getFragmentShaderID(y);const q=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),tt=B.isInstancedMesh===!0,j=B.isBatchedMesh===!0,ct=!!y.map,vt=!!y.matcap,T=!!D,H=!!y.aoMap,W=!!y.lightMap,G=!!y.bumpMap,J=!!y.normalMap,ht=!!y.displacementMap,ut=!!y.emissiveMap,pt=!!y.metalnessMap,Et=!!y.roughnessMap,Rt=y.anisotropy>0,U=y.clearcoat>0,C=y.dispersion>0,Z=y.iridescence>0,ot=y.sheen>0,mt=y.transmission>0,dt=Rt&&!!y.anisotropyMap,Ot=U&&!!y.clearcoatMap,bt=U&&!!y.clearcoatNormalMap,Bt=U&&!!y.clearcoatRoughnessMap,Vt=Z&&!!y.iridescenceMap,gt=Z&&!!y.iridescenceThicknessMap,Ut=ot&&!!y.sheenColorMap,Zt=ot&&!!y.sheenRoughnessMap,qt=!!y.specularMap,Ft=!!y.specularColorMap,ie=!!y.specularIntensityMap,z=mt&&!!y.transmissionMap,Pt=mt&&!!y.thicknessMap,zt=!!y.gradientMap,Gt=!!y.alphaMap,Tt=y.alphaTest>0,xt=!!y.alphaHash,Dt=!!y.extensions;let re=Di;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(re=n.toneMapping);const ge={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:St,fragmentShader:Mt,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:j,batchingColor:j&&B._colorsTexture!==null,instancing:tt,instancingColor:tt&&B.instanceColor!==null,instancingMorph:tt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ds,alphaToCoverage:!!y.alphaToCoverage,map:ct,matcap:vt,envMap:T,envMapMode:T&&D.mapping,envMapCubeUVHeight:F,aoMap:H,lightMap:W,bumpMap:G,normalMap:J,displacementMap:d&&ht,emissiveMap:ut,normalMapObjectSpace:J&&y.normalMapType===kh,normalMapTangentSpace:J&&y.normalMapType===mu,metalnessMap:pt,roughnessMap:Et,anisotropy:Rt,anisotropyMap:dt,clearcoat:U,clearcoatMap:Ot,clearcoatNormalMap:bt,clearcoatRoughnessMap:Bt,dispersion:C,iridescence:Z,iridescenceMap:Vt,iridescenceThicknessMap:gt,sheen:ot,sheenColorMap:Ut,sheenRoughnessMap:Zt,specularMap:qt,specularColorMap:Ft,specularIntensityMap:ie,transmission:mt,transmissionMap:z,thicknessMap:Pt,gradientMap:zt,opaque:y.transparent===!1&&y.blending===Es&&y.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Tt,alphaHash:xt,combine:y.combine,mapUv:ct&&g(y.map.channel),aoMapUv:H&&g(y.aoMap.channel),lightMapUv:W&&g(y.lightMap.channel),bumpMapUv:G&&g(y.bumpMap.channel),normalMapUv:J&&g(y.normalMap.channel),displacementMapUv:ht&&g(y.displacementMap.channel),emissiveMapUv:ut&&g(y.emissiveMap.channel),metalnessMapUv:pt&&g(y.metalnessMap.channel),roughnessMapUv:Et&&g(y.roughnessMap.channel),anisotropyMapUv:dt&&g(y.anisotropyMap.channel),clearcoatMapUv:Ot&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:bt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&g(y.sheenRoughnessMap.channel),specularMapUv:qt&&g(y.specularMap.channel),specularColorMapUv:Ft&&g(y.specularColorMap.channel),specularIntensityMapUv:ie&&g(y.specularIntensityMap.channel),transmissionMapUv:z&&g(y.transmissionMap.channel),thicknessMapUv:Pt&&g(y.thicknessMap.channel),alphaMapUv:Gt&&g(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(J||Rt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(ct||Gt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:B.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ft,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:ct&&y.map.isVideoTexture===!0&&xe.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&xe.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Le,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||j)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)w.push(R),w.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(x(w,y),_(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function _(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const w=v[y.type];let R;if(w){const L=jn[w];R=_r.clone(L.uniforms)}else R=y.uniforms;return R}function S(y,w){let R;for(let L=0,B=u.length;L<B;L++){const k=u[L];if(k.cacheKey===w){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Wg(n,w,y,r),u.push(R)),R}function b(y){if(--y.usedTimes===0){const w=u.indexOf(y);u[w]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:A}}function $g(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Zg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Oc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,f,v,g,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,d,f,v,g,m){const p=o(h,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,v,g,m){const p=o(h,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Zg),i.length>1&&i.sort(d||zc),s.length>1&&s.sort(d||zc)}function u(){for(let h=t,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Kg(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Oc,n.set(i,[o])):s>=r.length?(o=new Oc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Nt};break;case"SpotLight":e={position:new X,direction:new X,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function Qg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let tv=0;function ev(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nv(n){const t=new Jg,e=Qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const s=new X,r=new _e,o=new _e;function a(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,_=0,M=0,S=0,b=0,E=0;c.sort(ev);for(let y=0,w=c.length;y<w;y++){const R=c[y],L=R.color,B=R.intensity,k=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*B,h+=L.g*B,d+=L.b*B;else if(R.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(R.sh.coefficients[I],B);E++}else if(R.isDirectionalLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const D=R.shadow,F=e.get(R);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=P,i.directionalShadowMatrix[f]=R.shadow.matrix,x++}i.directional[f]=I,f++}else if(R.isSpotLight){const I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(L).multiplyScalar(B),I.distance=k,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,i.spot[g]=I;const D=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,D.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[g]=D.matrix,R.castShadow){const F=e.get(R);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=P,M++}g++}else if(R.isRectAreaLight){const I=t.get(R);I.color.copy(L).multiplyScalar(B),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=I,m++}else if(R.isPointLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){const D=R.shadow,F=e.get(R);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,F.shadowCameraNear=D.camera.near,F.shadowCameraFar=D.camera.far,i.pointShadow[v]=F,i.pointShadowMap[v]=P,i.pointShadowMatrix[v]=R.shadow.matrix,_++}i.point[v]=I,v++}else if(R.isHemisphereLight){const I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(B),I.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==M||A.numSpotMaps!==S||A.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+S-b,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,A.directionalLength=f,A.pointLength=v,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=M,A.numSpotMaps=S,A.numLightProbes=E,i.version=tv++)}function l(c,u){let h=0,d=0,f=0,v=0,g=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const _=c[p];if(_.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(_.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Bc(n){const t=new nv(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function iv(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Bc(n),t.set(s,[a])):r>=o.length?(a=new Bc(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function ov(n,t,e){let i=new gl;const s=new wt,r=new wt,o=new Ee,a=new Ed({depthPacking:Bh}),l=new Td,c={},u=e.maxTextureSize,h={[gi]:on,[on]:gi,[Le]:Le},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new ye;v.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Kt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let p=this.type;this.render=function(b,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Pi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=p!==fi&&this.type===fi,k=p===fi&&this.type!==fi;for(let P=0,I=b.length;P<I;P++){const D=b[P],F=D.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||B===!0||k===!0){const lt=this.type!==fi?{minFilter:xn,magFilter:xn}:{};F.map!==null&&F.map.dispose(),F.map=new vi(s.x,s.y,lt),F.map.texture.name=D.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const et=F.getViewportCount();for(let lt=0;lt<et;lt++){const ft=F.getViewport(lt);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),L.viewport(o),F.updateMatrices(D,lt),i=F.getFrustum(),M(E,A,F.camera,D,this.type)}F.isPointLightShadow!==!0&&this.type===fi&&x(F,A),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,w,R)};function x(b,E){const A=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(E,null,A,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(E,null,A,f,g,null)}function _(b,E,A,y){let w=null;const R=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const L=w.uuid,B=E.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let P=k[B];P===void 0&&(P=w.clone(),k[B]=P,E.addEventListener("dispose",S)),w=P}if(w.visible=E.visible,w.wireframe=E.wireframe,y===fi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:h[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=n.properties.get(w);L.light=A}return w}function M(b,E,A,y,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===fi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const B=t.update(b),k=b.material;if(Array.isArray(k)){const P=B.groups;for(let I=0,D=P.length;I<D;I++){const F=P[I],Y=k[F.materialIndex];if(Y&&Y.visible){const et=_(b,Y,y,w);b.onBeforeShadow(n,b,E,A,B,et,F),n.renderBufferDirect(A,null,B,et,b,F),b.onAfterShadow(n,b,E,A,B,et,F)}}}else if(k.visible){const P=_(b,k,y,w);b.onBeforeShadow(n,b,E,A,B,P,null),n.renderBufferDirect(A,null,B,P,b,null),b.onAfterShadow(n,b,E,A,B,P,null)}}const L=b.children;for(let B=0,k=L.length;B<k;B++)M(L[B],E,A,y,w)}function S(b){b.target.removeEventListener("dispose",S);for(const A in c){const y=c[A],w=b.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const av={[ua]:ha,[fa]:ma,[da]:ga,[Rs]:pa,[ha]:ua,[ma]:fa,[ga]:da,[pa]:Rs};function lv(n,t){function e(){let z=!1;const Pt=new Ee;let zt=null;const Gt=new Ee(0,0,0,0);return{setMask:function(Tt){zt!==Tt&&!z&&(n.colorMask(Tt,Tt,Tt,Tt),zt=Tt)},setLocked:function(Tt){z=Tt},setClear:function(Tt,xt,Dt,re,ge){ge===!0&&(Tt*=re,xt*=re,Dt*=re),Pt.set(Tt,xt,Dt,re),Gt.equals(Pt)===!1&&(n.clearColor(Tt,xt,Dt,re),Gt.copy(Pt))},reset:function(){z=!1,zt=null,Gt.set(-1,0,0,0)}}}function i(){let z=!1,Pt=!1,zt=null,Gt=null,Tt=null;return{setReversed:function(xt){if(Pt!==xt){const Dt=t.get("EXT_clip_control");xt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Pt=xt;const re=Tt;Tt=null,this.setClear(re)}},getReversed:function(){return Pt},setTest:function(xt){xt?q(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(xt){zt!==xt&&!z&&(n.depthMask(xt),zt=xt)},setFunc:function(xt){if(Pt&&(xt=av[xt]),Gt!==xt){switch(xt){case ua:n.depthFunc(n.NEVER);break;case ha:n.depthFunc(n.ALWAYS);break;case fa:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case da:n.depthFunc(n.EQUAL);break;case pa:n.depthFunc(n.GEQUAL);break;case ma:n.depthFunc(n.GREATER);break;case ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=xt}},setLocked:function(xt){z=xt},setClear:function(xt){Tt!==xt&&(Pt&&(xt=1-xt),n.clearDepth(xt),Tt=xt)},reset:function(){z=!1,zt=null,Gt=null,Tt=null,Pt=!1}}}function s(){let z=!1,Pt=null,zt=null,Gt=null,Tt=null,xt=null,Dt=null,re=null,ge=null;return{setTest:function(fe){z||(fe?q(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(fe){Pt!==fe&&!z&&(n.stencilMask(fe),Pt=fe)},setFunc:function(fe,ln,Ie){(zt!==fe||Gt!==ln||Tt!==Ie)&&(n.stencilFunc(fe,ln,Ie),zt=fe,Gt=ln,Tt=Ie)},setOp:function(fe,ln,Ie){(xt!==fe||Dt!==ln||re!==Ie)&&(n.stencilOp(fe,ln,Ie),xt=fe,Dt=ln,re=Ie)},setLocked:function(fe){z=fe},setClear:function(fe){ge!==fe&&(n.clearStencil(fe),ge=fe)},reset:function(){z=!1,Pt=null,zt=null,Gt=null,Tt=null,xt=null,Dt=null,re=null,ge=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,_=null,M=null,S=null,b=null,E=new Nt(0,0,0),A=0,y=!1,w=null,R=null,L=null,B=null,k=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,D=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=D>=2);let Y=null,et={};const lt=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),St=new Ee().fromArray(lt),Mt=new Ee().fromArray(ft);function it(z,Pt,zt,Gt){const Tt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(z,xt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<zt;Dt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Pt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Pt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return xt}const O={};O[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Rs),G(!1),J(Nl),q(n.CULL_FACE),H(Pi);function q(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function $(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function tt(z,Pt){return h[z]!==Pt?(n.bindFramebuffer(z,Pt),h[z]=Pt,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Pt),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Pt),!0):!1}function j(z,Pt){let zt=f,Gt=!1;if(z){zt=d.get(Pt),zt===void 0&&(zt=[],d.set(Pt,zt));const Tt=z.textures;if(zt.length!==Tt.length||zt[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Dt=Tt.length;xt<Dt;xt++)zt[xt]=n.COLOR_ATTACHMENT0+xt;zt.length=Tt.length,Gt=!0}}else zt[0]!==n.BACK&&(zt[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(zt)}function ct(z){return v!==z?(n.useProgram(z),v=z,!0):!1}const vt={[Yi]:n.FUNC_ADD,[fh]:n.FUNC_SUBTRACT,[dh]:n.FUNC_REVERSE_SUBTRACT};vt[ph]=n.MIN,vt[mh]=n.MAX;const T={[gh]:n.ZERO,[vh]:n.ONE,[xh]:n.SRC_COLOR,[la]:n.SRC_ALPHA,[wh]:n.SRC_ALPHA_SATURATE,[Sh]:n.DST_COLOR,[Mh]:n.DST_ALPHA,[_h]:n.ONE_MINUS_SRC_COLOR,[ca]:n.ONE_MINUS_SRC_ALPHA,[bh]:n.ONE_MINUS_DST_COLOR,[yh]:n.ONE_MINUS_DST_ALPHA,[Eh]:n.CONSTANT_COLOR,[Th]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[Rh]:n.ONE_MINUS_CONSTANT_ALPHA};function H(z,Pt,zt,Gt,Tt,xt,Dt,re,ge,fe){if(z===Pi){g===!0&&($(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),z!==hh){if(z!==m||fe!==y){if((p!==Yi||M!==Yi)&&(n.blendEquation(n.FUNC_ADD),p=Yi,M=Yi),fe)switch(z){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ro:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,_=null,S=null,b=null,E.set(0,0,0),A=0,m=z,y=fe}return}Tt=Tt||Pt,xt=xt||zt,Dt=Dt||Gt,(Pt!==p||Tt!==M)&&(n.blendEquationSeparate(vt[Pt],vt[Tt]),p=Pt,M=Tt),(zt!==x||Gt!==_||xt!==S||Dt!==b)&&(n.blendFuncSeparate(T[zt],T[Gt],T[xt],T[Dt]),x=zt,_=Gt,S=xt,b=Dt),(re.equals(E)===!1||ge!==A)&&(n.blendColor(re.r,re.g,re.b,ge),E.copy(re),A=ge),m=z,y=!1}function W(z,Pt){z.side===Le?$(n.CULL_FACE):q(n.CULL_FACE);let zt=z.side===on;Pt&&(zt=!zt),G(zt),z.blending===Es&&z.transparent===!1?H(Pi):H(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Gt=z.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function G(z){w!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),w=z)}function J(z){z!==lh?(q(n.CULL_FACE),z!==R&&(z===Nl?n.cullFace(n.BACK):z===ch?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),R=z}function ht(z){z!==L&&(I&&n.lineWidth(z),L=z)}function ut(z,Pt,zt){z?(q(n.POLYGON_OFFSET_FILL),(B!==Pt||k!==zt)&&(n.polygonOffset(Pt,zt),B=Pt,k=zt)):$(n.POLYGON_OFFSET_FILL)}function pt(z){z?q(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function Et(z){z===void 0&&(z=n.TEXTURE0+P-1),Y!==z&&(n.activeTexture(z),Y=z)}function Rt(z,Pt,zt){zt===void 0&&(Y===null?zt=n.TEXTURE0+P-1:zt=Y);let Gt=et[zt];Gt===void 0&&(Gt={type:void 0,texture:void 0},et[zt]=Gt),(Gt.type!==z||Gt.texture!==Pt)&&(Y!==zt&&(n.activeTexture(zt),Y=zt),n.bindTexture(z,Pt||O[z]),Gt.type=z,Gt.texture=Pt)}function U(){const z=et[Y];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(z){St.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),St.copy(z))}function Zt(z){Mt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Mt.copy(z))}function qt(z,Pt){let zt=c.get(Pt);zt===void 0&&(zt=new WeakMap,c.set(Pt,zt));let Gt=zt.get(z);Gt===void 0&&(Gt=n.getUniformBlockIndex(Pt,z.name),zt.set(z,Gt))}function Ft(z,Pt){const Gt=c.get(Pt).get(z);l.get(Pt)!==Gt&&(n.uniformBlockBinding(Pt,Gt,z.__bindingPointIndex),l.set(Pt,Gt))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,et={},h={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,_=null,M=null,S=null,b=null,E=new Nt(0,0,0),A=0,y=!1,w=null,R=null,L=null,B=null,k=null,St.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:$,bindFramebuffer:tt,drawBuffers:j,useProgram:ct,setBlending:H,setMaterial:W,setFlipSided:G,setCullFace:J,setLineWidth:ht,setPolygonOffset:ut,setScissorTest:pt,activeTexture:Et,bindTexture:Rt,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:Z,texImage2D:Vt,texImage3D:gt,updateUBOMapping:qt,uniformBlockBinding:Ft,texStorage2D:bt,texStorage3D:Bt,texSubImage2D:ot,texSubImage3D:mt,compressedTexSubImage2D:dt,compressedTexSubImage3D:Ot,scissor:Ut,viewport:Zt,reset:ie}}function cv(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,C){return f?new OffscreenCanvas(U,C):ur("canvas")}function g(U,C,Z){let ot=1;const mt=Rt(U);if((mt.width>Z||mt.height>Z)&&(ot=Z/Math.max(mt.width,mt.height)),ot<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(ot*mt.width),Ot=Math.floor(ot*mt.height);h===void 0&&(h=v(dt,Ot));const bt=C?v(dt,Ot):h;return bt.width=dt,bt.height=Ot,bt.getContext("2d").drawImage(U,0,0,dt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+dt+"x"+Ot+")."),bt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function x(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,C,Z,ot,mt=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=C;if(C===n.RED&&(Z===n.FLOAT&&(dt=n.R32F),Z===n.HALF_FLOAT&&(dt=n.R16F),Z===n.UNSIGNED_BYTE&&(dt=n.R8)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.R8UI),Z===n.UNSIGNED_SHORT&&(dt=n.R16UI),Z===n.UNSIGNED_INT&&(dt=n.R32UI),Z===n.BYTE&&(dt=n.R8I),Z===n.SHORT&&(dt=n.R16I),Z===n.INT&&(dt=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(dt=n.RG32F),Z===n.HALF_FLOAT&&(dt=n.RG16F),Z===n.UNSIGNED_BYTE&&(dt=n.RG8)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(dt=n.RG16UI),Z===n.UNSIGNED_INT&&(dt=n.RG32UI),Z===n.BYTE&&(dt=n.RG8I),Z===n.SHORT&&(dt=n.RG16I),Z===n.INT&&(dt=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),Z===n.UNSIGNED_INT&&(dt=n.RGB32UI),Z===n.BYTE&&(dt=n.RGB8I),Z===n.SHORT&&(dt=n.RGB16I),Z===n.INT&&(dt=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(dt=n.RGBA32UI),Z===n.BYTE&&(dt=n.RGBA8I),Z===n.SHORT&&(dt=n.RGBA16I),Z===n.INT&&(dt=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),C===n.RGBA){const Ot=mt?oo:xe.getTransfer(ot);Z===n.FLOAT&&(dt=n.RGBA32F),Z===n.HALF_FLOAT&&(dt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(dt=Ot===we?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(U,C){let Z;return U?C===null||C===Ji||C===or?Z=n.DEPTH24_STENCIL8:C===En?Z=n.DEPTH32F_STENCIL8:C===rr&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ji||C===or?Z=n.DEPTH_COMPONENT24:C===En?Z=n.DEPTH_COMPONENT32F:C===rr&&(Z=n.DEPTH_COMPONENT16),Z}function S(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==Xe?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function b(U){const C=U.target;C.removeEventListener("dispose",b),A(C),C.isVideoTexture&&u.delete(C)}function E(U){const C=U.target;C.removeEventListener("dispose",E),w(C)}function A(U){const C=i.get(U);if(C.__webglInit===void 0)return;const Z=U.source,ot=d.get(Z);if(ot){const mt=ot[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&y(U),Object.keys(ot).length===0&&d.delete(Z)}i.remove(U)}function y(U){const C=i.get(U);n.deleteTexture(C.__webglTexture);const Z=U.source,ot=d.get(Z);delete ot[C.__cacheKey],o.memory.textures--}function w(U){const C=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let mt=0;mt<C.__webglFramebuffer[ot].length;mt++)n.deleteFramebuffer(C.__webglFramebuffer[ot][mt]);else n.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)n.deleteFramebuffer(C.__webglFramebuffer[ot]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Z=U.textures;for(let ot=0,mt=Z.length;ot<mt;ot++){const dt=i.get(Z[ot]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(Z[ot])}i.remove(U)}let R=0;function L(){R=0}function B(){const U=R;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function k(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function P(U,C){const Z=i.get(U);if(U.isVideoTexture&&pt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){const ot=U.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(Z,U,C);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function I(U,C){const Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){O(Z,U,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function D(U,C){const Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){O(Z,U,C);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function F(U,C){const Z=i.get(U);if(U.version>0&&Z.__version!==U.version){q(Z,U,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}const Y={[Vn]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},et={[xn]:n.NEAREST,[zh]:n.NEAREST_MIPMAP_NEAREST,[yr]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[bo]:n.LINEAR_MIPMAP_NEAREST,[Dn]:n.LINEAR_MIPMAP_LINEAR},lt={[Hh]:n.NEVER,[Yh]:n.ALWAYS,[Vh]:n.LESS,[gu]:n.LEQUAL,[Gh]:n.EQUAL,[qh]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function ft(U,C){if(C.type===En&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Xe||C.magFilter===bo||C.magFilter===yr||C.magFilter===Dn||C.minFilter===Xe||C.minFilter===bo||C.minFilter===yr||C.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Y[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Y[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Y[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,et[C.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===xn||C.minFilter!==yr&&C.minFilter!==Dn||C.type===En&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function St(U,C){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",b));const ot=C.source;let mt=d.get(ot);mt===void 0&&(mt={},d.set(ot,mt));const dt=k(C);if(dt!==U.__cacheKey){mt[dt]===void 0&&(mt[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),mt[dt].usedTimes++;const Ot=mt[U.__cacheKey];Ot!==void 0&&(mt[U.__cacheKey].usedTimes--,Ot.usedTimes===0&&y(C)),U.__cacheKey=dt,U.__webglTexture=mt[dt].texture}return Z}function Mt(U,C,Z){return Math.floor(Math.floor(U/Z)/C)}function it(U,C,Z,ot){const dt=U.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,ot,C.data);else{dt.sort((gt,Ut)=>gt.start-Ut.start);let Ot=0;for(let gt=1;gt<dt.length;gt++){const Ut=dt[Ot],Zt=dt[gt],qt=Ut.start+Ut.count,Ft=Mt(Zt.start,C.width,4),ie=Mt(Ut.start,C.width,4);Zt.start<=qt+1&&Ft===ie&&Mt(Zt.start+Zt.count-1,C.width,4)===Ft?Ut.count=Math.max(Ut.count,Zt.start+Zt.count-Ut.start):(++Ot,dt[Ot]=Zt)}dt.length=Ot+1;const bt=n.getParameter(n.UNPACK_ROW_LENGTH),Bt=n.getParameter(n.UNPACK_SKIP_PIXELS),Vt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let gt=0,Ut=dt.length;gt<Ut;gt++){const Zt=dt[gt],qt=Math.floor(Zt.start/4),Ft=Math.ceil(Zt.count/4),ie=qt%C.width,z=Math.floor(qt/C.width),Pt=Ft,zt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,ie,z,Pt,zt,Z,ot,C.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,bt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Vt)}}function O(U,C,Z){let ot=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ot=n.TEXTURE_3D);const mt=St(U,C),dt=C.source;e.bindTexture(ot,U.__webglTexture,n.TEXTURE0+Z);const Ot=i.get(dt);if(dt.version!==Ot.__version||mt===!0){e.activeTexture(n.TEXTURE0+Z);const bt=xe.getPrimaries(xe.workingColorSpace),Bt=C.colorSpace===Ti?null:xe.getPrimaries(C.colorSpace),Vt=C.colorSpace===Ti||bt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let gt=g(C.image,!1,s.maxTextureSize);gt=Et(C,gt);const Ut=r.convert(C.format,C.colorSpace),Zt=r.convert(C.type);let qt=_(C.internalFormat,Ut,Zt,C.colorSpace,C.isVideoTexture);ft(ot,C);let Ft;const ie=C.mipmaps,z=C.isVideoTexture!==!0,Pt=Ot.__version===void 0||mt===!0,zt=dt.dataReady,Gt=S(C,gt);if(C.isDepthTexture)qt=M(C.format===lr,C.type),Pt&&(z?e.texStorage2D(n.TEXTURE_2D,1,qt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,qt,gt.width,gt.height,0,Ut,Zt,null));else if(C.isDataTexture)if(ie.length>0){z&&Pt&&e.texStorage2D(n.TEXTURE_2D,Gt,qt,ie[0].width,ie[0].height);for(let Tt=0,xt=ie.length;Tt<xt;Tt++)Ft=ie[Tt],z?zt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Ut,Zt,Ft.data):e.texImage2D(n.TEXTURE_2D,Tt,qt,Ft.width,Ft.height,0,Ut,Zt,Ft.data);C.generateMipmaps=!1}else z?(Pt&&e.texStorage2D(n.TEXTURE_2D,Gt,qt,gt.width,gt.height),zt&&it(C,gt,Ut,Zt)):e.texImage2D(n.TEXTURE_2D,0,qt,gt.width,gt.height,0,Ut,Zt,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,qt,ie[0].width,ie[0].height,gt.depth);for(let Tt=0,xt=ie.length;Tt<xt;Tt++)if(Ft=ie[Tt],C.format!==rn)if(Ut!==null)if(z){if(zt)if(C.layerUpdates.size>0){const Dt=mc(Ft.width,Ft.height,C.format,C.type);for(const re of C.layerUpdates){const ge=Ft.data.subarray(re*Dt/Ft.data.BYTES_PER_ELEMENT,(re+1)*Dt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,re,Ft.width,Ft.height,1,Ut,ge)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,gt.depth,Ut,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,qt,Ft.width,Ft.height,gt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,gt.depth,Ut,Zt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,qt,Ft.width,Ft.height,gt.depth,0,Ut,Zt,Ft.data)}else{z&&Pt&&e.texStorage2D(n.TEXTURE_2D,Gt,qt,ie[0].width,ie[0].height);for(let Tt=0,xt=ie.length;Tt<xt;Tt++)Ft=ie[Tt],C.format!==rn?Ut!==null?z?zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Ut,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?zt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Ut,Zt,Ft.data):e.texImage2D(n.TEXTURE_2D,Tt,qt,Ft.width,Ft.height,0,Ut,Zt,Ft.data)}else if(C.isDataArrayTexture)if(z){if(Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,qt,gt.width,gt.height,gt.depth),zt)if(C.layerUpdates.size>0){const Tt=mc(gt.width,gt.height,C.format,C.type);for(const xt of C.layerUpdates){const Dt=gt.data.subarray(xt*Tt/gt.data.BYTES_PER_ELEMENT,(xt+1)*Tt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,gt.width,gt.height,1,Ut,Zt,Dt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ut,Zt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,gt.width,gt.height,gt.depth,0,Ut,Zt,gt.data);else if(C.isData3DTexture)z?(Pt&&e.texStorage3D(n.TEXTURE_3D,Gt,qt,gt.width,gt.height,gt.depth),zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ut,Zt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,qt,gt.width,gt.height,gt.depth,0,Ut,Zt,gt.data);else if(C.isFramebufferTexture){if(Pt)if(z)e.texStorage2D(n.TEXTURE_2D,Gt,qt,gt.width,gt.height);else{let Tt=gt.width,xt=gt.height;for(let Dt=0;Dt<Gt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,qt,Tt,xt,0,Ut,Zt,null),Tt>>=1,xt>>=1}}else if(ie.length>0){if(z&&Pt){const Tt=Rt(ie[0]);e.texStorage2D(n.TEXTURE_2D,Gt,qt,Tt.width,Tt.height)}for(let Tt=0,xt=ie.length;Tt<xt;Tt++)Ft=ie[Tt],z?zt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Ut,Zt,Ft):e.texImage2D(n.TEXTURE_2D,Tt,qt,Ut,Zt,Ft);C.generateMipmaps=!1}else if(z){if(Pt){const Tt=Rt(gt);e.texStorage2D(n.TEXTURE_2D,Gt,qt,Tt.width,Tt.height)}zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Zt,gt)}else e.texImage2D(n.TEXTURE_2D,0,qt,Ut,Zt,gt);m(C)&&p(ot),Ot.__version=dt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function q(U,C,Z){if(C.image.length!==6)return;const ot=St(U,C),mt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);const dt=i.get(mt);if(mt.version!==dt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Z);const Ot=xe.getPrimaries(xe.workingColorSpace),bt=C.colorSpace===Ti?null:xe.getPrimaries(C.colorSpace),Bt=C.colorSpace===Ti||Ot===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const Vt=C.isCompressedTexture||C.image[0].isCompressedTexture,gt=C.image[0]&&C.image[0].isDataTexture,Ut=[];for(let xt=0;xt<6;xt++)!Vt&&!gt?Ut[xt]=g(C.image[xt],!0,s.maxCubemapSize):Ut[xt]=gt?C.image[xt].image:C.image[xt],Ut[xt]=Et(C,Ut[xt]);const Zt=Ut[0],qt=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),ie=_(C.internalFormat,qt,Ft,C.colorSpace),z=C.isVideoTexture!==!0,Pt=dt.__version===void 0||ot===!0,zt=mt.dataReady;let Gt=S(C,Zt);ft(n.TEXTURE_CUBE_MAP,C);let Tt;if(Vt){z&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,ie,Zt.width,Zt.height);for(let xt=0;xt<6;xt++){Tt=Ut[xt].mipmaps;for(let Dt=0;Dt<Tt.length;Dt++){const re=Tt[Dt];C.format!==rn?qt!==null?z?zt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,re.width,re.height,qt,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,ie,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,re.width,re.height,qt,Ft,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,ie,re.width,re.height,0,qt,Ft,re.data)}}}else{if(Tt=C.mipmaps,z&&Pt){Tt.length>0&&Gt++;const xt=Rt(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,ie,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(gt){z?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ut[xt].width,Ut[xt].height,qt,Ft,Ut[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ie,Ut[xt].width,Ut[xt].height,0,qt,Ft,Ut[xt].data);for(let Dt=0;Dt<Tt.length;Dt++){const ge=Tt[Dt].image[xt].image;z?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,ge.width,ge.height,qt,Ft,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,ie,ge.width,ge.height,0,qt,Ft,ge.data)}}else{z?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,qt,Ft,Ut[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ie,qt,Ft,Ut[xt]);for(let Dt=0;Dt<Tt.length;Dt++){const re=Tt[Dt];z?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,qt,Ft,re.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,ie,qt,Ft,re.image[xt])}}}m(C)&&p(n.TEXTURE_CUBE_MAP),dt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function $(U,C,Z,ot,mt,dt){const Ot=r.convert(Z.format,Z.colorSpace),bt=r.convert(Z.type),Bt=_(Z.internalFormat,Ot,bt,Z.colorSpace),Vt=i.get(C),gt=i.get(Z);if(gt.__renderTarget=C,!Vt.__hasExternalTextures){const Ut=Math.max(1,C.width>>dt),Zt=Math.max(1,C.height>>dt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,dt,Bt,Ut,Zt,C.depth,0,Ot,bt,null):e.texImage2D(mt,dt,Bt,Ut,Zt,0,Ot,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,mt,gt.__webglTexture,0,ht(C)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,mt,gt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(U,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){const ot=C.depthTexture,mt=ot&&ot.isDepthTexture?ot.type:null,dt=M(C.stencilBuffer,mt),Ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=ht(C);ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,dt,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,dt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,dt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,U)}else{const ot=C.textures;for(let mt=0;mt<ot.length;mt++){const dt=ot[mt],Ot=r.convert(dt.format,dt.colorSpace),bt=r.convert(dt.type),Bt=_(dt.internalFormat,Ot,bt,dt.colorSpace),Vt=ht(C);Z&&ut(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Bt,C.width,C.height):ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,Bt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=i.get(C.depthTexture);ot.__renderTarget=C,(!ot.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),P(C.depthTexture,0);const mt=ot.__webglTexture,dt=ht(C);if(C.depthTexture.format===ar)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(C.depthTexture.format===lr)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function ct(U){const C=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const ot=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ot){const mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ot.removeEventListener("dispose",mt)};ot.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=ot}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const ot=U.texture.mipmaps;ot&&ot.length>0?j(C.__webglFramebuffer[0],U):j(C.__webglFramebuffer,U)}else if(Z){C.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ot]),C.__webglDepthbuffer[ot]===void 0)C.__webglDepthbuffer[ot]=n.createRenderbuffer(),tt(C.__webglDepthbuffer[ot],U,!1);else{const mt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,dt)}}else{const ot=U.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),tt(C.__webglDepthbuffer,U,!1);else{const mt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(U,C,Z){const ot=i.get(U);C!==void 0&&$(ot.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ct(U)}function T(U){const C=U.texture,Z=i.get(U),ot=i.get(C);U.addEventListener("dispose",E);const mt=U.textures,dt=U.isWebGLCubeRenderTarget===!0,Ot=mt.length>1;if(Ot||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=C.version,o.memory.textures++),dt){Z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[bt]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)Z.__webglFramebuffer[bt][Bt]=n.createFramebuffer()}else Z.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let bt=0;bt<C.mipmaps.length;bt++)Z.__webglFramebuffer[bt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let bt=0,Bt=mt.length;bt<Bt;bt++){const Vt=i.get(mt[bt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ut(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let bt=0;bt<mt.length;bt++){const Bt=mt[bt];Z.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt]);const Vt=r.convert(Bt.format,Bt.colorSpace),gt=r.convert(Bt.type),Ut=_(Bt.internalFormat,Vt,gt,Bt.colorSpace,U.isXRRenderTarget===!0),Zt=ht(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Ut,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ft(n.TEXTURE_CUBE_MAP,C);for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)$(Z.__webglFramebuffer[bt][Bt],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Bt);else $(Z.__webglFramebuffer[bt],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let bt=0,Bt=mt.length;bt<Bt;bt++){const Vt=mt[bt],gt=i.get(Vt);let Ut=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ut=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,gt.__webglTexture),ft(Ut,Vt),$(Z.__webglFramebuffer,U,Vt,n.COLOR_ATTACHMENT0+bt,Ut,0),m(Vt)&&p(Ut)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(bt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),ft(bt,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)$(Z.__webglFramebuffer[Bt],U,C,n.COLOR_ATTACHMENT0,bt,Bt);else $(Z.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,bt,0);m(C)&&p(bt),e.unbindTexture()}U.depthBuffer&&ct(U)}function H(U){const C=U.textures;for(let Z=0,ot=C.length;Z<ot;Z++){const mt=C[Z];if(m(mt)){const dt=x(U),Ot=i.get(mt).__webglTexture;e.bindTexture(dt,Ot),p(dt),e.unbindTexture()}}}const W=[],G=[];function J(U){if(U.samples>0){if(ut(U)===!1){const C=U.textures,Z=U.width,ot=U.height;let mt=n.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(U),bt=C.length>1;if(bt)for(let Vt=0;Vt<C.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Bt=U.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Vt=0;Vt<C.length;Vt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Vt]);const gt=i.get(C[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Z,ot,0,0,Z,ot,mt,n.NEAREST),l===!0&&(W.length=0,G.length=0,W.push(n.COLOR_ATTACHMENT0+Vt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(W.push(dt),G.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Vt=0;Vt<C.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Vt]);const gt=i.get(C[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ht(U){return Math.min(s.maxSamples,U.samples)}function ut(U){const C=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pt(U){const C=o.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function Et(U,C){const Z=U.colorSpace,ot=U.format,mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Ds&&Z!==Ti&&(xe.getTransfer(Z)===we?(ot!==rn||mt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function Rt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=P,this.setTexture2DArray=I,this.setTexture3D=D,this.setTextureCube=F,this.rebindTextures=vt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ut}function uv(n,t){function e(i,s=Ti){let r;const o=xe.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return n.BYTE;if(i===uu)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===pu)return n.RGB;if(i===rn)return n.RGBA;if(i===ar)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===es)return n.RED;if(i===al)return n.RED_INTEGER;if(i===ll)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===Kr||i===Jr||i===Qr||i===to)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===ya||i===Sa||i===ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Ea||i===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wa||i===Ea)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ta)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Aa||i===Ra||i===Ca||i===Pa||i===Da||i===La||i===Ia||i===Ua||i===Na||i===Fa||i===za||i===Oa||i===Ba||i===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Aa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ra)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ca)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ia)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ua)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ba)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ka)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Va||i===Ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`;class dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Ru(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Fe({vertexShader:hv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pv extends Os{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,v=null;const g=typeof XRWebGLBinding<"u",m=new dv,p={},x=e.getContextAttributes();let _=null,M=null;const S=[],b=[],E=new wt;let A=null;const y=new bn;y.viewport=new Ee;const w=new bn;w.viewport=new Ee;const R=[y,w],L=new Nd;let B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=S[O];return q===void 0&&(q=new Wo,S[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=S[O];return q===void 0&&(q=new Wo,S[O]=q),q.getGripSpace()},this.getHand=function(O){let q=S[O];return q===void 0&&(q=new Wo,S[O]=q),q.getHandSpace()};function P(O){const q=b.indexOf(O.inputSource);if(q===-1)return;const $=S[q];$!==void 0&&($.update(O.inputSource,O.frame,c||o),$.dispatchEvent({type:O.type,data:O.inputSource}))}function I(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",D);for(let O=0;O<S.length;O++){const q=b[O];q!==null&&(b[O]=null,S[O].disconnect(q))}B=null,k=null,m.reset();for(const O in p)delete p[O];t.setRenderTarget(_),f=null,d=null,h=null,s=null,M=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",I),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,tt=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=x.stencil?lr:ar,tt=x.stencil?or:Ji);const ct={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new vi(d.textureWidth,d.textureHeight,{format:rn,type:Jn,depthTexture:new Au(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new vi(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(O){for(let q=0;q<O.removed.length;q++){const $=O.removed[q],tt=b.indexOf($);tt>=0&&(b[tt]=null,S[tt].disconnect($))}for(let q=0;q<O.added.length;q++){const $=O.added[q];let tt=b.indexOf($);if(tt===-1){for(let ct=0;ct<S.length;ct++)if(ct>=b.length){b.push($),tt=ct;break}else if(b[ct]===null){b[ct]=$,tt=ct;break}if(tt===-1)break}const j=S[tt];j&&j.connect($)}}const F=new X,Y=new X;function et(O,q,$){F.setFromMatrixPosition(q.matrixWorld),Y.setFromMatrixPosition($.matrixWorld);const tt=F.distanceTo(Y),j=q.projectionMatrix.elements,ct=$.projectionMatrix.elements,vt=j[14]/(j[10]-1),T=j[14]/(j[10]+1),H=(j[9]+1)/j[5],W=(j[9]-1)/j[5],G=(j[8]-1)/j[0],J=(ct[8]+1)/ct[0],ht=vt*G,ut=vt*J,pt=tt/(-G+J),Et=pt*-G;if(q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Et),O.translateZ(pt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),j[10]===-1)O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Rt=vt+pt,U=T+pt,C=ht-Et,Z=ut+(tt-Et),ot=H*T/U*Rt,mt=W*T/U*Rt;O.projectionMatrix.makePerspective(C,Z,ot,mt,Rt,U),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function lt(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let q=O.near,$=O.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&($=m.depthFar)),L.near=w.near=y.near=q,L.far=w.far=y.far=$,(B!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,k=L.far),L.layers.mask=O.layers.mask|6,y.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;const tt=O.parent,j=L.cameras;lt(L,tt);for(let ct=0;ct<j.length;ct++)lt(j[ct],tt);j.length===2?et(L,y,w):L.projectionMatrix.copy(y.projectionMatrix),ft(O,L,tt)};function ft(O,q,$){$===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy($.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=cr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(O){return p[O]};let St=null;function Mt(O,q){if(u=q.getViewerPose(c||o),v=q,u!==null){const $=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let tt=!1;$.length!==L.cameras.length&&(L.cameras.length=0,tt=!0);for(let T=0;T<$.length;T++){const H=$[T];let W=null;if(f!==null)W=f.getViewport(H);else{const J=h.getViewSubImage(d,H);W=J.viewport,T===0&&(t.setRenderTargetTextures(M,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(M))}let G=R[T];G===void 0&&(G=new bn,G.layers.enable(T),G.viewport=new Ee,R[T]=G),G.matrix.fromArray(H.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(H.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(W.x,W.y,W.width,W.height),T===0&&(L.matrix.copy(G.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),tt===!0&&L.cameras.push(G)}const j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();const T=h.getDepthInformation($[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(j&&j.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let T=0;T<$.length;T++){const H=$[T].camera;if(H){let W=p[H];W||(W=new Ru,p[H]=W);const G=h.getCameraImage(H);W.sourceTexture=G}}}}for(let $=0;$<S.length;$++){const tt=b[$],j=S[$];tt!==null&&j!==void 0&&j.update(tt,q,c||o)}St&&St(O,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),v=null}const it=new ku;it.setAnimationLoop(Mt),this.setAnimationLoop=function(O){St=O},this.dispose=function(){}}}const Gi=new Wn,mv=new _e;function gv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,Gi.copy(M),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(Gi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vv(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const M=_.program;i.uniformBlockBinding(x,M)}function c(x,_){let M=s[x.id];M===void 0&&(v(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",m));const S=_.program;i.updateUBOMapping(x,S);const b=t.render.frame;r[x.id]!==b&&(d(x),r[x.id]=b)}function u(x){const _=h();x.__bindingPointIndex=_;const M=n.createBuffer(),S=x.__size,b=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=s[x.id],M=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,E=M.length;b<E;b++){const A=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,w=A.length;y<w;y++){const R=A[y];if(f(R,b,y,S)===!0){const L=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let P=0;P<B.length;P++){const I=B[P],D=g(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,L+k,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,k),k+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,_,M,S){const b=x.value,E=_+"_"+M;if(S[E]===void 0)return typeof b=="number"||typeof b=="boolean"?S[E]=b:S[E]=b.clone(),!0;{const A=S[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function v(x){const _=x.uniforms;let M=0;const S=16;for(let E=0,A=_.length;E<A;E++){const y=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,R=y.length;w<R;w++){const L=y[w],B=Array.isArray(L.value)?L.value:[L.value];for(let k=0,P=B.length;k<P;k++){const I=B[k],D=g(I),F=M%S,Y=F%D.boundary,et=F+Y;M+=Y,et!==0&&S-et<D.storage&&(M+=S-et),L.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=D.storage}}}const b=M%S;return b>0&&(M+=S-b),x.__size=M,x.__cache={},this}function g(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class xv{constructor(t={}){const{canvas:e=hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let S=!1;this._outputColorSpace=fn;let b=0,E=0,A=null,y=-1,w=null;const R=new Ee,L=new Ee;let B=null;const k=new Nt(0);let P=0,I=e.width,D=e.height,F=1,Y=null,et=null;const lt=new Ee(0,0,I,D),ft=new Ee(0,0,I,D);let St=!1;const Mt=new gl;let it=!1,O=!1;const q=new _e,$=new X,tt=new Ee,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function vt(){return A===null?F:1}let T=i;function H(N,V){return e.getContext(N,V)}try{const N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),T===null){const V="webgl2";if(T=H(V,N),T===null)throw H(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let W,G,J,ht,ut,pt,Et,Rt,U,C,Z,ot,mt,dt,Ot,bt,Bt,Vt,gt,Ut,Zt,qt,Ft,ie;function z(){W=new R0(T),W.init(),qt=new uv(T,W),G=new y0(T,W,t,qt),J=new lv(T,W),G.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ht=new D0(T),ut=new $g,pt=new cv(T,W,J,ut,G,qt,ht),Et=new b0(M),Rt=new A0(M),U=new zd(T),Ft=new _0(T,U),C=new C0(T,U,ht,Ft),Z=new I0(T,C,U,ht),gt=new L0(T,G,pt),bt=new S0(ut),ot=new jg(M,Et,Rt,W,G,Ft,bt),mt=new gv(M,ut),dt=new Kg,Ot=new iv(W),Vt=new x0(M,Et,Rt,J,Z,f,l),Bt=new ov(M,Z,G),ie=new vv(T,ht,G,J),Ut=new M0(T,W,ht),Zt=new P0(T,W,ht),ht.programs=ot.programs,M.capabilities=G,M.extensions=W,M.properties=ut,M.renderLists=dt,M.shadowMap=Bt,M.state=J,M.info=ht}z();const Pt=new pv(M,T);this.xr=Pt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const N=W.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=W.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(N){N!==void 0&&(F=N,this.setSize(I,D,!1))},this.getSize=function(N){return N.set(I,D)},this.setSize=function(N,V,Q=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=N,D=V,e.width=Math.floor(N*F),e.height=Math.floor(V*F),Q===!0&&(e.style.width=N+"px",e.style.height=V+"px"),this.setViewport(0,0,N,V)},this.getDrawingBufferSize=function(N){return N.set(I*F,D*F).floor()},this.setDrawingBufferSize=function(N,V,Q){I=N,D=V,F=Q,e.width=Math.floor(N*Q),e.height=Math.floor(V*Q),this.setViewport(0,0,N,V)},this.getCurrentViewport=function(N){return N.copy(R)},this.getViewport=function(N){return N.copy(lt)},this.setViewport=function(N,V,Q,st){N.isVector4?lt.set(N.x,N.y,N.z,N.w):lt.set(N,V,Q,st),J.viewport(R.copy(lt).multiplyScalar(F).round())},this.getScissor=function(N){return N.copy(ft)},this.setScissor=function(N,V,Q,st){N.isVector4?ft.set(N.x,N.y,N.z,N.w):ft.set(N,V,Q,st),J.scissor(L.copy(ft).multiplyScalar(F).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(N){J.setScissorTest(St=N)},this.setOpaqueSort=function(N){Y=N},this.setTransparentSort=function(N){et=N},this.getClearColor=function(N){return N.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(N=!0,V=!0,Q=!0){let st=0;if(N){let nt=!1;if(A!==null){const _t=A.texture.format;nt=_t===ul||_t===cl||_t===al}if(nt){const _t=A.texture.type,It=_t===Jn||_t===Ji||_t===rr||_t===or||_t===rl||_t===ol,Wt=Vt.getClearColor(),kt=Vt.getClearAlpha(),$t=Wt.r,te=Wt.g,Jt=Wt.b;It?(v[0]=$t,v[1]=te,v[2]=Jt,v[3]=kt,T.clearBufferuiv(T.COLOR,0,v)):(g[0]=$t,g[1]=te,g[2]=Jt,g[3]=kt,T.clearBufferiv(T.COLOR,0,g))}else st|=T.COLOR_BUFFER_BIT}V&&(st|=T.DEPTH_BUFFER_BIT),Q&&(st|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Vt.dispose(),dt.dispose(),Ot.dispose(),ut.dispose(),Et.dispose(),Rt.dispose(),Z.dispose(),Ft.dispose(),ie.dispose(),ot.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ie),Pt.removeEventListener("sessionend",xi),Fn.stop()};function zt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const N=ht.autoReset,V=Bt.enabled,Q=Bt.autoUpdate,st=Bt.needsUpdate,nt=Bt.type;z(),ht.autoReset=N,Bt.enabled=V,Bt.autoUpdate=Q,Bt.needsUpdate=st,Bt.type=nt}function Tt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function xt(N){const V=N.target;V.removeEventListener("dispose",xt),Dt(V)}function Dt(N){re(N),ut.remove(N)}function re(N){const V=ut.get(N).programs;V!==void 0&&(V.forEach(function(Q){ot.releaseProgram(Q)}),N.isShaderMaterial&&ot.releaseShaderCache(N))}this.renderBufferDirect=function(N,V,Q,st,nt,_t){V===null&&(V=j);const It=nt.isMesh&&nt.matrixWorld.determinant()<0,Wt=oe(N,V,Q,st,nt);J.setMaterial(st,It);let kt=Q.index,$t=1;if(st.wireframe===!0){if(kt=C.getWireframeAttribute(Q),kt===void 0)return;$t=2}const te=Q.drawRange,Jt=Q.attributes.position;let de=te.start*$t,Me=(te.start+te.count)*$t;_t!==null&&(de=Math.max(de,_t.start*$t),Me=Math.min(Me,(_t.start+_t.count)*$t)),kt!==null?(de=Math.max(de,0),Me=Math.min(Me,kt.count)):Jt!=null&&(de=Math.max(de,0),Me=Math.min(Me,Jt.count));const Te=Me-de;if(Te<0||Te===1/0)return;Ft.setup(nt,st,Wt,Q,kt);let ve,be=Ut;if(kt!==null&&(ve=U.get(kt),be=Zt,be.setIndex(ve)),nt.isMesh)st.wireframe===!0?(J.setLineWidth(st.wireframeLinewidth*vt()),be.setMode(T.LINES)):be.setMode(T.TRIANGLES);else if(nt.isLine){let ee=st.linewidth;ee===void 0&&(ee=1),J.setLineWidth(ee*vt()),nt.isLineSegments?be.setMode(T.LINES):nt.isLineLoop?be.setMode(T.LINE_LOOP):be.setMode(T.LINE_STRIP)}else nt.isPoints?be.setMode(T.POINTS):nt.isSprite&&be.setMode(T.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))be.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const ee=nt._multiDrawStarts,Ae=nt._multiDrawCounts,pe=nt._multiDrawCount,cn=kt?U.get(kt).bytesPerElement:1,ni=ut.get(st).currentProgram.getUniforms();for(let pn=0;pn<pe;pn++)ni.setValue(T,"_gl_DrawID",pn),be.render(ee[pn]/cn,Ae[pn])}else if(nt.isInstancedMesh)be.renderInstances(de,Te,nt.count);else if(Q.isInstancedBufferGeometry){const ee=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ae=Math.min(Q.instanceCount,ee);be.renderInstances(de,Te,Ae)}else be.render(de,Te)};function ge(N,V,Q){N.transparent===!0&&N.side===Le&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,Lt(N,V,Q),N.side=gi,N.needsUpdate=!0,Lt(N,V,Q),N.side=Le):Lt(N,V,Q)}this.compile=function(N,V,Q=null){Q===null&&(Q=N),p=Ot.get(Q),p.init(V),_.push(p),Q.traverseVisible(function(nt){nt.isLight&&nt.layers.test(V.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),N!==Q&&N.traverseVisible(function(nt){nt.isLight&&nt.layers.test(V.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),p.setupLights();const st=new Set;return N.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const _t=nt.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){const Wt=_t[It];ge(Wt,Q,nt),st.add(Wt)}else ge(_t,Q,nt),st.add(_t)}),p=_.pop(),st},this.compileAsync=function(N,V,Q=null){const st=this.compile(N,V,Q);return new Promise(nt=>{function _t(){if(st.forEach(function(It){ut.get(It).currentProgram.isReady()&&st.delete(It)}),st.size===0){nt(N);return}setTimeout(_t,10)}W.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let fe=null;function ln(N){fe&&fe(N)}function Ie(){Fn.stop()}function xi(){Fn.start()}const Fn=new ku;Fn.setAnimationLoop(ln),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(N){fe=N,Pt.setAnimationLoop(N),N===null?Fn.stop():Fn.start()},Pt.addEventListener("sessionstart",Ie),Pt.addEventListener("sessionend",xi),this.render=function(N,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(V),V=Pt.getCamera()),N.isScene===!0&&N.onBeforeRender(M,N,V,A),p=Ot.get(N,_.length),p.init(V),_.push(p),q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Mt.setFromProjectionMatrix(q,$n,V.reversedDepth),O=this.localClippingEnabled,it=bt.init(this.clippingPlanes,O),m=dt.get(N,x.length),m.init(),x.push(m),Pt.enabled===!0&&Pt.isPresenting===!0){const _t=M.xr.getDepthSensingMesh();_t!==null&&K(_t,V,-1/0,M.sortObjects)}K(N,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Y,et),ct=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,ct&&Vt.addToRenderList(m,N),this.info.render.frame++,it===!0&&bt.beginShadows();const Q=p.state.shadowsArray;Bt.render(Q,N,V),it===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=m.opaque,nt=m.transmissive;if(p.setupLights(),V.isArrayCamera){const _t=V.cameras;if(nt.length>0)for(let It=0,Wt=_t.length;It<Wt;It++){const kt=_t[It];rt(st,nt,N,kt)}ct&&Vt.render(N);for(let It=0,Wt=_t.length;It<Wt;It++){const kt=_t[It];at(m,N,kt,kt.viewport)}}else nt.length>0&&rt(st,nt,N,V),ct&&Vt.render(N),at(m,N,V);A!==null&&E===0&&(pt.updateMultisampleRenderTarget(A),pt.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(M,N,V),Ft.resetDefaultState(),y=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],it===!0&&bt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function K(N,V,Q,st){if(N.visible===!1)return;if(N.layers.test(V.layers)){if(N.isGroup)Q=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(V);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Mt.intersectsSprite(N)){st&&tt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(q);const It=Z.update(N),Wt=N.material;Wt.visible&&m.push(N,It,Wt,Q,tt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Mt.intersectsObject(N))){const It=Z.update(N),Wt=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),tt.copy(N.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),tt.copy(It.boundingSphere.center)),tt.applyMatrix4(N.matrixWorld).applyMatrix4(q)),Array.isArray(Wt)){const kt=It.groups;for(let $t=0,te=kt.length;$t<te;$t++){const Jt=kt[$t],de=Wt[Jt.materialIndex];de&&de.visible&&m.push(N,It,de,Q,tt.z,Jt)}}else Wt.visible&&m.push(N,It,Wt,Q,tt.z,null)}}const _t=N.children;for(let It=0,Wt=_t.length;It<Wt;It++)K(_t[It],V,Q,st)}function at(N,V,Q,st){const nt=N.opaque,_t=N.transmissive,It=N.transparent;p.setupLightsView(Q),it===!0&&bt.setGlobalState(M.clippingPlanes,Q),st&&J.viewport(R.copy(st)),nt.length>0&&At(nt,V,Q),_t.length>0&&At(_t,V,Q),It.length>0&&At(It,V,Q),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function rt(N,V,Q,st){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new vi(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?In:Jn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const _t=p.state.transmissionRenderTarget[st.id],It=st.viewport||R;_t.setSize(It.z*M.transmissionResolutionScale,It.w*M.transmissionResolutionScale);const Wt=M.getRenderTarget(),kt=M.getActiveCubeFace(),$t=M.getActiveMipmapLevel();M.setRenderTarget(_t),M.getClearColor(k),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),ct&&Vt.render(Q);const te=M.toneMapping;M.toneMapping=Di;const Jt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),it===!0&&bt.setGlobalState(M.clippingPlanes,st),At(N,Q,st),pt.updateMultisampleRenderTarget(_t),pt.updateRenderTargetMipmap(_t),W.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Me=0,Te=V.length;Me<Te;Me++){const ve=V[Me],be=ve.object,ee=ve.geometry,Ae=ve.material,pe=ve.group;if(Ae.side===Le&&be.layers.test(st.layers)){const cn=Ae.side;Ae.side=on,Ae.needsUpdate=!0,Ct(be,Q,st,ee,Ae,pe),Ae.side=cn,Ae.needsUpdate=!0,de=!0}}de===!0&&(pt.updateMultisampleRenderTarget(_t),pt.updateRenderTargetMipmap(_t))}M.setRenderTarget(Wt,kt,$t),M.setClearColor(k,P),Jt!==void 0&&(st.viewport=Jt),M.toneMapping=te}function At(N,V,Q){const st=V.isScene===!0?V.overrideMaterial:null;for(let nt=0,_t=N.length;nt<_t;nt++){const It=N[nt],Wt=It.object,kt=It.geometry,$t=It.group;let te=It.material;te.allowOverride===!0&&st!==null&&(te=st),Wt.layers.test(Q.layers)&&Ct(Wt,V,Q,kt,te,$t)}}function Ct(N,V,Q,st,nt,_t){N.onBeforeRender(M,V,Q,st,nt,_t),N.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),nt.onBeforeRender(M,V,Q,st,N,_t),nt.transparent===!0&&nt.side===Le&&nt.forceSinglePass===!1?(nt.side=on,nt.needsUpdate=!0,M.renderBufferDirect(Q,V,st,nt,N,_t),nt.side=gi,nt.needsUpdate=!0,M.renderBufferDirect(Q,V,st,nt,N,_t),nt.side=Le):M.renderBufferDirect(Q,V,st,nt,N,_t),N.onAfterRender(M,V,Q,st,nt,_t)}function Lt(N,V,Q){V.isScene!==!0&&(V=j);const st=ut.get(N),nt=p.state.lights,_t=p.state.shadowsArray,It=nt.state.version,Wt=ot.getParameters(N,nt.state,_t,V,Q),kt=ot.getProgramCacheKey(Wt);let $t=st.programs;st.environment=N.isMeshStandardMaterial?V.environment:null,st.fog=V.fog,st.envMap=(N.isMeshStandardMaterial?Rt:Et).get(N.envMap||st.environment),st.envMapRotation=st.environment!==null&&N.envMap===null?V.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",xt),$t=new Map,st.programs=$t);let te=$t.get(kt);if(te!==void 0){if(st.currentProgram===te&&st.lightsStateVersion===It)return ae(N,Wt),te}else Wt.uniforms=ot.getUniforms(N),N.onBeforeCompile(Wt,M),te=ot.acquireProgram(Wt,kt),$t.set(kt,te),st.uniforms=Wt.uniforms;const Jt=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Jt.clippingPlanes=bt.uniform),ae(N,Wt),st.needsLights=le(N),st.lightsStateVersion=It,st.needsLights&&(Jt.ambientLightColor.value=nt.state.ambient,Jt.lightProbe.value=nt.state.probe,Jt.directionalLights.value=nt.state.directional,Jt.directionalLightShadows.value=nt.state.directionalShadow,Jt.spotLights.value=nt.state.spot,Jt.spotLightShadows.value=nt.state.spotShadow,Jt.rectAreaLights.value=nt.state.rectArea,Jt.ltc_1.value=nt.state.rectAreaLTC1,Jt.ltc_2.value=nt.state.rectAreaLTC2,Jt.pointLights.value=nt.state.point,Jt.pointLightShadows.value=nt.state.pointShadow,Jt.hemisphereLights.value=nt.state.hemi,Jt.directionalShadowMap.value=nt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Jt.spotShadowMap.value=nt.state.spotShadowMap,Jt.spotLightMatrix.value=nt.state.spotLightMatrix,Jt.spotLightMap.value=nt.state.spotLightMap,Jt.pointShadowMap.value=nt.state.pointShadowMap,Jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),st.currentProgram=te,st.uniformsList=null,te}function yt(N){if(N.uniformsList===null){const V=N.currentProgram.getUniforms();N.uniformsList=eo.seqWithValue(V.seq,N.uniforms)}return N.uniformsList}function ae(N,V){const Q=ut.get(N);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function oe(N,V,Q,st,nt){V.isScene!==!0&&(V=j),pt.resetTextureUnits();const _t=V.fog,It=st.isMeshStandardMaterial?V.environment:null,Wt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ds,kt=(st.isMeshStandardMaterial?Rt:Et).get(st.envMap||It),$t=st.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Jt=!!Q.morphAttributes.position,de=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color;let Te=Di;st.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Te=M.toneMapping);const ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,be=ve!==void 0?ve.length:0,ee=ut.get(st),Ae=p.state.lights;if(it===!0&&(O===!0||N!==w)){const ze=N===w&&st.id===y;bt.setState(st,N,ze)}let pe=!1;st.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ae.state.version||ee.outputColorSpace!==Wt||nt.isBatchedMesh&&ee.batching===!1||!nt.isBatchedMesh&&ee.batching===!0||nt.isBatchedMesh&&ee.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&ee.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&ee.instancing===!1||!nt.isInstancedMesh&&ee.instancing===!0||nt.isSkinnedMesh&&ee.skinning===!1||!nt.isSkinnedMesh&&ee.skinning===!0||nt.isInstancedMesh&&ee.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&ee.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&ee.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&ee.instancingMorph===!1&&nt.morphTexture!==null||ee.envMap!==kt||st.fog===!0&&ee.fog!==_t||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==bt.numPlanes||ee.numIntersection!==bt.numIntersection)||ee.vertexAlphas!==$t||ee.vertexTangents!==te||ee.morphTargets!==Jt||ee.morphNormals!==de||ee.morphColors!==Me||ee.toneMapping!==Te||ee.morphTargetsCount!==be)&&(pe=!0):(pe=!0,ee.__version=st.version);let cn=ee.currentProgram;pe===!0&&(cn=Lt(st,V,nt));let ni=!1,pn=!1,Fi=!1;const Re=cn.getUniforms(),Ze=ee.uniforms;if(J.useProgram(cn.program)&&(ni=!0,pn=!0,Fi=!0),st.id!==y&&(y=st.id,pn=!0),ni||w!==N){J.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Re.setValue(T,"projectionMatrix",N.projectionMatrix),Re.setValue(T,"viewMatrix",N.matrixWorldInverse);const Ke=Re.map.cameraPosition;Ke!==void 0&&Ke.setValue(T,$.setFromMatrixPosition(N.matrixWorld)),G.logarithmicDepthBuffer&&Re.setValue(T,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Re.setValue(T,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,pn=!0,Fi=!0)}if(nt.isSkinnedMesh){Re.setOptional(T,nt,"bindMatrix"),Re.setOptional(T,nt,"bindMatrixInverse");const ze=nt.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Re.setValue(T,"boneTexture",ze.boneTexture,pt))}nt.isBatchedMesh&&(Re.setOptional(T,nt,"batchingTexture"),Re.setValue(T,"batchingTexture",nt._matricesTexture,pt),Re.setOptional(T,nt,"batchingIdTexture"),Re.setValue(T,"batchingIdTexture",nt._indirectTexture,pt),Re.setOptional(T,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Re.setValue(T,"batchingColorTexture",nt._colorsTexture,pt));const en=Q.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&gt.update(nt,Q,cn),(pn||ee.receiveShadow!==nt.receiveShadow)&&(ee.receiveShadow=nt.receiveShadow,Re.setValue(T,"receiveShadow",nt.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Ze.envMap.value=kt,Ze.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&V.environment!==null&&(Ze.envMapIntensity.value=V.environmentIntensity),pn&&(Re.setValue(T,"toneMappingExposure",M.toneMappingExposure),ee.needsLights&&ne(Ze,Fi),_t&&st.fog===!0&&mt.refreshFogUniforms(Ze,_t),mt.refreshMaterialUniforms(Ze,st,F,D,p.state.transmissionRenderTarget[N.id]),eo.upload(T,yt(ee),Ze,pt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(eo.upload(T,yt(ee),Ze,pt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Re.setValue(T,"center",nt.center),Re.setValue(T,"modelViewMatrix",nt.modelViewMatrix),Re.setValue(T,"normalMatrix",nt.normalMatrix),Re.setValue(T,"modelMatrix",nt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const ze=st.uniformsGroups;for(let Ke=0,zi=ze.length;Ke<zi;Ke++){const ii=ze[Ke];ie.update(ii,cn),ie.bind(ii,cn)}}return cn}function ne(N,V){N.ambientLightColor.needsUpdate=V,N.lightProbe.needsUpdate=V,N.directionalLights.needsUpdate=V,N.directionalLightShadows.needsUpdate=V,N.pointLights.needsUpdate=V,N.pointLightShadows.needsUpdate=V,N.spotLights.needsUpdate=V,N.spotLightShadows.needsUpdate=V,N.rectAreaLights.needsUpdate=V,N.hemisphereLights.needsUpdate=V}function le(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,V,Q){const st=ut.get(N);st.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),ut.get(N.texture).__webglTexture=V,ut.get(N.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:Q,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,V){const Q=ut.get(N);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0};const me=T.createFramebuffer();this.setRenderTarget=function(N,V=0,Q=0){A=N,b=V,E=Q;let st=!0,nt=null,_t=!1,It=!1;if(N){const kt=ut.get(N);if(kt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(T.FRAMEBUFFER,null),st=!1;else if(kt.__webglFramebuffer===void 0)pt.setupRenderTarget(N);else if(kt.__hasExternalTextures)pt.rebindTextures(N,ut.get(N.texture).__webglTexture,ut.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Jt=N.depthTexture;if(kt.__boundDepthTexture!==Jt){if(Jt!==null&&ut.has(Jt)&&(N.width!==Jt.image.width||N.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(N)}}const $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(It=!0);const te=ut.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(te[V])?nt=te[V][Q]:nt=te[V],_t=!0):N.samples>0&&pt.useMultisampledRTT(N)===!1?nt=ut.get(N).__webglMultisampledFramebuffer:Array.isArray(te)?nt=te[Q]:nt=te,R.copy(N.viewport),L.copy(N.scissor),B=N.scissorTest}else R.copy(lt).multiplyScalar(F).floor(),L.copy(ft).multiplyScalar(F).floor(),B=St;if(Q!==0&&(nt=me),J.bindFramebuffer(T.FRAMEBUFFER,nt)&&st&&J.drawBuffers(N,nt),J.viewport(R),J.scissor(L),J.setScissorTest(B),_t){const kt=ut.get(N.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,Q)}else if(It){const kt=V;for(let $t=0;$t<N.textures.length;$t++){const te=ut.get(N.textures[$t]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+$t,te.__webglTexture,Q,kt)}}else if(N!==null&&Q!==0){const kt=ut.get(N.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,kt.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(N,V,Q,st,nt,_t,It,Wt=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ut.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){J.bindFramebuffer(T.FRAMEBUFFER,kt);try{const $t=N.textures[Wt],te=$t.format,Jt=$t.type;if(!G.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=N.width-st&&Q>=0&&Q<=N.height-nt&&(N.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Wt),T.readPixels(V,Q,st,nt,qt.convert(te),qt.convert(Jt),_t))}finally{const $t=A!==null?ut.get(A).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(N,V,Q,st,nt,_t,It,Wt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ut.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt)if(V>=0&&V<=N.width-st&&Q>=0&&Q<=N.height-nt){J.bindFramebuffer(T.FRAMEBUFFER,kt);const $t=N.textures[Wt],te=$t.format,Jt=$t.type;if(!G.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,de),T.bufferData(T.PIXEL_PACK_BUFFER,_t.byteLength,T.STREAM_READ),N.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Wt),T.readPixels(V,Q,st,nt,qt.convert(te),qt.convert(Jt),0);const Me=A!==null?ut.get(A).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,Me);const Te=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ff(T,Te,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,de),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,_t),T.deleteBuffer(de),T.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,V=null,Q=0){const st=Math.pow(2,-Q),nt=Math.floor(N.image.width*st),_t=Math.floor(N.image.height*st),It=V!==null?V.x:0,Wt=V!==null?V.y:0;pt.setTexture2D(N,0),T.copyTexSubImage2D(T.TEXTURE_2D,Q,0,0,It,Wt,nt,_t),J.unbindTexture()};const Ue=T.createFramebuffer(),Ce=T.createFramebuffer();this.copyTextureToTexture=function(N,V,Q=null,st=null,nt=0,_t=null){_t===null&&(nt!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=nt,nt=0):_t=0);let It,Wt,kt,$t,te,Jt,de,Me,Te;const ve=N.isCompressedTexture?N.mipmaps[_t]:N.image;if(Q!==null)It=Q.max.x-Q.min.x,Wt=Q.max.y-Q.min.y,kt=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,te=Q.min.y,Jt=Q.isBox3?Q.min.z:0;else{const en=Math.pow(2,-nt);It=Math.floor(ve.width*en),Wt=Math.floor(ve.height*en),N.isDataArrayTexture?kt=ve.depth:N.isData3DTexture?kt=Math.floor(ve.depth*en):kt=1,$t=0,te=0,Jt=0}st!==null?(de=st.x,Me=st.y,Te=st.z):(de=0,Me=0,Te=0);const be=qt.convert(V.format),ee=qt.convert(V.type);let Ae;V.isData3DTexture?(pt.setTexture3D(V,0),Ae=T.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(pt.setTexture2DArray(V,0),Ae=T.TEXTURE_2D_ARRAY):(pt.setTexture2D(V,0),Ae=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,V.unpackAlignment);const pe=T.getParameter(T.UNPACK_ROW_LENGTH),cn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ni=T.getParameter(T.UNPACK_SKIP_PIXELS),pn=T.getParameter(T.UNPACK_SKIP_ROWS),Fi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ve.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ve.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$t),T.pixelStorei(T.UNPACK_SKIP_ROWS,te),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Jt);const Re=N.isDataArrayTexture||N.isData3DTexture,Ze=V.isDataArrayTexture||V.isData3DTexture;if(N.isDepthTexture){const en=ut.get(N),ze=ut.get(V),Ke=ut.get(en.__renderTarget),zi=ut.get(ze.__renderTarget);J.bindFramebuffer(T.READ_FRAMEBUFFER,Ke.__webglFramebuffer),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let ii=0;ii<kt;ii++)Re&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ut.get(N).__webglTexture,nt,Jt+ii),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ut.get(V).__webglTexture,_t,Te+ii)),T.blitFramebuffer($t,te,It,Wt,de,Me,It,Wt,T.DEPTH_BUFFER_BIT,T.NEAREST);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(nt!==0||N.isRenderTargetTexture||ut.has(N)){const en=ut.get(N),ze=ut.get(V);J.bindFramebuffer(T.READ_FRAMEBUFFER,Ue),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ce);for(let Ke=0;Ke<kt;Ke++)Re?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,en.__webglTexture,nt,Jt+Ke):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,en.__webglTexture,nt),Ze?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ze.__webglTexture,_t,Te+Ke):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ze.__webglTexture,_t),nt!==0?T.blitFramebuffer($t,te,It,Wt,de,Me,It,Wt,T.COLOR_BUFFER_BIT,T.NEAREST):Ze?T.copyTexSubImage3D(Ae,_t,de,Me,Te+Ke,$t,te,It,Wt):T.copyTexSubImage2D(Ae,_t,de,Me,$t,te,It,Wt);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ze?N.isDataTexture||N.isData3DTexture?T.texSubImage3D(Ae,_t,de,Me,Te,It,Wt,kt,be,ee,ve.data):V.isCompressedArrayTexture?T.compressedTexSubImage3D(Ae,_t,de,Me,Te,It,Wt,kt,be,ve.data):T.texSubImage3D(Ae,_t,de,Me,Te,It,Wt,kt,be,ee,ve):N.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,_t,de,Me,It,Wt,be,ee,ve.data):N.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,_t,de,Me,ve.width,ve.height,be,ve.data):T.texSubImage2D(T.TEXTURE_2D,_t,de,Me,It,Wt,be,ee,ve);T.pixelStorei(T.UNPACK_ROW_LENGTH,pe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,cn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ni),T.pixelStorei(T.UNPACK_SKIP_ROWS,pn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Fi),_t===0&&V.generateMipmaps&&T.generateMipmap(Ae),J.unbindTexture()},this.initRenderTarget=function(N){ut.get(N).__webglFramebuffer===void 0&&pt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?pt.setTextureCube(N,0):N.isData3DTexture?pt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?pt.setTexture2DArray(N,0):pt.setTexture2D(N,0),J.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,J.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const no=n=>new URL(`data/${n}`,document.baseURI).href;async function _v(n,t,e){const i=await fetch(no(n));if(!i.ok)throw Error(`Impossible de charger ${n}`);const s=new Uint16Array(await i.arrayBuffer()),r=new Float32Array(s.length),o=e.heightBase-e.waterLevel;for(let a=0;a<s.length;a++)r[a]=o+s[a]*e.heightScale;return{...t,y:r}}function ia(n,t,e){const i=(t-n.x0)/n.cell-.5,s=(e-n.z0)/n.cell-.5;if(i<0||s<0||i>n.w-1||s>n.h-1)return null;const r=Math.min(n.w-2,Math.floor(i)),o=Math.min(n.h-2,Math.floor(s)),a=i-r,l=s-o,c=r+o*n.w,u=n.y[c],h=n.y[c+1],d=n.y[c+n.w],f=n.y[c+n.w+1];return(u*(1-a)+h*a)*(1-l)+(d*(1-a)+f*a)*l}async function Mv(n){const t=await(await fetch(no("lake.json"))).json();n?.(.1,"Relief IGN du lac");const[e,i,s]=await Promise.all(["lake","near","far"].map(l=>_v(`${l}_dem.bin`,t.levels[l],t)));n?.(.2,"Bâtiments de la BD TOPO");const r=await(await fetch(no("buildings.json"))).json();return{meta:t,levels:{lake:e,near:i,far:s},buildings:r,heightAt:(l,c)=>ia(e,l,c)??ia(i,l,c)??ia(s,l,c)??40,url:no}}const kc=["lake","near","far"];function yv(n,t,e){const i=Math.floor((n.w-1)/t)+1,s=Math.floor((n.h-1)/t)+1,r=e?2*(i+s):0,o=new Float32Array((i*s+r)*3),a=new Float32Array((i*s+r)*2),l=n.x1-n.x0,c=n.z1-n.z0;let u=0;const h=(m,p,x)=>{const _=n.x0+(m+.5)*n.cell,M=n.z0+(p+.5)*n.cell;return o[u*3]=_,o[u*3+1]=n.y[m+p*n.w]-x,o[u*3+2]=M,a[u*2]=(_-n.x0)/l,a[u*2+1]=1-(M-n.z0)/c,u++};for(let m=0;m<s;m++)for(let p=0;p<i;p++)h(p*t,m*t,0);const d=new Uint32Array((i-1)*(s-1)*6+r*6);let f=0;const v=(...m)=>{for(const p of m)d[f++]=p};for(let m=0;m<s-1;m++)for(let p=0;p<i-1;p++){const x=p+m*i,_=x+1,M=x+i,S=M+1;v(x,M,_,_,M,S)}if(e){const m=x=>{const _=x.map(([S,b])=>S+b*i),M=x.map(([S,b])=>h(S*t,b*t,e));for(let S=0;S<x.length-1;S++)v(_[S],M[S],_[S+1],_[S+1],M[S],M[S+1])},p=x=>Array.from({length:x},(_,M)=>M);m(p(i).map(x=>[x,0])),m(p(i).map(x=>[i-1-x,s-1])),m(p(s).map(x=>[0,s-1-x])),m(p(s).map(x=>[i-1,x]))}const g=new ye;return g.setAttribute("position",new He(o.subarray(0,u*3),3)),g.setAttribute("uv",new He(a.subarray(0,u*2),2)),g.setIndex(new He(d.subarray(0,f),1)),g.computeVertexNormals(),g.computeBoundingSphere(),g}function Sv(n,t){const{w:e,h:i,cell:s}=n,r=new Float32Array(e*i),o=document.createElement("canvas");o.width=e,o.height=i;const a=o.getContext("2d",{willReadFrequently:!0}),l=m=>{a.beginPath(),m.forEach(([p,x],_)=>a[_?"lineTo":"moveTo"]((p-n.x0)/s,(x-n.z0)/s)),a.closePath()};a.fillStyle="#fff",l(t.outline),a.fill(),a.fillStyle="#000";for(const m of t.islands)l(m),a.fill();const c=a.getImageData(0,0,e,i).data;for(let m=0;m<r.length;m++)r[m]=c[m*4]>127?0:1e6;const u=s,h=s*Math.SQRT2;for(let m=0;m<i;m++)for(let p=0;p<e;p++){const x=p+m*e;p>0&&(r[x]=Math.min(r[x],r[x-1]+u)),m>0&&(r[x]=Math.min(r[x],r[x-e]+u),p>0&&(r[x]=Math.min(r[x],r[x-e-1]+h)),p<e-1&&(r[x]=Math.min(r[x],r[x-e+1]+h)))}for(let m=i-1;m>=0;m--)for(let p=e-1;p>=0;p--){const x=p+m*e;p<e-1&&(r[x]=Math.min(r[x],r[x+1]+u)),m<i-1&&(r[x]=Math.min(r[x],r[x+e]+u),p<e-1&&(r[x]=Math.min(r[x],r[x+e+1]+h)),p>0&&(r[x]=Math.min(r[x],r[x+e-1]+h)))}const d=new Float32Array(e*i),f=new Uint16Array(e*i);for(let m=0;m<r.length;m++)d[m]=Math.min(60,r[m]===0?-s/2:r[m]-s/2),f[m]=xr.toHalfFloat(d[m]);const v=new Qn(f,e,i,es,In);return v.minFilter=v.magFilter=Xe,v.needsUpdate=!0,{tex:v,at:(m,p)=>{const x=(m-n.x0)/s-.5,_=(p-n.z0)/s-.5;if(x<0||_<0||x>e-2||_>i-2)return 60;const M=Math.floor(x),S=Math.floor(_),b=x-M,E=_-S,A=M+S*e;return(d[A]*(1-b)+d[A+1]*b)*(1-E)+(d[A+e]*(1-b)+d[A+e+1]*b)*E}}}function bv(n,{low:t,loader:e,anisotropy:i}){const s=n.levels.lake,r=Sv(s,n.meta.lake),o=new Ne;o.name="terrain";const a={lakeTint:{value:new Nt(1843479)},shoreMap:{value:r.tex},shoreRect:{value:new Ee(s.x0,s.z0,s.x1-s.x0,s.z1-s.z0)}};return kc.forEach((l,c)=>{const u=n.levels[l],h=c>0?n.levels[kc[c-1]]:null,f=yv(u,t?2:1,l!=="far"?l==="lake"?4:12:0),v=e.load(n.url(`${l}_ortho${t?"_small":""}.jpg`));v.colorSpace=fn,v.anisotropy=i;const g=new sn({map:v,roughness:.96,metalness:0,side:Le}),m=h?new Ee(h.x0+h.cell,h.z0+h.cell,h.x1-h.cell,h.z1-h.cell):new Ee(1,1,-1,-1);g.onBeforeCompile=x=>{x.uniforms.hole={value:m},x.uniforms.gravelBand={value:l==="lake"?1:0},Object.assign(x.uniforms,a),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLand=(modelMatrix*vec4(transformed,1.)).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)};const p=new Kt(f,g);p.name=`terrain-${l}`,p.receiveShadow=!1,o.add(p)}),{group:o,shared:a,shoreAt:r.at}}async function Hc(n,t){const e=new Image;e.src=n,await e.decode();const i=document.createElement("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);const{data:r}=s.getImageData(0,0,i.width,i.height);return(o,a,l)=>{const c=(o-t.x0)/(t.x1-t.x0),u=(a-t.z0)/(t.z1-t.z0),h=Math.max(0,Math.min(i.width-1,Math.round(c*i.width))),d=Math.max(0,Math.min(i.height-1,Math.round(u*i.height))),f=4*(h+d*i.width);return l.setRGB(r[f]/255,r[f+1]/255,r[f+2]/255,fn)}}async function wv(n,t,{skip:e}={}){const i=[],s=[],r=[],o=new Nt,a=new Nt,l=new Nt,c=new Nt;let u=7;const h=()=>(u=u*16807%2147483647)/2147483647;for(const g of n.buildings){if(e&&e(g))continue;let m=g.r;if(m.length>3&&m[0][0]===m.at(-1)[0]&&m[0][1]===m.at(-1)[1]&&(m=m.slice(0,-1)),m.length<3)continue;let p=1/0,x=0,_=0;for(const[R,L]of m)p=Math.min(p,n.heightAt(R,L)),x+=R,_+=L;x/=m.length,_/=m.length,p-=.6;const M=p+.6+Math.max(2.5,g.h),S=g.u==="Industriel"||g.u==="Commercial et services"||g.n==="Industriel, agricole ou commercial",b=g.u==="Religieux";b?o.setHSL(.1,.08,.98):S?o.setHSL(.08,.05,.62+.12*h()):o.setHSL(.09+.03*h(),.15+.15*h(),.62+.3*h()),o.convertSRGBToLinear(),b&&o.multiplyScalar(1.6),a.setRGB(0,0,0);const E=[[x,_],...m.slice(0,4).map(([R,L])=>[(R*2+x)/3,(L*2+_)/3])];for(const[R,L]of E)a.add(t(R,L,l));a.multiplyScalar(1/E.length),!S&&!b&&h()<.8&&a.lerp(c.setRGB(.45,.11,.05),.8);for(let R=0;R<m.length;R++){const[L,B]=m[R],[k,P]=m[(R+1)%m.length],I=[[L,p,B],[k,p,P],[k,M,P],[L,p,B],[k,M,P],[L,M,B]],D=Math.hypot(k-L,P-B),F=S||b?2:1,Y=h(),et=[[0,-.6],[D,-.6],[D,M-p-.6],[0,-.6],[D,M-p-.6],[0,M-p-.6]];for(let lt=0;lt<6;lt++)i.push(...I[lt]),s.push(o.r,o.g,o.b),r.push(et[lt][0],et[lt][1],F,Y)}if(b&&g.h>8){const L=M+.35*g.h,B=[x,L+.5*g.h,_],k=[[x-2.2,_-2.2],[x+2.2,_-2.2],[x+2.2,_+2.2],[x-2.2,_+2.2]];for(let P=0;P<4;P++){const[I,D]=k[P],[F,Y]=k[(P+1)%4];for(const et of[[I,M,D],[F,M,Y],[F,L,Y],[I,M,D],[F,L,Y],[I,L,D]])i.push(...et),s.push(o.r,o.g,o.b),r.push(0,0,0,0);for(const et of[[I,L,D],[F,L,Y],B])i.push(...et),s.push(.035,.035,.04),r.push(0,0,0,0)}}let A=0;for(let R=0;R<m.length;R++){const[L,B]=m[R],[k,P]=m[(R+1)%m.length];A+=L*P-k*B}if(A=Math.abs(A)/2,!S&&!b&&A<600&&m.length<=12){const R=Math.min(5,Math.max(1.5,.32*Math.sqrt(A)));for(let L=0;L<m.length;L++){const[B,k]=m[L],[P,I]=m[(L+1)%m.length];for(const D of[[B,M,k],[P,M,I],[x,M+R,_]])i.push(...D),s.push(a.r,a.g,a.b),r.push(0,0,-1,0)}continue}const y=m.map(([R,L])=>new wt(R,L)),w=Gn.triangulateShape(y,[]);for(const R of w)for(const L of R)i.push(m[L][0],M,m[L][1]),s.push(a.r,a.g,a.b),r.push(0,0,-2,0)}const d=new ye;d.setAttribute("position",new Yt(i,3)),d.setAttribute("color",new Yt(s,3)),d.setAttribute("facade",new Yt(r,4)),d.computeVertexNormals();const f=new sn({vertexColors:!0,roughness:.9,side:Le});f.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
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
      }`)};const v=new Kt(d,f);return v.name="batiments",v}function gr(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const dn=(n=0,t=0,e=0)=>new X(n,t,e),Tl=Math.PI*2,Vc=2.399963;function Ev(n){const t=n/2,e=()=>{const y=document.createElement("canvas");return y.width=y.height=n,[y,y.getContext("2d")]},[i,s]=e(),[r,o]=e(),[a,l]=e();s.fillStyle="rgb(115,128,0)",s.fillRect(0,0,n,n),o.fillStyle="#000",o.fillRect(0,0,n,n),l.fillStyle="rgb(128,128,255)",l.fillRect(0,0,n,n);const c=[s,o,l],u=(y,w,R)=>`rgb(${y|0},${w|0},${R|0})`,h=(y,w)=>{const R=Math.sqrt(Math.max(0,1-y*y-w*w));return[128+127*y,128+127*w,128+127*R]},d=[y=>Math.pow(Math.sin(Math.PI*Math.pow(y,.75)),.85)*.55,y=>Math.pow(Math.sin(Math.PI*Math.pow(y,.9)),1.1)*.24,y=>Math.min(1,y*5)*Math.pow(1-y,.85)*.62],f=[26,34,22],v=[.09,.04,.06];function g(y,w,R,L,B,k){const P=B,I=d[y],D=.42+.38*k(),F=k(),Y=(k()-.5)*.9,et=(k()-.5)*.6,lt=.25+.3*k(),ft=[],St=40;for(let tt=0;tt<=St;tt++){const j=tt/St,ct=1-v[y]*Math.abs(Math.sin(j*f[y]*Math.PI));ft.push([j*B,-I(j)*P*ct])}for(let tt=St;tt>=0;tt--){const j=tt/St,ct=1-v[y]*Math.abs(Math.sin(j*f[y]*Math.PI+.7));ft.push([j*B,I(j)*P*ct])}const Mt=tt=>{tt.beginPath(),ft.forEach(([j,ct],vt)=>vt?tt.lineTo(j,ct):tt.moveTo(j,ct)),tt.closePath()},it=Math.cos(L),O=Math.sin(L);for(const tt of c)tt.setTransform(it,O,-O,it,w,R);Mt(o),o.fillStyle="#fff",o.fill();const q=s.createLinearGradient(0,0,B,0);q.addColorStop(0,u(255*(D-.06),255*F,0)),q.addColorStop(1,u(255*(D+.06),255*F,0)),Mt(s),s.fillStyle=q,s.fill(),s.lineWidth=Math.max(1,B*.025),s.strokeStyle=u(255*(D-.14),255*F,0),s.stroke(),s.strokeStyle=u(255*Math.min(1,D+.2),255*F,0),s.lineWidth=Math.max(1,B*.03),s.beginPath(),s.moveTo(0,0),s.lineTo(B*.95,0),s.stroke(),s.lineWidth=Math.max(.6,B*.012),s.strokeStyle=u(255*(D-.07),255*F,0);const $=y===1?9:6;for(let tt=1;tt<$;tt++){const j=tt/$*.9,ct=I(Math.min(1,j+.12))*P*.85;for(const vt of[-1,1])s.beginPath(),s.moveTo(j*B,0),s.quadraticCurveTo((j+.06)*B,vt*ct*.5,(j+.14)*B,vt*ct),s.stroke()}for(const tt of[-1,1]){l.save(),Mt(l),l.clip();const j=Y,ct=et+tt*lt,vt=j*it-ct*O,T=-(j*O+ct*it);l.fillStyle=u(...h(Math.max(-.9,Math.min(.9,vt)),Math.max(-.9,Math.min(.9,T)))),l.fillRect(0,tt<0?-P:0,B*1.1,P),l.restore()}for(const tt of c)tt.setTransform(1,0,0,1,0,0)}function m(y,w,R,L,B,k,P,I){const D=y,F=6;for(let Y=0;Y<F;Y++){const et=Y/F,lt=(Y+1)/F;D.lineWidth=k+(P-k)*et,D.lineCap="round",D.beginPath(),D.moveTo(w+(L-w)*et,R+(B-R)*et),D.lineTo(w+(L-w)*lt,R+(B-R)*lt),D.stroke()}}function p(y,w,R,L,B,k,P){const I=.25+.12*P();o.strokeStyle="#fff",m(o,y,w,R,L,B,k),s.strokeStyle=u(255*I,0,255),m(s,y,w,R,L,B,k),l.strokeStyle="rgb(128,128,255)",m(l,y,w,R,L,B*.6,k*.6)}function x(y,w,R,L){const B=gr(L),k=[y+t/2,w+t-2],P=[y+t/2+(B()-.5)*t*.12,w+t*.07],I=[],D=t*(R===1?.2:R===2?.17:.16),F=[[k,P,3.2,1.2]],Y=R===1?4:5;for(let et=0;et<Y;et++){const lt=.2+.62*(et+B()*.5)/Y,ft=et%2?1:-1,St=[k[0]+(P[0]-k[0])*lt,k[1]+(P[1]-k[1])*lt],Mt=-Math.PI/2+ft*(.55+.4*B()),it=t*(.2+.2*(1-lt)+.08*B());F.push([St,[St[0]+Math.cos(Mt)*it,St[1]+Math.sin(Mt)*it],2,.8])}for(const[et,lt,ft,St]of F){p(et[0],et[1],lt[0],lt[1],ft,St,B);const Mt=lt[0]-et[0],it=lt[1]-et[1],O=Math.hypot(Mt,it),q=Math.atan2(it,Mt),$=D*(R===1?.26:.5);let tt=B()<.5?1:-1;for(let j=$*.6;j<O;j+=$*(.8+.4*B())){tt=-tt;const ct=j/O,vt=et[0]+Mt*ct,T=et[1]+it*ct,H=q+tt*(.7+.5*B()),W=D*(R===2?.35:.12),G=vt+Math.cos(H)*W,J=T+Math.sin(H)*W;p(vt,T,G,J,1,.7,B),I.push([G,J,H+tt*(R===1?-.35:-.1)+(B()-.5)*.3,D*(.75+.45*B()*(1-.4*ct))])}I.push([lt[0],lt[1],q+(B()-.5)*.3,D*(.9+.3*B())])}for(let et=I.length-1;et>0;et--){const lt=B()*(et+1)|0;[I[et],I[lt]]=[I[lt],I[et]]}for(const[et,lt,ft,St]of I)g(R,et,lt,ft,St,B)}function _(y,w,R){const L=gr(R),B=(k,P,I,D,F,Y)=>{const et=k+Math.cos(I)*D,lt=P+Math.sin(I)*D;if(p(k,P,et,lt,F,F*.6,L),Y>=3||F<.7){o.fillStyle="#fff",o.fillRect(et-1,lt-1,2.4,2.4);return}const ft=3+(L()*2|0);for(let St=0;St<ft;St++){const Mt=.3+.6*(St+L()*.6)/ft,it=St%2?1:-1;B(k+(et-k)*Mt,P+(lt-P)*Mt,I+it*(.45+.35*L()),D*(.45+.2*L())*(1.1-.5*Mt),F*.62,Y+1)}B(et,lt,I+(L()-.5)*.4,D*.45,F*.7,Y+1)};B(y+t/2,w+t-2,-Math.PI/2+(L()-.5)*.2,t*.5,3.4,0)}x(0,0,0,11),x(t,0,1,23),x(0,t,2,37),_(t,t,51);const M=i.getContext("2d").getImageData(0,0,n,n).data,S=r.getContext("2d").getImageData(0,0,n,n).data,b=new Uint8Array(n*n*4);for(let y=0;y<b.length;y+=4)b[y]=M[y],b[y+1]=M[y+1],b[y+2]=M[y+2],b[y+3]=S[y];const E=new Uint8Array(a.getContext("2d").getImageData(0,0,n,n).data),A=y=>{const w=new Qn(y,n,n,rn);return w.flipY=!1,w.generateMipmaps=!0,w.minFilter=Dn,w.magFilter=Xe,w.anisotropy=4,w.needsUpdate=!0,w};return{albedo:A(b),normal:A(E)}}const Tv=[{name:"rond",fill:.75,H:8,R:3.8,cell:0,crown:.3,nl:[8,6,4],LR:[.62,.55,.5],ANG:[.85,.85,.8],Q:[.5,.5,.55],up:.05,droop:.03,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.05)),.7),sprayL:.8,spacing:.24,bark:[.33,.31,.28],fissure:.55,tint:[1,1,1]},{name:"grand",fill:.6,H:16,R:5.6,cell:0,crown:.32,nl:[9,6,4],LR:[.66,.55,.5],ANG:[.8,.85,.8],Q:[.52,.5,.55],up:.05,droop:.025,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.02)),.6),sprayL:.95,spacing:.24,bark:[.3,.28,.25],fissure:.9,tint:[.95,1,.95]},{name:"aulne",fill:.7,H:12,R:3.6,cell:0,crown:.22,nl:[11,5,4],LR:[.5,.55,.5],ANG:[1.15,.9,.8],Q:[.45,.5,.55],up:.03,droop:.04,shape:n=>.35+1.1*Math.pow(1-n,.7)*Math.min(1,n*4),sprayL:.85,spacing:.24,bark:[.22,.2,.19],fissure:.45,tint:[.82,.9,.8]},{name:"saule",silver:.55,fill:.6,H:12,R:5.2,cell:1,crown:.28,nl:[7,6,5],LR:[.7,.6,.55],ANG:[.75,.7,.75],Q:[.55,.5,.55],up:.08,droop:.07,lean:.25,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.5),sprayL:.95,spacing:.24,bark:[.34,.32,.28],fissure:1,tint:[1.1,1.05,1.1]},{name:"peuplier",fill:.5,H:25,R:3.4,cell:2,crown:.12,nl:[22,4,3],LR:[.32,.55,.5],ANG:[.42,.6,.7],Q:[.4,.5,.55],up:.1,droop:.015,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*.95)),.6),sprayL:.9,spacing:.24,bark:[.4,.39,.35],fissure:.8,tint:[.95,1.02,.9]},{name:"peuplier2",fill:.55,H:25,R:4.2,cell:2,crown:.25,nl:[14,5,3],LR:[.42,.55,.5],ANG:[.6,.7,.75],Q:[.45,.5,.55],up:.08,droop:.02,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.7),sprayL:.95,spacing:.24,bark:[.36,.34,.3],fissure:.9,tint:[.92,.98,.88]},{name:"frene",fill:.55,H:18,R:5,cell:1,crown:.35,nl:[8,5,4],LR:[.6,.55,.5],ANG:[.7,.8,.8],Q:[.5,.5,.55],up:.07,droop:.03,shape:n=>.45+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.8),sprayL:1,spacing:.24,bark:[.36,.36,.33],fissure:.7,tint:[.85,.95,.8]},{name:"negundo",fill:.42,H:10,R:4.6,cell:0,crown:.2,stems:3,nl:[5,6,4],LR:[.7,.55,.5],ANG:[.9,.85,.8],Q:[.5,.5,.55],up:.03,droop:.05,lean:.35,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.6),sprayL:.85,spacing:.24,bark:[.38,.35,.3],fissure:.35,tint:[1.2,1.22,.85]}];function Av(n,t){const e=gr(t),i=2.3,s=n.H,r=[],o=[],a=dn(0,1,0),l=dn(),c=dn(),u=[.7,.5,.4,.35],h=.1+s*.016;function d(S,b,E){const A=b.clone();A.y=A.y*.6+(e()-.3)*.5,A.normalize();const y=dn().crossVectors(A,a);y.lengthSq()<1e-4&&y.set(1,0,0),y.normalize().applyAxisAngle(A,(e()-.5)*2.2);const w=dn().crossVectors(y,A).normalize();w.y<0&&(w.negate(),y.negate()),o.push({b:S.clone(),ax:A,n:w,side:y,L:n.sprayL*(.8+.4*e()),ord:E})}function f(S,b,E,A,y,w){const R=Math.max(2,Math.round(E/u[y])),L=E/R,B=[S.clone()],k=[A],P=b.clone(),I=S.clone(),D=y<3?n.nl[y]:0,F=y===0?n.crown:y===1?.25:.3,Y=[];for(let Mt=0;Mt<D;Mt++)Y.push(F+(.94-F)*(Mt+.25+.5*e())/D);let et=0,lt=A,ft=e()*Tl,St=e()<.5?1:-1;for(let Mt=1;Mt<=R;Mt++){const it=Mt/R;for(y===0?(P.x+=(e()-.5)*.08+(n.lean||0)*.06*(1-it),P.z+=(e()-.5)*.08,P.y+=n.up):(P.x+=(e()-.5)*.18,P.z+=(e()-.5)*.18,P.y+=y===1?n.up*(1-it)-n.droop*it*1.5:-n.droop*(.5+it)),P.normalize(),I.addScaledVector(P,L);et<D&&Y[et]<=it;){const O=Y[et++],q=Math.max(lt*(n.Q[y]+.1*(e()-.5)),.006);if(q>=lt*.95)break;lt=Math.pow(Math.pow(lt,i)-Math.pow(q,i),1/i);let $,tt;const j=n.ANG[y]*(.85+.3*e());if(y===0){ft+=Vc,l.set(Math.cos(ft),0,Math.sin(ft));const T=(O-n.crown)/(1-n.crown),H=j*(1.15-.35*T);$=P.clone().multiplyScalar(Math.cos(H)).addScaledVector(l,Math.sin(H)).normalize(),tt=s*n.LR[0]*n.shape(T)*(.85+.3*e())}else St=-St,l.crossVectors(P,a),l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize().multiplyScalar(St),c.crossVectors(l,P).normalize(),l.addScaledVector(c,(e()-.35)*.7).normalize(),$=P.clone().multiplyScalar(Math.cos(j)).addScaledVector(l,Math.sin(j)).normalize(),tt=E*n.LR[y]*(1.1-.5*O)*(.85+.3*e());const ct=(it-O)*R*L,vt=I.clone().addScaledVector(P,-ct);y<3&&f(vt,$,Math.max(tt,.4),q,y+1)}if(B.push(I.clone()),k.push(Math.max(lt*(1-.2*it),.005)),y===3||y===2&&it>.3||y===1&&it>.7){const O=B[Mt-1],q=Math.max(1,Math.round(L/n.spacing));for(let $=0;$<q;$++){if(e()>n.fill)continue;const tt=($+.2+.6*e())/q;c.copy(O).lerp(I,tt),l.crossVectors(P,a),l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize().multiplyScalar($%2?1:-1),d(c,P.clone().multiplyScalar(.6).addScaledVector(l,.8).normalize(),y)}}}y>=2&&d(I,P,y),r.push({pts:B,radii:k,ord:y})}const v=n.stems||1;for(let S=0;S<v;S++){const b=S*Vc+e(),E=v>1?(n.lean||0)*(S?1:.4):n.lean||0,A=dn(Math.cos(b)*E+(e()-.5)*.1,1,Math.sin(b)*E+(e()-.5)*.1).normalize();f(dn(Math.cos(b)*.15*(v>1),-.3,Math.sin(b)*.15*(v>1)),A,s*(n.name.startsWith("peuplier")?.97:.82)*(S?.8:1),h*(v>1?.7:1),0)}const g=o.map(S=>Math.hypot(S.b.x,S.b.z)).sort((S,b)=>S-b),m=Math.max(...o.map(S=>S.b.y))+.4,p=n.R/(g[Math.floor(g.length*.9)]+.3),x=n.H/m,_=Math.sqrt(p*x),M=S=>{S.x*=p,S.z*=p,S.y=(S.y+.3)*x-.3};for(const S of r)S.pts.forEach(M),S.radii=S.radii.map(b=>b*_);for(const S of o)M(S.b);return{axes:r,sprays:o}}function Rv(n,t){const e=[],i=[],s=[],r=[],o=[],a=[9,6,4,3],l=n.slice().sort((g,m)=>g.ord-m.ord),c=[0,0,0,0],u=dn(),h=dn(),d=dn(),f=dn();for(const g of l){const m=a[g.ord],p=g.pts,x=g.radii,_=e.length/3;let M=0;u.subVectors(p[1],p[0]).normalize(),h.set(0,1,0).cross(u),h.lengthSq()<1e-4&&h.set(1,0,0).cross(u),h.normalize();for(let S=0;S<p.length;S++){S>0&&(M+=p[S].distanceTo(p[S-1])),f.subVectors(p[Math.min(S+1,p.length-1)],p[Math.max(S-1,0)]).normalize(),h.addScaledVector(f,-h.dot(f)).normalize(),d.crossVectors(f,h);const b=g.ord===0?1+.6*Math.exp(-(p[S].y+.3)*2.2):1;for(let E=0;E<=m;E++){const A=E/m*Tl,y=Math.cos(A),w=Math.sin(A),R=h.x*y+d.x*w,L=h.y*y+d.y*w,B=h.z*y+d.z*w,k=x[S]*b;e.push(p[S].x+R*k,p[S].y+L*k,p[S].z+B*k),i.push(R,L,B),s.push(E/m*Math.max(1,Math.round(x[0]*12)),M),r.push(g.ord,x[S])}}for(let S=0;S<p.length-1;S++)for(let b=0;b<m;b++){const E=_+S*(m+1)+b,A=E+m+1;o.push(E,A,E+1,E+1,A,A+1)}c[g.ord]=o.length}for(let g=1;g<4;g++)c[g]=Math.max(c[g],c[g-1]);const v=new Ns;return v.setAttribute("position",new Yt(e,3)),v.setAttribute("normal",new Yt(i,3)),v.setAttribute("uv",new Yt(s,2)),v.setAttribute("wdata",new Yt(r,2)),v.setIndex(o),{geometry:v,counts:c}}function Cv(n,t,e){const i=gr(e*7+1);for(let _=n.length-1;_>0;_--){const M=i()*(_+1)|0;[n[_],n[M]]=[n[M],n[_]]}const s=dn();for(const _ of n)s.add(_.b);s.multiplyScalar(1/n.length);let r=0,o=0;for(const _ of n)r=Math.max(r,Math.hypot(_.b.x-s.x,_.b.z-s.z)),o=Math.max(o,Math.abs(_.b.y-s.y));const a=[],l=[],c=[],u=[],h=[],d=[],f=[],v=[],g=dn(),m=dn(),p=dn(0,-1,0);n.forEach((_,M)=>{const S=_.L,b=_.L,E=.12+.1*i(),A=.1+.15*i(),y=_.b.clone().addScaledVector(_.ax,b*.5);g.subVectors(y,s),g.x/=r+.5,g.z/=r+.5,g.y/=o+.5;const w=Math.min(1.2,g.length()),R=g.clone().normalize().multiplyScalar(.8).add(dn(0,.35,0)).normalize(),L=(.25+.75*Gc(.2,1,w))*(.75+.25*Gc(-1,1,g.y)),B=i(),k=.85+.3*i(),P=M/n.length,I=a.length/3;for(let D=0;D<=1;D++)for(let F=0;F<=2;F++){const Y=F/2,et=D,lt=Y-.5;m.copy(_.b).addScaledVector(_.ax,et*b).addScaledVector(_.side,lt*S).addScaledVector(_.n,-Math.abs(lt)*S*E).addScaledVector(p,et*b*A),a.push(m.x,m.y,m.z),l.push(y.x,y.y,y.z),c.push(_.n.x,_.n.y,_.n.z),u.push(_.ax.x,_.ax.y,_.ax.z,et),h.push(Y,et),d.push(L,B,k,P),f.push(R.x,R.y,R.z)}for(let D=0;D<2;D++){const F=I+D,Y=F+1,et=F+3,lt=F+4;v.push(F,Y,et,Y,lt,et)}});const x=new Ns;return x.setAttribute("position",new Yt(a,3)),x.setAttribute("center",new Yt(l,3)),x.setAttribute("normal",new Yt(c,3)),x.setAttribute("axis",new Yt(u,4)),x.setAttribute("uv",new Yt(h,2)),x.setAttribute("sdata",new Yt(d,4)),x.setAttribute("crown",new Yt(f,3)),x.setIndex(v),{geometry:x,count:n.length,perSpray:12,top:Math.max(...n.map(_=>_.b.y))+.5}}function Gc(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Xu=`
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
`,qu=`
  uniform vec3 sunDir, sunColor, skyLight;
`,Pv=Xu+`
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
`,Dv=qu+`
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
`,Lv=Xu+`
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
`,Iv=qu+`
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
`,sa=[{d:110,keep:1,wood:3},{d:380,keep:.18,wood:2},{d:1300,keep:.06,wood:1},{d:1e9,keep:.03,wood:0}];function Uv(n){return Tv.map((t,e)=>{const i=Av(t,100+e*17),s=Rv(i.axes),r=Cv(i.sprays,t,100+e);return n&&(r.count=Math.round(r.count*.6)),{sp:t,wood:s,leaves:r,top:r.top}})}async function Nv(n,{low:t,orthoColor:e,list:i}){const s=i||await(await fetch(n.url("trees.json"))).json(),r=new Ne;r.name="arbres";const o=Ev(t?512:1024),a={sunDir:{value:new X(0,1,0)},sunColor:{value:new Nt(1,1,1)},skyLight:{value:new Nt(.4,.45,.55)},time:{value:0},wind:{value:.5}},l=_r.clone(Ht.fog),c={albedo:{value:o.albedo},relief:{value:o.normal},autumn:{value:0},leafAmount:{value:1}},u=Uv(t),h=gr(99),d=s.map(([_,M,S,b,E,A])=>{const y=n.heightAt(_,M);let w;if(A!=null)w=A;else if(E===1)w=h()<.6?4:5;else if(y<1.6){const I=h();w=I<.35?3:I<.55?2:I<.75?S>9?6:2:7}else{const I=h();w=S>14?I<.5?1:6:I<.3?6:I<.45?7:0}const R=u[w].sp,L=S/u[w].top,B=Math.min(L*1.5,Math.max(L*.65,b/R.R)),k=new Nt;e(_,M,k);const P=k.r*.3+k.g*.59+k.b*.11;return k.lerp(new Nt(.085,.155,.055),P<.02?.8:.5).multiplyScalar(.85+.3*h()),k.r*=R.tint[0],k.g*=R.tint[1],k.b*=R.tint[2],R.silver&&k.lerp(new Nt(.15,.17,.13),R.silver),{k:w,x:_,y,z:M,rot:h()*Tl,sx:B,sy:L,seed:h(),col:k}}),f=[];u.forEach((_,M)=>{const S=d.filter(A=>A.k===M).length,b={...a,...l,...c,lodScale:{value:1},cellLeaf:{value:_.sp.cell}},E={...a,...l,lodScale:{value:1},barkColor:{value:new Nt(..._.sp.bark)},fissure:{value:_.sp.fissure},snowy:{value:0}};sa.forEach((A,y)=>{const w=new Kn(new Float32Array(S*4),4).setUsage(Js),R=new Kn(new Float32Array(S*4),4).setUsage(Js),L=new Kn(new Float32Array(S*3),3).setUsage(Js),B=new Ns;for(const et of["position","center","normal","axis","uv","sdata","crown"])B.setAttribute(et,_.leaves.geometry.getAttribute(et));B.setIndex(_.leaves.geometry.getIndex());const k=Math.max(1,Math.round(_.leaves.count*A.keep));B.setDrawRange(0,k*_.leaves.perSpray),B.setAttribute("iPos",w),B.setAttribute("iSize",R),B.setAttribute("iTint",L),B.instanceCount=0,B.boundingSphere=new ti(new X,1e6);const P=new Fe({uniforms:{...b,lodScale:{value:Math.min(5,1/Math.sqrt(k/_.leaves.count))}},vertexShader:Pv,fragmentShader:Dv,fog:!0,side:Le}),I=new Kt(B,P);I.frustumCulled=!1,r.add(I);const D=new Ns;for(const et of["position","normal","uv","wdata"])D.setAttribute(et,_.wood.geometry.getAttribute(et));D.setIndex(_.wood.geometry.getIndex()),D.setDrawRange(0,_.wood.counts[A.wood]),D.setAttribute("iPos",w),D.setAttribute("iSize",R),D.setAttribute("iTint",L),D.instanceCount=0,D.boundingSphere=B.boundingSphere;const F=new Fe({uniforms:E,vertexShader:Lv,fragmentShader:Iv,fog:!0}),Y=new Kt(D,F);Y.frustumCulled=!1,r.add(Y),f.push({k:M,li:y,iPos:w,iSize:R,iTint:L,geos:[B,D]})})});const v=new X(1e9,0,0);function g(_){const M=_.position.x,S=_.position.z;if(Math.hypot(M-v.x,S-v.z)<12&&Math.abs(_.position.y-v.y)<12)return;v.copy(_.position);const b=f.map(()=>0);for(const E of d){const A=Math.hypot(E.x-M,E.z-S,(E.y-_.position.y)*.5);let y=0;for(;A>sa[y].d;)y++;const w=E.k*sa.length+y,R=f[w],L=b[w]++;R.iPos.array.set([E.x,E.y,E.z,E.rot],L*4),R.iSize.array.set([E.sx,E.sy,E.seed,0],L*4),R.iTint.array.set([E.col.r,E.col.g,E.col.b],L*3)}f.forEach((E,A)=>{for(const y of[E.iPos,E.iSize,E.iTint])y.needsUpdate=!0,y.clearUpdateRanges?.();for(const y of E.geos)y.instanceCount=b[A]})}function m(_,M){const S=Math.round((Date.UTC(2001,_,M)-Date.UTC(2001,0,1))/864e5),b=(y,w,R)=>Math.min(1,Math.max(0,(R-y)/(w-y))),E=S<200?b(95,130,S):1-.97*b(282,318,S),A=S<200?0:b(255,300,S);return{leaves:E,autumn:A}}const p=new wl;function x(_,M,S){S&&g(S),a.sunDir.value.copy(_.sunDir),a.sunColor.value.copy(_.sunColor),a.skyLight.value.copy(_.skyLight),a.time.value=p.getElapsedTime(),M.windSpeed!=null&&(a.wind.value=Math.min(2,.2+M.windSpeed/6));const b=m(M.month,M.day);c.leafAmount.value=b.leaves,c.autumn.value=b.autumn}return{group:r,update:x,sort:g,trees:d,species:u}}const io={x:-693.8,z:-283.4,heading:103.88,pitch:-3.4,fov:34};function Yu(n,t){const e=(io.heading+(n-.5)*25.83)*Math.PI/180;return[io.x+Math.sin(e)*t,io.z-Math.cos(e)*t]}function Fv(n){const t=n.meta.lake.islands[0]||[[120,-300]],e=t.reduce((r,[o,a])=>[r[0]+o/t.length,r[1]+a/t.length],[0,0]),i=n.meta.works.find(r=>r.nature==="Barrage"),s=i?i.line.reduce((r,[o,a])=>[r[0]+o/i.line.length,r[1]+a/i.line.length],[0,0]):[1029,192];return[{id:"photo1",label:"Rive ouest, face à la Motte",mode:"pied",...io,ambiance:{date:"2026-06-20",h:17.75,sky:"cumulus",wind:2,from:90}},{id:"roseaux",label:"Rive nord-ouest, les roseaux",mode:"pied",x:-697.2,z:-452.3,heading:112,pitch:-.7,fov:28.4,ambiance:{date:"2019-05-30",h:20.27,sky:"voile",wind:0,from:225,exposure:1.35}},{id:"basevoile",label:"Pelouse de la base de voile",mode:"pied",x:-660.5,z:-328.9,heading:150,pitch:.8,fov:70,ambiance:{date:"2025-11-09",h:11.9,sky:"nuageux",wind:1,from:225,exposure:.52,secchi:.45}},{id:"ponton",label:"Ponton de la base de voile",mode:"pied",x:-649,z:-321.5,heading:85,pitch:-2.7,fov:74,ambiance:{date:"2025-11-09",h:12.2,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"cygne",label:"Le cygne dans la brume (novembre)",mode:"pied",x:-732.9,z:-187.8,heading:100,pitch:-6,fov:55,ambiance:{date:"2021-11-12",h:11.75,sky:"brume",wind:1,from:225,secchi:.45}},{id:"roseauxsud",label:"Les roseaux de la rive sud (novembre)",mode:"pied",x:-368.5,z:293,heading:20,pitch:-5,fov:55,ambiance:{date:"2021-11-13",h:11.7,sky:"couvert",wind:1,from:225,secchi:.45}},{id:"chemin",label:"Le chemin du bord du lac",mode:"pied",x:-126.2,z:333.1,heading:79.6,pitch:-8,fov:51,ambiance:{date:"2019-05-31",h:10.3,sky:"cumulus",wind:1,from:225}},{id:"louisette",label:"La Louisette, le petit canot vert",mode:"pied",x:-698.1,z:-255.9,heading:110.8,pitch:-14,fov:69,ambiance:{date:"2022-05-26",h:14.95,sky:"nuageux",wind:1,from:225}},{id:"pedalo",label:"La base de voile vue d'un pédalo",mode:"eau",x:-680.5,z:-246,heading:352,pitch:-3,fov:69,ambiance:{date:"2022-05-26",h:15.13,sky:"nuageux",wind:1,from:225}},{id:"rue",label:"L'avenue, en face de l'aire de camping-cars",mode:"pied",x:-755.5,z:-246,heading:272,pitch:1,fov:62,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"aire",label:"L'arrêt de bus et l'aire, vers le lac",mode:"pied",x:-748.6,z:-246.5,heading:80,pitch:0,fov:62,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"hauteur",label:"En hauteur, au-dessus de la base de voile",mode:"vol",x:-773.1,z:-252.9,above:7,heading:102.1,pitch:-9,fov:49,ambiance:{date:"2019-05-31",h:11.45,sky:"cumulus",wind:2,from:225}},{id:"amarrage",label:"Le ponton d'amarrage (rive sud)",mode:"pied",x:-556.5,z:256.2,heading:320,pitch:-10,fov:74,ambiance:{date:"2025-11-09",h:11.55,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"nuit",label:"Pleine lune sur la Motte",mode:"pied",x:-693.8,z:-283.4,heading:99.5,pitch:1.5,fov:16,ambiance:{date:"2022-09-11",h:21.17,sky:"beau",wind:0,from:225}},{id:"caravelle",label:"À la barre de la Caravelle",mode:"bateau",x:-560,z:-300,heading:120,pitch:-4,fov:62,ambiance:{date:"2026-06-20",h:15,sky:"cumulus",wind:3,from:225}},{id:"eau",label:"Au milieu du lac",mode:"eau",x:-180,z:40,heading:80,pitch:-3},{id:"ile",label:"Près de l'île aux hérons",mode:"eau",x:e[0]-70,z:e[1]+60,heading:50,pitch:-2},{id:"plage",label:"La plage",mode:"pied",x:790,z:470,heading:300,pitch:-3},{id:"barrage",label:"Le barrage (Durgeon)",mode:"pied",x:s[0]-25,z:s[1]+10,heading:60,pitch:-6},{id:"survol",label:"Survol du lac",mode:"vol",x:-900,z:700,y:180,heading:50,pitch:-16},{id:"motte",label:"Depuis la Motte de Vesoul",mode:"vol",x:2600,z:520,y:175,heading:285,pitch:-6}]}function zv(n,t,e,i,s){const r=new Set,o={mode:"pied",x:0,z:0,y:2,heading:0,pitch:0,speed:0,roll:0,bob:0,chase:!1},a={forward:0,turn:0};let l=null;addEventListener("keydown",f=>{f.target.closest?.("input,select")||(r.add(f.code),o.mode==="bateau"&&f.code==="KeyV"&&(o.chase=!o.chase),o.mode==="bateau"&&f.code==="KeyR"&&(s.state.auto=!0))}),addEventListener("keyup",f=>r.delete(f.code)),addEventListener("blur",()=>r.clear()),t.addEventListener("pointerdown",f=>{l={x:f.clientX,y:f.clientY,id:f.pointerId},t.setPointerCapture(f.pointerId)}),t.addEventListener("pointermove",f=>{if(!l||l.id!==f.pointerId)return;const v=120/t.clientHeight*(n.fov/60);o.heading-=(f.clientX-l.x)*v*.9,o.pitch=We.clamp(o.pitch-(f.clientY-l.y)*v*.9,-85,80),l.x=f.clientX,l.y=f.clientY});const c=f=>{l?.id===f.pointerId&&(l=null)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",f=>{f.preventDefault(),n.fov=We.clamp(n.fov*Math.exp(f.deltaY*.001),12,75),n.updateProjectionMatrix()},{passive:!1});function u(f){Object.assign(o,{mode:f.mode,x:f.x,z:f.z,heading:f.heading,pitch:f.pitch,speed:0}),f.mode==="bateau"&&(s.launch(f.x,f.z,f.heading),o.heading=0),o.y=f.above!=null?e.heightAt(f.x,f.z)+f.above:f.y??0,n.fov=f.fov??55,n.updateProjectionMatrix()}const h=(f,v)=>e.heightAt(f,v)<-.25;function d(f){const v=R=>r.has(R),g=(v("KeyW")||v("ArrowUp")||v("KeyZ")?1:0)-(v("KeyS")||v("ArrowDown")?1:0)+a.forward,m=(v("KeyD")?1:0)-(v("KeyA")||v("KeyQ")&&o.mode!=="vol"?1:0),p=(v("ArrowRight")?1:0)-(v("ArrowLeft")?1:0)+a.turn;if(o.mode==="bateau"){s.update(f,{rudder:We.clamp(p+m,-1,1),sheet:-g}),s.eye(n,o,o.chase),Object.assign(o,{x:s.state.x,z:s.state.z});return}s?.update(f),o.heading+=p*f*45;const x=o.mode==="vol"?v("ShiftLeft")?160:45:o.mode==="eau"?2.2:v("ShiftLeft")?5:1.6,_=g*x;o.speed+=(_-o.speed)*Math.min(1,f*(o.mode==="eau"?.8:4));const M=o.heading*Math.PI/180,S=Math.sin(M),b=-Math.cos(M);let E=o.x+(S*o.speed+-b*m*x*.6)*f,A=o.z+(b*o.speed+S*m*x*.6)*f;o.mode==="pied"&&h(E,A)&&(E=o.x,A=o.z,o.speed=0),o.mode==="eau"&&!h(E,A)&&(E=o.x,A=o.z,o.speed=0),o.x=E,o.z=A;const y=e.heightAt(o.x,o.z);let w;if(o.mode==="pied")w=Math.max(y,.2)+1.65;else if(o.mode==="eau"){const R=i.heightAt(o.x,o.z),L=i.heightAt(o.x-b*.8,o.z+S*.8)-i.heightAt(o.x+b*.8,o.z-S*.8);o.bob+=(R-o.bob)*Math.min(1,f*3),o.roll+=(L*.35-o.roll)*Math.min(1,f*2),w=1.05+o.bob}else{const R=(v("KeyE")||v("Space")?1:0)-(v("KeyC")||v("KeyQ")?1:0);o.y=Math.max(y+3,o.y+R*f*x*.6),w=o.y}n.position.set(o.x,w,o.z),n.rotation.set(0,0,0,"YXZ"),n.rotation.order="YXZ",n.rotation.y=-M,n.rotation.x=o.pitch*Math.PI/180,n.rotation.z=o.mode==="eau"?o.roll:0}return{go:u,update:d,state:o,touch:a}}function Ov(n,t,e){const i=new Ne;i.position.set(n,0,t);const s=new Fe({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),r=[];for(let l=0;l<=12;l++){const c=l/12;r.push(new wt(.3+.6*c*c+.15*Math.sin(c*3),c*e))}r.push(new wt(0,e*1.02));const o=new Kt(new yl(r,16),s);i.add(o);const a=new Kt(new Zn(3.2,4.5,1.6,20,1,!0).translate(0,.6,0),s);return i.add(a),{group:i,update(l){s.uniforms.time.value=l}}}function Bv(n,t){const e=new Ne;e.position.set(n,0,t);const i=new sn({color:16773754,emissive:3814672,roughness:.45}),s=new Kt(new Zn(.07,.09,1.1,10).translate(0,.2,0),i);return e.add(s),e}function kv(n,t){const e=new Ne;e.name="elements";const i=Ov(325,139,19);e.add(i.group);const s=Bv(...Yu(.778,74));e.add(s);function r(o,a){i.update(a),s.position.y=t.heightAt(s.position.x,s.position.z)-.05}return{group:e,update:r}}const Hv=`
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
`,Vv=`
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
`;function Gv(n,{low:t,shoreAt:e,orthoColor:i}){const s=t?6e4:33e4,r=t?16:26,o=new Ns,a=[],l=[];for(let S=0;S<=4;S++){const b=S/4;S<4?a.push(-.5,b,0,.5,b,0):a.push(0,1,0)}for(let S=0;S<4;S++){const b=S*2,E=b+1,A=b+2,y=b+3;S<3?l.push(b,E,A,E,y,A):l.push(b,E,A)}o.setAttribute("position",new Yt(a,3)),o.setIndex(l);const c=new Kn(new Float32Array(s*4),4),u=new Kn(new Float32Array(s*4),4);c.setUsage(Js),u.setUsage(Js),o.setAttribute("blade",c),o.setAttribute("shape",u),o.instanceCount=0,o.boundingSphere=new ti(new X,1e5);const h=new Fe({uniforms:{time:{value:0},windForce:{value:.3},windDir:{value:new wt(1,0)},fadeStart:{value:r*.7},fadeEnd:{value:r},sunDir:{value:new X(0,1,0)},sunColor:{value:new Nt},skyLight:{value:new Nt},dull:{value:0}},vertexShader:Hv,fragmentShader:Vv,side:Le}),d=new Kt(o,h);d.name="herbe",d.frustumCulled=!1;const f=new Nt;let v=1e9,g=1e9,m=1e9;const p=(S,b,E)=>{let A=(Math.imul(S|0,73856093)^Math.imul(b|0,19349663)^Math.imul(E,83492791))>>>0;return A=Math.imul(A^A>>>13,1274126177)>>>0,((A^A>>>16)>>>0)/4294967296};function x(S,b){const E=n.heightAt(S,b);return E<.12||e(S,b)<1.1+.25*p(S*9,b*9,7)||(i(S,b,f),f.g-Math.max(f.r,f.b)*.92<-.02&&f.r+f.g+f.b>.35)?null:E}function _(S,b,E){v=S,g=b,m=E;const A=c.array,y=u.array;let w=0;const R=.25,L=Math.ceil(r/R),B=Math.sin(E),k=-Math.cos(E);for(let P=-L;P<=L&&w<s;P++)for(let I=-L;I<=L&&w<s;I++){const D=Math.floor(S/R)+I,F=Math.floor(b/R)+P,Y=(D+.5)*R,et=(F+.5)*R,lt=Y-S,ft=et-b,St=Math.hypot(lt,ft);if(St>r||St<.6||(lt*B+ft*k)/St<Math.cos(Math.PI/3))continue;const Mt=5e3/(1+(St/4)**2)*R*R;let it=Math.floor(Mt)+(p(D,F,1)<Mt%1?1:0);if(!it)continue;const O=x(Y,et);if(O!==null)for(let q=0;q<it&&w<s;q++){const $=Y+(p(D,F,10+q)-.5)*R,tt=et+(p(D,F,30+q)-.5)*R,j=p(D,F,50+q),ct=.06+.09*p(D,F,70+q)**1.5+(j>.993?.03:0);A[w*4]=$,A[w*4+1]=tt,A[w*4+2]=O,A[w*4+3]=ct,y[w*4]=p(D,F,90+q)*Math.PI*2,y[w*4+1]=.2+1.1*p(D,F,110+q)**2,y[w*4+2]=.005+.006*p(D,F,130+q)+(j>.993?.012:0),y[w*4+3]=j,w++}}o.instanceCount=w,c.needsUpdate=!0,u.needsUpdate=!0}function M(S,b,E,A,y,w){const R=h.uniforms;if(w){const P=(Date.UTC(2001,w.month,w.day)-Date.UTC(2001,0,1))/864e5;R.dull.value=P>200?We.smoothstep(P,280,320):1-We.smoothstep(P,70,110)}R.time.value=E,R.sunDir.value.copy(A.sunDir),R.sunColor.value.copy(A.sunColor),R.skyLight.value.copy(A.skyLight),y&&(R.windDir.value.copy(y.state.dir),R.windForce.value=Math.min(1,.15+y.state.U/8));const L=n.heightAt(S.position.x,S.position.z);if(d.visible=S.position.y-L<12,!d.visible)return;const B=Math.hypot(S.position.x-v,S.position.z-g);let k=Math.abs(b-m)%(Math.PI*2);k>Math.PI&&(k=Math.PI*2-k),(B>3||k>.35)&&_(S.position.x,S.position.z,b)}return{mesh:d,update:M}}const bs={length:4.6,mass:210,crew:150,sail:12,boom:2.9,ceHeight:2.3},Wv=1.2,Be=Math.PI/180,Wc=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},ju=bs.length,Al=n=>n<.4?-.17+.09*((.4-n)/.4)**2:-.17+.47*((n-.4)/.6)**2,Ki=n=>n<.45?.51+.05*((.45-n)/.45)**2:.51+.21*((n-.45)/.55)**2,so=n=>n<.5?.9-.28*((.5-n)/.5)**2:.9-.52*((n-.5)/.5)**2.2,$u=(n,t)=>(n-.5)*ju+.1*t*Wc(.9,1,n)-.07*t*(1-Wc(0,.1,n));function vr(n,t){const e=Al(n),i=Ki(n),s=so(n),r=.84*s,o=e+.06+.05*n,a=[0,e],l=[r*.85,e+(o-e)*.85],c=[s+(r-s)*.7,i+(o-i)*.7],u=[s,i],h=1-t,d=h*h*h*a[0]+3*h*h*t*l[0]+3*h*t*t*c[0]+t*t*t*u[0],f=h*h*h*a[1]+3*h*h*t*l[1]+3*h*t*t*c[1]+t*t*t*u[1];return[$u(n,t),f,d]}function Wi(n,t){let e=vr(n,0);if(t<=e[1])return 0;for(let i=1;i<=64;i++){const s=vr(n,i/64);if(s[1]>=t)return e[2]+(s[2]-e[2])*(t-e[1])/Math.max(1e-6,s[1]-e[1]);e=s}return e[2]}const Yn=n=>n/ju+.5;function Xv(){const i=[],s=[],r=[],o=[];for(let c=0;c<=48;c++){const u=c/48,h=Ki(u),d=[];for(let f=-18;f<=18;f++){const v=vr(u,Math.abs(f)/18),g=[v[0],v[1],Math.sign(f)*v[2]];d.push(g),i.push(...g),s.push(g[1],h-g[1])}o.push(d)}for(let c=0;c<48;c++)for(let u=0;u<36;u++){const h=c*37+u,d=(c+1)*37+u,f=h+1,v=d+1;r.push(h,d,f,d,v,f)}const a=new ye;a.setAttribute("position",new Yt(i,3)),a.setAttribute("aHull",new Yt(s,2)),a.setIndex(r),a.computeVertexNormals();const l=(c,u,h)=>{const d=[],f=[],v=Ki(u),g=c.reduce((_,M)=>_+M[0],0)/c.length,m=(Al(u)+v)/2,p=c.length;for(let _=0;_<p;_++){const M=c[_],S=c[(_+1)%p],b=h?[[g,m,0],S,M]:[[g,m,0],M,S];for(const E of b)d.push(...E),f.push(E[1],v-E[1])}const x=new ye;return x.setAttribute("position",new Yt(d,3)),x.setAttribute("aHull",new Yt(f,2)),x.computeVertexNormals(),x};return{g:a,stern:l(o[0],0,!1),bow:l(o[48],1,!0),ring:o}}function Zu(n,t,e,i){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);const r=new qf(s);return r.colorSpace=fn,r.anisotropy=4,i&&(r.wrapS=r.wrapT=Vn,r.repeat.set(...i)),r}let Qa=1234;const Ai=()=>(Qa=Qa*16807%2147483647)/2147483647;function Xc(n,t){return Zu(512,256,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let r=0;r<260;r++){const o=Ai()*s,a=.05+.12*Ai();e.strokeStyle=Ai()<.5?`rgba(40,15,5,${a})`:`rgba(255,210,160,${a*.6})`,e.lineWidth=.5+Ai()*1.8,e.beginPath(),e.moveTo(0,o);for(let l=0;l<=i;l+=32)e.lineTo(l,o+Math.sin(l*.02+r)*2.5*Ai());e.stroke()}if(t){e.fillStyle="rgba(20,8,2,.85)";for(let r=1;r<t;r++)e.fillRect(0,r*s/t-1.5,i,3)}},[1,1])}function ra({main:n,number:t,mirror:e,numberV:i,w:s=512,h:r=1024}){return Zu(s,r,o=>{o.fillStyle="#f2f0e9",o.fillRect(0,0,s,r);for(let l=0;l<2500;l++)o.fillStyle=`rgba(${Ai()<.5?"0,0,0":"255,255,255"},.035)`,o.fillRect(Ai()*s,Ai()*r,2,2);o.lineWidth=2;for(let l=.085;l<.97;l+=.085){const c=(1-l)*r;o.strokeStyle="rgba(120,115,105,.55)",o.beginPath(),o.moveTo(0,c+10),o.lineTo(s,c-6),o.stroke(),o.strokeStyle="rgba(150,145,135,.35)",o.beginPath(),o.moveTo(0,c+16),o.lineTo(s,c),o.stroke()}o.fillStyle="rgba(205,200,190,1)",o.fillRect(0,0,s*.025,r),o.fillStyle="rgba(175,170,160,1)",o.fillRect(s*.985,0,s*.015,r),o.fillStyle="rgba(205,200,190,1)",o.fillRect(0,r*.985,s,r*.015);const a=(l,c,u)=>{for(let h=3;h>=1;h--)o.fillStyle=`rgba(${215-h*8},${210-h*8},${198-h*8},.95)`,o.strokeStyle="rgba(130,125,115,.6)",o.beginPath(),o.ellipse(l,c,u*h/3,u*h/3*.5,0,0,Math.PI*2),o.fill(),o.stroke()};if(a(0,r,s*.13),a(s,r,s*.13),o.fillStyle="rgba(200,195,183,.95)",o.fillRect(0,0,s,r*.06),o.strokeStyle="rgba(130,125,115,.6)",o.strokeRect(0,0,s,r*.06),n)for(const l of[.2,.4,.6,.8]){const c=(1-l)*r;o.fillStyle="rgba(225,221,210,1)",o.fillRect(s*.74,c-9,s*.26,18),o.strokeStyle="rgba(110,105,95,.7)",o.strokeRect(s*.74,c-9,s*.26,18)}else for(const[l,c]of[[.3,"#c0392b"],[.5,"#1e8449"],[.7,"#c0392b"]])o.strokeStyle=c,o.lineWidth=4,o.beginPath(),o.moveTo(s*.14,(1-l)*r),o.lineTo(s*.24,(1-l)*r+6),o.stroke();t&&(o.save(),o.translate(s*.5,(1-i)*r),o.scale(e?-1:1,.5),o.fillStyle="#1b2d66",o.font=`bold ${s*.26}px Arial, Helvetica, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(t,0,0),o.restore())})}function oa(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        { float bl = max(0., -dot(normal, directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * bl * ${t.toFixed(2)}; }
      #endif`)},n}function qc(n,t){const{nu:e,nv:i}=t,s=new ye,r=new Float32Array((e+1)*(i+1)*3),o=new Float32Array((e+1)*(i+1)*2),a=[];let l=0;for(let u=0;u<=i;u++)for(let h=0;h<=e;h++)o[l++]=h/e,o[l++]=u/i;for(let u=0;u<i;u++)for(let h=0;h<e;h++){const d=u*(e+1)+h,f=d+1,v=d+e+1,g=v+1;a.push(d,f,g,d,g,v)}s.setAttribute("position",new He(r,3)),s.setAttribute("uv",new He(o,2)),s.setIndex(a);const c=new Ne;for(const u of n)c.add(new Kt(s,u));return c.userData={...t,geo:s},c}function Yc(n,t,e,i,s,r,o){const{nu:a,nv:l,luff:c,chord:u,elev:h,geo:d}=n.userData,f=d.attributes.position.array,v=Math.cos(h),g=Math.sin(h);let m=0;for(let p=0;p<=l;p++){const x=p/l,_=u(x),M=i*Be*Math.pow(x,1.2),S=Math.cos(M),b=Math.sin(M),E=e*(1+.25*Math.sin(Math.PI*x))*(1-.35*x);for(let A=0;A<=a;A++){const y=A/a,w=y*_,R=E*_*Math.sin(Math.PI*Math.pow(y,.85)),L=s*.07*_*Math.sin(y*11-o*24+x*6)*Math.sin(Math.PI*y)+r*.012*Math.sin(o*31+x*13)*y**4,B=R+L;f[m++]=-v*S*w+b*B,f[m++]=x*c+g*w,f[m++]=t*(v*b*w+S*B)}}d.attributes.position.needsUpdate=!0,d.computeVertexNormals()}function qv(n){const t=Math.max(0,n)*Be,e=n<=0?0:1.45*Math.sin(2*t)*(n<22?1:.8+.2*Math.cos(Math.min(1,(n-22)/40)*Math.PI)),i=.12+1.25*Math.sin(t)**2;return{CL:e,CD:i}}const Yv=`
  varying vec2 vLocal, vWorldXZ;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vLocal = position.xz;
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorldXZ = w.xz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }`,jv=`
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
  }`;function $v(n,t){const e=new Ne,i=new Ne;e.add(i),Qa=1234;const s=new _s({color:16777215,roughness:.32,clearcoat:1,clearcoatRoughness:.12});s.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aHull;
varying vec2 vHull;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHull = aHull;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vHull;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 navy = vec3(.025, .05, .14);
        float aa = fwidth(vHull.x) + fwidth(vHull.y);
        float band = smoothstep(.105 + aa, .105 - aa, vHull.y);
        float boot = smoothstep(.025 + aa, .025 - aa, abs(vHull.x - .055));
        vec3 hc = mix(vec3(.93, .93, .91), navy, max(band, boot));
        hc = mix(hc, vec3(.62, .66, .62), smoothstep(.03, .0, vHull.x));
        diffuseColor.rgb = hc;`)};const r=new sn({color:15197663,roughness:.7,side:on}),o=new sn({color:15658214,roughness:.75,side:Le}),a=new _s({map:Xc("#6e3417"),roughness:.38,clearcoat:.8,clearcoatRoughness:.2}),l=Xc("#a06a3a",6);l.wrapS=l.wrapT=Vn,l.repeat.set(3,1);const c=new _s({map:l,roughness:.5,clearcoat:.5,clearcoatRoughness:.3,side:Le}),u=new sn({color:13620442,roughness:.32,metalness:.25}),h=new sn({color:1776671,roughness:.55}),d=new sn({color:9080984,roughness:.3,metalness:.4}),f=new sn({color:15328210,roughness:.9}),v=new sn({color:2772890,roughness:.85}),g=(K,at,rt,At)=>(Array.isArray(at)?K.position.set(...at):K.position.set(at,rt,At),K),{g:m,stern:p,bow:x,ring:_}=Xv();for(const K of[m,p,x])i.add(new Kt(K,s),new Kt(K,r));const M=new Zn(1,1,1,6,1);M.translate(0,.5,0);const S=new X(0,1,0),b=new X,E=new X,A=new X;function y(K,at,rt,At){b.set(...at),E.set(...rt),A.subVectors(E,b);const Ct=A.length();return K.position.copy(b),K.quaternion.setFromUnitVectors(S,A.normalize()),K.scale.set(At,Ct,At),K}const w=(K,at,rt,At,Ct=i)=>{const Lt=y(new Kt(M,At),K,at,rt);return Ct.add(Lt),Lt};for(const K of[-1,1]){const at=_.map(rt=>{const At=rt[K<0?0:rt.length-1];return new X(At[0],At[1]+.012,At[2]+K*.012)});i.add(new Kt(new vo(new go(at),60,.024,7),a))}for(const K of[_[0],_[_.length-1]]){const at=K[0],rt=K[K.length-1];w([at[0],at[1]+.012,at[2]-.012],[rt[0],rt[1]+.012,rt[2]+.012],.022,a)}const R=.1;{const at=[],rt=[],At=[];for(let ae=0;ae<=30;ae++){const oe=-2.28+4*ae/30,ne=Math.max(.05,Wi(Yn(oe),R)-.004);if(at.push(oe,R,-ne,oe,R,ne),rt.push(oe/1.2,0,oe/1.2,1),ae<30){const le=ae*2;At.push(le,le+1,le+2,le+1,le+3,le+2)}}const yt=new ye;yt.setAttribute("position",new Yt(at,3)),yt.setAttribute("uv",new Yt(rt,2)),yt.setIndex(At),yt.computeVertexNormals(),i.add(new Kt(yt,c))}const L=.4;for(const K of[-1,1]){const rt=[],At=[],Ct=[],Lt=[];for(let le=0;le<=20;le++){const me=-2.25+2.6*le/20,Ue=Yn(me),Ce=Wi(Ue,L)-.01,N=Ce-.3;if(rt.push(me,L,K*N,me,R,K*(N+.02)),Ct.push(me,L+.012,K*N,me,L+.012,K*Ce),le<20){const V=le*2;K>0?At.push(V,V+2,V+1,V+1,V+2,V+3):At.push(V,V+1,V+2,V+1,V+3,V+2),Lt.push(V,V+2,V+1,V+1,V+2,V+3)}}const oe=new ye;oe.setAttribute("position",new Yt(rt,3)),oe.setIndex(At),oe.computeVertexNormals(),i.add(new Kt(oe,o));const ne=new ye;ne.setAttribute("position",new Yt(Ct,3)),ne.setAttribute("uv",new Yt(Ct.flatMap((le,me)=>me%3===0?[le/1.5,me/3%2]:[]),2)),ne.setIndex(Lt),ne.computeVertexNormals(),i.add(new Kt(ne,new _s({map:a.map,roughness:.4,clearcoat:.7,side:Le})))}{const at=Wi(Yn(-2.12),L)-.01,rt=new Kt(new nn(.28,L-R,2*at),o);rt.position.set(-2.12,(L+R)/2,0),i.add(rt)}const B=.95;{const K=Wi(Yn(B),.44)-.005,at=new Kt(new nn(.24,.035,2*K),a);at.position.set(B,.44,0),i.add(at);const rt=new Kt(new nn(.85,.36-R,.07),a);rt.position.set(.35,(R+.36)/2,0),i.add(rt);const At=new Kt(new nn(.9,.02,.11),a);At.position.set(.35,.37,0),i.add(At);const Ct=new fr([[0,0],[.68,0],[.62,-.85],[.35,-1],[.08,-.9]].map(ae=>new wt(...ae))),Lt=new co(Ct,{depth:.02,bevelEnabled:!1});Lt.translate(0,0,-.01);const yt=new Kt(Lt,new _s({color:16053231,roughness:.3,clearcoat:.8}));yt.position.set(.02,Al(Yn(.35))+.02,0),i.add(yt)}{const K=Yn(1.72),at=10,rt=10,At=[],Ct=[];for(let oe=0;oe<=at;oe++){const ne=K+(1-K)*oe/at,le=Ki(ne),me=so(ne);for(let Ue=0;Ue<=rt;Ue++){const Ce=(Ue/rt*2-1)*me;At.push($u(ne,1),le+.006+.04*(1-(Ce/me)**2),Ce)}}for(let oe=0;oe<at;oe++)for(let ne=0;ne<rt;ne++){const le=oe*(rt+1)+ne,me=le+rt+1;Ct.push(le,le+1,me,le+1,me+1,me)}const Lt=new ye;Lt.setAttribute("position",new Yt(At,3)),Lt.setIndex(Ct),Lt.computeVertexNormals(),i.add(new Kt(Lt,o));const yt=Ki(K),ae=so(K);for(const oe of[-1,1]){const ne=new Kt(new nn(Math.hypot(.22,ae*.75),.07,.018),a);ne.position.set(1.72+.11,yt+.07,oe*ae*.375),ne.rotation.y=-oe*Math.atan2(.22,ae*.75),i.add(ne)}}const P=[vr(1,1)[0]-.02,Ki(1)+.05,0];i.add(g(new Kt(new nn(.08,.04,.05),d),...P));const I=K=>{const at=Yn(B-.12);return[B-.12,Ki(at)+.03,K*(so(at)+.005)]},D=1.42,F=6.55,Y=new Zn(.028,.045,F-R,12);Y.translate(0,(F-R)/2+R,0);const et=new Kt(Y,u);et.position.x=B,et.scale.z=.8,i.add(et);const lt=[B,5.35,0],ft=3.55;for(const K of[-1,1]){const at=[B-.1,ft,K*.42];w([B,ft,0],at,.012,u),w(lt,at,.0035,d),w(at,I(K),.0035,d),i.add(g(new Kt(new nn(.03,.08,.012),d),...I(K)))}w(P,[B,5,0],.0035,d),w([B+.04,.55,.02],[B+.04,F-.05,.02],.003,f);const St=new Ne;St.position.set(B,F+.02,0),St.add(g(new Kt(new nn(.32,.004,.004),h),.08,0,0));const Mt=new Kt(new nn(.07,.05,.003),new sn({color:13643818,roughness:.6}));Mt.position.set(.22,.02,0),St.add(Mt),i.add(St);const it=new Ne;it.position.set(B-.04,D,0),i.add(it);const O=bs.boom,q=new Zn(.032,.032,O,10);q.rotateZ(Math.PI/2),q.translate(-O/2,0,0);const $=new Kt(q,u);$.scale.z=.75,it.add($),it.add(g(new Kt(new nn(.08,.06,.05),h),-.02,0,0));const tt=new Us(.028,8,6),j=new Kt(tt,h);j.position.set(-O+.12,-.06,0),it.add(j);const ct=oa(new sn({map:ra({main:!0,number:"F 1953",numberV:.6}),roughness:.8,side:gi}),.45),vt=oa(new sn({map:ra({main:!0,number:"F 1953",mirror:!0,numberV:.5}),roughness:.8,side:on}),.45),T=O*.98,H=qc([ct,vt],{nu:14,nv:26,luff:5.08,elev:0,chord:K=>T*(1-K)+.13*K+.46*Math.sin(Math.PI*Math.pow(K,.9))*(1-.55*K)});H.position.set(-.03,.05,0),it.add(H);const W=[P[0]-.06,P[1]+.04,0],G=[B+.03,4.95,0],J=new Ne;J.position.set(...W);const ht=Math.atan2(W[0]-G[0],G[1]-W[1]);J.rotation.z=ht,i.add(J);const ut=Math.hypot(W[0]-G[0],G[1]-W[1])*.98,pt=oa(new sn({map:ra({main:!1,w:256}),roughness:.8,side:Le}),.45),Et=qc([pt],{nu:10,nv:20,luff:ut,elev:ht+8*Be,chord:K=>1.3*(1-K)+.04*K});J.add(Et);const Rt=[-2.18,L+.04,0];i.add(g(new Kt(tt,h),...Rt)),w([-2.18,L+.02,-.5],[-2.18,L+.02,.5],.008,d);const U=[0,1].map(()=>{const K=new Kt(M,f);return i.add(K),K}),C=new Kt(M,h);i.add(C);const Z=new Kt(M,v);i.add(Z);const ot=new Kt(M,v);i.add(ot);const mt=new Ne,dt=vr(0,1);mt.position.set(dt[0]-.06,0,0),i.add(mt);{const K=new fr([[0,.62],[0,-.62],[-.05,-.74],[-.2,-.78],[-.31,-.66],[-.32,-.25],[-.2,.12],[-.14,.3],[-.12,.62]].map(Ct=>new wt(...Ct))),at=new co(K,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:4});at.translate(0,0,-.011);const rt=new _s({color:16053231,roughness:.3,clearcoat:.8});mt.add(new Kt(at,rt));const At=new Kt(new nn(.16,.34,.075),a);At.position.set(-.04,.5,0),mt.add(At)}const Ot=new Zn(.017,.026,1.12,8);Ot.rotateZ(-Math.PI/2),Ot.translate(.56,0,0);const bt=new Kt(Ot,a);bt.position.set(-.02,.6,0),bt.rotation.z=.07,mt.add(bt);const Bt=new Kt(M,h);i.add(Bt);const Vt=new Kt(new Us(.018,8,6),h);i.add(Vt);const gt=[];for(let K=0;K<=24;K++){const at=-2.4+4.8*K/24,rt=Yn(at);gt.push(rt<0||rt>1?0:Wi(rt,0))}const Ut=new Fe({uniforms:{speed:{value:0},wl:{value:gt},light:{value:new Nt(1,1,1)}},vertexShader:Yv,fragmentShader:jv,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Zt=new Ni(24,18,1,1);Zt.rotateX(-Math.PI/2),Zt.translate(-9,0,0);const qt=new Kt(Zt,Ut);qt.renderOrder=2,qt.frustumCulled=!1,e.add(qt);let Ft=null,ie=null;const z={x:-560,z:-300,heading:120,u:0,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:!0,boomAngle:0,side:1,jibAngle:0,awa:0,twa:0,aws:0,tws:0,alpha:0,drive:0,luff:0,gust:1},Pt=(K,at)=>-n.heightAt(K,at);e.visible=!1;function zt(K,at,rt){e.visible=!0;for(let At=0;At<400;At+=4)for(let Ct=0;Ct<360;Ct+=15){const Lt=K+At*Math.sin(Ct*Be),yt=at-At*Math.cos(Ct*Be);if(Pt(Lt,yt)>.8){Object.assign(z,{x:Lt,z:yt,heading:rt,u:0,v:0,r:0});return}}}zt(z.x,z.z,z.heading),e.visible=!1;const Gt=new wt,Tt=new wt,xt=new wt,Dt=new wt,re=new X,ge=new _e;let fe=0;function ln(K,at){fe+=K;const rt=!at;at||={rudder:0,sheet:0};const At=z.heading*Be;Gt.set(Math.sin(At),-Math.cos(At)),Tt.set(Math.cos(At),Math.sin(At));const Ct=t.state,Lt=1+Ct.gustiness*.25*(Math.sin(fe*.19+1.3)*.6+Math.sin(fe*.071+.4)*.4+Math.sin(fe*.43)*.2);z.gust=Lt,xt.copy(Ct.dir).multiplyScalar(Ct.U*Lt),z.tws=Ct.U*Lt;const yt=Gt.x*z.u+Tt.x*z.v,ae=Gt.y*z.u+Tt.y*z.v;Dt.set(xt.x-yt,xt.y-ae),z.aws=Dt.length();const oe=-Dt.x,ne=-Dt.y;z.awa=Math.atan2(oe*Tt.x+ne*Tt.y,oe*Gt.x+ne*Gt.y)/Be,z.twa=Math.atan2(-xt.x*Tt.x-xt.y*Tt.y,-xt.x*Gt.x-xt.y*Gt.y)/Be;const le=z.awa>=0?-1:1;le!==z.side&&Math.abs(z.awa)>4&&Math.abs(z.awa)<176&&(z.side=le),Math.abs(z.awa)>=176&&Math.random()<K*.4&&(z.side=le);const me=Math.abs(z.awa);at.sheet&&(z.auto=!1,z.sheet=We.clamp(z.sheet+at.sheet*K*.35,0,1));const Ue=rt?88:z.auto?We.clamp(me-17,4,85):4+z.sheet*81,Ce=Math.min(me,88),N=Math.min(Ue,Ce);z.boomAngle+=(N-z.boomAngle)*Math.min(1,K*2.5),z.alpha=me-z.boomAngle,z.luff=We.clamp(1-z.alpha/6,0,1);const{CL:V,CD:Q}=qv(z.alpha),st=Math.cos(z.heel)**2,nt=.5*Wv*z.aws*z.aws*bs.sail*st,_t=Dt.clone().normalize(),It=z.boomAngle*Be,Wt=new wt(-Gt.x*Math.cos(It)+Tt.x*z.side*Math.sin(It),-Gt.y*Math.cos(It)+Tt.y*z.side*Math.sin(It)),kt=new wt(-Wt.y,Wt.x);kt.dot(_t)<0&&kt.negate();const $t=new wt(-_t.y,_t.x);$t.dot(kt)<0&&$t.negate();const te=nt*(V*$t.x+Q*_t.x),Jt=nt*(V*$t.y+Q*_t.y),de=rt?0:te*Gt.x+Jt*Gt.y,Me=rt?0:te*Tt.x+Jt*Tt.y;z.drive=de;const Te=bs.mass+bs.crew,ve=z.u,ee=Math.sign(ve)*(28*ve*ve+6*Math.abs(ve)+260*Math.max(0,Math.abs(ve)-2.6*.85)**2),Ae=z.v*(260+520*Math.min(Math.abs(ve),3))+120*z.v*Math.abs(z.v);z.u+=(de-ee)/(Te*1.1)*K,z.v+=(Me-Ae)/(Te*1.6)*K;const pe=We.clamp(Me*bs.ceHeight/3400,-.55,.55);z.heel+=(pe-z.heel)*Math.min(1,K*1.5),z.rudder+=(We.clamp(at.rudder,-1,1)-z.rudder)*Math.min(1,K*4);const cn=z.rudder*32*Be,ni=Math.abs(z.u)+.15,pn=Math.sign(z.awa)*Math.abs(z.heel)*.06*Math.min(1,Math.abs(z.u)),Fi=Math.abs(z.awa)<30?-Math.sign(z.awa)*(30-Math.abs(z.awa))/30*.12:0,Re=Math.sign(z.u||1)*ni*Math.tan(cn)/1.9+pn*ni+(rt?0:Fi);z.r+=(Re-z.r)*Math.min(1,K*2.2),z.heading=(z.heading+z.r/Be*K+360)%360;const Ze=z.heading*Be,en=Math.sin(Ze),ze=-Math.cos(Ze);let Ke=z.x+(en*z.u+Math.cos(Ze)*z.v)*K,zi=z.z+(ze*z.u+Math.sin(Ze)*z.v)*K;Pt(Ke+en*2.3*Math.sign(z.u||1),zi+ze*2.3*Math.sign(z.u||1))<.35&&(Ke=z.x,zi=z.z,z.u*=-.15,z.v*=.3),z.x=Ke,z.z=zi;const ii=t.heightAt(z.x,z.z),nh=t.heightAt(z.x+en*1.8,z.z+ze*1.8)-t.heightAt(z.x-en*1.8,z.z-ze*1.8);z.y+=(ii-z.y)*Math.min(1,K*3),z.pitch+=(Math.atan2(nh,3.6)-z.pitch)*Math.min(1,K*2.5),e.position.set(z.x,z.y,z.z),e.rotation.order="YXZ",e.rotation.set(0,Math.PI/2-Ze,0),i.rotation.set(z.heel,0,z.pitch),it.rotation.y=z.side*z.boomAngle*Be;const ih=Math.max(7,z.boomAngle*.78);Et.rotation.y=z.side*ih*Be;const Rl=z.luff,Cl=Math.min(1,z.aws/4)*(1-z.luff),Pl=5+12*z.boomAngle/85;Yc(H,z.side,z.luff>.9?.025:.1,Pl,Rl,Cl,fe),Yc(Et,z.side,z.luff>.9?.025:.11,Pl*.8,Rl,Cl,fe+.3),mt.rotation.y=cn,St.rotation.y=Math.PI-z.awa*Be,i.updateMatrixWorld(!0),ge.copy(i.matrixWorld).invert();const Mr=(si,rh,oh,ah)=>re.set(rh,oh,ah).applyMatrix4(si.matrixWorld).applyMatrix4(ge).toArray(),Dl=Mr(it,-O+.12,-.08,0);y(U[0],Dl,[Rt[0],Rt[1]+.02,-.015],.006),y(U[1],Dl,[Rt[0],Rt[1]+.02,.015],.006),y(C,Mr(it,-.62,-.03,0),[B+.02,.55,0],.007);const Mo=Et.userData.geo.attributes.position.array,yo=Et.userData.nu,Ll=Mr(Et,Mo[yo*3],Mo[yo*3+1],Mo[yo*3+2]),sh=[.05,L+.03,z.side*(Wi(Yn(.05),L)-.08)];y(Z,Ll,sh,.005);const Il=[.05,L+.03,-z.side*(Wi(Yn(.05),L)-.08)];y(ot,Ll,[Il[0]-.3,R+.02,Il[2]*.7],.005);const So=Mr(bt,1.1,0,0),Ul=[So[0]-.15,So[1]+.32,-z.side*.62];if(y(Bt,So,Ul,.007),Vt.position.set(...Ul),Ut.uniforms.speed.value=Math.hypot(z.u,z.v),qt.position.y=-z.y+.012,!Ft&&e.parent&&e.parent.traverse(si=>{si.isDirectionalLight&&(Ft=si),si.isHemisphereLight&&(ie=si)}),Ft){const si=Ut.uniforms.light.value;si.copy(Ft.color).multiplyScalar(Ft.intensity*.22),ie&&si.add(Ie.copy(ie.color).multiplyScalar(ie.intensity*.5))}}const Ie=new Nt,xi=new X;function Fn(K,at,rt){if(e.updateMatrixWorld(!0),rt){const Ct=(z.heading+at.heading)*Be;K.position.set(z.x-Math.sin(Ct)*11,z.y+3.4,z.z+Math.cos(Ct)*11),K.rotation.set(0,0,0,"YXZ"),K.rotation.y=-Ct,K.rotation.x=(at.pitch-9)*Be;return}const At=-z.side;xi.set(-1.5,1.12,At*.72),i.localToWorld(xi),K.position.copy(xi),K.rotation.set(0,0,0,"YXZ"),K.rotation.y=-(z.heading+at.heading)*Be,K.rotation.x=(at.pitch+z.pitch/Be*.6)*Be,K.rotation.z=-z.heel*.8}return{group:e,update:ln,eye:Fn,launch:zt,state:z}}function Zv(){return{group:new Ne,update(){}}}const Ku={lat:47.635,lon:6.1173},Ve=Math.PI/180;function jc(n,t){const e=new Date(Date.UTC(n,t+1,0));return e.getUTCDate()-e.getUTCDay()}function Ju(n,t,e,i){const s=jc(n,2),r=jc(n,9);return t>2&&t<9||t===2&&(e>s||e===s&&i>=2)||t===9&&(e<r||e===r&&i<3)?2:1}function Qu(n,t,e,i,{lat:s,lon:r}=Ku){const o=i-Ju(n,t,e,i),l=(Date.UTC(n,t,e)/864e5+24405875e-1+o/24-2451545)/36525,c=(280.46646+l*(36000.76983+l*3032e-7))%360,u=357.52911+l*(35999.05029-1537e-7*l),h=.016708634-l*(42037e-9+1267e-10*l),d=Math.sin(u*Ve)*(1.914602-l*(.004817+14e-6*l))+Math.sin(2*u*Ve)*(.019993-101e-6*l)+Math.sin(3*u*Ve)*289e-6,f=c+d-.00569-.00478*Math.sin((125.04-1934.136*l)*Ve),v=23+(26+(21.448-l*(46.815+l*(59e-5-l*.001813)))/60)/60+.00256*Math.cos((125.04-1934.136*l)*Ve),g=Math.asin(Math.sin(v*Ve)*Math.sin(f*Ve)),m=Math.tan(v*Ve/2)**2,p=4/Ve*(m*Math.sin(2*c*Ve)-2*h*Math.sin(u*Ve)+4*h*m*Math.sin(u*Ve)*Math.cos(2*c*Ve)-.5*m*m*Math.sin(4*c*Ve)-1.25*h*h*Math.sin(2*u*Ve)),_=((o*60+p+4*r)/4-180)*Ve,M=s*Ve,S=Math.sin(M)*Math.sin(g)+Math.cos(M)*Math.cos(g)*Math.cos(_),b=Math.asin(Math.max(-1,Math.min(1,S))),E=Math.atan2(Math.sin(_),Math.cos(_)*Math.sin(M)-Math.tan(g)*Math.cos(M))+Math.PI,A=Math.cos(b);return{elevation:b/Ve,azimuth:E/Ve,direction:{x:A*Math.sin(E),y:Math.sin(b),z:-A*Math.cos(E)}}}function Kv(n,t,e){const i=r=>Qu(n,t,e,r).elevation+.833,s=(r,o)=>{for(let a=0;a<40;a++){const l=(r+o)/2;i(r)<0==i(l)<0?r=l:o=l}return(r+o)/2};return{sunrise:s(2,13),sunset:s(13,23.5)}}const Xt=Math.PI/180,Rn=n=>(n%360+360)%360;function Jv(n,t,e,i,{lat:s,lon:r}=Ku){const o=i-Ju(n,t,e,i),a=Date.UTC(n,t,e)/864e5-Date.UTC(1999,11,31)/864e5+o/24,l=Rn(125.1228-.0529538083*a),c=5.1454,u=Rn(318.0634+.1643573223*a),h=60.2666,d=.0549,f=Rn(115.3654+13.0649929509*a),v=Rn(282.9404+470935e-10*a),g=Rn(356.047+.9856002585*a);let m=f+d/Xt*Math.sin(f*Xt)*(1+d*Math.cos(f*Xt));for(let T=0;T<5;T++)m=m-(m-d/Xt*Math.sin(m*Xt)-f)/(1-d*Math.cos(m*Xt));const p=h*(Math.cos(m*Xt)-d),x=h*Math.sqrt(1-d*d)*Math.sin(m*Xt),_=Math.atan2(x,p)/Xt,M=Math.hypot(p,x),S=M*(Math.cos(l*Xt)*Math.cos((_+u)*Xt)-Math.sin(l*Xt)*Math.sin((_+u)*Xt)*Math.cos(c*Xt)),b=M*(Math.sin(l*Xt)*Math.cos((_+u)*Xt)+Math.cos(l*Xt)*Math.sin((_+u)*Xt)*Math.cos(c*Xt)),E=M*Math.sin((_+u)*Xt)*Math.sin(c*Xt);let A=Math.atan2(b,S)/Xt,y=Math.atan2(E,Math.hypot(S,b))/Xt;const w=Rn(g+v),R=Rn(f+u+l),L=Rn(R-w),B=Rn(R-l);A+=-1.274*Math.sin((f-2*L)*Xt)+.658*Math.sin(2*L*Xt)-.186*Math.sin(g*Xt)-.059*Math.sin((2*f-2*L)*Xt)-.057*Math.sin((f-2*L+g)*Xt)+.053*Math.sin((f+2*L)*Xt)+.046*Math.sin((2*L-g)*Xt)+.041*Math.sin((f-g)*Xt)-.035*Math.sin(L*Xt),y+=-.173*Math.sin((B-2*L)*Xt)-.055*Math.sin((f-B-2*L)*Xt)-.046*Math.sin((f+B-2*L)*Xt);const k=23.4393-3563e-10*a,P=Math.cos(A*Xt)*Math.cos(y*Xt),I=Math.sin(A*Xt)*Math.cos(y*Xt)*Math.cos(k*Xt)-Math.sin(y*Xt)*Math.sin(k*Xt),D=Math.sin(A*Xt)*Math.cos(y*Xt)*Math.sin(k*Xt)+Math.sin(y*Xt)*Math.cos(k*Xt),F=Math.atan2(I,P)/Xt,Y=Math.atan2(D,Math.hypot(P,I))/Xt,lt=Rn(w+180)/15+o+r/15,ft=Rn(lt*15-F),St=Math.cos(ft*Xt)*Math.cos(Y*Xt),Mt=Math.sin(ft*Xt)*Math.cos(Y*Xt),it=Math.sin(Y*Xt),O=St*Math.sin(s*Xt)-it*Math.cos(s*Xt),q=St*Math.cos(s*Xt)+it*Math.sin(s*Xt);let $=Math.asin(q)/Xt;$-=Math.asin(1/M)/Xt*Math.cos($*Xt);const tt=Rn(Math.atan2(Mt,O)/Xt+180),j=Math.acos(Math.cos((A-w)*Xt)*Math.cos(y*Xt))/Xt,ct=(1-Math.cos(j*Xt))/2,vt=Math.cos($*Xt);return{elevation:$,azimuth:tt,phase:ct,direction:{x:vt*Math.sin(tt*Xt),y:Math.sin($*Xt),z:-vt*Math.cos(tt*Xt)}}}const Qv=`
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
`,t1=`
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
`,e1=`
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
`;async function n1(n,{low:t}){const e=new Ne;e.name="nuit";const i=await(await fetch(n.url("buildings.json"))).json(),s=Array.isArray(i)?i:i.buildings||[];let r=4242;const o=()=>(r=r*16807%2147483647)/2147483647,a=[],l=[];let c=null;for(const v of s){const g=v.r||[];if(!g.length)continue;const m=g.reduce((_,M)=>_+M[0],0)/g.length,p=g.reduce((_,M)=>_+M[1],0)/g.length;v.u==="Religieux"&&Math.hypot(m-2657,p-525)<30&&(c={x:m,z:p,h:v.h||12});const x=o()<.55?1+(o()<.2?1:0):0;for(let _=0;_<x;_++){const M=g[Math.floor(o()*g.length)],S=m+(M[0]-m)*(.8+.5*o()),b=p+(M[1]-p)*(.8+.5*o());a.push(S,n.heightAt(S,b)+3+5*o(),b),l.push(o()<.7?0:1,.9+.9*o(),o(),0)}}const u=new ye;u.setAttribute("position",new Yt(a,3)),u.setAttribute("lamp",new Yt(l,4));const h={night:{value:0},pixelRatio:{value:Math.min(devicePixelRatio,2)}},d=new Xf(u,new Fe({uniforms:h,vertexShader:Qv,fragmentShader:t1,transparent:!0,depthWrite:!1,blending:ro}));if(d.frustumCulled=!1,e.add(d),c){const v=c.h*2.4,g=new Ni(c.h*1.1,v),m=new Fe({uniforms:h,transparent:!0,depthWrite:!1,blending:ro,vertexShader:`varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:e1}),p=new Kt(g,m);p.position.set(c.x,n.heightAt(c.x,c.z)+v/2-1,c.z),p.onBeforeRender=(x,_,M)=>{p.rotation.y=Math.atan2(M.position.x-p.position.x,M.position.z-p.position.z)},e.add(p)}function f(v){h.night.value=v,e.visible=v>.01}return{group:e,update:f}}function tl(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Cn=Math.PI*2,i1=n=>new Nt(n);class Nn{constructor(t=1){this.pos=[],this.nrm=[],this.col=[],this.flap=[],this.r=tl(t)}add(t,e,{mottle:i=.08,flap:s=null}={}){t.attributes.normal||t.computeVertexNormals();const r=t.index?t.toNonIndexed():t,o=r.attributes.position,a=r.attributes.normal,l=e instanceof Nt?e:i1(e);for(let c=0;c<o.count;c++){this.pos.push(o.getX(c),o.getY(c),o.getZ(c)),this.nrm.push(a.getX(c),a.getY(c),a.getZ(c));const u=1+(this.r()-.5)*2*i;this.col.push(l.r*u,l.g*u,l.b*u),this.flap.push(s?s(o.getX(c),o.getY(c),o.getZ(c)):0)}return this}ell(t,e,i,s,r,o,a,l={}){const c=new Us(1,l.seg||10,l.seg2||7).scale(t,e,i);return l.rz&&c.rotateZ(l.rz),l.ry&&c.rotateY(l.ry),c.translate(s,r,o),this.add(c,a,l)}cyl(t,e,i,s,r,o={}){const a=new X(...t),l=new X(...e),c=l.clone().sub(a),u=c.length(),h=new Zn(s,i,u,o.seg||6,1,!1).translate(0,u/2,0);return h.applyQuaternion(new Ii().setFromUnitVectors(new X(0,1,0),c.normalize())),h.translate(a.x,a.y,a.z),this.add(h,r,o)}tube(t,e,i,s={}){const r=new go(t.map(a=>new X(...a))),o=new vo(r,s.n||10,e,s.seg||6);if(s.taper){const a=o.attributes.position,l=(s.seg||6)+1;for(let c=0;c<a.count;c++){const u=Math.floor(c/l)/(s.n||10),h=r.getPointAt(Math.min(1,u)),d=s.taper(u);a.setXYZ(c,h.x+(a.getX(c)-h.x)*d,h.y+(a.getY(c)-h.y)*d,h.z+(a.getZ(c)-h.z)*d)}}return this.add(o,i,s)}wing(t,e,i,s={}){const r=Math.max(...t.map(o=>o[1]));for(const o of[1,-1]){const a=[],l=t.reduce((u,h)=>[u[0]+h[0]/t.length,u[1]+h[1]/t.length],[0,0]);for(let u=0;u<t.length;u++){const h=t[u],d=t[(u+1)%t.length];a.push(l[0],e,l[1]*o,h[0],e+(s.droop||0)*h[1]/r,h[1]*o,d[0],e+(s.droop||0)*d[1]/r,d[1]*o)}const c=new ye;c.setAttribute("position",new Yt(a,3)),this.add(c,i,{mottle:s.mottle??.05,flap:(u,h,d)=>Math.min(1,Math.abs(d)/r)*(s.flapScale??1)})}return this}geometry(){const t=new ye;return t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("color",new Yt(this.col,3)),t.setAttribute("aFlap",new Yt(this.flap,1)),t.setAttribute("normal",new Yt(this.nrm,3)),t}}function s1(n){const t=new sn({vertexColors:!0,roughness:.85,metalness:0,side:Le});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlap;
attribute vec4 iAnim;
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        if (aFlap > 0.) {
          float a = iAnim.w + iAnim.y * sin(time * iAnim.x + iAnim.z) * (.75 + .25 * aFlap)
                  + .35 * iAnim.y * aFlap * sin(time * iAnim.x + iAnim.z - .9);
          float az = abs(transformed.z);
          transformed.y += az * sin(a);
          transformed.z *= cos(a);
        }`)},t}const ke={swanWhite:"#f2f0ea",black:"#111214",heronGrey:"#9aa1aa",heronDark:"#2b2d33",bill:"#d9b23a",leg:"#8a7a4a"};function r1(){const n=new Nn(3);return n.ell(.62,.27,.3,0,.16,0,ke.swanWhite,{mottle:.03,seg:14,seg2:9}),n.ell(.42,.16,.22,-.12,.33,0,"#ffffff",{mottle:.03,rz:.12}),n.ell(.18,.1,.12,-.62,.3,0,ke.swanWhite,{rz:.6,mottle:.03}),n.tube([[.48,.25,0],[.62,.5,0],[.56,.78,0],[.6,.98,0],[.7,1.02,0]],.055,ke.swanWhite,{mottle:.02,n:14,taper:t=>1.3-.5*t}),n.ell(.1,.065,.06,.73,1.02,0,ke.swanWhite,{mottle:.02}),n.cyl([.8,1,0],[.93,.96,0],.03,.015,"#d0521c",{mottle:.02}),n.ell(.035,.03,.025,.8,1.03,0,ke.black),n.ell(.02,.018,.03,.77,1.04,0,ke.black),n.geometry()}function $c(n){const t=new Nn(n?5:6),e=n?"#a9a49b":"#7a5a3a",i=n?"#6e6a62":"#5e4228";return t.ell(.27,.11,.14,0,.06,0,e,{mottle:n?.05:.2}),t.ell(.2,.06,.11,-.05,.13,0,i,{mottle:n?.05:.2}),n?(t.ell(.1,.08,.09,.2,.09,0,"#5a2c16",{mottle:.05}),t.ell(.07,.05,.07,-.25,.12,0,ke.black,{rz:.4}),t.ell(.04,.03,.06,-.12,.13,0,"#2a3a8a",{mottle:.02})):(t.ell(.07,.05,.07,-.25,.1,0,"#6a4a2a",{rz:.4,mottle:.2}),t.ell(.04,.03,.06,-.12,.13,0,"#2a3a8a",{mottle:.02})),t.cyl([.2,.12,0],[.24,.24,0],.04,.035,n?"#0f4a2a":"#7a5a3a",{mottle:n?.05:.2}),n&&t.cyl([.205,.14,0],[.21,.16,0],.043,.043,"#ffffff",{mottle:0}),t.ell(.065,.05,.048,.26,.27,0,n?"#0d4a2c":"#8a6a46",{mottle:n?.08:.15}),t.cyl([.31,.27,0],[.38,.25,0],.018,.012,n?"#d8c23a":"#c07a30",{mottle:.02}),t.geometry()}function o1(){const n=new Nn(7);return n.ell(.14,.075,.075,0,.05,0,"#24262e",{mottle:.08}),n.ell(.11,.04,.06,-.03,.1,0,"#3a3424",{mottle:.1}),n.ell(.1,.008,.012,0,.08,.07,"#e8e8e2",{mottle:0}),n.ell(.1,.008,.012,0,.08,-.07,"#e8e8e2",{mottle:0}),n.ell(.035,.022,.022,-.14,.1,.022,"#f2f2ee",{rz:.7,mottle:0}),n.ell(.035,.022,.022,-.14,.1,-.022,"#f2f2ee",{rz:.7,mottle:0}),n.ell(.05,.03,.04,-.15,.09,0,ke.black,{rz:.7}),n.cyl([.1,.08,0],[.14,.17,0],.03,.025,"#24262e"),n.ell(.035,.03,.03,.15,.18,0,"#1e2026"),n.cyl([.17,.18,0],[.21,.17,0],.013,.007,"#e8c020",{mottle:0}),n.ell(.016,.016,.01,.175,.195,0,"#c41a12",{mottle:0}),n.geometry()}function a1(){const n=new Nn(9);return n.cyl([.02,0,.05],[0,.52,.04],.008,.01,ke.leg),n.cyl([.02,0,-.05],[0,.52,-.04],.008,.01,ke.leg),n.ell(.24,.11,.11,-.03,.6,0,ke.heronGrey,{rz:.35,mottle:.06}),n.ell(.21,.07,.12,-.06,.64,0,"#7f868f",{rz:.3,mottle:.06}),n.ell(.08,.03,.05,-.26,.52,0,ke.heronDark,{rz:.5}),n.ell(.05,.1,.07,.1,.58,0,"#d8d6d0",{rz:.2}),n.tube([[.1,.64,0],[.17,.76,0],[.11,.86,0],[.16,.94,0]],.03,"#dedcd6",{n:12,mottle:.04,taper:t=>1.2-.4*t}),n.ell(.012,.09,.02,.17,.78,0,"#2a2a2a",{rz:.2,mottle:0}),n.ell(.055,.035,.035,.18,.96,0,"#e8e6e2",{mottle:.02}),n.ell(.05,.012,.037,.17,.975,0,ke.heronDark,{mottle:0}),n.tube([[.15,.98,0],[.08,.99,0],[-.02,.96,0]],.006,ke.heronDark,{n:6,mottle:0}),n.cyl([.22,.96,0],[.36,.945,0],.014,.003,ke.bill,{mottle:.02}),n.geometry()}function l1(){const n=new Nn(10);n.ell(.26,.09,.1,0,0,0,ke.heronGrey,{mottle:.05}),n.ell(.07,.07,.06,.24,.02,0,"#d8d6d0"),n.ell(.06,.04,.04,.31,.04,0,"#e6e4e0"),n.ell(.04,.01,.03,.3,.065,0,ke.heronDark,{mottle:0}),n.cyl([.35,.04,0],[.48,.02,0],.012,.003,ke.bill),n.cyl([-.15,-.02,.03],[-.68,-.05,.03],.01,.008,ke.leg),n.cyl([-.15,-.02,-.03],[-.68,-.05,-.03],.01,.008,ke.leg);const t=[[.12,.02],[.16,.45],[.12,.62],[-.08,.64],[-.16,.45],[-.16,.02]],e=[[.12,.6],[.1,.82],[.02,.9],[-.08,.88],[-.12,.62]];return n.wing(t,.02,"#9097a0",{droop:-.03}),n.wing(e,.02,"#1e2026",{droop:-.06,flapScale:1}),n.wing([[.13,.05],[.14,.5],[.11,.6],[.04,.55],[.05,.05]],.028,"#5f6670",{}),n.geometry()}function Ks({len:n,span:t,body:e,under:i,wingCol:s,tailFork:r,sickle:o,seed:a,head:l}){const c=new Nn(a);c.ell(n*.32,n*.1,n*.11,0,0,0,e,{mottle:.05}),c.ell(n*.25,n*.06,n*.09,.01,-.015*n*5,0,i,{mottle:.05}),c.ell(n*.12,n*.1,n*.1,n*.3,n*.02,0,l||e);const u=t/2,h=o?[[n*.08,0],[n*.1,u*.3],[0,u*.7],[-n*.25,u],[-n*.12,u*.6],[-n*.1,0]]:[[n*.1,0],[n*.1,u*.4],[0,u*.85],[-n*.12,u],[-n*.12,u*.5],[-n*.12,0]];c.wing(h,n*.03,s,{});const d=n*(r?.55:.3);for(const f of[1,-1])c.cyl([-n*.25,0,0],[-n*.25-d,0,f*n*(r?.12:.05)],n*.03,n*.006,s);return c.geometry()}function c1(){const n=new Nn(12);n.ell(.24,.07,.08,0,0,0,"#4a3220",{mottle:.12}),n.ell(.07,.06,.06,.22,.02,0,"#8a7c6c"),n.cyl([.28,.02,0],[.33,0,0],.012,.003,"#d0b030");const t=[[.1,.03],[.14,.38],[.1,.55],[-.12,.57],[-.14,.3],[-.12,.03]],e=[[.1,.53],[.06,.75],[-.04,.76],[-.12,.55]];n.wing(t,.01,"#5a3c26",{droop:.02,mottle:.12}),n.wing(e,.01,"#2a1e14",{droop:.04});for(const i of[1,-1])n.cyl([-.2,0,0],[-.52,0,i*.07],.02,.005,"#5a3c26");return n.add(new ye().setAttribute("position",new Yt([-.2,0,.04,-.5,0,.1,-.46,0,0,-.2,0,.04,-.46,0,0,-.2,0,-.04,-.2,0,-.04,-.46,0,0,-.5,0,-.1],3)),"#5a3c26"),n.geometry()}function u1(){const n=new Nn(13);n.ell(.14,.045,.05,0,0,0,"#f2f2f0",{mottle:.02}),n.ell(.05,.04,.04,.13,.015,0,"#f2f2f0"),n.ell(.045,.02,.041,.14,.035,0,"#151515",{mottle:0}),n.cyl([.17,.02,0],[.24,.01,0],.008,.002,"#c8281c",{mottle:0}),n.wing([[.06,.01],[.07,.2],[0,.4],[-.06,.38],[-.07,.15],[-.06,.01]],.01,"#c6ccd4",{droop:.02});for(const t of[1,-1])n.cyl([-.12,0,0],[-.34,0,t*.07],.012,.002,"#eeeeee");return n.geometry()}function h1(){return Ks({len:.16,span:.25,body:"#1c8ac8",under:"#d8701c",wingCol:"#0e5a8a",tailFork:!1,seed:14,head:"#1270a8"})}function f1(n="#141518",t=15,e=.46){const i=new Nn(t),s=e/.46;return i.cyl([0,0,.04*s],[.02*s,.13*s,.04*s],.008*s,.01*s,"#222"),i.cyl([0,0,-.04*s],[.02*s,.13*s,-.04*s],.008*s,.01*s,"#222"),i.ell(.16*s,.085*s,.08*s,0,.2*s,0,n,{rz:.25,mottle:.05}),i.ell(.12*s,.03*s,.05*s,-.22*s,.17*s,0,n,{rz:.1}),i.ell(.06*s,.055*s,.05*s,.16*s,.28*s,0,n),i.cyl([.2*s,.28*s,0],[.28*s,.26*s,0],.016*s,.004*s,"#1a1a1a"),i.geometry()}function d1(){const n=new Nn(16);return n.ell(.17,.07,.075,0,0,0,"#7a8090",{mottle:.05}),n.ell(.08,.06,.07,.12,0,0,"#9a8a90"),n.ell(.045,.04,.04,.2,.03,0,"#7a8090"),n.ell(.02,.015,.03,.16,.03,0,"#f0f0f0",{mottle:0}),n.wing([[.08,.02],[.08,.2],[.02,.36],[-.07,.37],[-.08,.15],[-.08,.02]],.01,"#7a8090",{droop:.02}),n.wing([[.04,.16],[.04,.22],[-.02,.22],[-.02,.16]],.013,"#f4f4f4",{}),n.cyl([-.14,0,0],[-.3,0,0],.035,.045,"#6a7080"),n.geometry()}function Zc(n,t,e){const i=new Nn(e);i.cyl([0,0,0],[-t*.75,0,0],t*.025,t*.02,n,{seg:4,mottle:.1}),i.ell(t*.12,t*.05,t*.05,t*.1,0,0,n),i.ell(t*.04,t*.05,t*.08,t*.22,0,0,"#1a2a3a");const s=[[t*.06,0],[t*.07,t*.45],[t*.02,t*.5],[-t*.02,t*.45],[-t*.01,0]];return i.wing(s,t*.04,"#c8d4dc",{mottle:.02}),i.wing(s.map(([r,o])=>[r-t*.1,o]),t*.04,"#c8d4dc",{mottle:.02}),i.geometry()}function p1(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Ys=(n,t,e)=>n>=t&&n<=e;async function m1(n,t,{low:e,shoreAt:i}={}){const s=new Ne;s.name="faune";const r={value:0},o=s1(r),a=tl(2008),l=n.levels.lake,c=4,u=Math.ceil((l.x1-l.x0)/c),h=Math.ceil((l.z1-l.z0)/c),d=new Float32Array(u*h);for(let K=0;K<h;K++)for(let at=0;at<u;at++){const rt=l.x0+(at+.5)*c,At=l.z0+(K+.5)*c;d[at+K*u]=n.heightAt(rt,At)<-.15?1e6:0}const f=c,v=c*Math.SQRT2;for(let K=0;K<h;K++)for(let at=0;at<u;at++){const rt=at+K*u;d[rt]&&(at>0&&(d[rt]=Math.min(d[rt],d[rt-1]+f)),K>0&&(d[rt]=Math.min(d[rt],d[rt-u]+f),at>0&&(d[rt]=Math.min(d[rt],d[rt-u-1]+v)),at<u-1&&(d[rt]=Math.min(d[rt],d[rt-u+1]+v))))}for(let K=h-1;K>=0;K--)for(let at=u-1;at>=0;at--){const rt=at+K*u;d[rt]&&(at<u-1&&(d[rt]=Math.min(d[rt],d[rt+1]+f)),K<h-1&&(d[rt]=Math.min(d[rt],d[rt+u]+f),at<u-1&&(d[rt]=Math.min(d[rt],d[rt+u+1]+v)),at>0&&(d[rt]=Math.min(d[rt],d[rt+u-1]+v))))}const g=(K,at)=>{const rt=Math.floor((K-l.x0)/c),At=Math.floor((at-l.z0)/c);return rt<0||At<0||rt>=u||At>=h?0:d[rt+At*u]},m=(K,at)=>{const rt=[];for(let At=0;At<d.length;At++)d[At]>=K&&d[At]<=at&&rt.push(At);return rt},p=K=>[l.x0+(K%u+.5)*c,l.z0+(Math.floor(K/u)+.5)*c],x=m(4,16),_=m(40,1e5),M=m(3,6),S=m(8,200),b=(K,at=a)=>p(K[Math.floor(at()*K.length)]),E=(K,at)=>t?t.heightAt(K,at):0,A=new _e,y=new Ii,w=new Ii,R=new X,L=new X,B=new X(0,1,0);new X(1,0,0);const k=new _e().makeScale(0,0,0);function P(K,at,rt){const At=K.clone(),Ct=new Kn(new Float32Array(at*4),4);At.setAttribute("iAnim",Ct);const Lt=new Tu(At,o,at);Lt.name=rt,Lt.frustumCulled=!1;for(let yt=0;yt<at;yt++)Lt.setMatrixAt(yt,k);return s.add(Lt),{mesh:Lt,anim:Ct,n:at,set(yt,ae,oe,ne,le,me=0,Ue=0,Ce=1){y.setFromAxisAngle(B,le),(me||Ue)&&y.multiply(w.setFromEuler(new Wn(Ue,0,me,"ZXY"))),Lt.setMatrixAt(yt,A.compose(R.set(ae,oe,ne),y,L.set(Ce,Ce,Ce)))},hide(yt){Lt.setMatrixAt(yt,k)},flap(yt,ae,oe,ne,le){Ct.setXYZW(yt,ae,oe,ne,le)},done(){Lt.instanceMatrix.needsUpdate=!0,Ct.needsUpdate=!0}}}const I=(K,at)=>Math.atan2(-at,K);function D(K,at,rt,At,Ct={}){for(const Lt of K)Lt.a=a()*Cn,Lt.v=At*(.6+.8*a()),Lt.ph=a()*100;return Lt=>{K.forEach((yt,ae)=>{const oe=g(yt.x,yt.z),ne=g(yt.x+6,yt.z)-g(yt.x-6,yt.z),le=g(yt.x,yt.z+6)-g(yt.x,yt.z-6),me=oe<rt[0]?Math.atan2(le,ne):oe>rt[1]?Math.atan2(-le,-ne):null;if(me!==null&&(ne||le)){let st=me-yt.a;st=Math.atan2(Math.sin(st),Math.cos(st)),yt.a+=Math.sign(st)*Math.min(Math.abs(st),Lt*.8)}else yt.a+=Math.sin(r.value*.07+yt.ph)*Lt*.25;const Ue=Ct.jerky?.55+.45*Math.sin(r.value*9+yt.ph):1,Ce=Ct.pause&&Math.sin(r.value*.05+yt.ph)>.3?.05:1,N=yt.x+Math.cos(yt.a)*yt.v*Lt*Ue*Ce,V=yt.z+Math.sin(yt.a)*yt.v*Lt*Ue*Ce;g(N,V)>.5?(yt.x=N,yt.z=V):yt.a+=Math.PI*.6;let Q=0;if(Ct.dabble){const st=Math.sin(r.value*.21+yt.ph*3);st>.93&&(Q=-1.1*Math.min(1,(st-.93)*25))}at.set(ae,yt.x,E(yt.x,yt.z)-(Ct.sink||0),yt.z,I(Math.cos(yt.a),Math.sin(yt.a)),Q,0,yt.s||1)}),at.done()}}const F=[];for(const[K,at]of[[.12,2],[.2,3],[.29,2],[.38,3],[.46,2],[.53,2]]){const[rt,At]=Yu(K,700+a()*150);for(let Ct=0;Ct<at;Ct++)F.push({x:rt+(a()-.5)*8,z:At+(a()-.5)*8})}{const K=100*Math.PI/180;F.push({x:-732.9+Math.sin(K)*62,z:-187.8-Math.cos(K)*62})}for(let K=0;K<3;K++){const[at,rt]=b(x);F.push({x:at,z:rt},{x:at+3,z:rt+2})}const Y=P(r1(),F.length,"cygnes"),et=D(F,Y,[6,400],.12,{sink:.08}),lt=[],ft=[];for(let K=0;K<(e?8:16);K++){const[at,rt]=b(x),At=2+Math.floor(a()*4);for(let Ct=0;Ct<At;Ct++)(Ct%2?ft:lt).push({x:at+(a()-.5)*6,z:rt+(a()-.5)*6})}const St=P($c(!0),lt.length,"colverts"),Mt=P($c(!1),ft.length,"canes"),it=D(lt,St,[4,30],.25,{dabble:!0,sink:.02}),O=D(ft,Mt,[4,30],.25,{dabble:!0,sink:.02}),q=[];for(let K=0;K<(e?8:18);K++){const[at,rt]=b(M);q.push({x:at,z:rt})}const $=P(o1(),q.length,"poules-d-eau"),tt=D(q,$,[3,9],.3,{jerky:!0,pause:!0}),j=n.meta.lake.islands[0]||[],ct=(K,at,rt)=>{let At=!1;for(let Ct=0,Lt=rt.length-1;Ct<rt.length;Lt=Ct++){const[yt,ae]=rt[Ct],[oe,ne]=rt[Lt];ae>at!=ne>at&&K<(oe-yt)*(at-ae)/(ne-ae)+yt&&(At=!At)}return At},vt=j.reduce((K,[at,rt])=>[K[0]+at/j.length,K[1]+rt/j.length],[0,0]),T=[];try{const K=await(await fetch(n.url("trees.json"))).json();for(const[at,rt,At,Ct]of K)if(j.length&&ct(at,rt,j)){const Lt=a()*Cn,yt=n.heightAt(at,rt);T.push({x:at+Math.cos(Lt)*Ct*.45,y:yt+At*.9,z:rt+Math.sin(Lt)*Ct*.45})}}catch{}if(!T.length&&j.length)for(let K=0;K<6;K++)T.push({x:vt[0]+(a()-.5)*30,y:6,z:vt[1]+(a()-.5)*10});const H=new Nn(21).add(new Zn(.45,.3,.22,9).translate(0,-.1,0),"#3a2c1e",{mottle:.3}).geometry(),W=P(H,Math.min(T.length,14),"nids");T.slice(0,14).forEach((K,at)=>W.set(at,K.x,K.y-.15,K.z,a()*Cn)),W.done();const G=[];for(let K=0;K<40;K++){const[at,rt]=b(M);G.push({x:at,z:rt})}const J=[],ht=e?10:18;for(let K=0;K<ht;K++){const at=K<Math.min(8,T.length),rt=at?T[K]:G[K%G.length];J.push({mode:"stand",at:{...rt,y:at?rt.y:null},yaw:a()*Cn,wait:10+a()*120,perched:at,ph:a()*100})}const ut=P(a1(),ht,"herons"),pt=P(l1(),ht,"herons-en-vol");function Et(K,at){J.forEach((rt,At)=>{if(rt.mode==="stand"){rt.wait-=K;const Ct=rt.at.y??E(rt.at.x,rt.at.z)-.25,Lt=Math.sin(r.value*.3+rt.ph)>.97?-.5:0;if(ut.set(At,rt.at.x,Ct,rt.at.z,rt.yaw,Lt),pt.hide(At),rt.wait<0&&at){const yt=rt.perched?G[Math.floor(a()*G.length)]:T.length?T[Math.floor(a()*T.length)]:G[0],ae={x:rt.at.x,y:Ct,z:rt.at.z},oe=yt.y??E(yt.x,yt.z)-.25,ne=Math.hypot(yt.x-ae.x,yt.z-ae.z);rt.mode="fly",rt.from=ae,rt.to={x:yt.x,y:oe,z:yt.z},rt.t=0,rt.dur=Math.max(6,ne/8.5),rt.top=Math.min(35,8+ne*.06),rt.perched=yt.y!=null,pt.flap(At,13.5,.55,rt.ph,.05)}else rt.wait<0&&(rt.wait=30)}else{rt.t+=K/rt.dur;const Ct=Math.min(1,rt.t),Lt=rt.from,yt=rt.to,ae=Lt.x+(yt.x-Lt.x)*Ct,oe=Lt.z+(yt.z-Lt.z)*Ct,ne=Lt.y+(yt.y-Lt.y)*Ct+rt.top*4*Ct*(1-Ct)+1.2,le=I(yt.x-Lt.x,yt.z-Lt.z);pt.set(At,ae,ne,oe,le,(1-2*Ct)*.12),ut.hide(At),Ct>=1&&(rt.mode="stand",rt.at=yt,rt.yaw=le,rt.wait=60+a()*240)}}),ut.done(),pt.done()}const Rt=Ks({len:.18,span:.33,body:"#101a3a",under:"#e2d2b8",wingCol:"#0c1228",tailFork:!0,seed:31,head:"#6a2a1a"}),U=Ks({len:.17,span:.42,body:"#1c1814",under:"#2a241e",wingCol:"#16120e",tailFork:!1,sickle:!0,seed:32}),C=Ks({len:.2,span:.38,body:"#16181a",under:"#202224",wingCol:"#1a1c20",tailFork:!1,seed:33}),Z=Ks({len:.46,span:.95,body:"#121316",under:"#16171a",wingCol:"#101114",tailFork:!1,seed:34}),ot=e?12:26,mt=e?10:22,dt=e?20:50,Ot=P(Rt,ot,"hirondelles"),bt=P(U,mt,"martinets"),Bt=P(c1(),2,"milans"),Vt=P(u1(),3,"sternes"),gt=P(h1(),1,"martin-pecheur"),Ut=P(f1(),6,"corneilles"),Zt=P(Z,3,"corneilles-en-vol"),qt=P(d1(),3,"pigeons"),Ft=P(C,dt,"etourneaux"),ie=[P(Zc("#2a6ad8",.035,41),10,"agrions"),P(Zc("#8a6a3a",.07,42),4,"aeschnes")],z=(K,at)=>Array.from({length:K},()=>({p:[a()*Cn,a()*Cn,a()*Cn,a()*Cn],w:at*(.7+.6*a()),k:a()})),Pt=z(ot,.35),zt=z(mt,.25),Gt=z(dt,1),Tt=[{c:[0,0],R:90,w:.05,ph:0,h:110},{c:[0,0],R:70,w:-.065,ph:2,h:150}],xt=[0,1,2].map(K=>({ph:a()*Cn,c:b(_),R:40+30*a()})),Dt={swallow:null,crow:[],last:new X(1e9,0,0)},re=new Map;function ge(K,at,rt){let At=null,Ct=1e12;for(let Lt=0;Lt<500;Lt++){const[yt,ae]=p(rt[Math.floor(a()*rt.length)]),oe=(yt-K)**2+(ae-at)**2;oe<Ct&&(Ct=oe,At=[yt,ae])}return At}function fe(K){Dt.last.copy(K.position),Dt.swallow=ge(K.position.x,K.position.z,S.length?S:_),Dt.crow=[];for(let at=0;at<200&&Dt.crow.length<6;at++){const rt=a()*Cn,At=25+a()*95,Ct=K.position.x+Math.cos(rt)*At,Lt=K.position.z+Math.sin(rt)*At,yt=n.heightAt(Ct,Lt);yt>.5&&yt<8&&(!i||i(Ct,Lt)>8)&&Dt.crow.push({x:Ct,y:yt,z:Lt,yaw:a()*Cn,ph:a()*50})}Dt.edge=ge(K.position.x,K.position.z,M)}function ln(K,at,rt,At,Ct){const[Lt,yt,ae,oe]=K.p,ne=K.w;return[rt*(Math.sin(ne*at+Lt)*.7+.3*Math.sin(2.3*ne*at+yt)),At+Ct*(.5+.5*Math.sin(1.7*ne*at+ae)),rt*(Math.cos(ne*at+Lt)*.7+.3*Math.sin(1.9*ne*at+oe))]}function Ie(K,at,rt,At,Ct,Lt,yt=0){const ae=re.get(rt);if(ae){const oe=At-ae[0],ne=Lt-ae[2],le=Ct-ae[1],me=Math.hypot(oe,ne),Ue=me>1e-5?I(oe,ne):ae[3];let Ce=Ue-ae[3];Ce=Math.atan2(Math.sin(Ce),Math.cos(Ce));const N=Math.max(-.9,Math.min(.9,Ce*25))+yt;K.set(at,At,Ct,Lt,Ue,Math.atan2(le,me+1e-4)*.8,-N),re.set(rt,[At,Ct,Lt,Ue])}else re.set(rt,[At,Ct,Lt,0]),K.set(at,At,Ct,Lt,0)}function xi(K,at,rt,At,Ct){rt&&rt.position.distanceTo(Dt.last)>150&&fe(rt);const Lt=rt?rt.position.x:0,yt=rt?rt.position.z:0,ae=Ct&&Ys(At,100,265)&&Dt.swallow;for(let V=0;V<ot;V++){if(!ae){Ot.hide(V);continue}const Q=Pt[V],[st,nt,_t]=ln(Q,at,70+40*Q.k,.6,3);Ie(Ot,V,"sw"+V,Dt.swallow[0]+st,E(Dt.swallow[0]+st,Dt.swallow[1]+_t)+nt,Dt.swallow[1]+_t),Ot.flap(V,55,.75*(Math.sin(at*1.3+Q.p[0])>-.3?1:.05),Q.p[1],0)}Ot.done();const oe=Ct&&Ys(At,120,218);for(let V=0;V<mt;V++){if(!oe){bt.hide(V);continue}const Q=zt[V],[st,nt,_t]=ln(Q,at,160,25,60);Ie(bt,V,"sf"+V,Lt+st,nt+5,yt+_t),bt.flap(V,48,.55*(Math.sin(at*.9+Q.p[2])>0?1:.05),Q.p[1],0)}bt.done();const ne=Ct&&Ys(At,70,232);Tt.forEach((V,Q)=>{if(!ne){Bt.hide(Q);return}const st=V.ph+V.w*at,nt=150+Math.cos(st)*V.R+200*Math.sin(at*.004+Q),_t=-100+Math.sin(st)*V.R;Ie(Bt,Q,"k"+Q,nt,V.h+10*Math.sin(at*.03+Q),_t,0),Bt.flap(Q,3,.04+(Math.sin(at*.07+Q*3)>.97?.4:0),Q,-.06)}),Bt.done();const le=Ct&&Ys(At,122,228);xt.forEach((V,Q)=>{if(!le){Vt.hide(Q);return}const st=(at*.05+V.ph)%1,nt=V.ph+at*.12,_t=V.c[0]+Math.cos(nt)*V.R,It=V.c[1]+Math.sin(nt*1.3)*V.R;let Wt=7+2*Math.sin(at*.5+Q),kt=.6;if(st>.8&&st<.9&&(kt=.8),st>=.9){const $t=(st-.9)/.1;Wt=7*(1-Math.sin($t*Math.PI))+.1,kt=.1}Ie(Vt,Q,"t"+Q,_t,E(_t,It)+Wt,It),Vt.flap(Q,20,kt,V.ph,.1)}),Vt.done();const me=at%97/97;if(Ct&&Dt.edge&&me<.06){const V=me/.06,Q=1.1,st=Dt.edge[0]+Math.cos(Q)*(V-.5)*80,nt=Dt.edge[1]+Math.sin(Q)*(V-.5)*80;Ie(gt,0,"kf",st,E(st,nt)+.9,nt),gt.flap(0,70,.7,0,0)}else gt.hide(0);gt.done();for(let V=0;V<6;V++){const Q=Dt.crow[V];if(!Ct||!Q){Ut.hide(V);continue}Q.x+=Math.cos(Q.yaw)*.15*K*(Math.sin(at*.4+Q.ph)>.5?1:0),Q.z+=Math.sin(Q.yaw)*.15*K*(Math.sin(at*.4+Q.ph)>.5?1:0),Q.yaw+=Math.sin(at*.2+Q.ph)*K*.4,Ut.set(V,Q.x,n.heightAt(Q.x,Q.z),Q.z,I(Math.cos(Q.yaw),Math.sin(Q.yaw)),Math.sin(at*2.1+Q.ph)>.6?-.6:0)}Ut.done();for(let V=0;V<3;V++){if(!Ct){Zt.hide(V),qt.hide(V);continue}const Q={p:[V,V*2,V*3,V*4],w:.02+.01*V},[st,nt,_t]=ln(Q,at,260,18,25);Ie(Zt,V,"cf"+V,Lt+st,n.heightAt(Lt+st,yt+_t)+nt,yt+_t),Zt.flap(V,18,.5,V,0);const[It,Wt,kt]=ln({p:[V+5,V,V+1,V+2],w:.03+.01*V},at,220,14,20);Ie(qt,V,"pg"+V,Lt-It,n.heightAt(Lt-It,yt+kt)+Wt,yt+kt),qt.flap(V,24,.6*(Math.sin(at*.8+V)>-.5?1:.05),V,.05)}Zt.done(),qt.done();const Ue=Ct&&(At>250||At<80),Ce=at%180/180;for(let V=0;V<dt;V++){if(!Ue||Ce>.3){Ft.hide(V);continue}const Q=Ce/.3,st=Gt[V],nt=Lt-400+800*Q,_t=yt-150+60*Math.sin(Q*6),It=40+10*Math.sin(Q*9),Wt=nt+14*Math.sin(st.p[0]+at*.9)+6*Math.sin(st.p[1]+at*2.1),kt=It+6*Math.sin(st.p[2]+at*1.3),$t=_t+14*Math.cos(st.p[3]+at*.8);Ie(Ft,V,"st"+V,Wt,kt,$t),Ft.flap(V,40,.6,st.p[0],0)}Ft.done();const N=Ct&&Ys(At,125,265)&&Dt.edge&&rt;ie.forEach((V,Q)=>{for(let st=0;st<V.n;st++){if(!N){V.hide(st);continue}const nt=st*7.1+Q*3.3,_t=Math.floor(at/(1.5+st%3)+nt),It=tl(_t*31+st),Wt=Lt+(Dt.edge[0]-Lt)*Math.min(1,18/Math.max(1,Math.hypot(Dt.edge[0]-Lt,Dt.edge[1]-yt))),kt=yt+(Dt.edge[1]-yt)*Math.min(1,18/Math.max(1,Math.hypot(Dt.edge[0]-Lt,Dt.edge[1]-yt))),$t=Wt+(It()-.5)*14+.05*Math.sin(at*7+nt),te=kt+(It()-.5)*14+.05*Math.cos(at*6+nt),Jt=Math.max(E($t,te),n.heightAt($t,te));V.set(st,$t,Jt+.3+It()*.7+.03*Math.sin(at*5+nt),te,It()*Cn,0,0,Q?1.4:1),V.flap(st,120,.5,nt,0)}V.done()})}function Fn(K,at,rt,At,Ct){r.value=at;const Lt=p1(At.month??5,At.day??20),yt=(At.night||0)<.5&&(rt?.sunDir?rt.sunDir.y>-.05:!0);et(K),it(K),O(K),tt(K),Et(K,yt),xi(K,at,Ct,Lt,yt)}return{group:s,update:Fn}}function el(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Ri=Math.PI*2,ir=[{name:"butome",h:1.2,w:.7,grow:[130,290],bloom:[160,230]},{name:"salicaire",h:1.2,w:.6,grow:[120,300],bloom:[185,245]},{name:"reine-des-prés",h:1.3,w:.7,grow:[110,300],bloom:[170,230]},{name:"laîche",h:1,w:.9,grow:[0,366],bloom:[120,170],dry:!0},{name:"tulipe sauvage",h:.4,w:.22,grow:[70,150],bloom:[95,125]},{name:"renoncule",h:.55,w:.35,grow:[80,260],bloom:[125,190],meadow:!0},{name:"marguerite",h:.5,w:.3,grow:[60,300],bloom:[125,200],meadow:!0},{name:"trèfle",h:.25,w:.25,grow:[90,280],bloom:[140,220],meadow:!0},{name:"cardamine",h:.35,w:.22,grow:[70,160],bloom:[95,135],meadow:!0},{name:"lychnis",h:.55,w:.3,grow:[100,220],bloom:[135,185],meadow:!0}],Ui=ir.length;function g1(){const e=128*Ui,i=256*2,s=()=>{const M=document.createElement("canvas");return M.width=e,M.height=i,[M,M.getContext("2d")]},[r,o]=s(),[a,l]=s();o.fillStyle="#4a5a2a",o.fillRect(0,0,e,i),l.fillStyle="#000",l.fillRect(0,0,e,i);const c=M=>{M(o,!1),M(l,!0)},u=M=>M?"#fff":null,h=(M,S,b)=>c((E,A)=>{E.strokeStyle=u(A)||b,E.lineWidth=S,E.lineCap="round",E.beginPath(),M.forEach(([y,w],R)=>R?E.lineTo(y,w):E.moveTo(y,w)),E.stroke()}),d=(M,S,b,E,A,y,w=0)=>c((R,L)=>{const B=(M+b)/2+w,k=(S+E)/2,P=-(E-S),I=b-M,D=Math.hypot(P,I)||1;R.fillStyle=u(L)||y,R.beginPath(),R.moveTo(M-P/D*A,S-I/D*A),R.quadraticCurveTo(B-P/D*A*.8,k-I/D*A*.8,b,E),R.quadraticCurveTo(B+P/D*A*.8,k+I/D*A*.8,M+P/D*A,S+I/D*A),R.fill()}),f=(M,S,b,E)=>c((A,y)=>{A.fillStyle=u(y)||E,A.beginPath(),A.arc(M,S,b,0,Ri),A.fill()}),v=(M,S,b,E,A,y)=>{c((w,R)=>{w.fillStyle=u(R)||A,w.beginPath();for(let L=0;L<E*2;L++){const B=L/(E*2)*Ri,k=L%2?b*.45:b;w.lineTo(M+Math.cos(B)*k,S+Math.sin(B)*k)}w.fill()}),y&&f(M,S,b*.3,y)},g=["#3f5a22","#4d6a2a","#5a7430","#36501e","#62803a"];for(let M=0;M<Ui;M++)for(let S=0;S<2;S++){const b=el(M*17+S*5+3),E=M*128,A=S*256,y=S===0,w=E+128/2,R=A+256-2,L=()=>g[Math.floor(b()*g.length)],B=ir[M].name;if(B==="butome"){for(let k=0;k<11;k++){const P=(b()-.5)*.5;d(w+(b()-.5)*16,R,w+Math.sin(P)*120,R-150-b()*70,2.2,L(),(b()-.5)*20)}if(y)for(let k=0;k<3;k++){const P=w+(b()-.5)*50,I=A+18+b()*25;h([[w+(b()-.5)*6,R],[P,I]],2,"#4a6a2a");for(let D=0;D<14;D++){const F=-Math.PI/2+(b()-.5)*2.6,Y=10+b()*14,et=P+Math.cos(F)*Y,lt=I+Math.sin(F)*Y*.8;h([[P,I],[et,lt]],1,"#5a7a3a"),v(et,lt,4.5,3,b()<.5?"#e7a6bf":"#d88aa8","#8a2a4a")}}}else if(B==="salicaire"||B==="reine-des-prés"){const k=4+Math.floor(b()*3);for(let P=0;P<k;P++){const I=w+(b()-.5)*30,D=A+15+b()*40,F=I+(b()-.5)*30;h([[I,R],[F,D]],2.2,B==="salicaire"?"#5a4a2a":"#6a3a2a");for(let Y=R-20;Y>D+50;Y-=14){const et=(R-Y)/(R-D),lt=I+(F-I)*et;d(lt,Y,lt-22-b()*8,Y-8-b()*10,3.5,L(),3),d(lt,Y,lt+22+b()*8,Y-8-b()*10,3.5,L(),-3)}if(y&&B==="salicaire")for(let Y=D;Y<D+70;Y+=3){const et=(R-Y)/(R-D),lt=I+(F-I)*et,ft=3+5*(Y-D)/70;f(lt+(b()-.5)*ft*2,Y,2.4+b(),b()<.5?"#a02c86":"#b8489c")}if(y&&B==="reine-des-prés")for(let Y=0;Y<5;Y++){const et=F+(b()-.5)*34,lt=D+4+b()*22;h([[F,D+30],[et,lt]],1.2,"#5a4a2a");for(let ft=0;ft<26;ft++){const St=b()*Ri,Mt=Math.sqrt(b())*9;f(et+Math.cos(St)*Mt*1.3,lt+Math.sin(St)*Mt*.6,1.2+b()*1.1,b()<.6?"#efe6c2":b()<.7?"#e2d6a6":"#f6f0da")}}}}else if(B==="laîche"){for(let k=0;k<34;k++){const P=(b()-.5)*1.6,I=140+b()*100,D=b()<.15;d(w+(b()-.5)*20,R,w+Math.sin(P)*I*.7,R-Math.cos(P)*I,2,D?"#8a7a4a":b()<.5?"#4f6a3a":"#5d7a44",P*40)}if(y)for(let k=0;k<6;k++){const P=w+(b()-.5)*40,I=A+20+b()*40;h([[w,R],[P,I]],1.5,"#5a6a3a");for(let D=0;D<3;D++)d(P,I+D*14,P+(b()-.5)*6,I+D*14-12,2.6,"#3a2a1a")}}else if(B==="tulipe sauvage"){for(let k=0;k<3;k++)d(w+(b()-.5)*10,R,w+(b()-.5)*70,R-90-b()*50,4,"#6a8a6a",(b()-.5)*16);if(y){const k=w+(b()-.5)*20,P=A+40;h([[w,R],[k+8,P-6],[k+14,P+6]],2,"#6a8a5a");for(let I=0;I<6;I++){const D=Math.PI/2+(I-2.5)*.35;d(k+14,P+4,k+14+Math.cos(D)*26,P+4+Math.sin(D)*30,5,I%2?"#f2d21e":"#e8c414")}}}else{for(let P=0;P<9;P++){const I=(b()-.5)*2.2;d(w,R,w+Math.sin(I)*40,R-12-b()*30,4,L(),I*10)}const k=y?3+Math.floor(b()*4):0;for(let P=0;P<k;P++){const I=w+(b()-.5)*70,D=A+20+b()*60;if(h([[w+(b()-.5)*8,R],[I,D]],1.6,"#4a6a2a"),B==="renoncule")f(I,D,8,"#f5d200"),f(I,D,3,"#d8a800");else if(B==="marguerite"){for(let F=0;F<16;F++){const Y=F/16*Ri;d(I,D,I+Math.cos(Y)*13,D+Math.sin(Y)*9,2.2,"#f8f8f2")}f(I,D,4,"#e8b800")}else if(B==="trèfle")for(let F=0;F<24;F++)f(I+(b()-.5)*11,D+(b()-.5)*11,2.2,b()<.5?"#c85a8a":"#d880a8");else if(B==="cardamine")for(let F=0;F<6;F++)v(I+(b()-.5)*14,D+(b()-.5)*10,5,4,"#e2d0ee","#c0a0d0");else if(B==="lychnis")for(let F=0;F<3;F++)v(I+(b()-.5)*12,D+(b()-.5)*10,7,5,"#e0709e","#a03060")}}}const m=r.getContext("2d").getImageData(0,0,e,i).data,p=a.getContext("2d").getImageData(0,0,e,i).data,x=new Uint8Array(e*i*4);for(let M=0;M<x.length;M+=4)x[M]=m[M],x[M+1]=m[M+1],x[M+2]=m[M+2],x[M+3]=p[M];const _=new Qn(x,e,i,rn);return _.flipY=!1,_.generateMipmaps=!0,_.minFilter=Dn,_.magFilter=Xe,_.anisotropy=4,_.needsUpdate=!0,_}const v1=`
  attribute vec4 iPos;    // x, y, z, rotation
  attribute vec4 iData;   // espèce, hauteur, largeur, graine
  uniform float grow[${Ui}], bloom[${Ui}], time, wind, maxDist;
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
`,x1=`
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
    vec2 uv = vec2((vType + clamp(vUv.x, .01, .99)) / ${Ui}., (row + 1. - clamp(vUv.y, .005, .995)) * .5);
    vec4 A = texture2D(map, uv);
    vec2 g = fwidth(uv * vec2(${128*Ui}., 512.));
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
`;function _1(){const n=[],t=[],e=[],i=[];for(const[r,o,a,l]of[[1,0,0,1],[0,1,1,0]]){const c=n.length/3;for(const[u,h]of[[0,0],[1,0],[1,1],[0,1]])n.push((u-.5)*r,h,(u-.5)*o),t.push(a,0,l),e.push(u,h);i.push(c,c+1,c+2,c,c+2,c+3)}const s=new Ns;return s.setAttribute("position",new Yt(n,3)),s.setAttribute("normal",new Yt(t,3)),s.setAttribute("uv",new Yt(e,2)),s.setIndex(i),s}async function M1(n,{low:t,shoreAt:e,orthoColor:i}={}){const s=new Ne;s.name="flore";const r=el(1992),o=n.meta.lake,a=(O,q)=>n.heightAt(O,q),l=(O,q)=>a(O,q)<-.15,c=n.meta.pois||{},u=c["base de voile"]||[-678.7,-289.2],h=c["le marais"]||[-391,-585],d=(O,q)=>Math.hypot(O-u[0],q-u[1])<150;let f=[];try{f=await(await fetch(n.url("trees.json"))).json()}catch{}const v=new Map,g=20;for(const O of f){const q=Math.floor(O[0]/g)+","+Math.floor(O[1]/g);(v.get(q)||v.set(q,[]).get(q)).push(O)}const m=(O,q,$)=>{const tt=Math.floor(O/g),j=Math.floor(q/g);for(let ct=tt-1;ct<=tt+1;ct++)for(let vt=j-1;vt<=j+1;vt++)for(const T of v.get(ct+","+vt)||[])if(Math.hypot(T[0]-O,T[1]-q)<$+T[3])return!0;return!1},p=[],x=(O,q,$,tt=1)=>{const j=ir[O],ct=Math.max(a(q,$),O===0?0:-10);p.push([q,O===0?Math.max(ct,-.6):ct,$,r()*Ri,O,j.h*tt*(.75+.5*r()),j.w*tt*(.8+.4*r()),r()])};function _(O,q,$){for(let tt=0;tt<O.length-1;tt++){const[j,ct]=O[tt],[vt,T]=O[tt+1],H=Math.hypot(vt-j,T-ct);if(!H)continue;const W=-(T-ct)/H,G=(vt-j)/H;for(let J=0;J<H;J+=q)$(j+(vt-j)*J/H,ct+(T-ct)*J/H,W,G)}}const M=[o.outline,...o.islands||[]].map(O=>[...O,O[0]]),S=[];for(const O of M)_(O,6,(q,$,tt,j)=>{for(const ct of[1,-1]){const vt=1+r()*2,T=q+tt*vt*ct,H=$+j*vt*ct,W=a(T,H);W<-.1&&W>-.6&&S.push([T,H])}});for(let O=0;O<(t?8:16)&&S.length;O++){const[q,$]=S[Math.floor(r()*S.length)];for(let tt=0;tt<8+r()*8;tt++)x(0,q+(r()-.5)*2.5,$+(r()-.5)*2.5)}const b=(O,q)=>{if(l(O,q)||d(O,q))return;const $=a(O,q);if($<.05||$>2.5)return;const tt=10+Math.floor(r()*12),j=r(),ct=j<.45?2:j<.75?1:3;for(let vt=0;vt<tt;vt++){const T=r()*Ri,H=Math.sqrt(r())*2.2,W=O+Math.cos(T)*H*1.4,G=q+Math.sin(T)*H;if(l(W,G))continue;const J=r();x(J<.7?ct:J<.85?2:J<.95?1:3,W,G,1-H*.08)}};for(const O of M)_(O,3,(q,$,tt,j)=>{if(!(r()>.45))for(const ct of[1,-1]){const vt=1.5+r()*3.5,T=q+tt*vt*ct,H=$+j*vt*ct;!l(T,H)&&m(T,H,10)&&b(T,H)}});const E=([O,q])=>O>-1200&&O<1300&&q>-900&&q<900,A=(n.meta.rivers||[]).filter(O=>O.name&&O.name.includes("Durgeon")&&O.line.some(E)).map(O=>O.line);for(const O of A)_(O,4,(q,$,tt,j)=>{if(!(r()>.5))for(const ct of[1,-1])b(q+tt*(2+r()*4)*ct,$+j*(2+r()*4)*ct)});for(let O=0;O<(t?250:600);O++){const q=r()*Ri,$=Math.sqrt(r())*320,tt=h[0]+Math.cos(q)*$,j=h[1]+Math.sin(q)*$,ct=a(tt,j);ct>.05&&ct<1.2&&!l(tt,j)&&!d(tt,j)&&x(3,tt,j)}const y=[];for(const O of A)_(O,10,(q,$,tt,j)=>{E([q,$])&&y.push([q,$,tt,j])});for(let O=0;O<5&&y.length;O++){const[q,$,tt,j]=y[Math.floor((O+.5)/5*y.length)],ct=q+tt*7,vt=$+j*7;for(let T=0;T<(t?80:220);T++){const H=ct+(r()+r()+r()-1.5)*8,W=vt+(r()+r()+r()-1.5)*8;!l(H,W)&&a(H,W)>.1&&x(4,H,W)}}const w=g1(),R={..._r.clone(Ht.fog),map:{value:w},grow:{value:new Array(Ui).fill(1)},bloom:{value:new Array(Ui).fill(0)},time:{value:0},wind:{value:.5},maxDist:{value:400},dry:{value:0},sunDir:{value:new X(0,1,0)},sunColor:{value:new Nt(1,1,1)},skyLight:{value:new Nt(.4,.45,.55)}},L=new Fe({uniforms:R,vertexShader:v1,fragmentShader:x1,fog:!0,side:Le});function B(O){const q=_1(),$=new Kn(new Float32Array(O*4),4),tt=new Kn(new Float32Array(O*4),4);q.setAttribute("iPos",$),q.setAttribute("iData",tt),q.instanceCount=0,q.boundingSphere=new ti(new X,1e6);const j=new Kt(q,L);return j.frustumCulled=!1,s.add(j),{g:q,iPos:$,iData:tt,fill(ct){ct.forEach((vt,T)=>{$.setXYZW(T,vt[0],vt[1],vt[2],vt[3]),tt.setXYZW(T,vt[4],vt[5],vt[6],vt[7])}),q.instanceCount=ct.length,$.needsUpdate=tt.needsUpdate=!0}}}B(p.length).fill(p);const P=t?2500:7e3,I=5,D=70,F=B(P),Y=new Nt,et=new X(1e9,0,0);function lt(O){if(O.position.distanceTo(et)<10)return;et.copy(O.position);const q=[],$=Math.floor((O.position.x-D)/I),tt=Math.floor((O.position.x+D)/I),j=Math.floor((O.position.z-D)/I),ct=Math.floor((O.position.z+D)/I);for(let vt=$;vt<=tt&&q.length<P;vt++)for(let T=j;T<=ct&&q.length<P;T++){const H=el(vt*73856093^T*19349663),W=(vt+.5)*I,G=(T+.5)*I;if(Math.hypot(W-O.position.x,G-O.position.z)>D||d(W,G)||l(W,G))continue;const J=a(W,G);if(J<.2||J>10||e&&e(W,G)<10||i&&(i(W,G,Y),Y.g-Math.max(Y.r,Y.b)<.005)||m(W,G,2))continue;const ht=5+Math.floor(H()*5),ut=Math.floor(H()*H()*14);for(let pt=0;pt<ut;pt++){const Et=H()<.65?ht:5+Math.floor(H()*5),Rt=W+(H()-.5)*I,U=G+(H()-.5)*I,C=ir[Et];q.push([Rt,a(Rt,U),U,H()*Ri,Et,C.h*(.7+.5*H()),C.w*(.8+.4*H()),H()])}}F.fill(q)}const ft=(O,q)=>Math.round((Date.UTC(2001,O,q)-Date.UTC(2001,0,1))/864e5),St=(O,q,$)=>Math.min(1,Math.max(0,($-O)/(q-O))),Mt=new wl;function it(O,q,$){$&&lt($);const tt=ft(q.month??5,q.day??20);ir.forEach((j,ct)=>{let vt=j.grow[0]===0?1:Math.min(St(j.grow[0],j.grow[0]+25,tt),1-St(j.grow[1]-10,j.grow[1]+10,tt));j.meadow&&tt>178&&(vt*=tt<200?.08:.3),R.grow.value[ct]=vt,R.bloom.value[ct]=Math.min(St(j.bloom[0],j.bloom[0]+12,tt),1-St(j.bloom[1]-12,j.bloom[1],tt))*.85}),R.dry.value=tt>300||tt<90?1:St(260,300,tt),R.time.value=Mt.getElapsedTime(),q.windSpeed!=null&&(R.wind.value=Math.min(2,q.windSpeed/5)),O&&(R.sunDir.value.copy(O.sunDir),R.sunColor.value.copy(O.sunColor),R.skyLight.value.copy(O.skyLight))}return{group:s,update:it,count:p.length}}class y1{constructor(){this.pos=[],this.nrm=[],this.col=[],this.pat=[],this.uv=[]}tri(t,e,i,s,r,o,a,l,c){const u=new X().subVectors(e,t),h=new X().subVectors(i,t),d=u.cross(h).normalize();[[t,o],[e,a],[i,l]].forEach(([f,v],g)=>{const m=c?c[g]:d;this.pos.push(f.x,f.y,f.z),this.nrm.push(m.x,m.y,m.z),this.col.push(s.r,s.g,s.b),this.pat.push(r),this.uv.push(v[0],v[1])})}quad(t,e,i,s,r,o=0,a){if(!a){const l=t.distanceTo(e),c=t.distanceTo(s);a=[[0,0],[l,0],[l,c],[0,c]]}this.tri(t,e,i,r,o,a[0],a[1],a[2]),this.tri(t,i,s,r,o,a[0],a[2],a[3])}box(t,e,i,s,r,o,a,l,c=0,u=!0){const h=Math.cos(a),d=Math.sin(a),f=(p,x,_)=>new X(t+p*h-_*d,e+x,i+p*d+_*h),v=s/2,g=o/2,m=[f(-v,0,-g),f(v,0,-g),f(v,0,g),f(-v,0,g),f(-v,r,-g),f(v,r,-g),f(v,r,g),f(-v,r,g)];this.quad(m[0],m[1],m[5],m[4],l,c),this.quad(m[1],m[2],m[6],m[5],l,c),this.quad(m[2],m[3],m[7],m[6],l,c),this.quad(m[3],m[0],m[4],m[7],l,c),u&&this.quad(m[4],m[5],m[6],m[7],l,c)}blob(t,e,i,s,r,o,a,l,c=9,u=1){const h=b1(u),d=[],f=[],v=new Map;for(let g=0;g<h.count;g++){const m=`${h.getX(g).toFixed(3)},${h.getY(g).toFixed(3)},${h.getZ(g).toFixed(3)}`;v.has(m)||v.set(m,.9+.2*l());const p=v.get(m),x=Math.max(h.getY(g),-.35);d.push(new X(t+h.getX(g)*s*p,e+x*r*p,i+h.getZ(g)*o*p)),f.push(new X(h.getX(g)/s,Math.max(x,0)/r+.15/r,h.getZ(g)/o).normalize())}for(let g=0;g<d.length;g+=3){const m=.9+.2*l(),p=a.clone().multiplyScalar(m*(.7+.35*Math.max(0,(d[g].y-e)/r)));this.tri(d[g],d[g+1],d[g+2],p,c,[d[g].x,d[g].y+d[g].z],[d[g+1].x,d[g+1].y+d[g+1].z],[d[g+2].x,d[g+2].y+d[g+2].z],[f[g],f[g+1],f[g+2]])}}tuft(t,e,i,s,r,o,a,l=26){for(let c=0;c<l;c++){const u=a()*Math.PI*2,h=.25+.6*a(),d=s*(.6+.5*a()),f=.006+.007*a(),v=Math.cos(u),g=Math.sin(u),m=De(t+v*r*a()*.4-g*f,e,i+g*r*a()*.4+v*f),p=De(m.x+g*2*f,e,m.z-v*2*f),x=De(t+v*d*h*.5,e+d*.7,i+g*d*h*.5),_=De(t+v*d*h,e+d*(.95-.3*h),i+g*d*h),M=o.clone().multiplyScalar(.75+.5*a()),S=De(v*.3,1,g*.3).normalize();this.tri(m,p,x,M.clone().multiplyScalar(.7),0,[0,0],[1,0],[0,1],[S,S,S]),this.tri(m,x,_,M,0,[0,0],[0,1],[0,2],[S,S,S])}}cyl(t,e,i,s,r,o,a,l=0,c=8){for(let u=0;u<c;u++){const h=u/c*Math.PI*2,d=(u+1)/c*Math.PI*2,f=(v,g,m)=>new X(t+Math.cos(v)*g,m,i+Math.sin(v)*g);this.quad(f(h,s,e),f(d,s,e),f(d,r,e+o),f(h,r,e+o),a,l,[[h*s,0],[d*s,0],[d*s,o],[h*s,o]])}}dome(t,e,i,s,r,o=7){for(let c=0;c<10;c++)for(let u=0;u<4;u++){const h=c/10*Math.PI*2,d=(c+1)/10*Math.PI*2,f=u/4*Math.PI/2,v=(u+1)/4*Math.PI/2,g=(m,p)=>new X(t+Math.cos(m)*Math.cos(p)*s,e+Math.sin(p)*s,i+Math.sin(m)*Math.cos(p)*s);this.quad(g(h,f),g(d,f),g(d,v),g(h,v),r,o,[[h*4,f*4],[d*4,f*4],[d*4,v*4],[h*4,v*4]])}}geometry(){const t=new ye;return t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("normal",new Yt(this.nrm,3)),t.setAttribute("color",new Yt(this.col,3)),t.setAttribute("pat",new Yt(this.pat,1)),t.setAttribute("puv",new Yt(this.uv,2)),t.computeBoundingSphere(),t}}const S1=[],b1=n=>S1[n]??=new Ml(1,n).getAttribute("position"),jt=(n,t,e)=>new Nt().setRGB(n,t,e,fn),De=(n,t,e)=>new X(n,t,e);function w1(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
  roughnessFactor = clamp(roughnessFactor + roughAdd, .08, 1.);`)},n}function E1(n,t,e,i){const{cx:s,cz:r,ang:o,L:a,W:l}=e,c=Math.cos(o),u=Math.sin(o),h=(P,I,D)=>De(s+P*c-D*u,I,r+P*u+D*c);let d=1/0,f=-1/0;for(const[P,I]of[[-a/2,-l/2],[a/2,-l/2],[a/2,l/2],[-a/2,l/2]]){const D=h(P,0,I),F=t.heightAt(D.x,D.z);d=Math.min(d,F),f=Math.max(f,F)}const v=d-.4,g=f+.25,m=g+e.eave,p=Math.tan(e.pitch)*l/2,x=m+p,_=e.wall,M=jt(.55,.54,.5),S=jt(.93,.93,.9),b=[[-a/2,-l/2],[a/2,-l/2],[a/2,l/2],[-a/2,l/2]];for(let P=0;P<4;P++){const[I,D]=b[P],[F,Y]=b[(P+1)%4],et=Math.hypot(F-I,Y-D);n.quad(h(I,v,D),h(F,v,Y),h(F,g,Y),h(I,g,D),M,7,[[0,0],[et,0],[et,g-v],[0,g-v]]),n.quad(h(I,g,D),h(F,g,Y),h(F,m,Y),h(I,m,D),_,3,[[0,0],[et,0],[et,m-g],[0,m-g]])}for(const P of[-1,1]){const I=h(P*a/2,m,-l/2),D=h(P*a/2,m,l/2),F=h(P*a/2,x,0);n.tri(I,D,F,_,3,[0,e.eave],[l,e.eave],[l/2,e.eave+p])}const E=.45,A=.35,y=.18,w=Math.hypot(l/2+E,(l/2+E)*Math.tan(e.pitch));for(const P of[-1,1]){const I=m-E*Math.tan(e.pitch),D=h(-a/2-A,I,P*(l/2+E)),F=h(a/2+A,I,P*(l/2+E)),Y=h(a/2+A,x,0),et=h(-a/2-A,x,0),lt=De(0,y,0),ft=[D,F,Y,et].map(St=>St.clone().add(lt));n.quad(ft[0],ft[1],ft[2],ft[3],e.roof,2,[[0,w],[a+2*A,w],[a+2*A,0],[0,0]]),n.quad(D,F,Y,et,jt(.42,.38,.33),4),n.quad(D,F,ft[1],ft[0],S,0);for(const St of[0,1]){const Mt=St?F:D,it=St?Y:et;n.quad(Mt,it,it.clone().add(lt).add(De(0,.05,0)),Mt.clone().add(lt).add(De(0,.05,0)),S,0)}}n.box(...[h(0,x+y-.02,0)].map(P=>[P.x,P.y,P.z])[0],a+2*A,.14,.26,o,e.roof.clone().multiplyScalar(.8),0);const R=(P,I,D,F,Y,et)=>{const lt=[[0,-1],[0,1],[-1,0],[1,0]][P],ft=(O,q,$)=>P<2?h(O,q,lt[1]*(l/2+$)):h(lt[0]*(a/2+$),q,O),St=jt(.1,.12,.14);n.quad(ft(I-F/2,D,.02),ft(I+F/2,D,.02),ft(I+F/2,D+Y,.02),ft(I-F/2,D+Y,.02),St,6,[[0,0],[F,0],[F,Y],[0,Y]]);const Mt=.07;n.quad(ft(I-F/2-Mt,D-Mt,.05),ft(I+F/2+Mt,D-Mt,.05),ft(I+F/2+Mt,D,.05),ft(I-F/2-Mt,D,.05),S),n.quad(ft(I-F/2-Mt,D+Y,.05),ft(I+F/2+Mt,D+Y,.05),ft(I+F/2+Mt,D+Y+Mt,.05),ft(I-F/2-Mt,D+Y+Mt,.05),S),n.quad(ft(I-F/2-Mt,D,.05),ft(I-F/2,D,.05),ft(I-F/2,D+Y,.05),ft(I-F/2-Mt,D+Y,.05),S),n.quad(ft(I+F/2,D,.05),ft(I+F/2+Mt,D,.05),ft(I+F/2+Mt,D+Y,.05),ft(I+F/2,D+Y,.05),S),Y>1&&n.quad(ft(I-F/2,D+Y/2-.03,.04),ft(I+F/2,D+Y/2-.03,.04),ft(I+F/2,D+Y/2+.03,.04),ft(I-F/2,D+Y/2+.03,.04),S);const it=ft(I,D-Mt-.06,.08);if(n.box(it.x,it.y,it.z,F+.3,.06,.16,o+(P<2?0:Math.PI/2),jt(.8,.78,.74),7),et>0){const O=Y*et;n.quad(ft(I-F/2,D+Y-O,.06),ft(I+F/2,D+Y-O,.06),ft(I+F/2,D+Y,.06),ft(I-F/2,D+Y,.06),jt(.92,.92,.9),4,[[0,0],[F*.02,0],[F*.02,O*18],[0,O*18]])}},L=1.05,B=1.25,k=e.storeys;for(const P of[0,1,2,3]){const I=P<2?a:l,D=Math.max(1,Math.floor((I-1.6)/(P<2?3.2:3.4)));for(let F=0;F<k;F++){const Y=g+.95+F*2.75;for(let et=0;et<D;et++){const lt=-I/2+I*(et+.5)/D;F===0&&et===(e.doorAt??-1)&&P===e.doorFace||R(P,lt,Y,L,B,e.shut??(i()<.4?1:i()*.6))}}P>=2&&(k===2||e.attic)&&R(P,0,m+.45,.8,.9,e.shut??.7)}if(e.doorFace!=null){const P=e.doorFace<2?a:l,I=Math.max(1,Math.floor((P-1.6)/(e.doorFace<2?3.2:3.4))),D=-P/2+P*((e.doorAt??0)+.5)/I,F=[[0,-1],[0,1],[-1,0],[1,0]][e.doorFace],Y=(et,lt,ft)=>e.doorFace<2?h(et,lt,F[1]*(l/2+ft)):h(F[0]*(a/2+ft),lt,et);n.quad(Y(D-.5,g,.03),Y(D+.5,g,.03),Y(D+.5,g+2.15,.03),Y(D-.5,g+2.15,.03),e.door??jt(.36,.24,.16),4,[[0,0],[1,0],[1,2.15],[0,2.15]])}for(const[P,I]of e.chimneys??[[a*.3,l*.12]]){const D=h(P,0,I),F=m+(l/2-Math.abs(I))*Math.tan(e.pitch)-.3;n.box(D.x,F,D.z,.5,x-F+.9,.5,o,jt(.55,.27,.18),8),n.box(D.x,x+.9,D.z,.62,.1,.62,o,jt(.5,.5,.48),7),n.cyl(D.x,x+1,D.z,.09,.08,.35,jt(.45,.3,.25),0,6)}if(e.solar){const{side:P,u0:I,u1:D,rows:F}=e.solar,Y=Math.tan(e.pitch),et=l/2-.6,lt=et-F*1.7*Math.cos(e.pitch),ft=(St,Mt)=>h(St,m+(l/2-Mt)*Y+.32,P*Mt);n.quad(ft(I,et),ft(D,et),ft(D,lt),ft(I,lt),jt(.05,.06,.08),5,[[0,0],[D-I,0],[D-I,F*1.7],[0,F*1.7]])}if(e.dish){const P=h(e.dish[0],0,e.dish[1]),I=m+(l/2-Math.abs(e.dish[1]))*Math.tan(e.pitch)+.7;n.cyl(P.x,I-.6,P.z,.025,.025,.7,jt(.6,.6,.6),0,5),n.blob(P.x,I+.1,P.z,.32,.32,.06,jt(.85,.85,.83),()=>.5,0,1)}return{eave:m,ridge:x,floor:g}}function T1(n){let t=null;for(let e=0;e<n.length;e++){const[i,s]=n[e],[r,o]=n[(e+1)%n.length],a=Math.atan2(o-s,r-i),l=Math.cos(a),c=Math.sin(a);let u=1/0,h=-1/0,d=1/0,f=-1/0;for(const[g,m]of n){const p=g*l+m*c,x=-g*c+m*l;u=Math.min(u,p),h=Math.max(h,p),d=Math.min(d,x),f=Math.max(f,x)}const v=(h-u)*(f-d);if(!t||v<t.area){const g=(u+h)/2,m=(d+f)/2;t={area:v,cx:g*l-m*c,cz:g*c+m*l,ang:a,L:h-u,W:f-d}}}return t.W>t.L&&([t.L,t.W]=[t.W,t.L],t.ang+=Math.PI/2),Math.cos(t.ang)<0&&(t.ang+=Math.PI),t}const A1=[[-762.5,-352],[-761.5,-338],[-757.5,-328.5],[-751.8,-320],[-747.6,-310],[-746,-298],[-745.7,-285],[-746.6,-270],[-747.6,-258],[-748.8,-246],[-750.2,-233],[-751.6,-220],[-753.2,-205],[-754.6,-190]],Se=3.7;function R1(n,{low:t}={}){const e=new Ne;e.name="avenue";let i=4242;const s=()=>(i=i*16807%2147483647)/2147483647,r=new y1,o=(T,H)=>n.heightAt(T,H),a=new go(A1.map(([T,H])=>De(T,0,H)),!1,"centripetal"),l=a.getLength(),c=Math.ceil(l/.5),u=[];for(let T=0;T<=c;T++){const H=T/c,W=a.getPointAt(H),G=a.getTangentAt(H);u.push({s:H*l,x:W.x,z:W.z,nx:G.z,nz:-G.x})}const h=T=>{let H=0;for(let W=0;W<u.length;W++)Math.abs(u[W].z-T)<Math.abs(u[H].z-T)&&(H=W);return H},d=(T,H)=>[u[T].x+u[T].nx*H,u[T].z+u[T].nz*H],f=u.map((T,H)=>{let W=0;for(const G of[-Se,0,Se])W+=o(...d(H,G));return W/3});for(let T=0;T<3;T++)for(let H=1;H<u.length-1;H++)f[H]=(f[H-1]+2*f[H]+f[H+1])/4;const v=(T,H,W,G,J,ht,ut)=>{const pt=typeof W=="function"?W:()=>W,Et=typeof G=="function"?G:()=>G,Rt=typeof J=="function"?J:()=>J;for(let U=T;U<H;U++){const C=d(U,pt(U)),Z=d(U,Et(U)),ot=d(U+1,Et(U+1)),mt=d(U+1,pt(U+1));r.quad(De(C[0],Rt(U,pt(U)),C[1]),De(Z[0],Rt(U,Et(U)),Z[1]),De(ot[0],Rt(U+1,Et(U+1)),ot[1]),De(mt[0],Rt(U+1,pt(U+1)),mt[1]),ht,ut,[[C[0],C[1]],[Z[0],Z[1]],[ot[0],ot[1]],[mt[0],mt[1]]])}},g=jt(.38,.38,.37),m=jt(.27,.27,.265),p=jt(.62,.61,.58),x=jt(.92,.92,.88),_=jt(.95,.78,.1),M=u.length-1;v(0,M,-Se,Se,(T,H)=>f[T]+.06,g,1);const S=h(-300);for(let T=0;T<M;T++){const H=u[T].s;(T<S||H%8<3)&&v(T,T+1,-.065,.065,W=>f[W]+.075,x,10)}const b=(T,H,W)=>{const G=h(T),J=G-2,ht=G+3;for(let ut=H+.25;ut+.5<=W;ut+=1)v(J,ht,ut,ut+.5,pt=>f[pt]+.078,x,10)};b(-246,-Se,Se),b(-221,-Se,Se);{const T=h(-262),H=h(-238),W=8;for(let G=T;G<H;G++){const J=(G-T)%W,ht=Math.floor((G-T)/W)%2,ut=J/W,pt=(J+1)/W,Et=ht?1.6+1.9*ut:3.5-1.9*ut,Rt=ht?1.6+1.9*pt:3.5-1.9*pt;v(G,G+1,U=>(U===G?Et:Rt)-.08,U=>(U===G?Et:Rt)+.08,U=>f[U]+.078,_,10)}v(T,H,Se-.45,Se-.33,G=>f[G]+.078,_,10)}for(const T of[-1,1]){const H=T*Se,W=T*(Se+.16);v(0,M,H,W,G=>f[G]+.2,p,7);for(let G=0;G<M;G++){const J=d(G,H),ht=d(G+1,H);r.quad(De(J[0],f[G]+.06,J[1]),De(ht[0],f[G+1]+.06,ht[1]),De(ht[0],f[G+1]+.2,ht[1]),De(J[0],f[G]+.2,J[1]),p,7)}v(0,M,T*(Se-.3),T*Se,G=>f[G]+.065,jt(.5,.49,.46),7)}const E=T=>T>-251?-764.8+(T+251)*.012:-757.2+(T+251)*.02,A=h(-279),y=h(-200),w=T=>(E(u[T].z)-u[T].x)/Math.max(.5,u[T].nx);v(A,y,T=>w(T),-3.8600000000000003,T=>f[T]+.2,m,1),v(0,A,-5.7,-3.8600000000000003,T=>f[T]+.2,jt(.42,.41,.4),1),v(y,M,-5.7,-3.8600000000000003,T=>f[T]+.2,jt(.42,.41,.4),1);const R=h(-266),L=h(-205);v(0,M,Se+.16,Se+2.6,T=>f[T]+.2,jt(.44,.43,.41),1),v(R,L,Se+2.6,Se+2.75,T=>f[T]+.28,p,7),v(R,L,Se+2.75,Se+6.2,T=>f[T]+.24,jt(.18,.16,.11),0),v(R,L,Se+6.2,Se+6.35,T=>f[T]+.28,p,7);for(let T=R+2;T<L-2;T+=2){const[H,W]=d(T,Se+4.4+(s()-.5)*1.2),G=f[T]+.24;s()<.6?r.blob(H,G,W,.9+.4*s(),.55+.35*s(),.9+.4*s(),jt(.19,.3,.09).multiplyScalar(.8+.4*s()),s,9,2):r.tuft(H,G,W,1.1+.5*s(),.5,jt(.5,.52,.22),s,90)}v(R,L,Se+6.35,Se+21,(T,H)=>Math.max(f[T],o(...d(T,H)))+.1,jt(.4,.4,.39),1);for(let T=R+6;T<L;T+=9)v(T,T+1,Se+8,Se+15,(H,W)=>Math.max(f[H],o(...d(H,W)))+.12,x,10);const B=jt(.6,.58,.55);for(const T of[-249.5,-253.5,-266,-270,-275.5,-240,-236]){const H=h(T),[W,G]=d(H,-4.45);r.dome(W,f[H]+.2,G,.27,B.clone().multiplyScalar(.9+.2*s()))}const k=(T,H,W)=>{const G=Math.max(o(T,H),f[h(H)]+.2);r.box(T,G,H,1.2,.7,1.2,W,jt(.4,.25,.15),4),r.box(T,G+.7,H,1.28,.06,1.28,W,jt(.36,.22,.13),4);for(let J=0;J<5;J++){const ht=s()*6.28,ut=s()*.35,pt=s()<.3?jt(.3,.12,.2):jt(.24,.38,.12);J<2?r.blob(T+Math.cos(ht)*ut,G+.7,H+Math.sin(ht)*ut,.25+.1*s(),.35+.2*s(),.25+.1*s(),pt,s,9,1):r.tuft(T+Math.cos(ht)*ut,G+.72,H+Math.sin(ht)*ut,.7+.3*s(),.2,pt,s,40)}};k(-760.5,-243.5,.2),k(-756.5,-261.5,.15),k(-741.3,-284,0);const P=[],I=jt(.24,.28,.27),D=(T,H,W)=>{const G=o(T,H)+.15,J=8.5;r.cyl(T,G,H,.11,.07,J,I,0,8),r.cyl(T,G,H,.14,.14,.5,I,0,8);const ht=T+W[0]*1.3,ut=H+W[1]*1.3,pt=De(T,G+J-.05,H),Et=De(T+W[0]*.6,G+J+.2,H+W[1]*.6),Rt=De(ht,G+J+.25,ut);for(const[U,C]of[[pt,Et],[Et,Rt]]){const Z=U.clone().add(C).multiplyScalar(.5),ot=U.distanceTo(C);r.box(Z.x,Z.y-.04,Z.z,ot,.08,.08,Math.atan2(C.z-U.z,C.x-U.x),I,0)}r.box(ht,G+J+.12,ut,.65,.16,.3,Math.atan2(W[1],W[0]),I,0),P.push(De(ht,G+J+.08,ut))};for(const T of[-257.5,-291,-228,-205]){const H=h(T),[W,G]=d(H,-4.3);D(W,G,[u[H].nx,u[H].nz])}for(const T of[-275,-240]){const H=h(T),[W,G]=d(H,Se+1.2);D(W,G,[-u[H].nx,-u[H].nz])}{const T=h(-249.5),[H,W]=d(T,Se+.55),G=f[T]+.2;r.cyl(H,G,W,.045,.045,2.6,_,0,6),r.box(H,G+2.05,W,.06,.55,.45,Math.atan2(u[T].nz,u[T].nx),jt(.95,.85,.2),0),r.box(H,G+1.55,W,.07,.4,.3,Math.atan2(u[T].nz,u[T].nx),jt(.9,.9,.88),0)}const F=(T,H,W,G)=>{const J=Math.max(o(T,H),f[h(H)])+.1,ht=Math.cos(W),ut=Math.sin(W),pt=(C,Z)=>[T+C*ht-Z*ut,H+C*ut+Z*ht],Et=(C,Z,ot,mt,dt,Ot,bt,Bt=0)=>{const[Vt,gt]=pt(C,ot);r.box(Vt,J+Z,gt,mt,dt,Ot,W,bt,Bt)};Et(-1,.45,0,5,2.55,2.3,G),Et(1.75,2.2,0,1.1,.75,2.2,G.clone().multiplyScalar(.97)),Et(2.35,.45,0,1.6,1.15,2.1,jt(.9,.9,.9)),Et(2.15,1.6,0,1.2,.62,2.04,jt(.08,.09,.1),6),Et(3.1,.5,0,.2,.45,2,jt(.15,.15,.16)),Et(-1,.4,0,5.2,.12,2.34,jt(.6,.62,.65)),Et(-1,1.5,0,5.04,.1,2.34,jt(.55,.58,.62));for(const[C,Z]of[[-2,1],[2.3,1],[-2,-1],[2.3,-1]]){const[ot,mt]=pt(C,Z);r.box(ot,J+.02,mt,.72,.66,.28,W,jt(.04,.04,.04),0)}for(const[C,Z,ot]of[[-1.8,1.16,1.2],[.2,1.16,.7],[-1.8,-1.16,1.2],[-3.52,0,1]]){const[mt,dt]=pt(C,Z);r.box(mt,J+1.75,dt,Z?ot:.03,.55,Z?.03:ot,W,jt(.09,.1,.11),6)}const[Rt,U]=pt(-.4,1.16);r.box(Rt,J+.55,U,.6,1.85,.03,W,jt(.85,.85,.85),0)};F(-726.5,-237,1.45,jt(.92,.92,.9)),F(-728.5,-228,1.5,jt(.94,.93,.9)),F(-731.5,-218.5,1.55,jt(.9,.9,.88));const Y=new Set,et=new Set,lt={"-786,-248":{storeys:2,eave:5.6,pitch:.7,wall:new Nt(.47,.62,.78),roof:jt(.38,.17,.12),shut:1,doorFace:0,doorAt:1,chimneys:[[-3,-1.2],[-4.3,-1.2]],attic:!0},"-776,-265":{storeys:1,eave:3,pitch:.66,wall:jt(.95,.94,.9),roof:jt(.6,.27,.16),doorFace:1,doorAt:1,chimneys:[[1.2,-.9]],solar:{side:1,u0:-5.5,u1:-1.2,rows:2},dish:[4.2,-2.6],attic:!0},"-774,-296":{storeys:1,eave:3.1,pitch:.7,wall:jt(.93,.9,.82),roof:jt(.58,.25,.17),doorFace:1,doorAt:0,chimneys:[[-2,.8]]}};for(let T=0;T<n.buildings.length;T++){const H=n.buildings[T];let W=H.r;W.length>3&&W[0][0]===W.at(-1)[0]&&W[0][1]===W.at(-1)[1]&&(W=W.slice(0,-1));let G=0,J=0;for(const[Et,Rt]of W)G+=Et,J+=Rt;if(G/=W.length,J/=W.length,!(G>-836&&G<-758&&J>-350&&J<-195)||H.u!=="Résidentiel"||W.length>9)continue;const ht=T1(W);if(ht.L*ht.W>260||ht.W<6)continue;const ut=`${Math.round(G)},${Math.round(J)}`,pt=lt[ut]||{storeys:H.h>6.2?2:1,eave:H.h>6.2?5.4:3,pitch:.62+.12*s(),attic:H.h>5,wall:jt(.9,.87,.8).multiplyScalar(.92+.1*s()),roof:jt(.55,.25,.16).multiplyScalar(.75+.35*s()),doorFace:s()<.5?0:1,doorAt:0,chimneys:[[ht.L*(s()-.5)*.5,ht.W*.1]]};E1(r,n,{...ht,...pt},s),Y.add(T),et.add(H)}const ft=(T,H)=>o(T,H),St=(T,H=[])=>{const W=jt(.92,.92,.89),G=jt(.24,.15,.1);for(let J=0;J<T.length-1;J++){const[ht,ut]=T[J],[pt,Et]=T[J+1],Rt=Math.hypot(pt-ht,Et-ut),U=Math.atan2(Et-ut,pt-ht),C=Math.max(1,Math.round(Rt/1));for(let Z=0;Z<C;Z++){const ot=Z/C,mt=(Z+1)/C,dt=(ot+mt)/2,Ot=ht+(pt-ht)*dt,bt=ut+(Et-ut)*dt;if(H.some(([gt,Ut,Zt])=>Math.hypot(gt-Ot,Ut-bt)<Zt/2))continue;const Bt=Math.max(ft(Ot,bt),f[h(bt)]+.2)-.15;r.box(Ot,Bt,bt,Rt/C+.01,.62,.22,U,W,3),r.box(Ot,Bt+.62,bt,Rt/C+.02,.05,.26,U,jt(.85,.85,.82),7);const Vt=Math.round(Rt/C/.13);for(let gt=0;gt<Vt;gt++){const Ut=ot+(mt-ot)*(gt+.5)/Vt;r.box(ht+(pt-ht)*Ut,Bt+.67,ut+(Et-ut)*Ut,.075,.72+.03*s(),.022,U,G.clone().multiplyScalar(.85+.3*s()),4,!0)}r.box(Ot,Bt+.82,bt,Rt/C,.07,.03,U,G,4),r.box(Ot,Bt+1.22,bt,Rt/C,.07,.03,U,G,4)}}for(const[J,ht,ut,pt]of H){const Et=Math.cos(pt),Rt=Math.sin(pt),U=Math.max(ft(J,ht),f[h(ht)]+.2)-.15;for(const C of[-1,1]){const Z=J+Et*C*(ut/2+.2),ot=ht+Rt*C*(ut/2+.2);r.box(Z,U,ot,.4,1.55,.4,pt,jt(.94,.94,.91),3),r.box(Z,U+1.55,ot,.48,.08,.48,pt,jt(.86,.86,.83),7)}ut<1.6&&r.box(J,U+.1,ht,ut,1.25,.05,pt,jt(.45,.32,.22),4)}},Mt=T=>[E(T),T];St([[-764.7,-251],[-764.4,-226.5],[-766.5,-224.8],[-778,-224.5]]),St([[-764.7,-251],[-757.4,-251.3],Mt(-278.5)],[[-761.3,-251.15,1.1,0],[-757.2,-262.5,3,Math.PI/2]]);for(const[T,H,W,G]of[[-757.3,-279,-754.3,-297]]){const J=Math.round(Math.hypot(W-T,G-H)/1.2),ht=Math.atan2(G-H,W-T);for(let ut=0;ut<J;ut++){const pt=(ut+.5)/J,Et=T+(W-T)*pt,Rt=H+(G-H)*pt,U=o(Et,Rt)-.1;r.box(Et,U,Rt,Math.hypot(W-T,G-H)/J+.01,.55,.25,ht,jt(.92,.92,.89),3)}for(const ut of[0,.45,1]){const pt=T+(W-T)*ut,Et=H+(G-H)*ut,Rt=o(pt,Et)-.1;r.box(pt,Rt,Et,.45,1.1,.45,ht,jt(.9,.89,.85),3),r.box(pt,Rt+1.1,Et,.55,.12,.55,ht,jt(.55,.3,.2),8)}}const it=(T,H,W,G)=>{for(let J=0;J<T.length-1;J++){const[ht,ut]=T[J],[pt,Et]=T[J+1],Rt=Math.hypot(pt-ht,Et-ut),U=Math.max(1,Math.round(Rt/.9));for(let C=0;C<=U;C++){const Z=C/U,ot=ht+(pt-ht)*Z,mt=ut+(Et-ut)*Z;r.blob(ot,o(ot,mt)-.1,mt,W*(.85+.3*s()),H*(.92+.1*s()),W*(.85+.3*s()),G.clone().multiplyScalar(.85+.3*s()),s,9,1)}}},O=jt(.12,.2,.08),q=jt(.2,.32,.1);it([[-778.5,-253.2],[-766,-252.6]],2.4,.9,O),it([[-765.5,-250],[-765.6,-244]],1.1,.7,q),it([[-765.4,-233],[-765.6,-228]],1.2,.8,q),it([[-758.3,-264.5],[-758.3,-276]],1.4,.8,q),it([[-768,-258.5],[-768,-253.8]],1.2,.7,q);for(const[T,H,W,G]of[[-770,-245.5,1.1,1.1],[-768.5,-232,1.3,1.4],[-772.5,-236,.9,1],[-760.5,-270,1.4,1.2],[-762,-275.5,1,1]])r.blob(T,o(T,H)-.1,H,W,G,W,jt(.2,.33,.1).multiplyScalar(.85+.3*s()),s,9,1);{const W=o(-775.6,-248.6);r.cyl(-775.6,W-.1,-248.6,.07,.06,1.2,jt(.3,.25,.2),4,6),r.blob(-775.6,W+.9,-248.6,1.6,1.15,1.45,jt(.27,.45,.1),s,9,2)}const $=w1(new sn({vertexColors:!0,roughness:.9,metalness:0,side:Le})),tt=new Kt(r.geometry(),$);tt.name="avenue-maisons",e.add(tt);const j=new dl({color:new Nt(1,.78,.45),toneMapped:!1}),ct=new Tu(new nn(.5,.04,.2),j,P.length);P.forEach((T,H)=>ct.setMatrixAt(H,new _e().makeTranslation(T.x,T.y,T.z))),e.add(ct);function vt(T,H={}){const W=H.night||0;j.color.setRGB(.25+3.5*W,.24+2.6*W,.22+1.4*W)}return{group:e,update:vt,replaced:Y,skip:T=>et.has(T),lamps:P,triangles:r.pos.length/9}}class _o extends Kt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new bn;const i=this,s=e.color!==void 0?new Nt(e.color):new Nt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||_o.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Ei,h=new X,d=new X,f=new X,v=new _e,g=new X(0,0,-1),m=new Ee,p=new X,x=new X,_=new Ee,M=new _e,S=this.camera,b=new vi(r,o,{samples:c,type:In}),E=new Fe({name:l.name!==void 0?l.name:"unspecified",uniforms:_r.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=M,this.material=E,this.onBeforeRender=function(A,y,w){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),v.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(v),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),v.extractRotation(w.matrixWorld),g.set(0,0,-1),g.applyMatrix4(v),g.add(f),x.subVectors(d,g),x.reflect(h).negate(),x.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(v),S.up.reflect(h),S.lookAt(x),S.far=w.far,S.updateMatrixWorld(),S.projectionMatrix.copy(w.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(S.projectionMatrix),M.multiply(S.matrixWorldInverse),M.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(S.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const L=S.projectionMatrix;_.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],_.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],_.z=-1,_.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(_)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,i.visible=!1;const B=A.getRenderTarget(),k=A.xr.enabled,P=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(b),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(y,S),A.xr.enabled=k,A.shadowMap.autoUpdate=P,A.setRenderTarget(B);const I=w.viewport;I!==void 0&&A.state.viewport(I),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}}_o.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Kc=new WeakMap;function Jc(n,t,e,i){const s=new vi(t,e,i),r=n?.domElement;if(!r?.addEventListener)return s;let o=Kc.get(r);return o||(o=new Set,Kc.set(r,o),r.addEventListener("webglcontextlost",()=>{for(const a of o)a.dispose()})),o.add(s),s}const Sn=(n,t,e)=>Math.max(t,Math.min(n,e));function Ge(n,t,e){const i=Sn((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Fs(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const C1=Fs(35881),jr=Float32Array.from({length:65536},()=>C1()*2-1);function ui(n,t){let e=Math.floor(n),i=Math.floor(t);n-=e,t-=i,n=n*n*(3-2*n),t=t*t*(3-2*t);const s=e&255,r=e+1&255,o=(i&255)<<8,a=(i+1&255)<<8;return(jr[s+o]*(1-n)+jr[r+o]*n)*(1-t)+(jr[s+a]*(1-n)+jr[r+a]*n)*t}const Qe=[26.4,5.82],ss=[{length:Qe[0],peak:4.6,heading:.48,spread:3.9,rms:.081},{length:Qe[1],peak:.96,heading:.26,spread:2.25,rms:.051}],wn=2*Math.PI,nl=.45,ts=n=>Math.sqrt(9.81*n+74e-6*n**3),Xn=(n,t)=>n<t/2?n:n-t,th=wn/ss[0].peak,P1=ts(th),D1=ss.map(({spread:n})=>{const t=Math.PI/1024;let e=0;for(let i=0;i<512;i++)e+=Math.cos((i+.5)*t)**n;return e*t/Math.sqrt(wn)});function L1(n,t,e){const{spread:i}=ss[e];let s=Math.max(0,n)**i;const r=Ge(1.15,2.75,t/th);if(r>0){const o=P1/ts(t),a=Math.min(Math.PI/4,2*Math.exp(-2.12*o)),l=.43-.145/3*(4*o*o-o**8),c=Math.acos(Math.min(1,Math.max(-1,n))),u=(c-a)/l,h=(c+a)/l,d=(c+a-wn)/l,f=(Math.exp(-.5*u*u)+Math.exp(-.5*h*h)+Math.exp(-.5*d*d))*D1[e]/l;s+=r*(f-s)}return .012+.96*s+.08*Math.max(0,-n)**(i*.53)}function uo(n,t=!1){const e=new Float32Array(4*n*n),i=Fs(3847103),s=t?-1:1;return ss.forEach(({length:r,peak:o,heading:a,rms:l},c)=>{const u=r/n,h=wn/r,d=wn/o;let f=0;for(let g=0;g<n;g++)for(let m=0;m<n;m++){const p=Xn(m,n),x=Xn(g,n),_=Math.hypot(p,x);if(!_||_>=n*nl)continue;const M=h*_,S=s*(Math.cos(a)*x+Math.sin(a)*p)/_,b=L1(S,M,c),E=1-Ge(.24,nl,_/n),A=b*E*E*Math.exp(-1.28*(d/M)**2)/M**4,y=Math.sqrt(-2*Math.log(Math.max(1e-7,i()))*A),w=wn*i(),R=4*(m+g*n)+2*c;e[R]=y*Math.cos(w),e[R+1]=y*Math.sin(w);const L=Math.sin(wn*p/n)/u,B=Math.sin(wn*x/n)/u;f+=.5*y*y*(L*L+B*B)}const v=l/Math.sqrt(f);for(let g=c*2;g<e.length;g+=4)e[g]*=v,e[g+1]*=v}),e}function eh(n,t,e,i){let s=0,r=0,o=0;const a=Float64Array.from({length:e},(l,c)=>Math.sin(wn*Xn(c,e)/e)**2);for(let l=0;l<e;l++)for(let c=0;c<e;c++){const u=4*(c+l*e)+2*i,h=a[c]+a[l];s+=h*(n[u]*n[u]+n[u+1]*n[u+1]),r+=h*(n[u]*t[u]+n[u+1]*t[u+1]),o+=h*(t[u]*t[u]+t[u+1]*t[u+1])}return r/Math.sqrt(s*o)}const Ci=(n,t)=>1/Math.sqrt(1-2*n*(1-n)*(1-t));function ho(n,t){const e=Array.from({length:t*t},(p,x)=>x*4).sort((p,x)=>n[x]**2+n[x+1]**2-n[p]**2-n[p+1]**2).slice(0,896),i=new Map;for(const p of e){const x=Xn(p/4%t,t),_=Xn(Math.floor(p/4/t),t),M=_<0||_===0&&x<0?-1:1,S=M*x,b=M*_,E=b*(t+1)+S;let A=i.get(E);A||(A={x:S,z:b,r:S*S+b*b,a:0,b:0,c:0,d:0},i.set(E,A)),A.a+=n[p],A.b+=n[p+1],A.c+=M*n[p+1],A.d-=M*n[p]}const s=[...i.values()].sort((p,x)=>p.r-x.r),r=[],o=new Float64Array(s.length*4),a=new Float64Array(s.length*2),l=new Uint16Array(a.length),c=Math.max(...s.map(({x:p,z:x})=>Math.max(Math.abs(p),Math.abs(x))));for(const[p,{x,z:_,a:M,b:S,c:b,d:E,r:A}]of s.entries())A!==r.at(-1)?.r&&r.push({r:A,omega:ts(Math.sqrt(A)*wn/Qe[0])}),r.at(-1).end=2*p+2,o[4*p]=M,o[4*p+1]=S,o[4*p+2]=b,o[4*p+3]=E,l[2*p]=2*(x+c),l[2*p+1]=2*(_+c);const u=new Float64Array(4*c+2),h=new Float64Array(u.length),d=new Float64Array(c+1),f=new Float64Array(u.length);for(let p=1;p<=c;p++){const x=Math.PI*p/t,_=Math.sin(2*x)*t/Qe[0];d[p]=(Math.sin(x)/x)**2,f[2*(c+p)]=_,f[2*(c-p)]=-_}function v(p,x,_){const M=wn*(x/Qe[0]-.5/t),S=Math.cos(M),b=Math.sin(M),E=2*c;let A=1,y=0;p[E]=1;for(let w=2;w<=E;w+=2){const R=A*S-y*b;y=A*b+y*S,A=R;const L=_?d[w>>1]:1;p[E+w]=p[E-w]=A*L,p[E+w+1]=y*L,p[E-w+1]=-y*L}}function g(p,x){if(!x)return;const _=Math.PI*x/Qe[0],M=2*Math.cos(_),S=2*c;let b=0,E=Math.sin(_);for(let A=1;A<=c;A++){const y=(E/(A*_))**2,w=A*2;p[S+w]*=y,p[S-w]*=y,p[S+w+1]*=y,p[S-w+1]*=y;const R=M*E-b;b=E,E=R}}let m=NaN;return(p,x,_,M,S)=>{if(m!==_){m=_;let E=0;for(const A of r){const y=Math.cos(A.omega*_),w=Math.sin(A.omega*_);for(;E<A.end;E+=2)a[E]=o[2*E]*y+o[2*E+1]*w,a[E+1]=o[2*E+2]*y+o[2*E+3]*w}}v(u,p,M),v(h,x,M);let b=0;if(M){S&&(g(u,S[0]),g(h,S[1]));let E=0,A=0;for(let y=0;y<a.length;y+=2){const w=l[y],R=l[y+1],L=u[w],B=u[w+1],k=h[R],P=h[R+1],I=L*k-B*P,D=L*P+B*k;b+=a[y]*I-a[y+1]*D;const F=-a[y]*D-a[y+1]*I;E+=F*f[w],A+=F*f[R]}return M[0]=E,M[1]=A,b}for(let E=0;E<a.length;E+=2){const A=l[E],y=l[E+1],w=u[A],R=u[A+1],L=h[y],B=h[y+1];b+=a[E]*(w*L-R*B)-a[E+1]*(w*B+R*L)}return b}}function I1(n,t){const e=t?64:128,i=uo(e),s=uo(e,!0),r=ss.map((k,P)=>eh(i,s,e,P)),o=ho(i,e),a=ho(s,e),l=new Qn(i,e,e,rn,En),c=new Qn(s,e,e,rn,En);l.needsUpdate=c.needsUpdate=!0;const u=(k=En)=>Jc(n,e,e,{depthBuffer:!1,type:k,format:ll,minFilter:xn,magFilter:xn,wrapS:Vn,wrapT:Vn}),h=u(In),d=u(),f=u();h.texture.magFilter=Xe,h.texture.minFilter=Xe;const v=Jc(n,e,e,{depthBuffer:!1,type:In,wrapS:Vn,wrapT:Vn,minFilter:Dn,generateMipmaps:!0});v.texture.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const g=new pl,m=new Ni(2,2),p={seed:{value:l},lake:{value:c},blend:{value:new X(0,1,1)},clock:{value:0},inputMap:{value:null},vertical:{value:!1},lengthPair:{value:new wt(...Qe)},subsize:{value:2}};function x(k){const P=new Fe({uniforms:p,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`const int n=${e};
        const float tau=6.283185307179586;
        uniform highp sampler2D seed, inputMap;
        uniform float clock;
        uniform vec2 lengthPair;
        uniform int subsize;
        uniform bool vertical;
        ${k}`}),I=new Kt(m,P);return I.frustumCulled=!1,I}const _=x(`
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
      if(dot(modes,modes)>=${(e*nl)**2}){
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
    }`),M=x(`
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
    }`),S=x(`
    vec2 h(ivec2 q){return texelFetch(inputMap,(q+ivec2(n))%n,0).rg;}
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy),d=ivec2(1,0);
      vec2 dx=h(p-d)-h(p+d);
      vec2 dz=h(p-d.yx)-h(p+d.yx);
      vec2 k=1.1*float(n)/lengthPair;
      gl_FragColor=.5+vec4(dx.x,dz.x,dx.y,dz.y)*k.xxyy;
    }`),b=(k,P)=>{n.setRenderTarget(P),n.render(k,g)};let E=-1,A=0,y=!1;function w(k,P=0){if(!y&&P===A&&k-E<.006&&k>=E)return;y=!1,E=k,A=P;const I=n.getRenderTarget();p.clock.value=k,p.seed.value=P===1?c:l,p.blend.value.set(P===1?0:P,Ci(P,r[0]),Ci(P,r[1])),b(_,d);let D=d;for(let F=0;F<2;F++){p.vertical.value=F!==0;for(let Y=e===128?2:4;Y<=e;Y*=4){p.subsize.value=Y,p.inputMap.value=D.texture;const et=Y===e&&F===1?h:D===d?f:d;b(M,et),D=et}}p.inputMap.value=h.texture,b(S,v),n.setRenderTarget(I)}function R(){const k=n.getRenderTarget(),P=n.getContext(),I=new Float32Array(e*e*4);n.setRenderTarget(h),P.readPixels(0,0,e,e,P.RGBA,P.FLOAT,I),n.setRenderTarget(k);const D=[],F=[];for(let ft=0;ft<2;ft++){let St=0,Mt=0;for(let it=ft;it<I.length;it+=4)Mt+=I[it]**2;F.push(Math.sqrt(Mt)/e);for(const[it,O]of[[0,0],[13,7],[e-5,e-1],[28,32],[26,5]]){let q=0;for(let $=0;$<e;$++)for(let tt=0;tt<e;tt++){const j=Xn(tt,e),ct=Xn($,e),vt=wn*Math.hypot(j,ct)/Qe[ft],T=wn*(j*it+ct*O)/e-ts(vt)*E,H=4*(tt+$*e)+2*ft,W=(1-A)*i[H]+A*s[H],G=(1-A)*i[H+1]+A*s[H+1];q+=W*Math.cos(T)-G*Math.sin(T)}q*=Ci(A,r[ft]),St=Math.max(St,Math.abs(q-I[4*(it+O*e)+ft]))}D.push(St)}let Y=0,et=0,lt=0;for(let ft=0;ft<e;ft+=5)for(let St=0;St<e;St+=5){const Mt=(St+.5)*Qe[0]/e,it=(ft+.5)*Qe[0]/e,O=B(Mt,it)-I[4*(St+ft*e)];Y+=O*O,et++,lt=Math.max(lt,Math.abs(O))}return{errors:D,rms:F,size:e,buoyancy:{rmse:Math.sqrt(Y/et),max:lt},glError:P.getError()}}const L=[0,0];function B(k,P,I=0,D=E,F=A,Y,et){const lt=Math.max(0,D+I);if(F===0)return o(k,P,lt,Y,et);if(F===1)return a(k,P,lt,Y,et);const ft=o(k,P,lt,Y,et),St=a(k,P,lt,Y&&L,et),Mt=Ci(F,r[0]);if(Y)for(let it=0;it<2;it++)Y[it]=Mt*((1-F)*Y[it]+F*L[it]);return Mt*((1-F)*ft+F*St)}return{texture:v.texture,height:h.texture,update:w,inspect:R,heightAt:B,invalidate(){y=!0}}}const se=64,$i=se*se,pi=se-1,fo=2*Math.PI,$r=n=>(n&3)<<4|n&12|n>>4&3;function U1(){const n=new Float64Array(se/4*6);for(let t=0;t<se/4;t++)for(let e=1;e<=3;e++){const i=fo*t*e/se,s=6*t+2*(e-1);n[s]=Math.cos(i),n[s+1]=Math.sin(i)}return n}const _n=U1();function Qc(n,t,e){for(let i=0;i<se;i++){const s=i*e,r=s+se*t;for(let o=1;o<se;o*=4){const a=o*t,l=_n.length/o;for(let c=s;c<r;c+=4*a)for(let u=0,h=c;u<_n.length;u+=l,h+=t){const d=h+a,f=d+a,v=f+a,g=n[d]*_n[u]-n[d+1]*_n[u+1],m=n[d]*_n[u+1]+n[d+1]*_n[u],p=n[f]*_n[u+2]-n[f+1]*_n[u+3],x=n[f]*_n[u+3]+n[f+1]*_n[u+2],_=n[v]*_n[u+4]-n[v+1]*_n[u+5],M=n[v]*_n[u+5]+n[v+1]*_n[u+4],S=n[h]+p,b=n[h+1]+x,E=n[h]-p,A=n[h+1]-x,y=g+_,w=m+M,R=g-_,L=m-M;n[h]=S+y,n[h+1]=b+w,n[f]=S-y,n[f+1]=b-w,n[d]=E-L,n[d+1]=A+R,n[v]=E+L,n[v+1]=A-R}}}}function N1(n,t,e){const i=[];for(let c=0;c<se;c++)for(let u=0;u<se;u++){const h=u+c*se;if((-u&pi)+(-c&pi)*se<=h||!(n[4*h]||n[4*h+1]))continue;const f=Xn(u,se)**2+Xn(c,se)**2;(i[f]??=[]).push(h)}const s=[],r=[],o=[];for(let c=1;c<i.length;c++){if(!i[c])continue;for(const h of i[c]){const d=h&pi,f=Math.floor(h/se);r.push(2*($r(d)+se*$r(f)),2*($r(-d)+se*$r(-f)));const v=4*h,g=4*((-d&pi)+se*(-f&pi));for(const m of[n,t])for(let p=0;p<4;p+=2){const x=v+p,_=g+p;o.push(.5*(m[x]+m[_]),.5*(m[x+1]+m[_+1]),.5*(m[x+1]-m[_+1]),.5*(m[_]-m[x]))}}const u=fo*Math.sqrt(c);s.push({end:r.length,long:ts(u/Qe[0]),short:ts(u/Qe[1])})}const a=new Uint16Array(r),l=new Float64Array(o);return function(u,h,d){u.fill(0);const f=Ci(d,e[0]),v=Ci(d,e[1]);let g=0,m=0;for(let p=0;p<s.length;p++){const{end:x,long:_,short:M}=s[p],S=Math.cos(h*_)*f,b=Math.sin(h*_)*f,E=Math.cos(h*M)*v,A=Math.sin(h*M)*v;for(;g<x;m+=16){const y=a[g++],w=a[g++],R=S*l[m]+b*l[m+1],L=S*l[m+2]+b*l[m+3],B=E*l[m+4]+A*l[m+5],k=E*l[m+6]+A*l[m+7],P=R+d*(S*l[m+8]+b*l[m+9]-R),I=L+d*(S*l[m+10]+b*l[m+11]-L),D=B+d*(E*l[m+12]+A*l[m+13]-B),F=k+d*(E*l[m+14]+A*l[m+15]-k);u[y]=P-F,u[y+1]=I+D,u[w]=P+F,u[w+1]=D-I}}}}function tu(n,t){const e=t===es?1:4,i=new Qn(new Uint16Array(n*n*e),n,n,t,In);return i.wrapS=i.wrapT=Vn,i.minFilter=i.magFilter=Xe,i}function eu(n){if(typeof Float16Array<"u"){const t=new Float16Array(n.buffer);return e=>t.set(e)}return t=>{for(let e=0;e<t.length;e++)n[e]=xr.toHalfFloat(t[e])}}function F1(n,t){const e=new Uint16Array(2*$i),i=eu(e),s=typeof Float16Array>"u"?null:new Float16Array(e.buffer),r=new Float32Array(4*$i),o=[];for(let c=se;c>=1;c>>=1){const u=c===se?t.image.data:new Uint16Array(c*c*4);t.mipmaps.push({width:c,height:c,data:u}),o.push({width:c,values:c===se?r:new Float32Array(u.length),write:eu(u)})}t.minFilter=Dn;const a=1.1*se/Qe[0],l=1.1*se/Qe[1];return c=>{if(i(c),s)c.set(s);else for(let h=0;h<c.length;h++)c[h]=xr.fromHalfFloat(e[h]);const u=n.image.data;for(let h=0;h<$i;h++){const d=h&pi,f=h*2,v=d===0?f+2*pi:f-2,g=d===pi?f-2*pi:f+2,m=f-2*se&2*$i-1,p=f+2*se&2*$i-1;u[h]=e[f],r[2*f]=.5+a*(c[v]-c[g]),r[2*f+1]=.5+a*(c[m]-c[p]),r[2*f+2]=.5+l*(c[v+1]-c[g+1]),r[2*f+3]=.5+l*(c[m+1]-c[p+1])}o[0].write(r);for(let h=1;h<o.length;h++){const d=o[h-1].values,{width:f,values:v,write:g}=o[h],m=8*f;let p=0;for(let x=0;x<f;x++)for(let _=0;_<f;_++){const M=2*x*m+8*_;for(let S=M;S<M+4;S++)v[p++]=.25*(d[S]+d[S+4]+d[S+m]+d[S+m+4])}g(v)}n.needsUpdate=t.needsUpdate=!0}}function z1(n){const t=uo(se),e=uo(se,!0),i=Qe.map((p,x)=>eh(t,e,se,x)),s=N1(t,e,i),r=ho(t,se),o=ho(e,se),a=new Float64Array($i*2),l=tu(se,es),c=tu(se,rn);c.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const u=F1(l,c);let h=-1,d=0,f=!0;function v(p,x=0){!f&&x===d&&p-h<.006&&p>=h||(f=!1,h=p,d=x,s(a,p,x),Qc(a,2,2*se),Qc(a,2*se,2),u(a))}function g(p,x,_=0,M=h,S=d){const b=Math.max(0,M+_);return S===0?r(p,x,b):S===1?o(p,x,b):((1-S)*r(p,x,b)+S*o(p,x,b))*Ci(S,i[0])}function m(){const p=[0,0],x=[0,0];for(let b=0;b<2;b++){for(let E=b;E<a.length;E+=2)x[b]+=a[E]*a[E];x[b]=Math.sqrt(x[b]/$i);for(const[E,A]of[[0,0],[13,7],[se-5,se-1],[28,32],[26,5]]){let y=0;for(let R=0;R<se;R++)for(let L=0;L<se;L++){const B=Xn(L,se),k=Xn(R,se),P=fo*Math.hypot(B,k)/Qe[b],I=fo*(B*E+k*A)/se-ts(P)*h,D=4*(L+se*R)+2*b,F=(1-d)*t[D]+d*e[D],Y=(1-d)*t[D+1]+d*e[D+1];y+=F*Math.cos(I)-Y*Math.sin(I)}const w=y*Ci(d,i[b])-a[2*(E+A*se)+b];p[b]=Math.max(p[b],Math.abs(w))}}let _=0,M=0,S=0;for(let b=0;b<se;b+=5)for(let E=0;E<se;E+=5){const A=g((E+.5)*Qe[0]/se,(b+.5)*Qe[0]/se)-a[2*(E+b*se)];_+=A*A,M++,S=Math.max(S,Math.abs(A))}return{errors:p,rms:x,size:se,buoyancy:{rmse:Math.sqrt(_/M),max:S},glError:n.getContext?.().getError(),portable:!0}}return{texture:c,height:l,update:v,heightAt:g,inspect:m,invalidate(){f=!0}}}function O1(n,t,e){return n.setRenderTarget?n.extensions.has("EXT_color_buffer_float")&&(!t||!0)?I1(n,t):z1(n):{texture:null,update(){}}}const Zr=9.81,B1=ss[0].heading;function k1(n,t){const e=Math.max(.5,n),i=Zr*t/(e*e),r=1/(3.5*(Zr/e)*Math.pow(i,-.33)),o=Zr*r*r/(2*Math.PI),a=.0016*e*e/Zr*Math.sqrt(i);return{Tp:r,Lp:o,Hs:a}}function nu(n,t){const i=Gn.isClockWise(n)?-1:1;return n.map((s,r)=>{const o=n[(r+n.length-1)%n.length],a=n[(r+1)%n.length],l=new wt(a.x-o.x,a.y-o.y).normalize();return new wt(s.x+i*l.y*t,s.y-i*l.x*t)})}function H1(n){const t=new Uint16Array(n.w*n.h);for(let i=0;i<t.length;i++)t[i]=xr.toHalfFloat(Math.max(-2,Math.min(4,-n.y[i])));const e=new Qn(t,n.w,n.h,es,In);return e.minFilter=e.magFilter=Xe,e.flipY=!1,e.needsUpdate=!0,e}const V1=`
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
`,G1=`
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
`;function W1(n,t,{low:e}){const{lake:i}=n.meta,s=([S,b])=>new wt(S,-b),r=new fr(nu(i.outline.map(s),1.5));for(const S of i.islands)r.holes.push(new $a(nu(S.map(s),-1)));const o=new Sl(r),a={name:"Lac de Vesoul-Vaivre",uniforms:_r.merge([Ht.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},windMap:{value:null},bedMap:{value:null},bedRect:{value:new Ee},time:{value:0},waveScale:{value:1},windForce:{value:.5},gustiness:{value:.6},kd:{value:2},glintScale:{value:1},roughness2:{value:.02},projScale:{value:1},windDir:{value:new wt(1,0)},windRot:{value:new wt(1,0)},sunDir:{value:new X(0,1,0)},sunColor:{value:new Nt(3,3,3)},skyLight:{value:new Nt(.5,.6,.8)},bodyColor:{value:new Nt},sandColor:{value:new Nt},mudColor:{value:new Nt}}]),vertexShader:V1,fragmentShader:G1},l=new wt;t.getDrawingBufferSize(l);const c=e?.4:.75,u=new _o(o,{textureWidth:Math.round(l.x*c),textureHeight:Math.round(l.y*c),clipBias:.002,shader:a,multisample:e?0:4});u.rotation.x=-Math.PI/2,u.name="lac";const h=u.material;h.fog=!0,h.transparent=!0,h.uniforms.color.value=new Nt(1,1,1);const d=H1(n.levels.lake),f=n.levels.lake;h.uniforms.bedMap.value=d,h.uniforms.bedRect.value.set(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0);const v=O1(t,e);h.uniforms.windMap.value=v.texture;const g={U:4,from:225,gustiness:.6,secchi:.8,clock:0,scale:1,force:.5,dir:new wt,rot:new wt};function m(S,b,E=1100){g.U=S,g.from=b;const A=(b+180)*Math.PI/180;g.dir.set(Math.sin(A),-Math.cos(A));const w=Math.atan2(g.dir.x,g.dir.y)-B1;g.rot.set(Math.cos(w),Math.sin(w));const R=k1(S,E);g.sea=R,g.scale=We.clamp(R.Lp/ss[0].peak,.18,1.6),g.force=Math.pow(We.clamp((S-.2)/9,0,1.2),.9),h.uniforms.roughness2.value=6e-4+.5*(.003+.00512*S)*Math.min(1,S/2)}function p(S){g.secchi=S,h.uniforms.kd.value=1.7/S;const b=1-We.smoothstep(S,.3,1.2);h.uniforms.bodyColor.value.setRGB(.068+.004*b,.072+.012*b,.064-.01*b)}m(4,225),p(.8);function x(S,b){const{rot:E,scale:A,force:y}=g,w=(E.x*S-E.y*b)/A,R=(E.y*S+E.x*b)/A;return v.heightAt?v.heightAt(w,R,0,g.clock)*A*y*.8:0}function _(S,b,E,A){A&&(h.uniforms.projScale.value=.5/Math.tan(A.fov*Math.PI/360)),g.clock+=S/Math.sqrt(g.scale),v.update(g.clock,0);const y=h.uniforms;y.time.value=b,y.waveScale.value=g.scale,y.windForce.value=g.force,y.gustiness.value=g.gustiness,y.windDir.value.copy(g.dir),y.windRot.value.copy(g.rot),y.sunDir.value.copy(E.sunDir),y.sunColor.value.copy(E.sunColor),y.skyLight.value.copy(E.skyLight)}function M(S,b){u.getRenderTarget().setSize(Math.round(S*c),Math.round(b*c))}return{mesh:u,update:_,setWind:m,setSecchi:p,heightAt:x,resize:M,state:g}}const X1=525,q1=.9635,Y1=.137,j1=.148/X1,$1=`
  vec2 base=horizontal*.148+wind+vec2(${q1},${Y1})+
    (cameraPosition.xz-cameraPosition.y*horizontal)*${j1};
`,iu=.2157;function Z1(n){const t=n?96:192,e=n?14:24,i=6360,s=i+iu,r=i+86,o=new Float32Array(t*e*6),a=new Float32Array(t*e*3);let l=0,c=0;for(let S=0;S<t;S++){const b=(S/(t-1))**2,E=Math.sqrt(r**2-s**2+(s*b)**2)-s*b;let A=0,y=0,w=0;for(let R=0;R<e;R++){const L=E*(R/e)**2,B=E*((R+1)/e)**2,k=.5*(L+B),P=Math.sqrt(s*s+k*k+2*k*s*b)-i,I=Math.exp(-P/8),D=Math.exp(-(P-iu)/1.35),F=Math.max(0,1-Math.abs(P-25)/15)/15,Y=(B-L)*I,et=(B-L)*D,lt=(B-L)*F;o[l++]=A+.5*Y,o[l++]=y+.5*et,o[l++]=w+.5*lt,o[l++]=Y,o[l++]=et,o[l++]=k/i,a[c++]=8*I,a[c++]=1.35*D,a[c++]=P<25?1-.5*Math.max(0,(P-10)/15)**2:.5*Math.max(0,(40-P)/15)**2,A+=Y,y+=et,w+=lt}}const u=new Uint16Array(t*8),h=new Qn(u,t,2,rn,In);h.minFilter=h.magFilter=Xe;const d=[.005802,.013558,.0331],f=[.012,.031,.0014],v=xr.toHalfFloat,g=new X;let m,p,x,_;function M(S,b,E,A){if(m===S&&p===b&&x===E&&_===A)return;m=S,p=b,x=E,_=A;const y=Math.max(.008,S*(1-.56*b)),w=.009+.009*A+.027*E+.015*b,R=16.8*(1-.23*E);for(let L=0;L<3;L++){let B=0,k=0;const P=d[L],I=w*(1.08-.08*L),D=f[L],F=6.31*P+1.35*I+D;g.setComponent(L,Math.exp(-F/Math.sqrt(y*y+.0013)));for(let Y=0;Y<t;Y++){let et=0,lt=0;for(let ft=0;ft<e;ft++){const St=o[B]*P+o[B+1]*I+o[B+2]*D,Mt=y+o[B+5]*.45,it=(a[k]*P+a[k+1]*I+a[k+2]*D)/Math.sqrt(Mt*Mt+.0013),O=Math.exp(-St-it);et+=o[B+3]*O,lt+=o[B+4]*O,B+=6,k+=3}u[4*Y+L]=v(R*P*et),u[4*(t+Y)+L]=v(R*I*.92*lt)}}h.needsUpdate=!0}return{update:M,lookup:h,direct:g}}function K1(n){const t=Fs(320839),e=Float32Array.from({length:256*256},()=>t()-.5),i=new Uint8Array(n*n*4);function s(l,c,u,h){l*=u,c*=u;const d=Math.floor(l),f=Math.floor(c),v=u-1,g=(d&v)+h,m=(d+1&v)+h,p=(f&v)<<8,x=(f+1&v)<<8;return l-=d,c-=f,l=l*l*(3-2*l),c=c*c*(3-2*c),(e[g+p]*(1-l)+e[m+p]*l)*(1-c)+(e[g+x]*(1-l)+e[m+x]*l)*c}function r(l,c,u){l*=u,c*=u;const h=Math.floor(l),d=Math.floor(c),f=u-1;let v=2;for(let g=d-1;g<=d+1;g++)for(let m=h-1;m<=h+1;m++){const p=(m&f)+((g&f)<<8),x=m+.5+.92*e[p]-l,_=g+.5+.92*e[p+128]-c;v=Math.min(v,x*x+_*_)}return .43-Math.sqrt(v)}const o=l=>Math.max(0,Math.min(255,Math.round(255*(.5+l))));for(let l=0;l<n;l++)for(let c=0;c<n;c++){const u=4*(c+n*l),h=c/n,d=l/n,f=h+.046*s(h,d,4,2)+.012*s(h,d,16,44),v=d+.046*s(h,d,4,15)+.012*s(h,d,16,98),g=s(f,v,4,22),m=s(f,v,8,58),p=s(f,v,32,64),x=s(f,v,64,128),_=r(f,v,16),M=r(f,v,32),S=.62*s(f,v,16,21)+.44*p+.34*x+.19*s(f,v,128,0);i[u]=o(.44*g+.37*m+.31*_+.18*M+.12*S),i[u+1]=o(S),i[u+2]=o(.56*s(f,v,8,42)+.38*s(f,v,16,0)+.28*p+.22*x),i[u+3]=o(.86*M+.37*x+.28*S)}const a=new Qn(i,n,n);return a.wrapS=a.wrapT=Vn,a.minFilter=Dn,a.magFilter=Xe,a.generateMipmaps=!0,a.needsUpdate=!0,a}const J1=`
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
    ${$1}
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
`;function Q1(n,t=!1){const e=Z1(t),i={lightDir:{value:n},clock:{value:0},gain:{value:1},desat:{value:0},night:{value:0},moonDir:{value:new X(0,1,0)},moonColor:{value:new Nt(0,0,0)},cirrusAmount:{value:1},puff:{value:1},cover:{value:0},cloudScale:{value:1},warm:{value:0},storm:{value:0},haze:{value:1},weather:{value:K1(t?256:512)},scattering:{value:e.lookup},solar:{value:e.direct}},s=new Fe({name:"Sierra atmosphere",uniforms:i,side:on,depthWrite:!1,defines:{LAYERS:t?4:7},vertexShader:`
      varying vec3 rd;
      void main() {
        rd=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w*.999999;
      }
    `,fragmentShader:J1}),r=new Kt(new Us(1100,24,16),s);return r.frustumCulled=!1,r.renderOrder=90,r.onBeforeRender=()=>e.update(i.lightDir.value.y,i.warm.value,i.storm.value,i.haze.value),r}const tx=`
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
`,ex=`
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
`,nx=`
  varying vec3 vWorld;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }
`,ix=`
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
`;function sx(){const n=new Ni(9e4,9e4,1,1).rotateX(Math.PI/2),t=new Fe({uniforms:{top:{value:new Nt},bottom:{value:new Nt},horizon:{value:new Nt},cover:{value:0},time:{value:0},visibility:{value:30},texture_:{value:.5}},vertexShader:nx,fragmentShader:ix,transparent:!0,depthWrite:!1,side:Le}),e=new Kt(n,t);e.name="stratus",e.frustumCulled=!1,e.renderOrder=-2,e.visible=!1;function i(s,r,o,a){const l=t.uniforms;if(l.cover.value=r.stratus||0,e.visible=l.cover.value>0,!e.visible)return;o&&e.position.set(o.position.x,r.stratusBase??900,o.position.z),l.time.value=a||0;const c=s.sunColor.r*.3+s.sunColor.g*.55+s.sunColor.b*.15,u=(r.stratusBright??1)*(.25+.2*c);l.top.value.setRGB(1,1,1.02).multiplyScalar(u*1.1),l.bottom.value.setRGB(.86,.87,.9).multiplyScalar(u*(1-.45*(r.stratusDark??.3))),l.horizon.value.copy(s.horizon),l.visibility.value=r.visibility,l.texture_.value=r.stratusTexture??.5}return{mesh:e,update:i}}function rx(){const t=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]],e=new Float32Array(2700),i=new Float32Array(2700),s=new Float32Array(2700),r=new Float32Array(900);let o=4242;const a=()=>(o=o*16807%2147483647)/2147483647,l=[];for(let f=0;f<150;f++){const v=a()*Math.PI*2,g=2500+Math.pow(a(),.7)*22e3,m=1300+Math.pow(a(),2.2)*6500,p=m*(.24+.16*a());l.push({c:[Math.cos(v)*g,1100+a()*400,Math.sin(v)*g],r:g,w:m,h:p,id:Math.floor(a()*997),rank:a()})}l.sort((f,v)=>v.r-f.r),l.forEach(({c:f,w:v,h:g,id:m,rank:p},x)=>{for(let _=0;_<6;_++){const M=(x*6+_)*3;e.set([t[_][0],t[_][1],0],M),i.set(f,M),s.set([v,g,m],M),r[x*6+_]=p}});const c=new ye;c.setAttribute("position",new He(e,3)),c.setAttribute("aCenter",new He(i,3)),c.setAttribute("aSize",new He(s,3)),c.setAttribute("aRank",new He(r,1)),c.boundingSphere=new ti(new X(0,1400,0),3e4);const u=new Fe({uniforms:{sunDir:{value:new X(0,1,0)},sunColor:{value:new Nt},ambient:{value:new Nt},horizon:{value:new Nt},visibility:{value:30},amount:{value:0},coverage:{value:.5},sizeScale:{value:1},tallness:{value:1},grey:{value:0}},vertexShader:tx,fragmentShader:ex,transparent:!0,depthWrite:!1,side:Le}),h=new Kt(c,u);h.name="cumulus",h.frustumCulled=!1,h.renderOrder=-1,h.visible=!1;function d(f,v){const g=u.uniforms;g.amount.value=v.cumulus||0,h.visible=g.amount.value>0,g.sunDir.value.copy(f.sunDir),g.sunColor.value.copy(f.sunColor),g.ambient.value.copy(f.skyLight).multiplyScalar(1.15),g.horizon.value.copy(f.horizon),g.visibility.value=v.visibility,g.coverage.value=v.cumCover??.5,g.sizeScale.value=v.cumSize??1,g.tallness.value=v.cumTall??1,g.grey.value=v.cumGrey??0}return{mesh:h,update:d}}ce.fog_fragment=ce.fog_fragment.replace("fogDensity * fogDensity * vFogDepth * vFogDepth","fogDensity * vFogDepth");const ox=[.2,.9,2.5,4.4,6.7,9.3,12.3],ax=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],zs={beau:{label:"Grand beau",storm:0,haze:.7,visibility:45,clouds:0},cumulus:{label:"Beau, cumulus",storm:.08,haze:.25,visibility:35,clouds:.4,cirrus:.1,puff:1,cover:-.13,gain:.78,cumulus:1,cumCover:.78,cumSize:1.2},bourgeonnant:{label:"Gros cumulus",storm:.2,haze:.6,visibility:30,clouds:.5,cirrus:.2,puff:1,cover:-.05,gain:.7,cumulus:1,cumCover:.85,cumSize:1.35,cumTall:1.5,cumGrey:.25,desat:.5},voile:{label:"Voilé",storm:.12,haze:1.3,visibility:22,clouds:.25,stratus:.9,stratusTexture:1,stratusBright:1.15,stratusDark:.35},couvert:{label:"Couvert",storm:.3,haze:1.2,visibility:12,clouds:.2,stratus:1,stratusTexture:.15,stratusBright:1.05,stratusDark:.15},nuageux:{label:"Nuageux",storm:.38,haze:1.1,visibility:18,clouds:.6,stratus:.75,stratusTexture:.8,stratusBright:.8,stratusDark:.8,cumulus:1,cumCover:1,cumSize:1.7,cumTall:.8,cumGrey:.6},brume:{label:"Brume",storm:.3,haze:2,visibility:7,clouds:.2,stratus:1,stratusTexture:.05,stratusBright:1,stratusDark:.1,stratusBase:300},orage:{label:"Orageux",storm:.85,haze:1.2,visibility:9,clouds:1}};function lx(n){const t=new X(0,1,0),e=Q1(t,!1);e.name="ciel",n.add(e);const i=rx();n.add(i.mesh);const s=sx();n.add(s.mesh);const r=new Ud(16777215,3),o=new Dd(10467544,4868666,1);n.add(r,r.target,o),n.fog=new ml(12110040,0);const a={year:2026,month:5,day:20,hours:17,sky:"beau",solar:null},l={sunDir:new X(0,1,0),sunColor:new Nt,skyLight:new Nt,horizon:new Nt},c=e.material.uniforms;function u(){const g=Qu(a.year,a.month,a.day,a.hours);a.solar=g;const m=g.direction;t.set(m.x,Math.max(-.02,m.y),m.z).normalize();const p=zs[a.sky],x=g.elevation,_=1-We.smoothstep(x,3,22);c.warm.value=_,c.storm.value=p.storm,c.haze.value=p.haze,c.gain.value=p.gain??.8,c.desat.value=p.desat??.35,c.cirrusAmount.value=p.cirrus??1,c.puff.value=p.puff??1,c.cover.value=p.cover??0,c.cloudScale.value=p.scale??1;const M=p.stratus||0,S=l.horizon.setRGB(.66,.79,.91).lerp(new Nt(1,.62,.38),_*.8*(1-M)).lerp(new Nt(.355,.435,.495),p.storm).lerp(new Nt(.74,.76,.78),M*.85),b=We.smoothstep(x,-3,6);S.multiplyScalar(.15+.85*b);const E=1-We.smoothstep(x,-9,-2);a.night=E;const A=Jv(a.year,a.month,a.day,a.hours);a.moon=A;const y=A.direction,w=We.smoothstep(A.elevation,-1,3),R=new Nt(1,.55,.26).lerp(new Nt(.92,.94,1),We.smoothstep(A.elevation,2,25)).multiplyScalar(A.phase*w);c.night.value=E,c.moonDir.value.set(y.x,y.y,y.z),c.moonColor.value.copy(R),S.lerp(new Nt(.014,.011,.008),E),n.fog.color.copy(S).multiplyScalar(.95),n.fog.density=3.912/(p.visibility*1e3);const L=c.solar.value,B=(1-.8*p.storm)*(1-.88*M*M);l.sunColor.setRGB(L.x,L.y,L.z).multiplyScalar(3.2*B*We.smoothstep(x,-1,4)),r.color.copy(l.sunColor).multiplyScalar(1/3.2),r.intensity=3.2,l.sunDir.copy(t),E>0&&(l.sunColor.lerp(R.clone().multiplyScalar(.05),E),E>.5&&A.elevation>-1&&l.sunDir.set(y.x,Math.max(.02,y.y),y.z).normalize(),r.color.copy(l.sunColor).multiplyScalar(1/3.2)),r.position.copy(l.sunDir).multiplyScalar(1e3),l.skyLight.setRGB(.32,.42,.6).lerp(new Nt(.42,.42,.44),p.storm).lerp(new Nt(.52,.53,.55),M).multiplyScalar((.25+.75*b)*(1+.3*p.storm+.5*M)),l.skyLight.multiplyScalar(1-.97*E).add(new Nt(.006,.0045,.003).multiplyScalar(E)),o.color.copy(l.skyLight).multiplyScalar(1.6),o.groundColor.setRGB(.25,.24,.17).multiplyScalar(.2+.8*b),o.intensity=1.25,i.update(l,p),s.update(l,p,h,d)}let h=null,d=0;function f(g){Object.assign(a,g),u()}function v(g,m,p){h=p||h,d=m,c.clock.value=m,u()}return u(),{sky:e,sun:r,hemi:o,env:l,state:a,set:f,update:v}}const Un=2*Math.PI;function $e(n,t,e,i=n.sampleRate,s=!1){const r=n.createBuffer(1,Math.round(i*t),i),o=r.getChannelData(0);e(o,i);let a=0,l=0;for(let u=0;u<o.length;u++)a+=o[u]*o[u],l=Math.max(l,Math.abs(o[u]));const c=s?1/Math.max(1e-4,l):Math.sqrt(o.length/Math.max(a,1e-6));for(let u=0;u<o.length;u++)o[u]*=c;return r}function qn(n,t,e,i,s,r,o=!1){const a=Un*i/t,l=Math.exp(-1/(s*t)),c=2*Math.cos(a);let u=-Math.sin(a),h=0;const d=Math.min(Math.ceil(5*s*t),o?n.length:n.length-e);for(let f=0;f<d;f++){const v=e+f;n[v>=n.length?v-n.length:v]+=r*h;const g=c*h-u;u=h,h=g,r*=l}}function cx(n,t,e){const i=e==="drops",s=e==="lap",r=i?.41:s?.79:.48;return $e(n,r,(o,a)=>{if(!i){let c=0,u=0;const h=s?.081:.008;for(let d=0;d<o.length;d++){const f=d/a,v=Math.min(1,f/h)*(1-f/r)**4;c+=(t()*2-1-c)*(s?.29:.48),u+=(c-u)*.04,o[d]=v*(.88*c+2.7*u)}qn(o,a,Math.floor(a*h),132+101*t(),.018,.27)}const l=i?11:s?74:52;for(let c=0;c<l;c++){const u=t()**2,h=Math.floor(u*a*r*.76),d=(i?970:370)*4.7**t(),f=(.16+.62*t())*(1-.67*u);qn(o,a,h,d,.0012+t()*.0034,f*(i?.88:.6))}for(let c=0;c<.003*a;c++)o[c]*=c/(.003*a),o[o.length-1-c]*=c/(.003*a)},Math.min(n.sampleRate,24e3),!0)}function ux(n,t){return $e(n,5.71,(e,i)=>{for(let s=0;s<4180;s++){const r=Math.floor(t()*e.length),o=850+3900*t(),a=.12+t()**4,l=Math.ceil(i*(.0013+t()*.007));let c=0;for(let u=0;u<l;u++)c+=(t()*2-1-c)*.62,e[(r+u)%e.length]+=a*c*(1-u/l)**2;s%3===0&&qn(e,i,r,o,.0024,a*.29,!0)}},Math.min(n.sampleRate,24e3))}function js(n,t,e,i,s=0){return $e(n,4.15,(r,o)=>{const a=1-Math.exp(-Un*e/o),l=1-Math.exp(-Un*i/o);let c=0,u=0;for(let h=0;h<r.length;h++)r[h]=t()*2-1;for(let h=-Math.floor(o*.07);h<r.length;h++){const d=r[h<0?h+r.length:h]+s*(u-c);c+=(d-c)*a,u+=(d-u)*l,h>=0&&(r[h]=u-c)}},Math.min(n.sampleRate,24e3))}function hx(n,t){return $e(n,5.21,(e,i)=>{const s=new Float32Array(Math.ceil(e.length/8));for(let g=0;g<820;g++){const m=Math.floor(t()*e.length),p=.65*Math.pow(15,t()),x=(65e-5+84e-5*t())*Math.sqrt(p),_=t()**2.5;qn(e,i,m,3260/p,x,.36*_,!0),s[m>>3]+=_*p}const r=Math.round(i*.21),o=Math.exp(-1/(i*.021)),a=1-Math.exp(-Un*65/i),l=1-Math.exp(-Un*300/i);let c=Fs(81933),u=0,h=0,d=0,f=0,v=0;for(let g=-r;g<e.length;g++){g===e.length-r&&(c=Fs(81933));const m=g<0?g+e.length:g;u*=o,m&7||(u+=s[m>>3]),h+=(u-h)*.019,d+=(c()*2-1-d)*l,f+=(d-f)*a,v+=(d-f-v)*.092,g>=0&&(e[g]+=v*h)}},Math.min(n.sampleRate,22050))}const po=2*Math.PI;function fx(n,t,e,i,s,r){const o=Math.floor(e*t),a=Math.min(t*.35,3260/i),l=Math.min(3.25/a,(65e-5+48e-5*r())*Math.sqrt(i)),c=Math.min(n.length,o+Math.ceil(l*5*t)),u=Math.exp(-1/(l*t)),h=.031+.084*r(),d=po*a/t;let f=1,v=0,g=0;const m=1-Math.exp(-1/(t*23e-5));for(let p=o;p<c;p++)v+=d*(1+h*(1-f)),n[p]+=s*Math.sin(v)*f*g,g+=(1-g)*m,f*=u}function dx(n,t,e,i,s,r,o,a){for(let l=0;l<a;l++){const c=e()**1.36,u=r*(.81-.28*c)*Math.exp(2.42*e()),h=o*(1-.6*c)*(.24+.76*e()**2);fx(n,t,i+c*s,u,h,e)}}function px(n,t,e,i,s,r,o,a){const l=Math.round(e*t),c=l+Math.round(i*t),u=c+Math.round(s*t),h=Math.min(u,n[0].length);for(let d=l;d<h;d++){const f=d<c?(d-l)/(c-l):(u-d)/(u-c),v=f*f*(3-2*f);n[0][d]+=r*v,n[1][d]+=o*v,n[2][d]+=a*v}}function mx(n,t,e,i){const s=x=>1-Math.exp(-po*x/e),r=s(51),o=s(330),a=s(1290),l=s(6100),c=s(27);let u=0,h=0,d=0,f=0,v=0,g=0,m=0,p=0;for(let x=0;x<n.length;x++){const _=i()*2-1;f+=(_-f)*r,v+=(_-v)*o,g+=(_-g)*a,m+=(_-m)*l,p+=(i()*2-1-p)*c;const M=1+Math.min(.77,Math.max(-.72,8*p));u+=(v-f-u)*o,h+=(g-v-h)*a,d+=(m-g-d)*l,n[x]+=M*(.49*u*t[0][x]+.38*h*t[1][x]+.44*d*t[2][x])}}function gx(n,t,e){const i=Math.min(n.sampleRate,32e3),s=e==="catch"?.255+.071*t():e==="pull"?.324+.062*t():.452+.108*t(),r=n.createBuffer(1,Math.ceil(i*s),i),o=r.getChannelData(0),a=Array.from({length:3},()=>new Float32Array(o.length)),l=(...x)=>px(a,i,...x),c=(...x)=>dx(o,i,t,...x),u=.81+.42*t();if(e==="catch"){const x=.012+.019*t(),_=.74+.43*t();l(0,x,.099,.52,.48,.151),l(x,.035*_,.169,.72*u,.44*_,.095),l(.041,.073*_,.13,.34,.285,.056),c(.008,.114*u,.82,.192,71),c(x+.028*_,.141,1.27*u,.217,103),c(.109+t()*.043,.131,1.18*u,.154,68)}else if(e==="pull"){l(0,.115,s-.115,1.22,.47,.061);for(let x=0;x<5;x++){const _=.007+(.64*x+t()*.43)*s/4;l(_,.016+t()*.025,.082,.36+t()*.38,.194,.016),c(_+.006,.077,1.32*u,.102+t()*.072,26)}}else{l(0,.045,.214,.44,.54,.146),c(.013,.142,.83,.219,97);const x=.033+.07*t();l(x,.041,.151,.32,.23,.097),c(x,.165,1.28,.195,53);for(let _=0;_<12;_++){const M=(_+t())/12,S=.104+(s-.139)*M,b=(.38+.62*t())*(1-.61*M);l(S,.002,.014+.018*t(),.257*b,.192*b,.103*b),c(S,.028,.82+.54*t(),.149*b,10)}}mx(o,a,i,t);const h=1-Math.exp(-po*(e==="pull"?83:125)/i);let d=0,f=1e-8,v=0,g=0;const m=1-Math.exp(-po*(e==="pull"?2150:6350)/i);for(let x=0;x<o.length;x++){v+=(o[x]-v)*m,g+=(v-g)*m,d+=(g-d)*h;const _=Math.min(1,x/(.0016*i),(o.length-1-x)/(.016*i));o[x]=(g-d)*_*_*(3-2*_),f=Math.max(f,Math.abs(o[x]))}const p=.75/f;for(let x=0;x<o.length;x++)o[x]*=p;return r}function vx(n,t=Math.random){const e=i=>Array.from({length:6},()=>gx(n,t,i));return{catch:e("catch"),pull:e("pull"),release:e("release")}}const Tn=n=>Math.min(n.sampleRate,32e3),Li=n=>Math.sin(Math.PI*n)**2;function qe(n,t,e,i,s,r,o=[1],a=null){const l=Math.floor(e*t),c=Math.floor(i*t);let u=0;for(let h=0;h<c&&l+h<n.length;h++){const d=h/c,f=s(d);u+=Un*f/t;let v=0;for(let g=0;g<o.length&&!((g+1)*f>t*.45);g++)v+=o[g]*Math.sin((g+1)*u);n[l+h]+=r(d)*v*(a?a(h/t):1)}}const Ln=(n,t)=>e=>n*Math.pow(t/n,e),As=(n,t=1.5)=>e=>Math.min(1,e/n)*(1-e)**t;function xx(n,t){const e=t()<.3;return $e(n,e?.3:.42,(i,s)=>{if(e){for(const a of[0,.13])qe(i,s,.01+a,.05,Ln(1550,1250),As(.08,1.2),[1,.5,.25]);return}const r=880+180*t(),o=45+20*t();qe(i,s,.01,.2,a=>r*(1+.12*Math.sin(Math.PI*a)-.05*a),As(.05,.6),[1,.8,.6,.45,.3,.2],a=>.3+.7*Math.abs(Math.sin(Math.PI*o*a))**3),qe(i,s,.25,.1,Ln(r*1.05,r*.85),As(.1,1.5),[1,.6,.3])},Tn(n),!0)}function _x(n,t){const e=3+Math.floor(t()*4),i=.26+.06*t(),s=230+40*t(),r=a=>Math.exp(-(((a-1100)/380)**2))+.6*Math.exp(-(((a-2400)/520)**2))+.08,o=Array.from({length:18},(a,l)=>r((l+1)*s)/Math.sqrt(l+1));return $e(n,e*i+.25,(a,l)=>{for(let c=0;c<e;c++){const u=1-.55*c/e,h=.16+.05*t()-.015*c;qe(a,l,.01+c*i,h,d=>s*(1+.08*Math.min(1,d/.2)-.14*Math.max(0,d-.2))*(1-.03*c),d=>u*Math.min(1,d/.06)*(1-d)**.8,o,d=>1+.25*Math.sin(Un*31*d))}},Tn(n),!0)}function Mx(n,t){if(t()<.3){const s=12+Math.floor(t()*9),r=11+3*t();return $e(n,s/r+.1,(o,a)=>{for(let l=0;l<s;l++){const c=Math.floor((l/r+.004*t())*a),u=Math.sin(Math.PI*(l+.5)/s)**.7;qn(o,a,c,1700+500*t(),.006,u),qn(o,a,c,620+80*t(),.011,.6*u)}},Tn(n),!0)}const e=.42+.2*t(),i=280+60*t();return $e(n,e+.05,(s,r)=>{const o=Math.floor(e*r);let a=0,l=0,c=0;for(let u=0;u<o;u++){const h=u/o;l+=(t()*2-1-l)*.002;const d=i*(1+.1*Math.sin(Math.PI*h)-.12*h)*(1+1.6*l);a+=Un*d/r;let f=0;for(let g=1;g<=14&&g*d<r*.45;g++){const m=g*d;f+=Math.sin(g*a)*(Math.exp(-(((m-900)/420)**2))+.7*Math.exp(-(((m-2e3)/600)**2))+.1)/Math.sqrt(g)}c+=(t()*2-1-c)*.5;const v=Math.min(1,h/.07)*(1-h)**.7;s[u]=v*(f*(.65+.35*Math.sin(a/2))+.5*c*(.5+.5*Math.sin(a)))}},Tn(n),!0)}function yx(n,t){return $e(n,2.4,(e,i)=>{let s=.02;const r=4+Math.floor(t()*3),o=3+Math.floor(t()*3);for(let a=0;a<r;a++,s+=.115){const l=6e3-1100*a/r;qe(e,i,s,.06,Ln(l,l*.78),Li,[1,.12])}for(let a=0;a<o;a++,s+=.075){const l=4300-500*a/o;qe(e,i,s,.05,Ln(l,l*.85),Li,[1,.1])}qe(e,i,s+.02,.2,Ln(5600,2500),a=>Math.min(1,a/.1)*(1-a)**.5,[1,.15]),qe(e,i,s+.24,.09,a=>2800+800*Math.sin(Math.PI*a),Li,[1,.1])},Tn(n),!0)}function Sx(n,t){return $e(n,2.6,(e,i)=>{let s=.02;const r=14+Math.floor(t()*7);for(let l=0;l<r;l++){const c=.03+.04*t(),u=2500+3500*t();qe(e,i,s,c,Ln(u,u*(.7+.7*t())),h=>.35*Li(h),[1,.1]),s+=c+.01+.02*t()}const o=[2400,3e3,2700,3400,2900,3200],a=4+Math.floor(t()*3);for(let l=0;l<a;l++,s+=.16){const c=o[(l+Math.floor(t()*3))%o.length];qe(e,i,s,.12,u=>c*(1+.06*u)*(1+.03*Math.sin(Un*3*u)),Li,[1,.08])}},Tn(n),!0)}function bx(n,t){return $e(n,2.4,(e,i)=>{let s=.02;const r=3+Math.floor(t()*3);for(let a=0;a<r;a++){const l=.2+.15*t(),c=1700+1e3*t(),u=1700+1e3*t();qe(e,i,s,l,h=>(c+(u-c)*h)*(1+.1*Math.sin(Math.PI*h))*(1+.015*Math.sin(Un*6*h)),h=>Math.min(1,h/.15)*(1-h)**.6,[1,.15,.05]),s+=l+.04+.05*t()}const o=4+Math.floor(t()*5);for(let a=0;a<o;a++,s+=.045){const l=5e3+2500*t();qe(e,i,s,.03,Ln(l,l*.8),c=>.3*Li(c),[1])}},Tn(n),!0)}function wx(n,t){return $e(n,2.6,(e,i)=>{let s=.02;const r=[0,1,2].sort(()=>t()-.5).slice(0,2);for(const o of r){if(o===0)for(let a=0;a<4+Math.floor(t()*3);a++,s+=.11)qn(e,i,Math.floor(s*i),2200+200*t(),.004,.7),qe(e,i,s+.004,.03,Ln(1500,1200),As(.1,2),[1,.3]);else if(o===1){const a=5+Math.floor(t()*4),l=1400+300*t();for(let c=0;c<a;c++,s+=.19)qe(e,i,s,.12,Ln(l,l*.93),u=>(.2+.8*c/a)*Li(u),[1,.05])}else{const a=3300+500*t(),l=a*.8;for(let c=0;c<10;c++,s+=.04)qe(e,i,s,.03,c%2?Ln(l,l*.9):Ln(a,a*.9),Li,[1,.1])}s+=.12}},Tn(n),!0)}function Ex(n,t){const e=.5+.4*t(),i=2100+500*t(),s=45+20*t();return $e(n,e+.03,(r,o)=>{qe(r,o,.01,e,a=>i*(1-.1*a),a=>Math.min(1,a/.08)*(1-a)**.6,[.3,1,.8,.45],a=>.35+.65*(Math.sin(Un*s*a)>0?1:.2))},Tn(n),!0)}function Tx(n,t){if(t()<.35){const r=3+Math.floor(t()*2),o=600+120*t();return $e(n,r*.5,(a,l)=>{for(let c=0;c<r;c++)qe(a,l,.01+c*.5,.11,Ln(o,o*.92),As(.15,1),[1,.35,.1],u=>.6+.4*Math.sin(Un*38*u))},Tn(n),!0)}const e=.7+.7*t(),i=20+15*t(),s=1100+500*t();return $e(n,e+.05,(r,o)=>{let a=.01;for(;a<e;){const l=a/e,c=Math.sin(Math.PI*l)**.7;qe(r,o,a,.01,()=>s,As(.2,2),[1,.6,.4].map(u=>u*c)),qn(r,o,Math.floor(a*o),420,.004,.5*c),a+=1/(i*(1+.3*l))}},Tn(n),!0)}function Ax(n,t){const e=4400+400*t(),i=.3+.15*t();return $e(n,4.3,(s,r)=>{for(let o=.05;o<4.2;o+=i*(.92+.16*t())){const a=3+(t()<.5?1:0);for(let l=0;l<a;l++)qe(s,r,o+l*.033,.018,()=>e,c=>Math.sin(Math.PI*c)**.5,[1,.05])}},Tn(n))}function Rx(n,t){const e=900+500*t();return $e(n,.9,(i,s)=>{const r=[1,2.756,5.404,8.933],o=[1,.6,.35,.2],a=[.32,.17,.085,.045];for(let c=0;c<4;c++)e*r[c]<s*.45&&qn(i,s,0,e*r[c],a[c]*(.8+.4*t()),o[c]);qn(i,s,0,3800+800*t(),9e-4,.5);let l=0;for(let c=0;c<.012*s;c++)l+=(t()*2-1-l)*.2,i[c]+=.6*l*(1-c/(.012*s))},Tn(n),!0)}function Cx(n,t){return $e(n,3.3,(e,i)=>{for(let s=.01;s<3.2;s+=.07+.14*t()){const r=Math.floor(s*i),o=Math.floor((.025+.045*t())*i),a=.4+.6*t();let l=0;for(let c=0;c<o&&r+c<e.length;c++)l+=(t()*2-1-l)*.28,e[r+c]+=a*l*(1-c/o)**2;qn(e,i,r,140+80*t(),.02,.5*a)}},Math.min(n.sampleRate,24e3))}function Px(n,t){return $e(n,4.2,(e,i)=>{for(let s=0;s<7e3;s++){const r=Math.floor(t()*e.length),o=Math.ceil(i*(.002+.006*t())),a=.1+t()**3;let l=0,c=0;for(let u=0;u<o;u++)l+=(t()*2-1-l)*.9,c+=(l-c)*.25,e[(r+u)%e.length]+=a*(l-c)*(1-u/o)**2}},Math.min(n.sampleRate,24e3))}const Dx=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],Xi={x:-662,z:-322,r:13},Pn=(n,t,e)=>Ge(t-.4,t+.4,n)*(1-Ge(e-.4,e+.4,n)),sr=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),Lx=[{id:"gallinule",make:xx,habitat:"reeds",every:16,level:.07,act:n=>(.7+.3*Pn(n.m,2.5,7))*(.8-.2*n.night)},{id:"colvert",make:_x,habitat:"water",every:22,level:.06,act:n=>1-.6*n.night},{id:"heron",make:Mx,habitat:"island",every:26,level:.06,ref:20,act:n=>(.45+.55*Pn(n.m,1.5,6))*(.3+.6*(n.dawn+n.dusk)+.3*n.night)},{id:"pinson",make:yx,habitat:"trees",every:9,level:.055,perch:!0,act:n=>Pn(n.m,1.6,6.5)*n.day*(.6+.6*n.dawn)},{id:"fauvette",make:Sx,habitat:"trees",every:11,level:.055,perch:!0,act:n=>Pn(n.m,3.2,7)*n.day*(.6+.6*n.dawn)},{id:"merle",make:bx,habitat:"trees",every:13,level:.055,perch:!0,act:n=>Pn(n.m,2,6.8)*(.25*n.day+.9*(n.dawn+n.dusk))},{id:"rossignol",make:wx,habitat:"shrubs",every:6,level:.05,perch:!0,act:n=>Pn(n.m,3.5,5.8)*(.25*n.day+n.night)},{id:"martinet",make:Ex,habitat:"sky",every:7,level:.03,group:[3,6],act:n=>Pn(n.m,4,7.2)*(sr(n.h,20.3,1.5)+.35*sr(n.h,8,1.5))*(1-n.night)},{id:"grenouille",make:Tx,habitat:"reeds",every:4,level:.03,act:n=>Pn(n.m,2.2,7)*(n.night+.5*n.dusk+.15*n.day*Pn(n.m,4.5,7))}];function Ix(n){const t=n.meta.lake,e=t.islands||[],i=[t.outline,...e],s=[];for(const f of i)for(let v=0;v<f.length;v++){const[g,m]=f[v],[p,x]=f[(v+1)%f.length],_=Math.max(1,Math.round(Math.hypot(p-g,x-m)/4));for(let M=0;M<_;M++)s.push(g+(p-g)*M/_,m+(x-m)*M/_)}const r=(f,v,g)=>{let m=!1;for(let p=0,x=g.length-1;p<g.length;x=p++){const[_,M]=g[p],[S,b]=g[x];M>v!=b>v&&f<(S-_)*(v-M)/(b-M)+_&&(m=!m)}return m},o=e[0]?e[0].reduce((f,[v,g])=>[f[0]+v/e[0].length,f[1]+g/e[0].length],[0,0]):null,a=(f,v)=>{let g=0;for(const m of Dx)g+=m.w*Math.exp(-((f-m.x)**2+(v-m.z)**2)/(2*m.r*m.r));return g},l=25,c=new Map;let u=!1;function h(f){for(const[v,g,m,,p]of f){const x=Math.floor(v/l)+","+Math.floor(g/l);c.has(x)||c.set(x,[]),c.get(x).push([v,g,m,p===1])}u=!0}function d(f,v,g,m){const p=Math.floor((f-g)/l),x=Math.floor((f+g)/l),_=Math.floor((v-g)/l),M=Math.floor((v+g)/l);for(let S=p;S<=x;S++)for(let b=_;b<=M;b++){const E=c.get(S+","+b);if(E)for(const A of E){const y=Math.hypot(A[0]-f,A[1]-v);y<g&&m(A,y)}}}return{island:o,addTrees:h,get treesReady(){return u},onWater:(f,v)=>r(f,v,t.outline)&&!e.some(g=>r(f,v,g)),reeds:a,shore(f,v){let g=1/0,m=0,p=0;for(let x=0;x<s.length;x+=2){const _=(s[x]-f)**2+(s[x+1]-v)**2;_<g&&(g=_,m=s[x],p=s[x+1])}return{d:Math.sqrt(g),x:m,z:p}},pickShore(f,v,g,m,p=()=>1){let x=0,_=null,M=null;for(let S=0;S<s.length;S+=2){const b=Math.hypot(s[S]-f,s[S+1]-v);if(b>g)continue;const E=p(s[S],s[S+1])/(1+b/40);E<=0||(x+=E,m()*x<E&&(_=s[S],M=s[S+1]))}return _===null?null:[_,M]},canopy(f,v){let g=0,m=0;return d(f,v,60,(p,x)=>{const _=Math.min(1,p[2]/15)/(1+(x/14)**2);g+=_,p[3]&&(m+=_)}),{all:Math.min(1.5,g/3),poplar:Math.min(1.5,m/2)}},pickTree(f,v,g,m){let p=0,x=null;return d(f,v,g,(_,M)=>{const S=1/(1+M/30);p+=S,m()*p<S&&(x=_)}),x}}}function Ux(n,t={}){const e=t.solo?new Set(t.solo):null,i=Fs(496239),s=Ix(n);let r,o,a,l=!1,c=!0,u=-1,h,d=0,f=0,v=0,g=0,m=0,p=-1;const x={},_={},M=Lx.map(it=>({...it,next:0,pos:null,until:0})),S={shore:{d:1e3,x:0,z:0},onWater:!1,reeds:0,canopy:{all:0,poplar:0}},b={};t.trees?s.addTrees(t.trees):n.url&&fetch(n.url("trees.json")).then(it=>it.json()).then(s.addTrees).catch(()=>{});function E(it,O,q=.13){it.setTargetAtTime(O,r.currentTime,q)}function A(){o=r.createGain(),a=r.createGain(),a.gain.value=0;const it=r.createWaveShaper(),O=new Float32Array(4097);for(let $=0;$<O.length;$++){const tt=($-2048)/2048,j=Math.abs(tt)-.26;O[$]=j<=0?tt:Math.sign(tt)*(.26+.147*Math.tanh(j/.147))}it.curve=O;const q=r.createGain();q.gain.value=2.2,o.connect(a),a.connect(q).connect(it).connect(r.destination);for(const $ of[-1,1]){const tt=r.createDelay(.5),j=r.createBiquadFilter(),ct=r.createGain(),vt=r.createStereoPanner();tt.delayTime.value=$<0?.19:.31,j.type="lowpass",j.frequency.value=$<0?2050:1510,j.Q.value=-3,ct.gain.value=$<0?.05:.035,vt.pan.value=.66*$,o.connect(tt).connect(j).connect(ct).connect(vt).connect(a)}}function y(it,O,q){return{group:it,buffer:O,cutoff:q,rate:.88+.22*i(),startOffset:i()*O.duration,phase:i()*6.283,silent:!0}}function w(it){const O=r.createBufferSource(),q=r.createGain(),$=r.createStereoPanner(),tt=r.createBiquadFilter();tt.type="lowpass",tt.Q.value=-2.8,tt.frequency.value=it.cutoff,O.buffer=it.buffer,O.loop=!0,O.playbackRate.value=it.rate,q.gain.value=0,O.connect(tt).connect(q).connect($).connect(o),O.onended=()=>{O.disconnect(),tt.disconnect(),q.disconnect(),$.disconnect()},O.start(0,it.startOffset),Object.assign(it,{source:O,gain:q,filter:tt,pan:$})}function R(it,O,q,$=it.cutoff,tt=it.rate,j=.11){e&&!e.has(it.group)&&(O=0),Number.isFinite(O)||(O=0),b[it.group]=Math.max(b[it.group]||0,O);const ct=O<1e-5;if(ct&&it.silent){it.source&&r.currentTime>it.rest&&(it.source.stop(),it.source=it.gain=it.pan=it.filter=null);return}if(it.source||w(it),E(it.gain.gain,ct?0:O,j),ct)it.rest=r.currentTime+Math.max(1.5,9*j);else{E(it.pan.pan,Sn(q,-.96,.96),Math.min(.075,j)),E(it.filter.frequency,Sn($,120,r.sampleRate*.48),j);const vt=r.currentTime;tt*=1+.027*ui(.67*vt,31*it.phase)+.014*ui(1.79*vt,91*it.phase),E(it.source.playbackRate,tt,it.silent?.009:j)}it.silent=ct}let L=null;function B(it,O,q){const $=L.position,tt=L.matrixWorld.elements,j=it-$.x,ct=O-$.y,vt=q-$.z,T=Math.hypot(j,ct,vt),H=(j*tt[0]+ct*tt[1]+vt*tt[2])/(T+.35),W=Math.max(0,(j*tt[8]+ct*tt[9]+vt*tt[10])/(T+1));return{distance:T,pan:H,rear:W}}function k(it,O,q,$,tt,j,ct={}){if(e&&!e.has(it))return;const{distance:vt,pan:T,rear:H}=B(q,$,tt),W=j/Math.hypot(1,vt/(ct.ref??12));if(!(W>3e-4))return;const G=r.createBufferSource(),J=r.createGain(),ht=r.createStereoPanner(),ut=r.createBiquadFilter();G.buffer=O,G.playbackRate.value=(ct.rate??1)*(ct.exact?1:.94+.12*i()),ut.type="lowpass",ut.frequency.value=Sn(2e4*(1-.35*H)/(1+vt/120),900,r.sampleRate*.48),J.gain.value=W;const pt=r.currentTime+Math.min(.6,vt/343)+(ct.delay||0);ht.pan.value=Sn(T*.9,-.96,.96),ct.panTo!==void 0&&ht.pan.linearRampToValueAtTime(Sn(ct.panTo,-.96,.96),pt+O.duration),G.connect(ut).connect(J).connect(ht).connect(o),G.onended=()=>{G.disconnect(),ut.disconnect(),J.disconnect(),ht.disconnect()},G.start(pt),b[it]=Math.max(b[it]||0,W)}const P=it=>it[Math.floor(i()*it.length)];function I(){const it=window.AudioContext||window.webkitAudioContext;if(!t.context&&!it)return!1;r=t.context||new it,A();const O=js(r,i,108,1140),q=js(r,i,900,3300,.75),$=hx(r,i),tt=js(r,i,270,750),j=js(r,i,900,3800),ct=js(r,i,30,260),vt=ux(r,i),T=Px(r,i);for(const G of["drops","lap","splash"])x[G]=Array.from({length:4},()=>cx(r,i,G));const H=vx(r,i);x.slap=[...H.catch,...H.pull],x.halyard=Array.from({length:5},()=>Rx(r,i));for(const G of[-1,1])_["rive"+G]=y("rive",O,1400),_["feuilles"+G]=y("feuilles",tt,2e3),_["peupliers"+G]=y("peupliers",j,4200),_["roseaux"+G]=y("roseaux",T,6500),_["pluie"+G]=y("pluie",vt,8800),_["etrave"+G]=y("etrave",q,4e3),_["grillons"+G]=y("grillons",Ax(r,i),9e3);_.vent=y("vent",ct,700),_.bulles=y("bulles",$,4100),_.voile=y("voile",Cx(r,i),2600);const W=r.currentTime;for(const G of M)G.next=W+1+6*i();return!0}function D(it){x[it.id]||(x[it.id]=[]);const O=x[it.id];return O.length<(t.low?2:4)&&O.push(it.make(r,i)),P(O)}function F(it,O){if(it.habitat==="island"&&s.island&&i()<.75)return[s.island[0]+(i()-.5)*30,6+8*i(),s.island[1]+(i()-.5)*30];if(it.habitat==="reeds"||it.habitat==="island"){const j=s.pickShore(O.x,O.z,260,i,(ct,vt)=>.05+s.reeds(ct,vt));return j&&[j[0]+(i()-.5)*6,.5,j[1]+(i()-.5)*6]}if(it.habitat==="water"){const j=s.pickShore(O.x,O.z,260,i);return j&&[j[0]+(i()-.5)*14,.2,j[1]+(i()-.5)*14]}if(it.habitat==="trees"){const j=s.pickTree(O.x,O.z,140,i);return j&&[j[0],j[2]*(.6+.3*i()),j[1]]}if(it.habitat==="shrubs"){const j=s.pickShore(O.x,O.z,200,i,(ct,vt)=>.3+s.reeds(ct,vt));return j&&[j[0]+(i()-.5)*20,1.5,j[1]+(i()-.5)*20]}const $=i()*6.283,tt=20+60*i();return[O.x+Math.cos($)*tt,O.y+15+30*i(),O.z+Math.sin($)*tt]}function Y(it,O,q){for(const $ of M){if(it<$.next)continue;const tt=Sn($.act(O),0,1.5)*O.quiet;if(tt<.03){$.next=it+4+4*i();continue}$.next=it+$.every*(.35+1.3*i())/Math.max(.25,tt),(!$.perch||!$.pos||it>$.until)&&($.pos=F($,q),$.until=it+30+60*i());const j=$.pos;if(j)if($.group){const ct=$.group[0]+Math.floor(i()*($.group[1]-$.group[0]+1)),vt=i()<.5?-1:1;for(let T=0;T<ct;T++)k($.id,D($),j[0]+(i()-.5)*20,j[1],j[2]+(i()-.5)*20,$.level*(.5+.5*i()),{delay:T*(.12+.25*i()),panTo:vt*(.4+.5*i())})}else k($.id,D($),j[0],j[1],j[2],$.level*(.6+.4*i()),{ref:$.ref}),($.id==="colvert"||$.id==="gallinule"||$.id==="grenouille")&&i()<.35&&k($.id,D($),j[0]+15*(i()-.5),j[1],j[2]+15*(i()-.5),$.level*.5,{delay:.4+i()})}}function et(it,O,q,$,tt,j){const ct=Math.abs(O.u||0),vt=(O.heading||0)*Math.PI/180,T=Math.sin(vt),H=-Math.cos(vt),W=B(O.x+T*2.2,(O.y||0)+.2,O.z+H*2.2),G=Ge(.2,3.2,ct),J=O.heel||0;for(const Et of[-1,1]){const Rt=1+.6*Et*Math.sign(J)*Ge(.05,.35,Math.abs(J));R(_["etrave"+Et],.024*G*(.7+4*$)*Rt,W.pan+.45*Et,1200+1100*ct,.85+.08*ct)}R(_.bulles,.012*Ge(.3,2.5,ct),W.pan*.5,3e3+600*ct);const ht=Sn(O.luff||0,0,1),ut=O.aws??q,pt=B(O.x,(O.y||0)+3,O.z);if(R(_.voile,.03*ht*Ge(1,6,ut)*j,pt.pan,1400+260*ut,.8+.06*ut,.06),it>=m&&$>.01){const Et=i()<.5?-1:1,Rt=O.x-T*(.5-i())*3+H*Et*.9,U=O.z-H*(.5-i())*3-T*Et*.9;k("clapot",P(x.slap),Rt,O.y||0,U,(.04+.12*i())*Ge(.01,.15,$)*(.6+.4*G),{ref:3,rate:.8+.3*i()}),m=it+tt*(.4+.9*i())/(1+.4*ct)}}function lt(it,O,q,$,tt,j){if(!l||!O)return;L=O;const ct=r.currentTime;if(ct-u<.027)return;u=ct;const vt=O.position,T=tt?.U??3,H=tt?.sea?.Hs??.05,W=tt?.sea?.Tp??1.2,G=tt?.gustiness??.6,J=zs[$?.sky]||{},ht=Sn(J.storm??0,0,1),ut=Ge(.6,.85,ht);ct-p>.25&&(p=ct,S.shore=s.shore(vt.x,vt.z),S.onWater=s.onWater(vt.x,vt.z),S.reeds=Math.min(1.2,s.reeds(vt.x,vt.z)+.15*Ge(30,5,S.shore.d)*s.reeds(S.shore.x,S.shore.z)),S.canopy=s.canopy(vt.x,vt.z));const pt=($?.month??5)+(($?.day??15)-1)/31,Et=$?.hours??12,Rt=Sn($?.night??0,0,1),U={m:pt,h:Et,night:Rt,day:1-Rt,dawn:sr(Et,6,1.6)*(1-.5*Rt),dusk:sr(Et,20.5,1.4),quiet:(1-.85*ut)*(1-.6*Ge(8,14,T))},C=Math.max(.3,1+G*(.45*ui(ct*.23,7.1)+.25*ui(ct*.71,13.3)));if(ct>=d){d=ct+.064;const Z=Pn(pt,3.2,10.6),ot=Pn(pt,9.3,11),mt=Math.max(0,vt.y),dt=Sn(.25+9*H,.25,2),Ot=B(S.shore.x,0,S.shore.z),bt=S.onWater?Math.max(S.shore.d,2):S.shore.d,Bt=1/Math.hypot(1,bt/9)/Math.hypot(1,mt/6);for(const gt of[-1,1]){const Ut=.93+.17*ui(ct*.61,gt*19)+.075*ui(ct*2.23,gt*55);R(_["rive"+gt],.016*dt*Bt*Ut,Ot.pan*.7+.3*gt,(700+700*dt)*(1-.4*Ot.rear),.9)}const Vt=(S.onWater?1:.55)*(1+mt/30);R(_.vent,.012*Ge(1.5,12,T)**1.3*C*Vt,.3*ui(ct*.1,3),300+40*T,1);for(const gt of[-1,1]){const Ut=(.74+.32*Math.sin(ct*.42+gt)+.16*Math.sin(ct*1.25+gt*3))*(1+ht*1.68),Zt=(.12+.88*Ge(.5,9,T))*C;R(_["feuilles"+gt],.02*S.canopy.all*(.15+.85*Z)*(1-.4*ot)*Zt*Ut,.7*gt,2e3+1400*ot,1,.155);const qt=.65+.35*ui(ct*7.3,gt*41);R(_["peupliers"+gt],.014*S.canopy.poplar*Z*Ge(.3,4,T)*C*qt,.8*gt,4200,1,.05);const Ft=.7+.3*ui(ct*4.1,gt*23);R(_["roseaux"+gt],.016*S.reeds*(.08+.92*Ge(.5,9,T))*C*Ft,.75*gt,5200+1500*(1-Z),1,.07);const ie=Pn(pt,4.5,8.5)*(.25*(1-Rt)+.9*Math.max(Rt,sr(Et,21.5,1.5)))*(1-ut)*(1-.7*Ge(6,12,T));R(_["grillons"+gt],.004*ie*(S.onWater?Ge(80,10,S.shore.d):1),.8*gt,9e3,1,.4),R(_["pluie"+gt],.02*ut*C,gt*.76)}if(j)et(ct,j,T,H,W,C);else for(const gt of["etrave-1","etrave1","bulles","voile"])R(_[gt],0,0);Y(ct,U,vt)}if(ct>=f){const Z=Math.abs(vt.y),ot=Sn(.25+9*H,.25,2),mt=(.021+.035*Sn(T/4,0,2.5)+.014*ht)/Math.hypot(1,Z/4),dt=i()*6.283,Ot=3+8*i(),bt=S.shore.x+Math.cos(dt)*Ot,Bt=S.shore.z+Math.sin(dt)*Ot,Vt=ot>1.2&&i()<.3?"splash":i()<.3?"drops":"lap";k("clapotis",P(x[Vt]),bt,0,Bt,1.3*mt*Math.min(1,ot),{ref:6,rate:.72+.28*i()}),f=ct+(.31+.77*i())/(.6+.5*ot)}if(ut>.05&&ct>=v&&(k("pluie",P(x.drops),vt.x+(i()-.5)*8,0,vt.z+(i()-.5)*8,ut*(.014+.043*i()),{ref:3}),v=ct+(.056+i()*.43)/ut),ct>=g){const Z=Math.hypot(vt.x-Xi.x,vt.z-Xi.z),ot=4.5*Ge(1.2,8,T)*C;if(Z<300&&ot>.05){const mt=i()*6.283,dt=Xi.r*Math.sqrt(i());k("drisses",P(x.halyard),Xi.x+Math.cos(mt)*dt,4+3*i(),Xi.z+Math.sin(mt)*dt,.05*(.3+.7*i()),{ref:10,rate:.97+.06*i()}),i()<.35&&k("drisses",P(x.halyard),Xi.x,5,Xi.z,.02,{ref:10,delay:.12+.1*i()}),g=ct-Math.log(1-i()*.98)/ot}else g=ct+.5}}function ft(it){return c=!!it,it&&!r&&!I()||(l=!!it,!r)?!1:(clearTimeout(h),it?(r.resume&&r.resume().catch(()=>{}),u=-1,d=0):t.context||(h=setTimeout(()=>{!l&&r.state==="running"&&r.suspend().catch(()=>{})},600)),E(a.gain,it?.86:0,it?.9:.055),Mt.onchange&&Mt.onchange(l),l)}function St(){return r?l&&r.state!=="running"&&r.resume().catch(()=>{}):ft(c),l}typeof document<"u"&&!t.context&&document.addEventListener("visibilitychange",()=>{!r||!l||(document.hidden?r.suspend().catch(()=>{}):r.resume().catch(()=>{}))});const Mt={start:St,update:lt,setEnabled:ft,onchange:null,toggle(){return ft(!l)},get enabled(){return l},get context(){return r},debug:{levels:b,geo:S,places:s,calls:M}};return Mt}const vn=new URLSearchParams(location.search),kn=vn.has("low")||!vn.has("high")&&matchMedia("(max-width: 700px), (pointer: coarse)").matches,Qt=n=>document.getElementById(n),hi=(n,t)=>{Qt("progress").style.width=`${Math.round(n*100)}%`,Qt("status").textContent=t};async function Nx(){const n=Qt("scene"),t=new xv({canvas:n,antialias:!kn,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,kn?1.5:2)),t.setSize(innerWidth,innerHeight,!1),t.toneMapping=au,t.toneMappingExposure=1;const e=new Bf,i=new bn(55,innerWidth/innerHeight,.3,6e4);hi(.05,"Chargement des données IGN");const s=await Mv(hi),r=new Pd,o=r.manager,a=Math.min(8,t.capabilities.getMaxAnisotropy());hi(.3,"Le relief et les rives");const l=bv(s,{low:kn,loader:r,anisotropy:a});e.add(l.group),hi(.4,"Couleurs de l'orthophoto");const[c,u]=await Promise.all([Hc(s.url("lake_ortho_small.jpg"),s.levels.lake),Hc(s.url("near_ortho_small.jpg"),s.levels.near)]),h=s.levels.lake,d=(D,F,Y)=>(D>h.x0&&D<h.x1&&F>h.z0&&F<h.z1?c:u)(D,F,Y);hi(.45,"Les maisons de Vaivre-et-Montoille");const f=R1(s,{low:kn});e.add(await wv(s,u,{skip:f.skip})),e.add(f.group),hi(.52,"Les arbres, à leur hauteur mesurée par le LiDAR");const v=await Nv(s,{low:kn,orthoColor:d});e.add(v.group),hi(.6,"Le ciel de Haute-Saône");const g=lx(e);hi(.7,"L'eau du lac");const m=W1(s,t,{low:kn});e.add(m.mesh);const p=kv(s,m);e.add(p.group);const x=Gv(s,{low:kn,shoreAt:l.shoreAt,orthoColor:d});e.add(x.mesh);const _=$v(s,m),M=Zv();e.add(M.group);const S=await m1(s,m,{low:kn,shoreAt:l.shoreAt});e.add(S.group);const b=await M1(s,{low:kn,shoreAt:l.shoreAt,orthoColor:d});e.add(b.group);const E=await n1(s,{low:kn});e.add(E.group),e.add(_.group),await new Promise(D=>{if(!o.isLoading)return D();o.onLoad=D,setTimeout(D,2e4)}),hi(.9,"Premiers reflets");const A=Fv(s),y=zv(i,n,s,m,_),w=Ux(s,{low:kn});addEventListener("pointerdown",()=>w.start()),addEventListener("keydown",D=>{D.key.toLowerCase()==="m"&&!D.repeat?w.toggle():w.start()});const R=A.find(D=>D.id===vn.get("view"))||A[0],L={value:1};Ox({views:A,controls:y,weather:g,water:m,first:R,renderer:t,baseExposure:L,audio:w}),y.go(R),Qt("view").value=R.id;const B=new wl;let k=0,P=0;function I(){const D=Math.min(.1,B.getDelta());k+=D,y.update(D),g.update(D,k,i),m.update(D,k,g.env,i),p.update(D,k),v.update(g.env,g.state,i),M.update(D,k,g.env,g.state),S.update(D,k,g.env,g.state,i),b.update(g.env,g.state,i),E.update(g.state.night||0),f.update(g.env,g.state),m.mesh.material.uniforms.glintScale.value=1-.85*(g.state.night||0),t.toneMappingExposure=L.value*(1+2*(g.state.night||0)),x.update(i,y.state.heading*Math.PI/180,k,g.env,m,g.state),w.update(D,i,g.env,g.state,m.state,y.state.mode==="bateau"?_.state:null),(P+=D)>.25&&(P=0,zx(y.state,_.state)),t.render(e,i)}t.setAnimationLoop(I),addEventListener("resize",()=>{i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight,!1);const D=new wt;t.getDrawingBufferSize(D),m.resize(D.x,D.y)}),Qt("loading").classList.add("done"),Qt("panel").hidden=!1,matchMedia("(pointer: coarse)").matches&&(Qt("pad").hidden=!1),window.lac={scene:e,camera:i,renderer:t,data:s,weather:g,water:m,controls:y,boat:_,audio:w,ready:!0}}const Fx=["bâbord","tribord"];function zx(n,t){const e=Qt("hud"),i=n.mode==="bateau";if(e.hidden===i&&(e.hidden=!i),!i)return;const s=t.u*1.9438,r=Math.abs(t.awa),o=Math.abs(t.twa),a=o<35?"face au vent":o<60?"au près":o<80?"au bon plein":o<105?"vent de travers":o<160?"au largue":"vent arrière",l=Fx[t.awa>=0?1:0];Qt("hudSpeed").textContent=`${s.toFixed(1).replace(".",",")} nœuds`,Qt("hudCap").textContent=`cap ${Math.round(t.heading)}°`,Qt("hudAllure").textContent=`${a}, amures à ${l}`,Qt("hudWind").textContent=`vent apparent ${Math.round(t.aws*3.6)} km/h, ${Math.round(r)}°`,Qt("hudSheet").textContent=t.luff>.5?"la voile faseye : border":t.auto?"écoute réglée seule (R)":`écoute ${Math.round(t.sheet*100)} % choquée`,Qt("hudHeel").textContent=`gîte ${Math.round(Math.abs(t.heel)*57.3)}°`}function Ox({views:n,controls:t,weather:e,water:i,first:s,renderer:r,baseExposure:o,audio:a}){const l=Qt("view");for(const f of n)l.add(new Option(f.label,f.id));const c=f=>{o.value=f.ambiance?.exposure??1};l.onchange=()=>{const f=n.find(v=>v.id===l.value);t.go(f),c(f)},c(s);for(const[f,v]of Object.entries(zs))Qt("sky").add(new Option(v.label,f));for(const[f,v]of ax)Qt("windFrom").add(new Option(f,v));Qt("windFrom").value="225";const u=s.ambiance||{};u.date&&(Qt("date").value=u.date),u.h!=null&&(Qt("hour").value=u.h),u.sky&&(Qt("sky").value=u.sky),u.wind!=null&&(Qt("wind").value=u.wind),u.from!=null&&(Qt("windFrom").value=u.from),u.secchi!=null&&(Qt("secchi").value=u.secchi),vn.get("date")&&(Qt("date").value=vn.get("date")),vn.get("h")&&(Qt("hour").value=vn.get("h")),vn.get("sky")in zs&&(Qt("sky").value=vn.get("sky")),vn.get("wind")&&(Qt("wind").value=vn.get("wind")),vn.get("from")&&(Qt("windFrom").value=vn.get("from")),vn.get("secchi")&&(Qt("secchi").value=vn.get("secchi"));const h=f=>`${Math.floor(f)} h ${String(Math.round(f%1*60)%60).padStart(2,"0")}`;function d(){const[f,v,g]=Qt("date").value.split("-").map(Number),{sunrise:m,sunset:p}=Kv(f,v-1,g),x=Qt("hour");x.min=0,x.max=23.95;const _=Math.min(+x.max,Math.max(+x.min,+x.value));Qt("hourText").textContent=h(_),e.set({year:f,month:v-1,day:g,hours:_,sky:Qt("sky").value});const M=e.state.solar;Qt("sunText").textContent=`Soleil : ${M.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${M.azimuth.toFixed(0)}°. Lever ${h(m)}, coucher ${h(p)}.`;const S=+Qt("wind").value,b=ox[S];i.setWind(b,+Qt("windFrom").value),e.state.windSpeed=b,i.state.gustiness=S>=2?.65:.3,Qt("windText").textContent=`force ${S} (${Math.round(b*3.6)} km/h), vagues ~${Math.round(i.state.sea.Hs*100)} cm`;const E=+Qt("secchi").value;i.setSecchi(E),Qt("secchiText").textContent=`${E.toFixed(2).replace(".",",")} m`}for(const f of["date","hour","sky","wind","windFrom","secchi"])Qt(f).addEventListener("input",d);d(),Qt("fold").onclick=()=>Qt("panel").classList.toggle("folded"),Bx(d,a);for(const f of document.querySelectorAll("#pad button")){const v=()=>{t.touch.forward=+(f.dataset.forward||0),t.touch.turn=+(f.dataset.turn||0)},g=()=>{t.touch.forward=0,t.touch.turn=0};f.addEventListener("pointerdown",v),f.addEventListener("pointerup",g),f.addEventListener("pointerleave",g)}}const aa=[{nom:"Printemps",mois:[3,4,5],date:"-04-25"},{nom:"Été",mois:[6,7,8],date:"-06-20"},{nom:"Automne",mois:[9,10,11],date:"-10-18"},{nom:"Hiver",mois:[12,1,2],date:"-01-20"}],su=[{nom:"Matin",h:8},{nom:"Midi",h:13},{nom:"Soir",h:19.5},{nom:"Nuit",h:23}];function Bx(n,t){Qt("haut").hidden=!1;let e;const i=o=>{const a=Qt("toast");a.textContent=o,a.classList.add("vu"),clearTimeout(e),e=setTimeout(()=>a.classList.remove("vu"),1600)},s=(o,a)=>{Qt(o).value=a,n()};Qt("bSaison").onclick=()=>{const[o,a]=Qt("date").value.split("-").map(Number),l=aa.findIndex(u=>u.mois.includes(a)),c=aa[(l+1)%aa.length];s("date",(c.date==="-01-20"&&a>=9?o+1:o)+c.date),i(c.nom)},Qt("bMeteo").onclick=()=>{const o=Object.keys(zs),a=o[(o.indexOf(Qt("sky").value)+1)%o.length];s("sky",a),i(zs[a].label)},Qt("bHeure").onclick=()=>{const o=+Qt("hour").value,a=su.find(l=>l.h>o+.25)||su[0];s("hour",a.h),i(a.nom)};const r=o=>{Qt("bSon").classList.toggle("coupe",!o),Qt("sound")&&(Qt("sound").checked=o)};if(t){Qt("bSon").onclick=a=>{a.stopPropagation(),t.start?.(),r(t.toggle()),i(t.enabled?"Sons du lac":"Silence")};const o=t.onchange;t.onchange=a=>{o?.(a),r(a)}}else Qt("bSon").hidden=!0}Nx().catch(n=>{console.error(n),Qt("status").textContent=`Erreur : ${n.message}`});
