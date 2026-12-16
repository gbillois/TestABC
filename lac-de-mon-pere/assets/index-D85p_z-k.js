(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const Pu="180",w0=0,rh=1,S0=2,sd=1,rd=2,io=3,qi=0,wn=1,Pe=2,Ro=0,js=1,nc=2,ah=3,ch=4,E0=5,ns=100,A0=101,T0=102,C0=103,R0=104,P0=200,L0=201,D0=202,z0=203,Sl=204,El=205,I0=206,U0=207,F0=208,N0=209,k0=210,O0=211,B0=212,V0=213,H0=214,Al=0,Tl=1,Cl=2,Qs=3,Rl=4,Pl=5,Ll=6,Dl=7,ad=0,G0=1,W0=2,Po=0,q0=1,X0=2,j0=3,cd=4,Y0=5,$0=6,Z0=7,ld=300,tr=301,er=302,ic=303,zl=304,mc=306,An=1e3,rs=1001,Il=1002,In=1003,K0=1004,aa=1005,je=1006,Ac=1007,Kn=1008,Xi=1009,ud=1010,hd=1011,qr=1012,Lu=1013,zo=1014,hi=1015,Hn=1016,Du=1017,zu=1018,Xr=1020,fd=35902,dd=35899,pd=1021,md=1022,fn=1023,jr=1026,Yr=1027,No=1028,Iu=1029,gc=1030,Uu=1031,Fu=1033,Xa=33776,ja=33777,Ya=33778,$a=33779,Ul=35840,Fl=35841,Nl=35842,kl=35843,Ol=36196,Bl=37492,Vl=37496,Hl=37808,Gl=37809,Wl=37810,ql=37811,Xl=37812,jl=37813,Yl=37814,$l=37815,Zl=37816,Kl=37817,Jl=37818,Ql=37819,tu=37820,eu=37821,nu=36492,iu=36494,ou=36495,su=36283,ru=36284,au=36285,cu=36286,J0=3200,gd=3201,vd=0,Q0=1,_o="",en="srgb",nr="srgb-linear",oc="linear",He="srgb",xs=7680,lh=519,tp=512,ep=513,np=514,xd=515,ip=516,op=517,sp=518,rp=519,lu=35044,Fi=35048,uh="300 es",Hi=2e3,sc=2001;class dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const o=i[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hh=1234567;const Nr=Math.PI/180,$r=180/Math.PI;function ps(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function Nu(n,t){return(n%t+t)%t}function ap(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function cp(n,t,e){return n!==t?(e-n)/(t-n):0}function kr(n,t,e){return(1-e)*n+e*t}function lp(n,t,e,i){return kr(n,t,1-Math.exp(-e*i))}function up(n,t=1){return t-Math.abs(Nu(n,t*2)-t)}function hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function fp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pp(n,t){return n+Math.random()*(t-n)}function mp(n){return n*(.5-Math.random())}function gp(n){n!==void 0&&(hh=n);let t=hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vp(n){return n*Nr}function xp(n){return n*$r}function Mp(n){return(n&n-1)===0&&n!==0}function yp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _p(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,t,e,i,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+i)/2),h=r((t+i)/2),f=s((t-i)/2),u=r((t-i)/2),p=s((i-t)/2),m=r((i-t)/2);switch(o){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Bs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const fe={DEG2RAD:Nr,RAD2DEG:$r,generateUUID:ps,clamp:be,euclideanModulo:Nu,mapLinear:ap,inverseLerp:cp,lerp:kr,damp:lp,pingpong:up,smoothstep:hp,smootherstep:fp,randInt:dp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:vp,radToDeg:xp,isPowerOfTwo:Mp,ceilPowerOfTwo:yp,floorPowerOfTwo:_p,setQuaternionFromProperEuler:bp,normalize:kn,denormalize:Bs};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*o+t.x,this.y=s*o+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fi{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,s,r,a){let c=i[o+0],l=i[o+1],h=i[o+2],f=i[o+3];const u=s[r+0],p=s[r+1],m=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(f!==v||c!==u||l!==p||h!==m){let d=1-a;const g=c*u+l*p+h*m+f*v,y=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const S=Math.sqrt(M),w=Math.atan2(S,g*y);d=Math.sin(d*w)/S,a=Math.sin(a*w)/S}const _=a*y;if(c=c*d+u*_,l=l*d+p*_,h=h*d+m*_,f=f*d+v*_,d===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,o,s,r){const a=i[o],c=i[o+1],l=i[o+2],h=i[o+3],f=s[r],u=s[r+1],p=s[r+2],m=s[r+3];return t[e]=a*m+h*f+c*p-l*u,t[e+1]=c*m+h*u+l*f-a*p,t[e+2]=l*m+h*p+a*u-c*f,t[e+3]=h*m-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(o/2),f=a(s/2),u=c(i/2),p=c(o/2),m=c(s/2);switch(r){case"XYZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"YZX":this._x=u*h*f+l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f-u*p*m;break;case"XZY":this._x=u*h*f-l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-o)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(o+r)/p,this._z=(s+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-l)/p,this._x=(o+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(r-o)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+o*l-s*c,this._y=o*h+r*c+s*a-i*l,this._z=s*h+r*l+i*c-o*a,this._w=r*h-i*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*o+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*f+this._w*u,this._x=i*f+this._x*u,this._y=o*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,i=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*o,this.y=s[1]*e+s[4]*i+s[7]*o,this.z=s[2]*e+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*i),h=2*(a*e-s*o),f=2*(s*i-r*e);return this.x=e+c*l+r*f-a*h,this.y=i+c*h+a*l-s*f,this.z=o+c*f+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o,this.y=s[1]*e+s[5]*i+s[9]*o,this.z=s[2]*e+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-i*c,this.z=i*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new Y,fh=new fi;class ye{constructor(t,e,i,o,s,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,c,l)}set(t,e,i,o,s,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],v=o[0],d=o[3],g=o[6],y=o[1],M=o[4],_=o[7],S=o[2],w=o[5],A=o[8];return s[0]=r*v+a*y+c*S,s[3]=r*d+a*M+c*w,s[6]=r*g+a*_+c*A,s[1]=l*v+h*y+f*S,s[4]=l*d+h*M+f*w,s[7]=l*g+h*_+f*A,s[2]=u*v+p*y+m*S,s[5]=u*d+p*M+m*w,s[8]=u*g+p*_+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*s*h+i*a*c+o*s*l-o*r*c}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,u=a*c-h*s,p=l*s-r*c,m=e*f+i*u+o*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(o*l-h*i)*v,t[2]=(a*i-o*r)*v,t[3]=u*v,t[4]=(h*e-o*c)*v,t[5]=(o*s-a*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cc=new ye;function Md(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wp(){const n=Zr("canvas");return n.style.display="block",n}const dh={};function Kr(n){n in dh||(dh[n]=!0,console.warn(n))}function Sp(n,t,e){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const ph=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){const n={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===He&&(o.r=co(o.r),o.g=co(o.g),o.b=co(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===He&&(o.r=Ys(o.r),o.g=Ys(o.g),o.b=Ys(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===_o?oc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nr]:{primaries:t,whitePoint:i,transfer:oc,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:He,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const Ue=Ep();function co(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ms;class Ap{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ms===void 0&&(Ms=Zr("canvas")),Ms.width=t.width,Ms.height=t.height;const o=Ms.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),i=Ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=co(s[r]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(co(e[i]/255)*255):e[i]=co(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tp=0;class ku{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Rc(o[r].image)):s.push(Rc(o[r]))}else s=Rc(o);i.url=s}return e||(t.images[this.uuid]=i),i}}function Rc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ap.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cp=0;const Pc=new Y;class Tn extends dr{constructor(t=Tn.DEFAULT_IMAGE,e=Tn.DEFAULT_MAPPING,i=rs,o=rs,s=je,r=Kn,a=fn,c=Xi,l=Tn.DEFAULT_ANISOTROPY,h=_o){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ps(),this.name="",this.source=new ku(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ld;Tn.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,i=0,o=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,s;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],m=c[9],v=c[2],d=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+d)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(p+1)/2,S=(g+1)/2,w=(h+u)/4,A=(f+v)/4,E=(m+d)/4;return M>_&&M>S?M<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(M),o=w/i,s=A/i):_>S?_<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(_),i=w/o,s=E/o):S<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(S),i=A/s,o=E/s),this.set(i,o,s,e),this}let y=Math.sqrt((d-m)*(d-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-m)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rp extends dr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const o={width:t,height:e,depth:i.depth},s=new Tn(o);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new ku(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Rp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class yd extends Tn{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=In,this.minFilter=In,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends Tn{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=In,this.minFilter=In,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ko{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Pi):Pi.fromBufferAttribute(s,r),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),la.subVectors(this.max,yr),ys.subVectors(t.a,yr),_s.subVectors(t.b,yr),bs.subVectors(t.c,yr),ho.subVectors(_s,ys),fo.subVectors(bs,_s),Wo.subVectors(ys,bs);let e=[0,-ho.z,ho.y,0,-fo.z,fo.y,0,-Wo.z,Wo.y,ho.z,0,-ho.x,fo.z,0,-fo.x,Wo.z,0,-Wo.x,-ho.y,ho.x,0,-fo.y,fo.x,0,-Wo.y,Wo.x,0];return!Lc(e,ys,_s,bs,la)||(e=[1,0,0,0,1,0,0,0,1],!Lc(e,ys,_s,bs,la))?!1:(ua.crossVectors(ho,fo),e=[ua.x,ua.y,ua.z],Lc(e,ys,_s,bs,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Pi=new Y,ca=new ko,ys=new Y,_s=new Y,bs=new Y,ho=new Y,fo=new Y,Wo=new Y,yr=new Y,la=new Y,ua=new Y,qo=new Y;function Lc(n,t,e,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){qo.fromArray(n,s);const a=o.x*Math.abs(qo.x)+o.y*Math.abs(qo.y)+o.z*Math.abs(qo.z),c=t.dot(qo),l=e.dot(qo),h=i.dot(qo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Pp=new ko,_r=new Y,Dc=new Y;class mi{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Pp.setFromPoints(t).getCenter(i);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);const e=_r.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(_r,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Dc)),this.expandByPoint(_r.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const $i=new Y,zc=new Y,ha=new Y,po=new Y,Ic=new Y,fa=new Y,Uc=new Y;class Ou{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){zc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),po.copy(this.origin).sub(zc);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ha),a=po.dot(this.direction),c=-po.dot(ha),l=po.lengthSq(),h=Math.abs(1-r*r);let f,u,p,m;if(h>0)if(f=r*c-a,u=r*a-c,m=s*h,f>=0)if(u>=-m)if(u<=m){const v=1/h;f*=v,u*=v,p=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=s,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-r*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(r*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=r>0?-s:s,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(zc).addScaledVector(ha,u),p}intersectSphere(t,e){$i.subVectors(t.center,this.origin);const i=$i.dot(this.direction),o=$i.dot($i)-i*i,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,o=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,o=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,o,s){Ic.subVectors(e,t),fa.subVectors(i,t),Uc.crossVectors(Ic,fa);let r=this.direction.dot(Uc),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;po.subVectors(this.origin,t);const c=a*this.direction.dot(fa.crossVectors(po,fa));if(c<0)return null;const l=a*this.direction.dot(Ic.cross(po));if(l<0||c+l>r)return null;const h=-a*po.dot(Uc);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,o,s,r,a,c,l,h,f,u,p,m,v,d){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,c,l,h,f,u,p,m,v,d)}set(t,e,i,o,s,r,a,c,l,h,f,u,p,m,v,d){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=o,g[1]=s,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),r=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=r*h,p=r*f,m=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+p*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,p=c*f,m=l*h,v=l*f;e[0]=u+v*a,e[4]=m*a-p,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=p*a-m,e[6]=v+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,p=c*f,m=l*h,v=l*f;e[0]=u-v*a,e[4]=-r*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=r*h,e[9]=v-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,p=r*f,m=a*h,v=a*f;e[0]=c*h,e[4]=m*l-p,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,p=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-u*f,e[8]=m*f+p,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+m,e[10]=u-v*f}else if(t.order==="XZY"){const u=r*c,p=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=r*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Dp)}lookAt(t,e,i){const o=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),mo.crossVectors(i,si),mo.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),mo.crossVectors(i,si)),mo.normalize(),da.crossVectors(si,mo),o[0]=mo.x,o[4]=da.x,o[8]=si.x,o[1]=mo.y,o[5]=da.y,o[9]=si.y,o[2]=mo.z,o[6]=da.z,o[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],v=i[6],d=i[10],g=i[14],y=i[3],M=i[7],_=i[11],S=i[15],w=o[0],A=o[4],E=o[8],x=o[12],b=o[1],T=o[5],C=o[9],z=o[13],D=o[2],L=o[6],P=o[10],R=o[14],I=o[3],F=o[7],V=o[11],j=o[15];return s[0]=r*w+a*b+c*D+l*I,s[4]=r*A+a*T+c*L+l*F,s[8]=r*E+a*C+c*P+l*V,s[12]=r*x+a*z+c*R+l*j,s[1]=h*w+f*b+u*D+p*I,s[5]=h*A+f*T+u*L+p*F,s[9]=h*E+f*C+u*P+p*V,s[13]=h*x+f*z+u*R+p*j,s[2]=m*w+v*b+d*D+g*I,s[6]=m*A+v*T+d*L+g*F,s[10]=m*E+v*C+d*P+g*V,s[14]=m*x+v*z+d*R+g*j,s[3]=y*w+M*b+_*D+S*I,s[7]=y*A+M*T+_*L+S*F,s[11]=y*E+M*C+_*P+S*V,s[15]=y*x+M*z+_*R+S*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],v=t[7],d=t[11],g=t[15];return m*(+s*c*f-o*l*f-s*a*u+i*l*u+o*a*p-i*c*p)+v*(+e*c*p-e*l*u+s*r*u-o*r*p+o*l*h-s*c*h)+d*(+e*l*f-e*a*p-s*r*f+i*r*p+s*a*h-i*l*h)+g*(-o*a*h-e*c*f+e*a*u+o*r*f-i*r*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],v=t[13],d=t[14],g=t[15],y=f*d*l-v*u*l+v*c*p-a*d*p-f*c*g+a*u*g,M=m*u*l-h*d*l-m*c*p+r*d*p+h*c*g-r*u*g,_=h*v*l-m*f*l+m*a*p-r*v*p-h*a*g+r*f*g,S=m*f*c-h*v*c-m*a*u+r*v*u+h*a*d-r*f*d,w=e*y+i*M+o*_+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=y*A,t[1]=(v*u*s-f*d*s-v*o*p+i*d*p+f*o*g-i*u*g)*A,t[2]=(a*d*s-v*c*s+v*o*l-i*d*l-a*o*g+i*c*g)*A,t[3]=(f*c*s-a*u*s-f*o*l+i*u*l+a*o*p-i*c*p)*A,t[4]=M*A,t[5]=(h*d*s-m*u*s+m*o*p-e*d*p-h*o*g+e*u*g)*A,t[6]=(m*c*s-r*d*s-m*o*l+e*d*l+r*o*g-e*c*g)*A,t[7]=(r*u*s-h*c*s+h*o*l-e*u*l-r*o*p+e*c*p)*A,t[8]=_*A,t[9]=(m*f*s-h*v*s-m*i*p+e*v*p+h*i*g-e*f*g)*A,t[10]=(r*v*s-m*a*s+m*i*l-e*v*l-r*i*g+e*a*g)*A,t[11]=(h*a*s-r*f*s-h*i*l+e*f*l+r*i*p-e*a*p)*A,t[12]=S*A,t[13]=(h*v*o-m*f*o+m*i*u-e*v*u-h*i*d+e*f*d)*A,t[14]=(m*a*o-r*v*o-m*i*c+e*v*c+r*i*d-e*a*d)*A,t[15]=(r*f*o-h*a*o+h*i*c-e*f*c-r*i*u+e*a*u)*A,this}scale(t){const e=this.elements,i=t.x,o=t.y,s=t.z;return e[0]*=i,e[4]*=o,e[8]*=s,e[1]*=i,e[5]*=o,e[9]*=s,e[2]*=i,e[6]*=o,e[10]*=s,e[3]*=i,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),s=1-i,r=t.x,a=t.y,c=t.z,l=s*r,h=s*a;return this.set(l*r+i,l*a-o*c,l*c+o*a,0,l*a+o*c,h*a+i,h*c-o*r,0,l*c-o*a,h*c+o*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,s,r){return this.set(1,i,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,h=r+r,f=a+a,u=s*l,p=s*h,m=s*f,v=r*h,d=r*f,g=a*f,y=c*l,M=c*h,_=c*f,S=i.x,w=i.y,A=i.z;return o[0]=(1-(v+g))*S,o[1]=(p+_)*S,o[2]=(m-M)*S,o[3]=0,o[4]=(p-_)*w,o[5]=(1-(u+g))*w,o[6]=(d+y)*w,o[7]=0,o[8]=(m+M)*A,o[9]=(d-y)*A,o[10]=(1-(u+v))*A,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let s=ws.set(o[0],o[1],o[2]).length();const r=ws.set(o[4],o[5],o[6]).length(),a=ws.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Li.copy(this);const l=1/s,h=1/r,f=1/a;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,e.setFromRotationMatrix(Li),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,o,s,r,a=Hi,c=!1){const l=this.elements,h=2*s/(e-t),f=2*s/(i-o),u=(e+t)/(e-t),p=(i+o)/(i-o);let m,v;if(c)m=s/(r-s),v=r*s/(r-s);else if(a===Hi)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===sc)m=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,o,s,r,a=Hi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-o),u=-(e+t)/(e-t),p=-(i+o)/(i-o);let m,v;if(c)m=1/(r-s),v=r/(r-s);else if(a===Hi)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===sc)m=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ws=new Y,Li=new Ee,Lp=new Y(0,0,0),Dp=new Y(1,1,1),mo=new Y,da=new Y,si=new Y,gh=new Ee,vh=new fi;class ti{constructor(t=0,e=0,i=0,o=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],h=o[9],f=o[2],u=o[6],p=o[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zp=0;const xh=new Y,Ss=new fi,Zi=new Ee,pa=new Y,br=new Y,Ip=new Y,Up=new fi,Mh=new Y(1,0,0),yh=new Y(0,1,0),_h=new Y(0,0,1),bh={type:"added"},Fp={type:"removed"},Es={type:"childadded",child:null},Fc={type:"childremoved",child:null};class ln extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new Y,e=new ti,i=new fi,o=new Y(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ye}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pa.copy(t):pa.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(br,pa,this.up):Zi.lookAt(pa,br,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Ss.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fp),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),p=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=o,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}ln.DEFAULT_UP=new Y(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new Y,Ki=new Y,Nc=new Y,Ji=new Y,As=new Y,Ts=new Y,wh=new Y,kc=new Y,Oc=new Y,Bc=new Y,Vc=new me,Hc=new me,Gc=new me;class Ui{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),Di.subVectors(t,e),o.cross(Di);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,i,o,s){Di.subVectors(o,e),Ki.subVectors(i,e),Nc.subVectors(t,e);const r=Di.dot(Di),a=Di.dot(Ki),c=Di.dot(Nc),l=Ki.dot(Ki),h=Ki.dot(Nc),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,p=(l*c-a*h)*u,m=(r*h-a*c)*u;return s.set(1-p-m,m,p)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,o,s,r,a,c){return this.getBarycoord(t,e,i,o,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ji.x),c.addScaledVector(r,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(t,e,i,o,s,r){return Vc.setScalar(0),Hc.setScalar(0),Gc.setScalar(0),Vc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,i),Gc.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Vc,s.x),r.addScaledVector(Hc,s.y),r.addScaledVector(Gc,s.z),r}static isFrontFacing(t,e,i,o){return Di.subVectors(i,e),Ki.subVectors(t,e),Di.cross(Ki).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Di.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,s){return Ui.getInterpolation(t,this.a,this.b,this.c,e,i,o,s)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,s=this.c;let r,a;As.subVectors(o,i),Ts.subVectors(s,i),kc.subVectors(t,i);const c=As.dot(kc),l=Ts.dot(kc);if(c<=0&&l<=0)return e.copy(i);Oc.subVectors(t,o);const h=As.dot(Oc),f=Ts.dot(Oc);if(h>=0&&f<=h)return e.copy(o);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(As,r);Bc.subVectors(t,s);const p=As.dot(Bc),m=Ts.dot(Bc);if(m>=0&&p<=m)return e.copy(s);const v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Ts,a);const d=h*m-p*f;if(d<=0&&f-h>=0&&p-m>=0)return wh.subVectors(s,o),a=(f-h)/(f-h+(p-m)),e.copy(o).addScaledVector(wh,a);const g=1/(d+v+u);return r=v*g,a=u*g,e.copy(i).addScaledVector(As,r).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},go={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,o=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,o),this}setHSL(t,e,i,o=Ue.workingColorSpace){if(t=Nu(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Wc(r,s,t+1/3),this.g=Wc(r,s,t),this.b=Wc(r,s,t-1/3)}return Ue.colorSpaceToWorking(this,o),this}setStyle(t,e=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Ue.workingToColorSpace(Rn.copy(this),t),Math.round(be(Rn.r*255,0,255))*65536+Math.round(be(Rn.g*255,0,255))*256+Math.round(be(Rn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Rn.copy(this),e);const i=Rn.r,o=Rn.g,s=Rn.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case i:c=(o-s)/f+(o<s?6:0);break;case o:c=(s-i)/f+2;break;case s:c=(i-o)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=en){Ue.workingToColorSpace(Rn.copy(this),t);const e=Rn.r,i=Rn.g,o=Rn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(go),this.setHSL(go.h+t,go.s+e,go.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(go),t.getHSL(ma);const i=kr(go.h,ma.h,e),o=kr(go.s,ma.s,e),s=kr(go.l,ma.l,e);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*o,this.g=s[1]*e+s[4]*i+s[7]*o,this.b=s[2]*e+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Vt;Vt.NAMES=bd;let Np=0;class pr extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=js,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=El,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==El&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vc extends pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const so=kp();function kp(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,o[c]=24,o[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,o[c]=-l-1,o[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,o[c]=13,o[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,o[c]=24,o[c|256]=24):(i[c]=31744,i[c|256]=64512,o[c]=13,o[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Op(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=be(n,-65504,65504),so.floatView[0]=n;const t=so.uint32View[0],e=t>>23&511;return so.baseTable[e]+((t&8388607)>>so.shiftTable[e])}function Bp(n){const t=n>>10;return so.uint32View[0]=so.mantissaTable[so.offsetTable[t]+(n&1023)]+so.exponentTable[t],so.floatView[0]}class mr{static toHalfFloat(t){return Op(t)}static fromHalfFloat(t){return Bp(t)}}const cn=new Y,ga=new Nt;let Vp=0;class rn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=kn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),i=kn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),i=kn(i,this.array),o=kn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,s){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),i=kn(i,this.array),o=kn(o,this.array),s=kn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lu&&(t.usage=this.usage),t}}class wd extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Sd extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class qt extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Hp=0;const Mi=new Ee,qc=new ln,Cs=new Y,ri=new ko,wr=new ko,xn=new Y;class we extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Md(t)?Sd:wd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ye().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qt(i,3))}else{const i=Math.min(t.length,e.count);for(let o=0;o<i;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ko);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const s=e[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ri.min,wr.min),ri.expandByPoint(xn),xn.addVectors(ri.max,wr.max),ri.expandByPoint(xn)):(ri.expandByPoint(wr.min),ri.expandByPoint(wr.max))}ri.getCenter(i);let o=0;for(let s=0,r=t.count;s<r;s++)xn.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(xn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(t,l),xn.add(Cs)),o=Math.max(o,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new Y,c[E]=new Y;const l=new Y,h=new Y,f=new Y,u=new Nt,p=new Nt,m=new Nt,v=new Y,d=new Y;function g(E,x,b){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,x),f.fromBufferAttribute(i,b),u.fromBufferAttribute(s,E),p.fromBufferAttribute(s,x),m.fromBufferAttribute(s,b),h.sub(l),f.sub(l),p.sub(u),m.sub(u);const T=1/(p.x*m.y-m.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(T),d.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(T),a[E].add(v),a[x].add(v),a[b].add(v),c[E].add(d),c[x].add(d),c[b].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,x=y.length;E<x;++E){const b=y[E],T=b.start,C=b.count;for(let z=T,D=T+C;z<D;z+=3)g(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new Y,_=new Y,S=new Y,w=new Y;function A(E){S.fromBufferAttribute(o,E),w.copy(S);const x=a[E];M.copy(x),M.sub(S.multiplyScalar(S.dot(x))).normalize(),_.crossVectors(w,x);const T=_.dot(c[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,T)}for(let E=0,x=y.length;E<x;++E){const b=y[E],T=b.start,C=b.count;for(let z=T,D=T+C;z<D;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const o=new Y,s=new Y,r=new Y,a=new Y,c=new Y,l=new Y,h=new Y,f=new Y;if(t)for(let u=0,p=t.count;u<p;u+=3){const m=t.getX(u+0),v=t.getX(u+1),d=t.getX(u+2);o.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,d),h.subVectors(r,s),f.subVectors(o,s),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)o.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),f.subVectors(o,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let p=0,m=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let g=0;g<h;g++)u[m++]=l[p++]}return new rn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(o[c]=h,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const o=t.attributes;for(const l in o){const h=o[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],f=s[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new Ee,Xo=new Ou,va=new mi,Eh=new Y,xa=new Y,Ma=new Y,ya=new Y,Xc=new Y,_a=new Y,Ah=new Y,ba=new Y;class Tt extends ln{constructor(t=new we,e=new vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){_a.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],f=s[c];h!==0&&(Xc.fromBufferAttribute(f,t),r?_a.addScaledVector(Xc,h):_a.addScaledVector(Xc.sub(e),h))}e.add(_a)}return e}raycast(t,e){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),Xo.copy(t.ray).recast(t.near),!(va.containsPoint(Xo.origin)===!1&&(Xo.intersectSphere(va,Eh)===null||Xo.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Sh.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(Sh),!(i.boundingBox!==null&&Xo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xo)))}_computeIntersections(t,e,i){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const d=u[m],g=r[d.materialIndex],y=Math.max(d.start,p.start),M=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,S=M;_<S;_+=3){const w=a.getX(_),A=a.getX(_+1),E=a.getX(_+2);o=wa(this,g,t,i,l,h,f,w,A,E),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=d.materialIndex,e.push(o))}}else{const m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=m,g=v;d<g;d+=3){const y=a.getX(d),M=a.getX(d+1),_=a.getX(d+2);o=wa(this,r,t,i,l,h,f,y,M,_),o&&(o.faceIndex=Math.floor(d/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const d=u[m],g=r[d.materialIndex],y=Math.max(d.start,p.start),M=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,S=M;_<S;_+=3){const w=_,A=_+1,E=_+2;o=wa(this,g,t,i,l,h,f,w,A,E),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=d.materialIndex,e.push(o))}}else{const m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let d=m,g=v;d<g;d+=3){const y=d,M=d+1,_=d+2;o=wa(this,r,t,i,l,h,f,y,M,_),o&&(o.faceIndex=Math.floor(d/3),e.push(o))}}}}function Gp(n,t,e,i,o,s,r,a){let c;if(t.side===wn?c=i.intersectTriangle(r,s,o,!0,a):c=i.intersectTriangle(o,s,r,t.side===qi,a),c===null)return null;ba.copy(a),ba.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:n}}function wa(n,t,e,i,o,s,r,a,c,l){n.getVertexPosition(a,xa),n.getVertexPosition(c,Ma),n.getVertexPosition(l,ya);const h=Gp(n,t,e,i,xa,Ma,ya,Ah);if(h){const f=new Y;Ui.getBarycoord(Ah,xa,Ma,ya,f),o&&(h.uv=Ui.getInterpolatedAttribute(o,a,c,l,f,new Nt)),s&&(h.uv1=Ui.getInterpolatedAttribute(s,a,c,l,f,new Nt)),r&&(h.normal=Ui.getInterpolatedAttribute(r,a,c,l,f,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new Y,materialIndex:0};Ui.getNormal(xa,Ma,ya,u.normal),h.face=u,h.barycoord=f}return h}class Re extends we{constructor(t=1,e=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,i,e,t,r,s,0),m("z","y","x",1,-1,i,e,-t,r,s,1),m("x","z","y",1,1,t,i,e,o,r,2),m("x","z","y",1,-1,t,i,-e,o,r,3),m("x","y","z",1,-1,t,e,i,o,s,4),m("x","y","z",-1,-1,t,e,-i,o,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function m(v,d,g,y,M,_,S,w,A,E,x){const b=_/A,T=S/E,C=_/2,z=S/2,D=w/2,L=A+1,P=E+1;let R=0,I=0;const F=new Y;for(let V=0;V<P;V++){const j=V*T-z;for(let Q=0;Q<L;Q++){const rt=Q*b-C;F[v]=rt*y,F[d]=j*M,F[g]=D,l.push(F.x,F.y,F.z),F[v]=0,F[d]=0,F[g]=w>0?1:-1,h.push(F.x,F.y,F.z),f.push(Q/A),f.push(1-V/E),R+=1}}for(let V=0;V<E;V++)for(let j=0;j<A;j++){const Q=u+j+L*V,rt=u+j+L*(V+1),dt=u+(j+1)+L*(V+1),xt=u+(j+1)+L*V;c.push(Q,rt,xt),c.push(rt,dt,xt),I+=6}a.addGroup(p,I,x),p+=I,u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ir(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function On(n){const t={};for(let e=0;e<n.length;e++){const i=ir(n[e]);for(const o in i)t[o]=i[o]}return t}function Wp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const ms={clone:ir,merge:On};var qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Vu extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vo=new Y,Th=new Nt,Ch=new Nt;class $n extends Vu{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vo.x,vo.y).multiplyScalar(-t/vo.z),vo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vo.x,vo.y).multiplyScalar(-t/vo.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ch),e.subVectors(Ch,Th)}setViewOffset(t,e,i,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*i/l,o*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Rs=-90,Ps=1;class jp extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new $n(Rs,Ps,t,e);o.layers=this.layers,this.add(o);const s=new $n(Rs,Ps,t,e);s.layers=this.layers,this.add(s);const r=new $n(Rs,Ps,t,e);r.layers=this.layers,this.add(r);const a=new $n(Rs,Ps,t,e);a.layers=this.layers,this.add(a);const c=new $n(Rs,Ps,t,e);c.layers=this.layers,this.add(c);const l=new $n(Rs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,s),t.setRenderTarget(i,1,o),t.render(e,r),t.setRenderTarget(i,2,o),t.render(e,a),t.setRenderTarget(i,3,o),t.render(e,c),t.setRenderTarget(i,4,o),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,o),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ad extends Tn{constructor(t=[],e=tr,i,o,s,r,a,c,l,h){super(t,e,i,o,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yp extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new Ad(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Re(5,5,5),s=new Ke({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Ro});s.uniforms.tEquirect.value=e;const r=new Tt(o,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=je),new jp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,o=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,o);t.setRenderTarget(s)}}class pe extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $p={type:"move"};class jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,i),g=this._getHandJoint(l,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Hu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new Hu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zp extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gn extends Tn{constructor(t=null,e=1,i=1,o,s,r,a,c,l=In,h=In,f,u){super(null,r,a,c,l,h,o,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn extends rn{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new Ee,Rh=new Ee,Sa=[],Ph=new ko,Kp=new Ee,Sr=new Tt,Er=new mi;class Gi extends Tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,Kp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ko),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),Ph.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),Er.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let a=0;a<i.length;a++)i[a]=o[r+a]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),t.ray.intersectsSphere(Er)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Ls),Rh.multiplyMatrices(i,Ls),Sr.matrixWorld=Rh,Sr.raycast(t,Sa);for(let r=0,a=Sa.length;r<a;r++){const c=Sa[r];c.instanceId=s,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(o*this.count),o,this.count,No,hi));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yc=new Y,Jp=new Y,Qp=new ye;class Mo{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=Yc.subVectors(i,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Yc),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Qp.getNormalMatrix(t),o=this.coplanarPoint(Yc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jo=new mi,t1=new Nt(.5,.5),Ea=new Y;class Gu{constructor(t=new Mo,e=new Mo,i=new Mo,o=new Mo,s=new Mo,r=new Mo){this.planes=[t,e,i,o,s,r]}set(t,e,i,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){const o=this.planes,s=t.elements,r=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],p=s[7],m=s[8],v=s[9],d=s[10],g=s[11],y=s[12],M=s[13],_=s[14],S=s[15];if(o[0].setComponents(l-r,p-h,g-m,S-y).normalize(),o[1].setComponents(l+r,p+h,g+m,S+y).normalize(),o[2].setComponents(l+a,p+f,g+v,S+M).normalize(),o[3].setComponents(l-a,p-f,g-v,S-M).normalize(),i)o[4].setComponents(c,u,d,_).normalize(),o[5].setComponents(l-c,p-u,g-d,S-_).normalize();else if(o[4].setComponents(l-c,p-u,g-d,S-_).normalize(),e===Hi)o[5].setComponents(l+c,p+u,g+d,S+_).normalize();else if(e===sc)o[5].setComponents(c,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jo)}intersectsSprite(t){jo.center.set(0,0,0);const e=t1.distanceTo(t.center);return jo.radius=.7071067811865476+e,jo.applyMatrix4(t.matrixWorld),this.intersectsSphere(jo)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Ea.x=o.normal.x>0?t.max.x:t.min.x,Ea.y=o.normal.y>0?t.max.y:t.min.y,Ea.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class e1 extends pr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lh=new Ee,uu=new Ou,Aa=new mi,Ta=new Y;class Td extends ln{constructor(t=new we,e=new e1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(o),Aa.radius+=s,t.ray.intersectsSphere(Aa)===!1)return;Lh.copy(o).invert(),uu.copy(t.ray).applyMatrix4(Lh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let m=u,v=p;m<v;m++){const d=l.getX(m);Ta.fromBufferAttribute(f,d),Dh(Ta,d,c,o,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let m=u,v=p;m<v;m++)Ta.fromBufferAttribute(f,m),Dh(Ta,m,c,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Dh(n,t,e,i,o,s,r){const a=uu.distanceSqToPoint(n);if(a<e){const c=new Y;uu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class uo extends Tn{constructor(t,e,i,o,s,r,a,c,l){super(t,e,i,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wu extends Tn{constructor(t,e,i=zo,o,s,r,a=In,c=In,l,h=jr,f=1){if(h!==jr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,o,s,r,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ku(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Cd extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jr extends we{constructor(t=1,e=1,i=4,o=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:o,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),s=Math.max(1,Math.floor(s));const r=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,m=i*2+s,v=o+1,d=new Y,g=new Y;for(let y=0;y<=m;y++){let M=0,_=0,S=0,w=0;if(y<=i){const x=y/i,b=x*Math.PI/2;_=-h-t*Math.cos(b),S=t*Math.sin(b),w=-t*Math.cos(b),M=x*f}else if(y<=i+s){const x=(y-i)/s;_=-h+x*e,S=t,w=0,M=f+x*u}else{const x=(y-i-s)/i,b=x*Math.PI/2;_=h+t*Math.sin(b),S=t*Math.cos(b),w=t*Math.sin(b),M=f+u+x*f}const A=Math.max(0,Math.min(1,M/p));let E=0;y===0?E=.5/o:y===m&&(E=-.5/o);for(let x=0;x<=o;x++){const b=x/o,T=b*Math.PI*2,C=Math.sin(T),z=Math.cos(T);g.x=-S*z,g.y=_,g.z=S*C,a.push(g.x,g.y,g.z),d.set(-S*z,w,S*C),d.normalize(),c.push(d.x,d.y,d.z),l.push(b+E,A)}if(y>0){const x=(y-1)*v;for(let b=0;b<o;b++){const T=x+b,C=x+b+1,z=y*v+b,D=y*v+b+1;r.push(T,C,z),r.push(C,D,z)}}}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Xe extends we{constructor(t=1,e=1,i=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const h=[],f=[],u=[],p=[];let m=0;const v=[],d=i/2;let g=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(p,2));function y(){const _=new Y,S=new Y;let w=0;const A=(e-t)/i;for(let E=0;E<=s;E++){const x=[],b=E/s,T=b*(e-t)+t;for(let C=0;C<=o;C++){const z=C/o,D=z*c+a,L=Math.sin(D),P=Math.cos(D);S.x=T*L,S.y=-b*i+d,S.z=T*P,f.push(S.x,S.y,S.z),_.set(L,A,P).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-b),x.push(m++)}v.push(x)}for(let E=0;E<o;E++)for(let x=0;x<s;x++){const b=v[x][E],T=v[x+1][E],C=v[x+1][E+1],z=v[x][E+1];(t>0||x!==0)&&(h.push(b,T,z),w+=3),(e>0||x!==s-1)&&(h.push(T,C,z),w+=3)}l.addGroup(g,w,0),g+=w}function M(_){const S=m,w=new Nt,A=new Y;let E=0;const x=_===!0?t:e,b=_===!0?1:-1;for(let C=1;C<=o;C++)f.push(0,d*b,0),u.push(0,b,0),p.push(.5,.5),m++;const T=m;for(let C=0;C<=o;C++){const D=C/o*c+a,L=Math.cos(D),P=Math.sin(D);A.x=x*P,A.y=d*b,A.z=x*L,f.push(A.x,A.y,A.z),u.push(0,b,0),w.x=L*.5+.5,w.y=P*.5*b+.5,p.push(w.x,w.y),m++}for(let C=0;C<o;C++){const z=S+C,D=T+C;_===!0?h.push(D,D+1,z):h.push(D+1,D,z),E+=3}l.addGroup(g,E,_===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qu extends we{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const s=[],r=[];a(o),l(i),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new Y,_=new Y,S=new Y;for(let w=0;w<e.length;w+=3)p(e[w+0],M),p(e[w+1],_),p(e[w+2],S),c(M,_,S,y)}function c(y,M,_,S){const w=S+1,A=[];for(let E=0;E<=w;E++){A[E]=[];const x=y.clone().lerp(_,E/w),b=M.clone().lerp(_,E/w),T=w-E;for(let C=0;C<=T;C++)C===0&&E===w?A[E][C]=x:A[E][C]=x.clone().lerp(b,C/T)}for(let E=0;E<w;E++)for(let x=0;x<2*(w-E)-1;x++){const b=Math.floor(x/2);x%2===0?(u(A[E][b+1]),u(A[E+1][b]),u(A[E][b])):(u(A[E][b+1]),u(A[E+1][b+1]),u(A[E+1][b]))}}function l(y){const M=new Y;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(y),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const y=new Y;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const _=d(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;r.push(_,1-S)}m(),f()}function f(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],S=r[y+4],w=Math.max(M,_,S),A=Math.min(M,_,S);w>.9&&A<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),S<.2&&(r[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function p(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function m(){const y=new Y,M=new Y,_=new Y,S=new Y,w=new Nt,A=new Nt,E=new Nt;for(let x=0,b=0;x<s.length;x+=9,b+=6){y.set(s[x+0],s[x+1],s[x+2]),M.set(s[x+3],s[x+4],s[x+5]),_.set(s[x+6],s[x+7],s[x+8]),w.set(r[b+0],r[b+1]),A.set(r[b+2],r[b+3]),E.set(r[b+4],r[b+5]),S.copy(y).add(M).add(_).divideScalar(3);const T=d(S);v(w,b+0,y,T),v(A,b+2,M,T),v(E,b+4,_,T)}}function v(y,M,_,S){S<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=S/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qu(t.vertices,t.indices,t.radius,t.details)}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(o),e.push(s),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let o=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=i[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,i[o]===r)return o/(s-1);const h=i[o],u=i[o+1]-h,p=(r-h)/u;return(o+p)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new Nt:new Y);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new Y,o=[],s=[],r=[],a=new Y,c=new Ee;for(let p=0;p<=t;p++){const m=p/t;o[p]=this.getTangentAt(m,new Y)}s[0]=new Y,r[0]=new Y;let l=Number.MAX_VALUE;const h=Math.abs(o[0].x),f=Math.abs(o[0].y),u=Math.abs(o[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(o[p-1],o[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(be(o[p-1].dot(o[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,m))}r[p].crossVectors(o[p],s[p])}if(e===!0){let p=Math.acos(be(s[0].dot(s[t]),-1,1));p/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(o[m],p*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xu extends ji{constructor(t=0,e=0,i=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){const i=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class n1 extends Xu{constructor(t,e,i,o,s,r){super(t,e,i,i,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ju(){let n=0,t=0,e=0,i=0;function o(s,r,a,c){n=s,t=a,e=-3*s+3*r-2*a-c,i=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,f){let u=(r-s)/l-(a-s)/(l+h)+(a-r)/h,p=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,p*=h,o(r,a,u,p)},calc:function(s){const r=s*s,a=r*s;return n+t*s+e*r+i*a}}}const Ca=new Y,$c=new ju,Zc=new ju,Kc=new ju;class di extends ji{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new Y){const i=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=o[(a-1)%s]:(Ca.subVectors(o[0],o[1]).add(o[0]),l=Ca);const f=o[a%s],u=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(Ca.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),d<1e-4&&(d=v),$c.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,v,d),Zc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,v,d),Kc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,v,d)}else this.curveType==="catmullrom"&&($c.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Zc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Kc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set($c.calc(c),Zc.calc(c),Kc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new Y().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zh(n,t,e,i,o){const s=(i-t)*.5,r=(o-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+r)*c+(-3*e+3*i-2*s-r)*a+s*n+e}function i1(n,t){const e=1-n;return e*e*t}function o1(n,t){return 2*(1-n)*n*t}function s1(n,t){return n*n*t}function Or(n,t,e,i){return i1(n,t)+o1(n,e)+s1(n,i)}function r1(n,t){const e=1-n;return e*e*e*t}function a1(n,t){const e=1-n;return 3*e*e*n*t}function c1(n,t){return 3*(1-n)*n*n*t}function l1(n,t){return n*n*n*t}function Br(n,t,e,i,o){return r1(n,t)+a1(n,e)+c1(n,i)+l1(n,o)}class Rd extends ji{constructor(t=new Nt,e=new Nt,i=new Nt,o=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new Nt){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(Br(t,o.x,s.x,r.x,a.x),Br(t,o.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class u1 extends ji{constructor(t=new Y,e=new Y,i=new Y,o=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new Y){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(Br(t,o.x,s.x,r.x,a.x),Br(t,o.y,s.y,r.y,a.y),Br(t,o.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pd extends ji{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h1 extends ji{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends ji{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(Or(t,o.x,s.x,r.x),Or(t,o.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends ji{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(Or(t,o.x,s.x,r.x),Or(t,o.y,s.y,r.y),Or(t,o.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const i=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],h=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return i.set(zh(a,c.x,l.x,h.x,f.x),zh(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new Nt().fromArray(o))}return this}}var rc=Object.freeze({__proto__:null,ArcCurve:n1,CatmullRomCurve3:di,CubicBezierCurve:Rd,CubicBezierCurve3:u1,EllipseCurve:Xu,LineCurve:Pd,LineCurve3:h1,QuadraticBezierCurve:Ld,QuadraticBezierCurve3:Dd,SplineCurve:zd});class f1 extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const r=o[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new rc[o.type]().fromJSON(o))}return this}}class hu extends f1{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Pd(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const s=new Ld(this.currentPoint.clone(),new Nt(t,e),new Nt(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,s,r){const a=new Rd(this.currentPoint.clone(),new Nt(t,e),new Nt(i,o),new Nt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new zd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,o,s,r),this}absarc(t,e,i,o,s,r){return this.absellipse(t,e,i,i,o,s,r),this}ellipse(t,e,i,o,s,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,o,s,r,a,c),this}absellipse(t,e,i,o,s,r,a,c){const l=new Xu(t,e,i,o,s,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let or=class extends hu{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new hu().fromJSON(o))}return this}};function d1(n,t,e=2){const i=t&&t.length,o=i?t[0]*e:n.length;let s=Id(n,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l;if(i&&(s=x1(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=e;u<o;u+=e){const p=n[u],m=n[u+1];p<a&&(a=p),m<c&&(c=m),p>h&&(h=p),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Qr(s,r,e,a,c,l,0),r}function Id(n,t,e,i,o){let s;if(o===R1(n,t,e,i)>0)for(let r=t;r<e;r+=i)s=Ih(r/i|0,n[r],n[r+1],s);else for(let r=e-i;r>=t;r-=i)s=Ih(r/i|0,n[r],n[r+1],s);return s&&sr(s,s.next)&&(ea(s),s=s.next),s}function us(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(sr(e,e.next)||nn(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qr(n,t,e,i,o,s,r){if(!n)return;!r&&s&&w1(n,i,o,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?m1(n,i,o,s):p1(n)){t.push(c.i,n.i,l.i),ea(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=g1(us(n),t),Qr(n,t,e,i,o,s,2)):r===2&&v1(n,t,e,i,o,s):Qr(us(n),t,e,i,o,s,1);break}}}function p1(n){const t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;const o=t.x,s=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(o,s,r),f=Math.min(a,c,l),u=Math.max(o,s,r),p=Math.max(a,c,l);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&zr(o,a,s,c,r,l,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m1(n,t,e,i){const o=n.prev,s=n,r=n.next;if(nn(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,h=o.y,f=s.y,u=r.y,p=Math.min(a,c,l),m=Math.min(h,f,u),v=Math.max(a,c,l),d=Math.max(h,f,u),g=fu(p,m,t,e,i),y=fu(v,d,t,e,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=d&&M!==o&&M!==r&&zr(a,h,c,f,l,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=m&&_.y<=d&&_!==o&&_!==r&&zr(a,h,c,f,l,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=d&&M!==o&&M!==r&&zr(a,h,c,f,l,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=d&&_!==o&&_!==r&&zr(a,h,c,f,l,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function g1(n,t){let e=n;do{const i=e.prev,o=e.next.next;!sr(i,o)&&Fd(i,e,e.next,o)&&ta(i,o)&&ta(o,i)&&(t.push(i.i,e.i,o.i),ea(e),ea(e.next),e=n=o),e=e.next}while(e!==n);return us(e)}function v1(n,t,e,i,o,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&A1(r,a)){let c=Nd(r,a);r=us(r,r.next),c=us(c,c.next),Qr(r,t,e,i,o,s,0),Qr(c,t,e,i,o,s,0);return}a=a.next}r=r.next}while(r!==n)}function x1(n,t,e,i){const o=[];for(let s=0,r=t.length;s<r;s++){const a=t[s]*i,c=s<r-1?t[s+1]*i:n.length,l=Id(n,a,c,i,!1);l===l.next&&(l.steiner=!0),o.push(E1(l))}o.sort(M1);for(let s=0;s<o.length;s++)e=y1(o[s],e);return e}function M1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=i-o}return e}function y1(n,t){const e=_1(n,t);if(!e)return t;const i=Nd(e,n);return us(i,i.next),us(e,e.next)}function _1(n,t){let e=t;const i=n.x,o=n.y;let s=-1/0,r;if(sr(n,e))return e;do{if(sr(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,r=e.x<e.next.x?e:e.next,f===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Ud(o<l?i:s,o,c,l,o<l?s:i,o,e.x,e.y)){const f=Math.abs(o-e.y)/(i-e.x);ta(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&b1(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function b1(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function w1(n,t,e,i){let o=n;do o.z===0&&(o.z=fu(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,S1(o)}function S1(n){let t,e=1;do{let i=n,o;n=null;let s=null;for(t=0;i;){t++;let r=i,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||i.z<=r.z)?(o=i,i=i.nextZ,a--):(o=r,r=r.nextZ,c--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;i=r}s.nextZ=null,e*=2}while(t>1);return n}function fu(n,t,e,i,o){return n=(n-e)*o|0,t=(t-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function E1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ud(n,t,e,i,o,s,r,a){return(o-r)*(t-a)>=(n-r)*(s-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(i-a)}function zr(n,t,e,i,o,s,r,a){return!(n===r&&t===a)&&Ud(n,t,e,i,o,s,r,a)}function A1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!T1(n,t)&&(ta(n,t)&&ta(t,n)&&C1(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||sr(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function sr(n,t){return n.x===t.x&&n.y===t.y}function Fd(n,t,e,i){const o=Pa(nn(n,t,e)),s=Pa(nn(n,t,i)),r=Pa(nn(e,i,n)),a=Pa(nn(e,i,t));return!!(o!==s&&r!==a||o===0&&Ra(n,e,t)||s===0&&Ra(n,i,t)||r===0&&Ra(e,n,i)||a===0&&Ra(e,t,i))}function Ra(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Pa(n){return n>0?1:n<0?-1:0}function T1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ta(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function C1(n,t){let e=n,i=!1;const o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nd(n,t){const e=du(n.i,n.x,n.y),i=du(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Ih(n,t,e,i){const o=du(n,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function du(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R1(n,t,e,i){let o=0;for(let s=t,r=e-i;s<e;s+=i)o+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return o}class P1{static triangulate(t,e,i=2){return d1(t,e,i)}}class Jn{static area(t){const e=t.length;let i=0;for(let o=e-1,s=0;s<e;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const i=[],o=[],s=[];Uh(t),Fh(i,t);let r=t.length;e.forEach(Uh);for(let c=0;c<e.length;c++)o.push(r),r+=e[c].length,Fh(i,e[c]);const a=P1.triangulate(i,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Uh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ac extends we{constructor(t=new or([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(s,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:L1;let M,_=!1,S,w,A,E;g&&(M=g.getSpacedPoints(h),_=!0,u=!1,S=g.computeFrenetFrames(h,!1),w=new Y,A=new Y,E=new Y),u||(d=0,p=0,m=0,v=0);const x=a.extractPoints(l);let b=x.shape;const T=x.holes;if(!Jn.isClockWise(b)){b=b.reverse();for(let $=0,st=T.length;$<st;$++){const it=T[$];Jn.isClockWise(it)&&(T[$]=it.reverse())}}function z($){const it=10000000000000001e-36;let ot=$[0];for(let at=1;at<=$.length;at++){const gt=at%$.length,bt=$[gt],Lt=bt.x-ot.x,Rt=bt.y-ot.y,G=Lt*Lt+Rt*Rt,k=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(ot.x),Math.abs(ot.y)),lt=it*k*k;if(G<=lt){$.splice(gt,1),at--;continue}ot=bt}}z(b),T.forEach(z);const D=T.length,L=b;for(let $=0;$<D;$++){const st=T[$];b=b.concat(st)}function P($,st,it){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(st,it)}const R=b.length;function I($,st,it){let ot,at,gt;const bt=$.x-st.x,Lt=$.y-st.y,Rt=it.x-$.x,G=it.y-$.y,k=bt*bt+Lt*Lt,lt=bt*G-Lt*Rt;if(Math.abs(lt)>Number.EPSILON){const H=Math.sqrt(k),J=Math.sqrt(Rt*Rt+G*G),Z=st.x-Lt/H,ct=st.y+bt/H,ht=it.x-G/J,Mt=it.y+Rt/J,mt=((ht-Z)*G-(Mt-ct)*Rt)/(bt*G-Lt*Rt);ot=Z+bt*mt-$.x,at=ct+Lt*mt-$.y;const ft=ot*ot+at*at;if(ft<=2)return new Nt(ot,at);gt=Math.sqrt(ft/2)}else{let H=!1;bt>Number.EPSILON?Rt>Number.EPSILON&&(H=!0):bt<-Number.EPSILON?Rt<-Number.EPSILON&&(H=!0):Math.sign(Lt)===Math.sign(G)&&(H=!0),H?(ot=-Lt,at=bt,gt=Math.sqrt(k)):(ot=bt,at=Lt,gt=Math.sqrt(k/2))}return new Nt(ot/gt,at/gt)}const F=[];for(let $=0,st=L.length,it=st-1,ot=$+1;$<st;$++,it++,ot++)it===st&&(it=0),ot===st&&(ot=0),F[$]=I(L[$],L[it],L[ot]);const V=[];let j,Q=F.concat();for(let $=0,st=D;$<st;$++){const it=T[$];j=[];for(let ot=0,at=it.length,gt=at-1,bt=ot+1;ot<at;ot++,gt++,bt++)gt===at&&(gt=0),bt===at&&(bt=0),j[ot]=I(it[ot],it[gt],it[bt]);V.push(j),Q=Q.concat(j)}let rt;if(d===0)rt=Jn.triangulateShape(L,T);else{const $=[],st=[];for(let it=0;it<d;it++){const ot=it/d,at=p*Math.cos(ot*Math.PI/2),gt=m*Math.sin(ot*Math.PI/2)+v;for(let bt=0,Lt=L.length;bt<Lt;bt++){const Rt=P(L[bt],F[bt],gt);W(Rt.x,Rt.y,-at),ot===0&&$.push(Rt)}for(let bt=0,Lt=D;bt<Lt;bt++){const Rt=T[bt];j=V[bt];const G=[];for(let k=0,lt=Rt.length;k<lt;k++){const H=P(Rt[k],j[k],gt);W(H.x,H.y,-at),ot===0&&G.push(H)}ot===0&&st.push(G)}}rt=Jn.triangulateShape($,st)}const dt=rt.length,xt=m+v;for(let $=0;$<R;$++){const st=u?P(b[$],Q[$],xt):b[$];_?(A.copy(S.normals[0]).multiplyScalar(st.x),w.copy(S.binormals[0]).multiplyScalar(st.y),E.copy(M[0]).add(A).add(w),W(E.x,E.y,E.z)):W(st.x,st.y,0)}for(let $=1;$<=h;$++)for(let st=0;st<R;st++){const it=u?P(b[st],Q[st],xt):b[st];_?(A.copy(S.normals[$]).multiplyScalar(it.x),w.copy(S.binormals[$]).multiplyScalar(it.y),E.copy(M[$]).add(A).add(w),W(E.x,E.y,E.z)):W(it.x,it.y,f/h*$)}for(let $=d-1;$>=0;$--){const st=$/d,it=p*Math.cos(st*Math.PI/2),ot=m*Math.sin(st*Math.PI/2)+v;for(let at=0,gt=L.length;at<gt;at++){const bt=P(L[at],F[at],ot);W(bt.x,bt.y,f+it)}for(let at=0,gt=T.length;at<gt;at++){const bt=T[at];j=V[at];for(let Lt=0,Rt=bt.length;Lt<Rt;Lt++){const G=P(bt[Lt],j[Lt],ot);_?W(G.x,G.y+M[h-1].y,M[h-1].x+it):W(G.x,G.y,f+it)}}}q(),U();function q(){const $=o.length/3;if(u){let st=0,it=R*st;for(let ot=0;ot<dt;ot++){const at=rt[ot];B(at[2]+it,at[1]+it,at[0]+it)}st=h+d*2,it=R*st;for(let ot=0;ot<dt;ot++){const at=rt[ot];B(at[0]+it,at[1]+it,at[2]+it)}}else{for(let st=0;st<dt;st++){const it=rt[st];B(it[2],it[1],it[0])}for(let st=0;st<dt;st++){const it=rt[st];B(it[0]+R*h,it[1]+R*h,it[2]+R*h)}}i.addGroup($,o.length/3-$,0)}function U(){const $=o.length/3;let st=0;O(L,st),st+=L.length;for(let it=0,ot=T.length;it<ot;it++){const at=T[it];O(at,st),st+=at.length}i.addGroup($,o.length/3-$,1)}function O($,st){let it=$.length;for(;--it>=0;){const ot=it;let at=it-1;at<0&&(at=$.length-1);for(let gt=0,bt=h+d*2;gt<bt;gt++){const Lt=R*gt,Rt=R*(gt+1),G=st+ot+Lt,k=st+at+Lt,lt=st+at+Rt,H=st+ot+Rt;K(G,k,lt,H)}}}function W($,st,it){c.push($),c.push(st),c.push(it)}function B($,st,it){et($),et(st),et(it);const ot=o.length/3,at=y.generateTopUV(i,o,ot-3,ot-2,ot-1);N(at[0]),N(at[1]),N(at[2])}function K($,st,it,ot){et($),et(st),et(ot),et(st),et(it),et(ot);const at=o.length/3,gt=y.generateSideWallUV(i,o,at-6,at-3,at-2,at-1);N(gt[0]),N(gt[1]),N(gt[3]),N(gt[1]),N(gt[2]),N(gt[3])}function et($){o.push(c[$*3+0]),o.push(c[$*3+1]),o.push(c[$*3+2])}function N($){s.push($.x),s.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return D1(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new rc[o.type]().fromJSON(o)),new ac(i,t.options)}}const L1={generateTopUV:function(n,t,e,i,o){const s=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[o*3],h=t[o*3+1];return[new Nt(s,r),new Nt(a,c),new Nt(l,h)]},generateSideWallUV:function(n,t,e,i,o,s){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[o*3],p=t[o*3+1],m=t[o*3+2],v=t[s*3],d=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new Nt(r,1-c),new Nt(l,1-f),new Nt(u,1-m),new Nt(v,1-g)]:[new Nt(a,1-c),new Nt(h,1-f),new Nt(p,1-m),new Nt(d,1-g)]}};function D1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sa extends qu{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sa(t.radius,t.detail)}}class Yu extends we{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=be(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],h=1/e,f=new Y,u=new Nt,p=new Y,m=new Y,v=new Y;let d=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:d=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-d,p.z=g*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:d=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-d,p.z=g*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=e;y++){const M=i+y*h*o,_=Math.sin(M),S=Math.cos(M);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*S,r.push(f.x,f.y,f.z),u.x=y/e,u.y=w/(t.length-1),a.push(u.x,u.y);const A=c[3*w+0]*_,E=c[3*w+1],x=c[3*w+0]*S;l.push(A,E,x)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const _=M+y*t.length,S=_,w=_+t.length,A=_+t.length+1,E=_+1;s.push(S,w,E),s.push(A,E,w)}this.setIndex(s),this.setAttribute("position",new qt(r,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yu(t.points,t.segments,t.phiStart,t.phiLength)}}class ei extends we{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(i),c=Math.floor(o),l=a+1,h=c+1,f=t/a,u=e/c,p=[],m=[],v=[],d=[];for(let g=0;g<h;g++){const y=g*u-r;for(let M=0;M<l;M++){const _=M*f-s;m.push(_,-y,0),v.push(0,0,1),d.push(M/a),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){const M=y+l*g,_=y+l*(g+1),S=y+1+l*(g+1),w=y+1+l*g;p.push(M,_,w),p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class xc extends we{constructor(t=new or([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],s=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(s,3)),this.setAttribute("uv",new qt(r,2));function l(h){const f=o.length/3,u=h.extractPoints(e);let p=u.shape;const m=u.holes;Jn.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,g=m.length;d<g;d++){const y=m[d];Jn.isClockWise(y)===!0&&(m[d]=y.reverse())}const v=Jn.triangulateShape(p,m);for(let d=0,g=m.length;d<g;d++){const y=m[d];p=p.concat(y)}for(let d=0,g=p.length;d<g;d++){const y=p[d];o.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let d=0,g=v.length;d<g;d++){const y=v[d],M=y[0]+f,_=y[1]+f,S=y[2]+f;i.push(M,_,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return z1(e,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];i.push(r)}return new xc(i,t.curveSegments)}}function z1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}class Ti extends we{constructor(t=1,e=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new Y,u=new Y,p=[],m=[],v=[],d=[];for(let g=0;g<=i;g++){const y=[],M=g/i;let _=0;g===0&&r===0?_=.5/e:g===i&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const w=S/e;f.x=-t*Math.cos(o+w*s)*Math.sin(r+M*a),f.y=t*Math.cos(r+M*a),f.z=t*Math.sin(o+w*s)*Math.sin(r+M*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),d.push(w+_,1-M),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){const M=h[g][y+1],_=h[g][y],S=h[g+1][y],w=h[g+1][y+1];(g!==0||r>0)&&p.push(M,_,w),(g!==i-1||c<Math.PI)&&p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oo extends we{constructor(t=1,e=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],c=[],l=[],h=new Y,f=new Y,u=new Y;for(let p=0;p<=i;p++)for(let m=0;m<=o;m++){const v=m/o*s,d=p/i*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/o),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=o;m++){const v=(o+1)*p+m-1,d=(o+1)*(p-1)+m-1,g=(o+1)*(p-1)+m,y=(o+1)*p+m;r.push(v,d,y),r.push(d,g,y)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hs extends we{constructor(t=new Dd(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new Y,c=new Y,l=new Nt;let h=new Y;const f=[],u=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(p,2));function v(){for(let M=0;M<e;M++)d(M);d(s===!1?e:0),y(),g()}function d(M){h=t.getPointAt(M/e,h);const _=r.normals[M],S=r.binormals[M];for(let w=0;w<=o;w++){const A=w/o*Math.PI*2,E=Math.sin(A),x=-Math.cos(A);c.x=x*_.x+E*S.x,c.y=x*_.y+E*S.y,c.z=x*_.z+E*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=o;_++){const S=(o+1)*(M-1)+(_-1),w=(o+1)*M+(_-1),A=(o+1)*M+_,E=(o+1)*(M-1)+_;m.push(S,w,E),m.push(w,A,E)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=o;_++)l.x=M/e,l.y=_/o,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new hs(new rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $t extends pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vd,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ts extends $t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class kd extends pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class I1 extends pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class U1{constructor(t,e,i){const o=this;let s=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const F1=new U1;class $u{constructor(t){this.manager=t!==void 0?t:F1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(o,s){i.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}$u.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ds=new WeakMap;class N1 extends $u{constructor(t){super(t)}load(t,e,i,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Jc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let f=Ds.get(r);f===void 0&&(f=[],Ds.set(r,f)),f.push({onLoad:e,onError:o})}return r}const a=Zr("img");function c(){h(),e&&e(this);const f=Ds.get(this)||[];for(let u=0;u<f.length;u++){const p=f[u];p.onLoad&&p.onLoad(this)}Ds.delete(this),s.manager.itemEnd(t)}function l(f){h(),o&&o(f),Jc.remove(`image:${t}`);const u=Ds.get(this)||[];for(let p=0;p<u.length;p++){const m=u[p];m.onError&&m.onError(f)}Ds.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Jc.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class k1 extends $u{constructor(t){super(t)}load(t,e,i,o){const s=new Tn,r=new N1(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,o),s}}class Zu extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class O1 extends Zu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qc=new Ee,Nh=new Y,kh=new Y;class Od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gu,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Oh=new Ee,Ar=new Y,tl=new Y;class B1 extends Od{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,o=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ar),tl.copy(i.position),tl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(tl),i.updateMatrixWorld(),o.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Oh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,i.coordinateSystem,i.reversedDepth)}}class V1 extends Zu{constructor(t,e,i=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new B1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mc extends Vu{constructor(t=-1,e=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class H1 extends Od{constructor(){super(new Mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class G1 extends Zu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new H1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Io extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class W1 extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Ku{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Bh=new Ee;class q1{constructor(t,e,i=0,o=1/0){this.ray=new Ou(t,e),this.near=i,this.far=o,this.camera=null,this.layers=new Bu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(t,e=!0,i=[]){return pu(t,this,i,e),i.sort(Vh),i}intersectObjects(t,e=!0,i=[]){for(let o=0,s=t.length;o<s;o++)pu(t[o],this,i,e);return i.sort(Vh),i}}function Vh(n,t){return n.distance-t.distance}function pu(n,t,e,i){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)pu(s[r],t,e,!0)}}function Hh(n,t,e,i){const o=X1(i);switch(e){case pd:return n*t;case No:return n*t/o.components*o.byteLength;case Iu:return n*t/o.components*o.byteLength;case gc:return n*t*2/o.components*o.byteLength;case Uu:return n*t*2/o.components*o.byteLength;case md:return n*t*3/o.components*o.byteLength;case fn:return n*t*4/o.components*o.byteLength;case Fu:return n*t*4/o.components*o.byteLength;case Xa:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Ul:case Nl:return Math.max(n,8)*Math.max(t,8)/2;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nu:case iu:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16;case su:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*8;case au:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X1(n){switch(n){case Xi:case ud:return{byteLength:1,components:1};case qr:case hd:case Hn:return{byteLength:2,components:1};case Du:case zu:return{byteLength:2,components:4};case zo:case Lu:case hi:return{byteLength:4,components:1};case fd:case dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pu);function Bd(){let n=null,t=!1,e=null,i=null;function o(s,r){e(s,r),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function j1(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],v=f[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const v=f[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}var Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,Z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Xm=`struct PhysicalMaterial {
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
}`,jm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i2=`#if defined( USE_POINTS_UV )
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
#endif`,o2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l2=`#ifdef USE_MORPHTARGETS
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
#endif`,u2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g2=`#ifdef USE_NORMALMAP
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
#endif`,v2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D2=`float getShadowMask() {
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
}`,z2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I2=`#ifdef USE_SKINNING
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
#endif`,U2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F2=`#ifdef USE_SKINNING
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
#endif`,N2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,H2=`#ifdef USE_TRANSMISSION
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y2=`uniform sampler2D t2D;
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
}`,$2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q2=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,yg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Y1,alphahash_pars_fragment:$1,alphamap_fragment:Z1,alphamap_pars_fragment:K1,alphatest_fragment:J1,alphatest_pars_fragment:Q1,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:om,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:cm,clipping_planes_fragment:lm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:hm,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:vm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:ym,displacementmap_vertex:_m,emissivemap_fragment:bm,emissivemap_pars_fragment:wm,colorspace_fragment:Sm,colorspace_pars_fragment:Em,envmap_fragment:Am,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Cm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Bm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:zm,fog_pars_fragment:Im,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Fm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:km,lights_pars_begin:Om,lights_toon_fragment:Vm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Wm,lights_physical_fragment:qm,lights_physical_pars_fragment:Xm,lights_fragment_begin:jm,lights_fragment_maps:Ym,lights_fragment_end:$m,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Qm,map_fragment:t2,map_pars_fragment:e2,map_particle_fragment:n2,map_particle_pars_fragment:i2,metalnessmap_fragment:o2,metalnessmap_pars_fragment:s2,morphinstance_vertex:r2,morphcolor_vertex:a2,morphnormal_vertex:c2,morphtarget_pars_vertex:l2,morphtarget_vertex:u2,normal_fragment_begin:h2,normal_fragment_maps:f2,normal_pars_fragment:d2,normal_pars_vertex:p2,normal_vertex:m2,normalmap_pars_fragment:g2,clearcoat_normal_fragment_begin:v2,clearcoat_normal_fragment_maps:x2,clearcoat_pars_fragment:M2,iridescence_pars_fragment:y2,opaque_fragment:_2,packing:b2,premultiplied_alpha_fragment:w2,project_vertex:S2,dithering_fragment:E2,dithering_pars_fragment:A2,roughnessmap_fragment:T2,roughnessmap_pars_fragment:C2,shadowmap_pars_fragment:R2,shadowmap_pars_vertex:P2,shadowmap_vertex:L2,shadowmask_pars_fragment:D2,skinbase_vertex:z2,skinning_pars_vertex:I2,skinning_vertex:U2,skinnormal_vertex:F2,specularmap_fragment:N2,specularmap_pars_fragment:k2,tonemapping_fragment:O2,tonemapping_pars_fragment:B2,transmission_fragment:V2,transmission_pars_fragment:H2,uv_pars_fragment:G2,uv_pars_vertex:W2,uv_vertex:q2,worldpos_vertex:X2,background_vert:j2,background_frag:Y2,backgroundCube_vert:$2,backgroundCube_frag:Z2,cube_vert:K2,cube_frag:J2,depth_vert:Q2,depth_frag:tg,distanceRGBA_vert:eg,distanceRGBA_frag:ng,equirect_vert:ig,equirect_frag:og,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:cg,meshlambert_vert:lg,meshlambert_frag:ug,meshmatcap_vert:hg,meshmatcap_frag:fg,meshnormal_vert:dg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:vg,meshphysical_frag:xg,meshtoon_vert:Mg,meshtoon_frag:yg,points_vert:_g,points_frag:bg,shadow_vert:wg,shadow_frag:Sg,sprite_vert:Eg,sprite_frag:Ag},Zt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Vi={basic:{uniforms:On([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:On([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:On([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:On([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:On([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:On([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:On([Zt.points,Zt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:On([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:On([Zt.common,Zt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:On([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:On([Zt.sprite,Zt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:On([Zt.common,Zt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:On([Zt.lights,Zt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Vi.physical={uniforms:On([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const La={r:0,b:0,g:0},Yo=new ti,Tg=new Ee;function Cg(n,t,e,i,o,s,r){const a=new Vt(0);let c=s===!0?0:1,l,h,f=null,u=0,p=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const S=m(M);S===null?g(a,c):S&&S.isColor&&(g(S,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(M,_){const S=m(_);S&&(S.isCubeTexture||S.mapping===mc)?(h===void 0&&(h=new Tt(new Re(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ir(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),Yo.copy(_.backgroundRotation),Yo.x*=-1,Yo.y*=-1,Yo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yo.y*=-1,Yo.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Yo)),h.material.toneMapped=Ue.getTransfer(S.colorSpace)!==He,(f!==S||u!==S.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,p=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Tt(new ei(2,2),new Ke({name:"BackgroundMaterial",uniforms:ir(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(S.colorSpace)!==He,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,_){M.getRGB(La,Ed(n)),i.buffers.color.setClear(La.r,La.g,La.b,_,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,g(a,c)},render:v,addToRenderList:d,dispose:y}}function Rg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=u(null);let s=o,r=!1;function a(b,T,C,z,D){let L=!1;const P=f(z,C,T);s!==P&&(s=P,l(s.object)),L=p(b,z,C,D),L&&m(b,z,C,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,_(b,T,C,z),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,T,C){const z=C.wireframe===!0;let D=i[b.id];D===void 0&&(D={},i[b.id]=D);let L=D[T.id];L===void 0&&(L={},D[T.id]=L);let P=L[z];return P===void 0&&(P=u(c()),L[z]=P),P}function u(b){const T=[],C=[],z=[];for(let D=0;D<e;D++)T[D]=0,C[D]=0,z[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,T,C,z){const D=s.attributes,L=T.attributes;let P=0;const R=C.getAttributes();for(const I in R)if(R[I].location>=0){const V=D[I];let j=L[I];if(j===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;P++}return s.attributesNum!==P||s.index!==z}function m(b,T,C,z){const D={},L=T.attributes;let P=0;const R=C.getAttributes();for(const I in R)if(R[I].location>=0){let V=L[I];V===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(V=b.instanceColor));const j={};j.attribute=V,V&&V.data&&(j.data=V.data),D[I]=j,P++}s.attributes=D,s.attributesNum=P,s.index=z}function v(){const b=s.newAttributes;for(let T=0,C=b.length;T<C;T++)b[T]=0}function d(b){g(b,0)}function g(b,T){const C=s.newAttributes,z=s.enabledAttributes,D=s.attributeDivisors;C[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),D[b]!==T&&(n.vertexAttribDivisor(b,T),D[b]=T)}function y(){const b=s.newAttributes,T=s.enabledAttributes;for(let C=0,z=T.length;C<z;C++)T[C]!==b[C]&&(n.disableVertexAttribArray(C),T[C]=0)}function M(b,T,C,z,D,L,P){P===!0?n.vertexAttribIPointer(b,T,C,D,L):n.vertexAttribPointer(b,T,C,z,D,L)}function _(b,T,C,z){v();const D=z.attributes,L=C.getAttributes(),P=T.defaultAttributeValues;for(const R in L){const I=L[R];if(I.location>=0){let F=D[R];if(F===void 0&&(R==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),R==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){const V=F.normalized,j=F.itemSize,Q=t.get(F);if(Q===void 0)continue;const rt=Q.buffer,dt=Q.type,xt=Q.bytesPerElement,q=dt===n.INT||dt===n.UNSIGNED_INT||F.gpuType===Lu;if(F.isInterleavedBufferAttribute){const U=F.data,O=U.stride,W=F.offset;if(U.isInstancedInterleavedBuffer){for(let B=0;B<I.locationSize;B++)g(I.location+B,U.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let B=0;B<I.locationSize;B++)d(I.location+B);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let B=0;B<I.locationSize;B++)M(I.location+B,j/I.locationSize,dt,V,O*xt,(W+j/I.locationSize*B)*xt,q)}else{if(F.isInstancedBufferAttribute){for(let U=0;U<I.locationSize;U++)g(I.location+U,F.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let U=0;U<I.locationSize;U++)d(I.location+U);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let U=0;U<I.locationSize;U++)M(I.location+U,j/I.locationSize,dt,V,j*xt,j/I.locationSize*U*xt,q)}}else if(P!==void 0){const V=P[R];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(I.location,V);break;case 3:n.vertexAttrib3fv(I.location,V);break;case 4:n.vertexAttrib4fv(I.location,V);break;default:n.vertexAttrib1fv(I.location,V)}}}}y()}function S(){E();for(const b in i){const T=i[b];for(const C in T){const z=T[C];for(const D in z)h(z[D].object),delete z[D];delete T[C]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const T=i[b.id];for(const C in T){const z=T[C];for(const D in z)h(z[D].object),delete z[D];delete T[C]}delete i[b.id]}function A(b){for(const T in i){const C=i[T];if(C[b.id]===void 0)continue;const z=C[b.id];for(const D in z)h(z[D].object),delete z[D];delete C[b.id]}}function E(){x(),r=!0,s!==o&&(s=o,l(s.object))}function x(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:d,disableUnusedAttributes:y}}function Pg(n,t,e){let i;function o(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];e.update(p,i,1)}function c(l,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)r(l[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];e.update(m,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lg(n,t,e,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const E=A===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Xi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hi&&!E)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function Dg(n){const t=this;let e=null,i=0,o=!1,s=!1;const r=new Mo,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||o;return o=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,g=n.get(f);if(!o||m===null||m.length===0||s&&!d)s?h(null):l();else{const y=s?0:i,M=y*4;let _=g.clippingState||null;c.value=_,_=h(m,u,M,p);for(let S=0;S!==M;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,m){const v=f!==null?f.length:0;let d=null;if(v!==0){if(d=c.value,m!==!0||d===null){const g=p+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<g)&&(d=new Float32Array(g));for(let M=0,_=p;M!==v;++M,_+=4)r.copy(f[M]).applyMatrix4(y,a),r.normal.toArray(d,_),d[_+3]=r.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function zg(n){let t=new WeakMap;function e(r,a){return a===ic?r.mapping=tr:a===zl&&(r.mapping=er),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===ic||a===zl)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Yp(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",o),e(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const qs=4,Gh=[.125,.215,.35,.446,.526,.582],is=20,el=new Mc,Wh=new Vt;let nl=null,il=0,ol=0,sl=!1;const es=(1+Math.sqrt(5))/2,zs=1/es,qh=[new Y(-es,zs,0),new Y(es,zs,0),new Y(-zs,0,es),new Y(zs,0,es),new Y(0,es,-zs),new Y(0,es,zs),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Ig=new Y;class Xh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100,s={}){const{size:r=256,position:a=Ig}=s;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,o,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,ol),this._renderer.xr.enabled=sl,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:je,minFilter:je,generateMipmaps:!1,type:Hn,format:fn,colorSpace:nr,depthBuffer:!1},o=jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(s)),this._blurMaterial=Fg(s,t,e)}return o}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,i,o,s){const c=new $n(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Wh),f.toneMapping=Po,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(o),f.clearDepth(),f.setRenderTarget(null));const v=new vc({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),d=new Tt(new Re,v);let g=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,g=!0):(v.color.copy(Wh),g=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const S=this._cubeSize;Da(o,_*S,M>2?S:0,S,S),f.setRenderTarget(o),g&&f.render(d,c),f.render(t,c)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===tr||t.mapping===er;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new Tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Da(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,el)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qh[(o-s-1)%qh.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,o,"latitudinal",s),this._halfBlur(r,t,i,i,o,"longitudinal",s)}_halfBlur(t,e,i,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Tt(this._lodPlanes[o],l),u=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*is-1),v=s/m,d=isFinite(s)?1+Math.floor(h*v):is;d>is&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${is}`);const g=[];let y=0;for(let A=0;A<is;++A){const E=A/v,x=Math.exp(-E*E/2);g.push(x),A===0?y+=x:A<d&&(y+=2*x)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=g,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const _=this._sizeLods[o],S=3*_*(o>M-qs?o-M+qs:0),w=4*(this._cubeSize-_);Da(e,S,w,3*_,2*_),c.setRenderTarget(e),c.render(f,el)}}function Ug(n){const t=[],e=[],i=[];let o=n;const s=n-qs+1+Gh.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>n-qs?c=Gh[r-n+qs-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,v=3,d=2,g=1,y=new Float32Array(v*m*p),M=new Float32Array(d*m*p),_=new Float32Array(g*m*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,E=w>2?0:-1,x=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(x,v*m*w),M.set(u,d*m*w);const b=[w,w,w,w,w,w];_.set(b,g*m*w)}const S=new we;S.setAttribute("position",new rn(y,v)),S.setAttribute("uv",new rn(M,d)),S.setAttribute("faceIndex",new rn(_,g)),t.push(S),o>qs&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jh(n,t,e){const i=new Ai(n,t,e);return i.texture.mapping=mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Da(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function Fg(n,t,e){const i=new Float32Array(is),o=new Y(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:Ro,depthTest:!1,depthWrite:!1})}function Yh(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:Ro,depthTest:!1,depthWrite:!1})}function $h(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ro,depthTest:!1,depthWrite:!1})}function Ju(){return`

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
	`}function Ng(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ic||c===zl,h=c===tr||c===er;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Xh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&o(p)?(e===null&&(e=new Xh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function o(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function kg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Og(n,t,e,i){const o={},s=new WeakMap;function r(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete o[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return o[u.id]===!0||(u.addEventListener("dispose",r),o[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,m=f.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let M=0,_=y.length;M<_;M+=3){const S=y[M+0],w=y[M+1],A=y[M+2];u.push(S,w,w,A,A,S)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const S=M+0,w=M+1,A=M+2;u.push(S,w,w,A,A,S)}}else return;const d=new(Md(u)?Sd:wd)(u,1);d.version=v;const g=s.get(f);g&&t.remove(g),s.set(f,d)}function h(f){const u=s.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Bg(n,t,e){let i;function o(u){i=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function c(u,p){n.drawElements(i,p,s,u*r),e.update(p,i,1)}function l(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,u*r,m),e.update(p,i,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,m);let d=0;for(let g=0;g<m;g++)d+=p[g];e.update(d,i,1)}function f(u,p,m,v){if(m===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u.length;g++)l(u[g]/r,p[g],v[g]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,v,0,m);let g=0;for(let y=0;y<m;y++)g+=p[y]*v[y];e.update(g,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Vg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function Hg(n,t,e){const i=new WeakMap,o=new me;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),d===!0&&(_=3);let S=a.attributes.position.count*_,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*w*4*f),E=new yd(A,S,w,f);E.type=hi,E.needsUpdate=!0;const x=_*4;for(let T=0;T<f;T++){const C=g[T],z=y[T],D=M[T],L=S*w*4*T;for(let P=0;P<C.count;P++){const R=P*x;m===!0&&(o.fromBufferAttribute(C,P),A[L+R+0]=o.x,A[L+R+1]=o.y,A[L+R+2]=o.z,A[L+R+3]=0),v===!0&&(o.fromBufferAttribute(z,P),A[L+R+4]=o.x,A[L+R+5]=o.y,A[L+R+6]=o.z,A[L+R+7]=0),d===!0&&(o.fromBufferAttribute(D,P),A[L+R+8]=o.x,A[L+R+9]=o.y,A[L+R+10]=o.z,A[L+R+11]=D.itemSize===4?o.w:1)}}u={count:f,texture:E,size:new Nt(S,w)},i.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let m=0;for(let d=0;d<l.length;d++)m+=l[d];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Gg(n,t,e,i){let o=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(o.get(f)!==l&&(t.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;o.get(u)!==l&&(u.update(),o.set(u,l))}return f}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}const Vd=new Tn,Zh=new Wu(1,1),Hd=new yd,Gd=new _d,Wd=new Ad,Kh=[],Jh=[],Qh=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);function gr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let s=Kh[o];if(s===void 0&&(s=new Float32Array(o),Kh[o]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(s,a)}return s}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yc(n,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Wg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function Yg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;ef.set(i),n.uniformMatrix2fv(this.addr,!1,ef),mn(e,i)}}function $g(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;tf.set(i),n.uniformMatrix3fv(this.addr,!1,tf),mn(e,i)}}function Zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;Qh.set(i),n.uniformMatrix4fv(this.addr,!1,Qh),mn(e,i)}}function Kg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function ev(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function ov(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function sv(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Zh.compareFunction=xd,s=Zh):s=Vd,e.setTexture2D(t||s,o)}function rv(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||Gd,o)}function av(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||Wd,o)}function cv(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||Hd,o)}function lv(n){switch(n){case 5126:return Wg;case 35664:return qg;case 35665:return Xg;case 35666:return jg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return Qg;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(n,t){n.uniform1fv(this.addr,t)}function hv(n,t){const e=gr(t,this.size,2);n.uniform2fv(this.addr,e)}function fv(n,t){const e=gr(t,this.size,3);n.uniform3fv(this.addr,e)}function dv(n,t){const e=gr(t,this.size,4);n.uniform4fv(this.addr,e)}function pv(n,t){const e=gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mv(n,t){const e=gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function gv(n,t){const e=gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vv(n,t){n.uniform1iv(this.addr,t)}function xv(n,t){n.uniform2iv(this.addr,t)}function Mv(n,t){n.uniform3iv(this.addr,t)}function yv(n,t){n.uniform4iv(this.addr,t)}function _v(n,t){n.uniform1uiv(this.addr,t)}function bv(n,t){n.uniform2uiv(this.addr,t)}function wv(n,t){n.uniform3uiv(this.addr,t)}function Sv(n,t){n.uniform4uiv(this.addr,t)}function Ev(n,t,e){const i=this.cache,o=t.length,s=yc(e,o);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||Vd,s[r])}function Av(n,t,e){const i=this.cache,o=t.length,s=yc(e,o);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||Gd,s[r])}function Tv(n,t,e){const i=this.cache,o=t.length,s=yc(e,o);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||Wd,s[r])}function Cv(n,t,e){const i=this.cache,o=t.length,s=yc(e,o);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Hd,s[r])}function Rv(n){switch(n){case 5126:return uv;case 35664:return hv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return Mv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return bv;case 36295:return wv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Cv}}class Pv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}}class Lv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}}class Dv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],i)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function nf(n,t){n.seq.push(t),n.map[t.id]=t}function zv(n,t,e){const i=n.name,o=i.length;for(rl.lastIndex=0;;){const s=rl.exec(i),r=rl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){nf(e,l===void 0?new Pv(a,n,t):new Lv(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Dv(a),nf(e,f)),e=f}}}class Za{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);zv(s,r,this)}}setValue(t,e,i,o){const s=this.map[e];s!==void 0&&s.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&i.push(r)}return i}}function of(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Iv=37297;let Uv=0;function Fv(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const sf=new ye;function Nv(n){Ue._getMatrix(sf,Ue.workingColorSpace,n);const t=`mat3( ${sf.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case oc:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fv(n.getShaderSource(t),a)}else return s}function kv(n,t){const e=Nv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ov(n,t){let e;switch(t){case q0:e="Linear";break;case X0:e="Reinhard";break;case j0:e="Cineon";break;case cd:e="ACESFilmic";break;case $0:e="AgX";break;case Z0:e="Neutral";break;case Y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new Y;function Bv(){Ue.getLuminanceCoefficients(za);const n=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Hv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(t,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ir(n){return n!==""}function af(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace(Wv,Xv)}const qv=new Map;function Xv(n,t){let e=ge[t];if(e===void 0){const i=qv.get(t);if(i!==void 0)e=ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return mu(e)}const jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(n){return n.replace(jv,Yv)}function Yv(n,t,e,i){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function uf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $v(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===io&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(t="ENVMAP_MODE_REFRACTION"),t}function Jv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ad:t="ENVMAP_BLENDING_MULTIPLY";break;case G0:t="ENVMAP_BLENDING_MIX";break;case W0:t="ENVMAP_BLENDING_ADD";break}return t}function Qv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function tx(n,t,e,i){const o=n.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=$v(e),l=Zv(e),h=Kv(e),f=Jv(e),u=Qv(e),p=Vv(e),m=Hv(s),v=o.createProgram();let d,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ir).join(`
`),d.length>0&&(d+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(d=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),g=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Po?"#define TONE_MAPPING":"",e.toneMapping!==Po?ge.tonemapping_pars_fragment:"",e.toneMapping!==Po?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),r=mu(r),r=af(r,e),r=cf(r,e),a=mu(a),a=af(a,e),a=cf(a,e),r=lf(r),a=lf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,g=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=y+d+r,_=y+g+a,S=of(o,o.VERTEX_SHADER,M),w=of(o,o.FRAGMENT_SHADER,_);o.attachShader(v,S),o.attachShader(v,w),e.index0AttributeName!==void 0?o.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function A(T){if(n.debug.checkShaderErrors){const C=o.getProgramInfoLog(v)||"",z=o.getShaderInfoLog(S)||"",D=o.getShaderInfoLog(w)||"",L=C.trim(),P=z.trim(),R=D.trim();let I=!0,F=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,v,S,w);else{const V=rf(o,S,"vertex"),j=rf(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+V+`
`+j)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||R==="")&&(F=!1);F&&(T.diagnostics={runnable:I,programLog:L,vertexShader:{log:P,prefix:d},fragmentShader:{log:R,prefix:g}})}o.deleteShader(S),o.deleteShader(w),E=new Za(o,v),x=Gv(o,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(v,Iv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}let ex=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ix(t),e.set(t,i)),i}}class ix{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}}function ox(n,t,e,i,o,s,r){const a=new Bu,c=new nx,l=new Set,h=[],f=o.logarithmicDepthBuffer,u=o.vertexTextures;let p=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,b,T,C,z){const D=C.fog,L=z.geometry,P=x.isMeshStandardMaterial?C.environment:null,R=(x.isMeshStandardMaterial?e:t).get(x.envMap||P),I=R&&R.mapping===mc?R.image.height:null,F=m[x.type];x.precision!==null&&(p=o.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,j=V!==void 0?V.length:0;let Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let rt,dt,xt,q;if(F){const ee=Vi[F];rt=ee.vertexShader,dt=ee.fragmentShader}else rt=x.vertexShader,dt=x.fragmentShader,c.update(x),xt=c.getVertexShaderID(x),q=c.getFragmentShaderID(x);const U=n.getRenderTarget(),O=n.state.buffers.depth.getReversed(),W=z.isInstancedMesh===!0,B=z.isBatchedMesh===!0,K=!!x.map,et=!!x.matcap,N=!!R,$=!!x.aoMap,st=!!x.lightMap,it=!!x.bumpMap,ot=!!x.normalMap,at=!!x.displacementMap,gt=!!x.emissiveMap,bt=!!x.metalnessMap,Lt=!!x.roughnessMap,Rt=x.anisotropy>0,G=x.clearcoat>0,k=x.dispersion>0,lt=x.iridescence>0,H=x.sheen>0,J=x.transmission>0,Z=Rt&&!!x.anisotropyMap,ct=G&&!!x.clearcoatMap,ht=G&&!!x.clearcoatNormalMap,Mt=G&&!!x.clearcoatRoughnessMap,mt=lt&&!!x.iridescenceMap,ft=lt&&!!x.iridescenceThicknessMap,pt=H&&!!x.sheenColorMap,Dt=H&&!!x.sheenRoughnessMap,zt=!!x.specularMap,It=!!x.specularColorMap,Yt=!!x.specularIntensityMap,nt=J&&!!x.transmissionMap,Ot=J&&!!x.thicknessMap,jt=!!x.gradientMap,St=!!x.alphaMap,Et=x.alphaTest>0,yt=!!x.alphaHash,Ht=!!x.extensions;let Qt=Po;x.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const le={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:rt,fragmentShader:dt,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:B,batchingColor:B&&z._colorsTexture!==null,instancing:W,instancingColor:W&&z.instanceColor!==null,instancingMorph:W&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:nr,alphaToCoverage:!!x.alphaToCoverage,map:K,matcap:et,envMap:N,envMapMode:N&&R.mapping,envMapCubeUVHeight:I,aoMap:$,lightMap:st,bumpMap:it,normalMap:ot,displacementMap:u&&at,emissiveMap:gt,normalMapObjectSpace:ot&&x.normalMapType===Q0,normalMapTangentSpace:ot&&x.normalMapType===vd,metalnessMap:bt,roughnessMap:Lt,anisotropy:Rt,anisotropyMap:Z,clearcoat:G,clearcoatMap:ct,clearcoatNormalMap:ht,clearcoatRoughnessMap:Mt,dispersion:k,iridescence:lt,iridescenceMap:mt,iridescenceThicknessMap:ft,sheen:H,sheenColorMap:pt,sheenRoughnessMap:Dt,specularMap:zt,specularColorMap:It,specularIntensityMap:Yt,transmission:J,transmissionMap:nt,thicknessMap:Ot,gradientMap:jt,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Et,alphaHash:yt,combine:x.combine,mapUv:K&&v(x.map.channel),aoMapUv:$&&v(x.aoMap.channel),lightMapUv:st&&v(x.lightMap.channel),bumpMapUv:it&&v(x.bumpMap.channel),normalMapUv:ot&&v(x.normalMap.channel),displacementMapUv:at&&v(x.displacementMap.channel),emissiveMapUv:gt&&v(x.emissiveMap.channel),metalnessMapUv:bt&&v(x.metalnessMap.channel),roughnessMapUv:Lt&&v(x.roughnessMap.channel),anisotropyMapUv:Z&&v(x.anisotropyMap.channel),clearcoatMapUv:ct&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ht&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(x.sheenRoughnessMap.channel),specularMapUv:zt&&v(x.specularMap.channel),specularColorMapUv:It&&v(x.specularColorMap.channel),specularIntensityMapUv:Yt&&v(x.specularIntensityMap.channel),transmissionMapUv:nt&&v(x.transmissionMap.channel),thicknessMapUv:Ot&&v(x.thicknessMap.channel),alphaMapUv:St&&v(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ot||Rt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!L.attributes.uv&&(K||St),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:O,skinning:z.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:K&&x.map.isVideoTexture===!0&&Ue.getTransfer(x.map.colorSpace)===He,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(x.emissiveMap.colorSpace)===He,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||B)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function g(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const T in x.defines)b.push(T),b.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(y(b,x),M(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function M(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){const b=m[x.type];let T;if(b){const C=Vi[b];T=ms.clone(C.uniforms)}else T=x.uniforms;return T}function S(x,b){let T;for(let C=0,z=h.length;C<z;C++){const D=h[C];if(D.cacheKey===b){T=D,++T.usedTimes;break}}return T===void 0&&(T=new tx(n,b,x,s),h.push(T)),T}function w(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function A(x){c.remove(x)}function E(){c.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:E}}function sx(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,c){n.get(r)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:s}}function rx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function hf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ff(){const n=[];let t=0;const e=[],i=[],o=[];function s(){t=0,e.length=0,i.length=0,o.length=0}function r(f,u,p,m,v,d){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:v,group:d},n[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=p,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=v,g.group=d),t++,g}function a(f,u,p,m,v,d){const g=r(f,u,p,m,v,d);p.transmission>0?i.push(g):p.transparent===!0?o.push(g):e.push(g)}function c(f,u,p,m,v,d){const g=r(f,u,p,m,v,d);p.transmission>0?i.unshift(g):p.transparent===!0?o.unshift(g):e.unshift(g)}function l(f,u){e.length>1&&e.sort(f||rx),i.length>1&&i.sort(u||hf),o.length>1&&o.sort(u||hf)}function h(){for(let f=t,u=n.length;f<u;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:o,init:s,push:a,unshift:c,finish:h,sort:l}}function ax(){let n=new WeakMap;function t(i,o){const s=n.get(i);let r;return s===void 0?(r=new ff,n.set(i,[r])):o>=s.length?(r=new ff,s.push(r)):r=s[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function cx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Vt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function lx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ux=0;function hx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fx(n){const t=new cx,e=lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Y);const o=new Y,s=new Ee,r=new Ee;function a(l){let h=0,f=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,m=0,v=0,d=0,g=0,y=0,M=0,_=0,S=0,w=0,A=0;l.sort(hx);for(let x=0,b=l.length;x<b;x++){const T=l[x],C=T.color,z=T.intensity,D=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*z,f+=C.g*z,u+=C.b*z;else if(T.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(T.sh.coefficients[P],z);A++}else if(T.isDirectionalLight){const P=t.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const R=T.shadow,I=e.get(T);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=T.shadow.matrix,y++}i.directional[p]=P,p++}else if(T.isSpotLight){const P=t.get(T);P.position.setFromMatrixPosition(T.matrixWorld),P.color.copy(C).multiplyScalar(z),P.distance=D,P.coneCos=Math.cos(T.angle),P.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),P.decay=T.decay,i.spot[v]=P;const R=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,R.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[v]=R.matrix,T.castShadow){const I=e.get(T);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=L,_++}v++}else if(T.isRectAreaLight){const P=t.get(T);P.color.copy(C).multiplyScalar(z),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),i.rectArea[d]=P,d++}else if(T.isPointLight){const P=t.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),P.distance=T.distance,P.decay=T.decay,T.castShadow){const R=T.shadow,I=e.get(T);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,I.shadowCameraNear=R.camera.near,I.shadowCameraFar=R.camera.far,i.pointShadow[m]=I,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=T.shadow.matrix,M++}i.point[m]=P,m++}else if(T.isHemisphereLight){const P=t.get(T);P.skyColor.copy(T.color).multiplyScalar(z),P.groundColor.copy(T.groundColor).multiplyScalar(z),i.hemi[g]=P,g++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==d||E.hemiLength!==g||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==S||E.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=d,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=d,E.hemiLength=g,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=S,E.numLightProbes=A,i.version=ux++)}function c(l,h){let f=0,u=0,p=0,m=0,v=0;const d=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){const M=l[g];if(M.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(d),f++}else if(M.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(d),p++}else if(M.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(d),r.identity(),s.copy(M.matrixWorld),s.premultiply(d),r.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(d),u++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(d),v++}}}return{setup:a,setupView:c,state:i}}function df(n){const t=new fx(n),e=[],i=[];function o(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function dx(n){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new df(n),t.set(o,[a])):s>=r.length?(a=new df(n),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(n,t,e){let i=new Gu;const o=new Nt,s=new Nt,r=new me,a=new kd({depthPacking:gd}),c=new I1,l={},h=e.maxTextureSize,f={[qi]:wn,[wn]:qi,[Pe]:Pe},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:px,fragmentShader:mx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new we;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(m,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let g=this.type;this.render=function(w,A,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const x=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ro),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const z=g!==io&&this.type===io,D=g===io&&this.type!==io;for(let L=0,P=w.length;L<P;L++){const R=w[L],I=R.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;o.copy(I.mapSize);const F=I.getFrameExtents();if(o.multiply(F),s.copy(I.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/F.x),o.x=s.x*F.x,I.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/F.y),o.y=s.y*F.y,I.mapSize.y=s.y)),I.map===null||z===!0||D===!0){const j=this.type!==io?{minFilter:In,magFilter:In}:{};I.map!==null&&I.map.dispose(),I.map=new Ai(o.x,o.y,j),I.map.texture.name=R.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const V=I.getViewportCount();for(let j=0;j<V;j++){const Q=I.getViewport(j);r.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),C.viewport(r),I.updateMatrices(R,j),i=I.getFrustum(),_(A,E,I.camera,R,this.type)}I.isPointLightShadow!==!0&&this.type===io&&y(I,E),I.needsUpdate=!1}g=this.type,d.needsUpdate=!1,n.setRenderTarget(x,b,T)};function y(w,A){const E=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ai(o.x,o.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,E,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,E,p,v,null)}function M(w,A,E,x){let b=null;const T=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)b=T;else if(b=E.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const C=b.uuid,z=A.uuid;let D=l[C];D===void 0&&(D={},l[C]=D);let L=D[z];L===void 0&&(L=b.clone(),D[z]=L,A.addEventListener("dispose",S)),b=L}if(b.visible=A.visible,b.wireframe=A.wireframe,x===io?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const C=n.properties.get(b);C.light=E}return b}function _(w,A,E,x,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===io)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const z=t.update(w),D=w.material;if(Array.isArray(D)){const L=z.groups;for(let P=0,R=L.length;P<R;P++){const I=L[P],F=D[I.materialIndex];if(F&&F.visible){const V=M(w,F,x,b);w.onBeforeShadow(n,w,A,E,z,V,I),n.renderBufferDirect(E,null,z,V,w,I),w.onAfterShadow(n,w,A,E,z,V,I)}}}else if(D.visible){const L=M(w,D,x,b);w.onBeforeShadow(n,w,A,E,z,L,null),n.renderBufferDirect(E,null,z,L,w,null),w.onAfterShadow(n,w,A,E,z,L,null)}}const C=w.children;for(let z=0,D=C.length;z<D;z++)_(C[z],A,E,x,b)}function S(w){w.target.removeEventListener("dispose",S);for(const E in l){const x=l[E],b=w.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const vx={[Al]:Tl,[Cl]:Ll,[Rl]:Dl,[Qs]:Pl,[Tl]:Al,[Ll]:Cl,[Dl]:Rl,[Pl]:Qs};function xx(n,t){function e(){let nt=!1;const Ot=new me;let jt=null;const St=new me(0,0,0,0);return{setMask:function(Et){jt!==Et&&!nt&&(n.colorMask(Et,Et,Et,Et),jt=Et)},setLocked:function(Et){nt=Et},setClear:function(Et,yt,Ht,Qt,le){le===!0&&(Et*=Qt,yt*=Qt,Ht*=Qt),Ot.set(Et,yt,Ht,Qt),St.equals(Ot)===!1&&(n.clearColor(Et,yt,Ht,Qt),St.copy(Ot))},reset:function(){nt=!1,jt=null,St.set(-1,0,0,0)}}}function i(){let nt=!1,Ot=!1,jt=null,St=null,Et=null;return{setReversed:function(yt){if(Ot!==yt){const Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Ot=yt;const Qt=Et;Et=null,this.setClear(Qt)}},getReversed:function(){return Ot},setTest:function(yt){yt?U(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(yt){jt!==yt&&!nt&&(n.depthMask(yt),jt=yt)},setFunc:function(yt){if(Ot&&(yt=vx[yt]),St!==yt){switch(yt){case Al:n.depthFunc(n.NEVER);break;case Tl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=yt}},setLocked:function(yt){nt=yt},setClear:function(yt){Et!==yt&&(Ot&&(yt=1-yt),n.clearDepth(yt),Et=yt)},reset:function(){nt=!1,jt=null,St=null,Et=null,Ot=!1}}}function o(){let nt=!1,Ot=null,jt=null,St=null,Et=null,yt=null,Ht=null,Qt=null,le=null;return{setTest:function(ee){nt||(ee?U(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(ee){Ot!==ee&&!nt&&(n.stencilMask(ee),Ot=ee)},setFunc:function(ee,Be,Se){(jt!==ee||St!==Be||Et!==Se)&&(n.stencilFunc(ee,Be,Se),jt=ee,St=Be,Et=Se)},setOp:function(ee,Be,Se){(yt!==ee||Ht!==Be||Qt!==Se)&&(n.stencilOp(ee,Be,Se),yt=ee,Ht=Be,Qt=Se)},setLocked:function(ee){nt=ee},setClear:function(ee){le!==ee&&(n.clearStencil(ee),le=ee)},reset:function(){nt=!1,Ot=null,jt=null,St=null,Et=null,yt=null,Ht=null,Qt=null,le=null}}}const s=new e,r=new i,a=new o,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,p=[],m=null,v=!1,d=null,g=null,y=null,M=null,_=null,S=null,w=null,A=new Vt(0,0,0),E=0,x=!1,b=null,T=null,C=null,z=null,D=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,R=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=R>=1):I.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=R>=2);let F=null,V={};const j=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),rt=new me().fromArray(j),dt=new me().fromArray(Q);function xt(nt,Ot,jt,St){const Et=new Uint8Array(4),yt=n.createTexture();n.bindTexture(nt,yt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<jt;Ht++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(Ot+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return yt}const q={};q[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),U(n.DEPTH_TEST),r.setFunc(Qs),it(!1),ot(rh),U(n.CULL_FACE),$(Ro);function U(nt){h[nt]!==!0&&(n.enable(nt),h[nt]=!0)}function O(nt){h[nt]!==!1&&(n.disable(nt),h[nt]=!1)}function W(nt,Ot){return f[nt]!==Ot?(n.bindFramebuffer(nt,Ot),f[nt]=Ot,nt===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ot),nt===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function B(nt,Ot){let jt=p,St=!1;if(nt){jt=u.get(Ot),jt===void 0&&(jt=[],u.set(Ot,jt));const Et=nt.textures;if(jt.length!==Et.length||jt[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Ht=Et.length;yt<Ht;yt++)jt[yt]=n.COLOR_ATTACHMENT0+yt;jt.length=Et.length,St=!0}}else jt[0]!==n.BACK&&(jt[0]=n.BACK,St=!0);St&&n.drawBuffers(jt)}function K(nt){return m!==nt?(n.useProgram(nt),m=nt,!0):!1}const et={[ns]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[T0]:n.FUNC_REVERSE_SUBTRACT};et[C0]=n.MIN,et[R0]=n.MAX;const N={[P0]:n.ZERO,[L0]:n.ONE,[D0]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[k0]:n.SRC_ALPHA_SATURATE,[F0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[z0]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[N0]:n.ONE_MINUS_DST_COLOR,[U0]:n.ONE_MINUS_DST_ALPHA,[O0]:n.CONSTANT_COLOR,[B0]:n.ONE_MINUS_CONSTANT_COLOR,[V0]:n.CONSTANT_ALPHA,[H0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(nt,Ot,jt,St,Et,yt,Ht,Qt,le,ee){if(nt===Ro){v===!0&&(O(n.BLEND),v=!1);return}if(v===!1&&(U(n.BLEND),v=!0),nt!==E0){if(nt!==d||ee!==x){if((g!==ns||_!==ns)&&(n.blendEquation(n.FUNC_ADD),g=ns,_=ns),ee)switch(nt){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",nt);break}else switch(nt){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",nt);break}y=null,M=null,S=null,w=null,A.set(0,0,0),E=0,d=nt,x=ee}return}Et=Et||Ot,yt=yt||jt,Ht=Ht||St,(Ot!==g||Et!==_)&&(n.blendEquationSeparate(et[Ot],et[Et]),g=Ot,_=Et),(jt!==y||St!==M||yt!==S||Ht!==w)&&(n.blendFuncSeparate(N[jt],N[St],N[yt],N[Ht]),y=jt,M=St,S=yt,w=Ht),(Qt.equals(A)===!1||le!==E)&&(n.blendColor(Qt.r,Qt.g,Qt.b,le),A.copy(Qt),E=le),d=nt,x=!1}function st(nt,Ot){nt.side===Pe?O(n.CULL_FACE):U(n.CULL_FACE);let jt=nt.side===wn;Ot&&(jt=!jt),it(jt),nt.blending===js&&nt.transparent===!1?$(Ro):$(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),s.setMask(nt.colorWrite);const St=nt.stencilWrite;a.setTest(St),St&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),gt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(nt){b!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),b=nt)}function ot(nt){nt!==w0?(U(n.CULL_FACE),nt!==T&&(nt===rh?n.cullFace(n.BACK):nt===S0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),T=nt}function at(nt){nt!==C&&(P&&n.lineWidth(nt),C=nt)}function gt(nt,Ot,jt){nt?(U(n.POLYGON_OFFSET_FILL),(z!==Ot||D!==jt)&&(n.polygonOffset(Ot,jt),z=Ot,D=jt)):O(n.POLYGON_OFFSET_FILL)}function bt(nt){nt?U(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function Lt(nt){nt===void 0&&(nt=n.TEXTURE0+L-1),F!==nt&&(n.activeTexture(nt),F=nt)}function Rt(nt,Ot,jt){jt===void 0&&(F===null?jt=n.TEXTURE0+L-1:jt=F);let St=V[jt];St===void 0&&(St={type:void 0,texture:void 0},V[jt]=St),(St.type!==nt||St.texture!==Ot)&&(F!==jt&&(n.activeTexture(jt),F=jt),n.bindTexture(nt,Ot||q[nt]),St.type=nt,St.texture=Ot)}function G(){const nt=V[F];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function k(){try{n.compressedTexImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function H(){try{n.texSubImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function J(){try{n.texSubImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function ct(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function ht(){try{n.texStorage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function Mt(){try{n.texStorage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function mt(){try{n.texImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function ft(){try{n.texImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function pt(nt){rt.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),rt.copy(nt))}function Dt(nt){dt.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),dt.copy(nt))}function zt(nt,Ot){let jt=l.get(Ot);jt===void 0&&(jt=new WeakMap,l.set(Ot,jt));let St=jt.get(nt);St===void 0&&(St=n.getUniformBlockIndex(Ot,nt.name),jt.set(nt,St))}function It(nt,Ot){const St=l.get(Ot).get(nt);c.get(Ot)!==St&&(n.uniformBlockBinding(Ot,St,nt.__bindingPointIndex),c.set(Ot,St))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},F=null,V={},f={},u=new WeakMap,p=[],m=null,v=!1,d=null,g=null,y=null,M=null,_=null,S=null,w=null,A=new Vt(0,0,0),E=0,x=!1,b=null,T=null,C=null,z=null,D=null,rt.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:U,disable:O,bindFramebuffer:W,drawBuffers:B,useProgram:K,setBlending:$,setMaterial:st,setFlipSided:it,setCullFace:ot,setLineWidth:at,setPolygonOffset:gt,setScissorTest:bt,activeTexture:Lt,bindTexture:Rt,unbindTexture:G,compressedTexImage2D:k,compressedTexImage3D:lt,texImage2D:mt,texImage3D:ft,updateUBOMapping:zt,uniformBlockBinding:It,texStorage2D:ht,texStorage3D:Mt,texSubImage2D:H,texSubImage3D:J,compressedTexSubImage2D:Z,compressedTexSubImage3D:ct,scissor:pt,viewport:Dt,reset:Yt}}function Mx(n,t,e,i,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,k){return p?new OffscreenCanvas(G,k):Zr("canvas")}function v(G,k,lt){let H=1;const J=Rt(G);if((J.width>lt||J.height>lt)&&(H=lt/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const Z=Math.floor(H*J.width),ct=Math.floor(H*J.height);f===void 0&&(f=m(Z,ct));const ht=k?m(Z,ct):f;return ht.width=Z,ht.height=ct,ht.getContext("2d").drawImage(G,0,0,Z,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+ct+")."),ht}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),G;return G}function d(G){return G.generateMipmaps}function g(G){n.generateMipmap(G)}function y(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,k,lt,H,J=!1){if(G!==null){if(n[G]!==void 0)return n[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Z=k;if(k===n.RED&&(lt===n.FLOAT&&(Z=n.R32F),lt===n.HALF_FLOAT&&(Z=n.R16F),lt===n.UNSIGNED_BYTE&&(Z=n.R8)),k===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(Z=n.R8UI),lt===n.UNSIGNED_SHORT&&(Z=n.R16UI),lt===n.UNSIGNED_INT&&(Z=n.R32UI),lt===n.BYTE&&(Z=n.R8I),lt===n.SHORT&&(Z=n.R16I),lt===n.INT&&(Z=n.R32I)),k===n.RG&&(lt===n.FLOAT&&(Z=n.RG32F),lt===n.HALF_FLOAT&&(Z=n.RG16F),lt===n.UNSIGNED_BYTE&&(Z=n.RG8)),k===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(Z=n.RG8UI),lt===n.UNSIGNED_SHORT&&(Z=n.RG16UI),lt===n.UNSIGNED_INT&&(Z=n.RG32UI),lt===n.BYTE&&(Z=n.RG8I),lt===n.SHORT&&(Z=n.RG16I),lt===n.INT&&(Z=n.RG32I)),k===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),lt===n.UNSIGNED_INT&&(Z=n.RGB32UI),lt===n.BYTE&&(Z=n.RGB8I),lt===n.SHORT&&(Z=n.RGB16I),lt===n.INT&&(Z=n.RGB32I)),k===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),lt===n.UNSIGNED_INT&&(Z=n.RGBA32UI),lt===n.BYTE&&(Z=n.RGBA8I),lt===n.SHORT&&(Z=n.RGBA16I),lt===n.INT&&(Z=n.RGBA32I)),k===n.RGB&&(lt===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),k===n.RGBA){const ct=J?oc:Ue.getTransfer(H);lt===n.FLOAT&&(Z=n.RGBA32F),lt===n.HALF_FLOAT&&(Z=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(Z=ct===He?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(G,k){let lt;return G?k===null||k===zo||k===Xr?lt=n.DEPTH24_STENCIL8:k===hi?lt=n.DEPTH32F_STENCIL8:k===qr&&(lt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===zo||k===Xr?lt=n.DEPTH_COMPONENT24:k===hi?lt=n.DEPTH_COMPONENT32F:k===qr&&(lt=n.DEPTH_COMPONENT16),lt}function S(G,k){return d(G)===!0||G.isFramebufferTexture&&G.minFilter!==In&&G.minFilter!==je?Math.log2(Math.max(k.width,k.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?k.mipmaps.length:1}function w(G){const k=G.target;k.removeEventListener("dispose",w),E(k),k.isVideoTexture&&h.delete(k)}function A(G){const k=G.target;k.removeEventListener("dispose",A),b(k)}function E(G){const k=i.get(G);if(k.__webglInit===void 0)return;const lt=G.source,H=u.get(lt);if(H){const J=H[k.__cacheKey];J.usedTimes--,J.usedTimes===0&&x(G),Object.keys(H).length===0&&u.delete(lt)}i.remove(G)}function x(G){const k=i.get(G);n.deleteTexture(k.__webglTexture);const lt=G.source,H=u.get(lt);delete H[k.__cacheKey],r.memory.textures--}function b(G){const k=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(k.__webglFramebuffer[H]))for(let J=0;J<k.__webglFramebuffer[H].length;J++)n.deleteFramebuffer(k.__webglFramebuffer[H][J]);else n.deleteFramebuffer(k.__webglFramebuffer[H]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[H])}else{if(Array.isArray(k.__webglFramebuffer))for(let H=0;H<k.__webglFramebuffer.length;H++)n.deleteFramebuffer(k.__webglFramebuffer[H]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let H=0;H<k.__webglColorRenderbuffer.length;H++)k.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[H]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}const lt=G.textures;for(let H=0,J=lt.length;H<J;H++){const Z=i.get(lt[H]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(lt[H])}i.remove(G)}let T=0;function C(){T=0}function z(){const G=T;return G>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+o.maxTextures),T+=1,G}function D(G){const k=[];return k.push(G.wrapS),k.push(G.wrapT),k.push(G.wrapR||0),k.push(G.magFilter),k.push(G.minFilter),k.push(G.anisotropy),k.push(G.internalFormat),k.push(G.format),k.push(G.type),k.push(G.generateMipmaps),k.push(G.premultiplyAlpha),k.push(G.flipY),k.push(G.unpackAlignment),k.push(G.colorSpace),k.join()}function L(G,k){const lt=i.get(G);if(G.isVideoTexture&&bt(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&lt.__version!==G.version){const H=G.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(lt,G,k);return}}else G.isExternalTexture&&(lt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+k)}function P(G,k){const lt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&lt.__version!==G.version){q(lt,G,k);return}e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+k)}function R(G,k){const lt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&lt.__version!==G.version){q(lt,G,k);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+k)}function I(G,k){const lt=i.get(G);if(G.version>0&&lt.__version!==G.version){U(lt,G,k);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+k)}const F={[An]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},V={[In]:n.NEAREST,[K0]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[Ac]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},j={[tp]:n.NEVER,[rp]:n.ALWAYS,[ep]:n.LESS,[xd]:n.LEQUAL,[np]:n.EQUAL,[sp]:n.GEQUAL,[ip]:n.GREATER,[op]:n.NOTEQUAL};function Q(G,k){if(k.type===hi&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===je||k.magFilter===Ac||k.magFilter===aa||k.magFilter===Kn||k.minFilter===je||k.minFilter===Ac||k.minFilter===aa||k.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,F[k.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,F[k.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,F[k.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,V[k.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,V[k.minFilter]),k.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,j[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===In||k.minFilter!==aa&&k.minFilter!==Kn||k.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){const lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,o.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function rt(G,k){let lt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,k.addEventListener("dispose",w));const H=k.source;let J=u.get(H);J===void 0&&(J={},u.set(H,J));const Z=D(k);if(Z!==G.__cacheKey){J[Z]===void 0&&(J[Z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,lt=!0),J[Z].usedTimes++;const ct=J[G.__cacheKey];ct!==void 0&&(J[G.__cacheKey].usedTimes--,ct.usedTimes===0&&x(k)),G.__cacheKey=Z,G.__webglTexture=J[Z].texture}return lt}function dt(G,k,lt){return Math.floor(Math.floor(G/lt)/k)}function xt(G,k,lt,H){const Z=G.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,lt,H,k.data);else{Z.sort((ft,pt)=>ft.start-pt.start);let ct=0;for(let ft=1;ft<Z.length;ft++){const pt=Z[ct],Dt=Z[ft],zt=pt.start+pt.count,It=dt(Dt.start,k.width,4),Yt=dt(pt.start,k.width,4);Dt.start<=zt+1&&It===Yt&&dt(Dt.start+Dt.count-1,k.width,4)===It?pt.count=Math.max(pt.count,Dt.start+Dt.count-pt.start):(++ct,Z[ct]=Dt)}Z.length=ct+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),mt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,k.width);for(let ft=0,pt=Z.length;ft<pt;ft++){const Dt=Z[ft],zt=Math.floor(Dt.start/4),It=Math.ceil(Dt.count/4),Yt=zt%k.width,nt=Math.floor(zt/k.width),Ot=It,jt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,Yt,nt,Ot,jt,lt,H,k.data)}G.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function q(G,k,lt){let H=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(H=n.TEXTURE_3D);const J=rt(G,k),Z=k.source;e.bindTexture(H,G.__webglTexture,n.TEXTURE0+lt);const ct=i.get(Z);if(Z.version!==ct.__version||J===!0){e.activeTexture(n.TEXTURE0+lt);const ht=Ue.getPrimaries(Ue.workingColorSpace),Mt=k.colorSpace===_o?null:Ue.getPrimaries(k.colorSpace),mt=k.colorSpace===_o||ht===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let ft=v(k.image,!1,o.maxTextureSize);ft=Lt(k,ft);const pt=s.convert(k.format,k.colorSpace),Dt=s.convert(k.type);let zt=M(k.internalFormat,pt,Dt,k.colorSpace,k.isVideoTexture);Q(H,k);let It;const Yt=k.mipmaps,nt=k.isVideoTexture!==!0,Ot=ct.__version===void 0||J===!0,jt=Z.dataReady,St=S(k,ft);if(k.isDepthTexture)zt=_(k.format===Yr,k.type),Ot&&(nt?e.texStorage2D(n.TEXTURE_2D,1,zt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,zt,ft.width,ft.height,0,pt,Dt,null));else if(k.isDataTexture)if(Yt.length>0){nt&&Ot&&e.texStorage2D(n.TEXTURE_2D,St,zt,Yt[0].width,Yt[0].height);for(let Et=0,yt=Yt.length;Et<yt;Et++)It=Yt[Et],nt?jt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,It.width,It.height,pt,Dt,It.data):e.texImage2D(n.TEXTURE_2D,Et,zt,It.width,It.height,0,pt,Dt,It.data);k.generateMipmaps=!1}else nt?(Ot&&e.texStorage2D(n.TEXTURE_2D,St,zt,ft.width,ft.height),jt&&xt(k,ft,pt,Dt)):e.texImage2D(n.TEXTURE_2D,0,zt,ft.width,ft.height,0,pt,Dt,ft.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){nt&&Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,zt,Yt[0].width,Yt[0].height,ft.depth);for(let Et=0,yt=Yt.length;Et<yt;Et++)if(It=Yt[Et],k.format!==fn)if(pt!==null)if(nt){if(jt)if(k.layerUpdates.size>0){const Ht=Hh(It.width,It.height,k.format,k.type);for(const Qt of k.layerUpdates){const le=It.data.subarray(Qt*Ht/It.data.BYTES_PER_ELEMENT,(Qt+1)*Ht/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,Qt,It.width,It.height,1,pt,le)}k.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,It.width,It.height,ft.depth,pt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,zt,It.width,It.height,ft.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?jt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,It.width,It.height,ft.depth,pt,Dt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,zt,It.width,It.height,ft.depth,0,pt,Dt,It.data)}else{nt&&Ot&&e.texStorage2D(n.TEXTURE_2D,St,zt,Yt[0].width,Yt[0].height);for(let Et=0,yt=Yt.length;Et<yt;Et++)It=Yt[Et],k.format!==fn?pt!==null?nt?jt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,It.width,It.height,pt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?jt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,It.width,It.height,pt,Dt,It.data):e.texImage2D(n.TEXTURE_2D,Et,zt,It.width,It.height,0,pt,Dt,It.data)}else if(k.isDataArrayTexture)if(nt){if(Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,zt,ft.width,ft.height,ft.depth),jt)if(k.layerUpdates.size>0){const Et=Hh(ft.width,ft.height,k.format,k.type);for(const yt of k.layerUpdates){const Ht=ft.data.subarray(yt*Et/ft.data.BYTES_PER_ELEMENT,(yt+1)*Et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,ft.width,ft.height,1,pt,Dt,Ht)}k.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,pt,Dt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ft.width,ft.height,ft.depth,0,pt,Dt,ft.data);else if(k.isData3DTexture)nt?(Ot&&e.texStorage3D(n.TEXTURE_3D,St,zt,ft.width,ft.height,ft.depth),jt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,pt,Dt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ft.width,ft.height,ft.depth,0,pt,Dt,ft.data);else if(k.isFramebufferTexture){if(Ot)if(nt)e.texStorage2D(n.TEXTURE_2D,St,zt,ft.width,ft.height);else{let Et=ft.width,yt=ft.height;for(let Ht=0;Ht<St;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,zt,Et,yt,0,pt,Dt,null),Et>>=1,yt>>=1}}else if(Yt.length>0){if(nt&&Ot){const Et=Rt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,St,zt,Et.width,Et.height)}for(let Et=0,yt=Yt.length;Et<yt;Et++)It=Yt[Et],nt?jt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,pt,Dt,It):e.texImage2D(n.TEXTURE_2D,Et,zt,pt,Dt,It);k.generateMipmaps=!1}else if(nt){if(Ot){const Et=Rt(ft);e.texStorage2D(n.TEXTURE_2D,St,zt,Et.width,Et.height)}jt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Dt,ft)}else e.texImage2D(n.TEXTURE_2D,0,zt,pt,Dt,ft);d(k)&&g(H),ct.__version=Z.version,k.onUpdate&&k.onUpdate(k)}G.__version=k.version}function U(G,k,lt){if(k.image.length!==6)return;const H=rt(G,k),J=k.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+lt);const Z=i.get(J);if(J.version!==Z.__version||H===!0){e.activeTexture(n.TEXTURE0+lt);const ct=Ue.getPrimaries(Ue.workingColorSpace),ht=k.colorSpace===_o?null:Ue.getPrimaries(k.colorSpace),Mt=k.colorSpace===_o||ct===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const mt=k.isCompressedTexture||k.image[0].isCompressedTexture,ft=k.image[0]&&k.image[0].isDataTexture,pt=[];for(let yt=0;yt<6;yt++)!mt&&!ft?pt[yt]=v(k.image[yt],!0,o.maxCubemapSize):pt[yt]=ft?k.image[yt].image:k.image[yt],pt[yt]=Lt(k,pt[yt]);const Dt=pt[0],zt=s.convert(k.format,k.colorSpace),It=s.convert(k.type),Yt=M(k.internalFormat,zt,It,k.colorSpace),nt=k.isVideoTexture!==!0,Ot=Z.__version===void 0||H===!0,jt=J.dataReady;let St=S(k,Dt);Q(n.TEXTURE_CUBE_MAP,k);let Et;if(mt){nt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Yt,Dt.width,Dt.height);for(let yt=0;yt<6;yt++){Et=pt[yt].mipmaps;for(let Ht=0;Ht<Et.length;Ht++){const Qt=Et[Ht];k.format!==fn?zt!==null?nt?jt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,Qt.width,Qt.height,zt,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,Yt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,Qt.width,Qt.height,zt,It,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,Yt,Qt.width,Qt.height,0,zt,It,Qt.data)}}}else{if(Et=k.mipmaps,nt&&Ot){Et.length>0&&St++;const yt=Rt(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Yt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(ft){nt?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,pt[yt].width,pt[yt].height,zt,It,pt[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Yt,pt[yt].width,pt[yt].height,0,zt,It,pt[yt].data);for(let Ht=0;Ht<Et.length;Ht++){const le=Et[Ht].image[yt].image;nt?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,le.width,le.height,zt,It,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,Yt,le.width,le.height,0,zt,It,le.data)}}else{nt?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,zt,It,pt[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Yt,zt,It,pt[yt]);for(let Ht=0;Ht<Et.length;Ht++){const Qt=Et[Ht];nt?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,zt,It,Qt.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,Yt,zt,It,Qt.image[yt])}}}d(k)&&g(n.TEXTURE_CUBE_MAP),Z.__version=J.version,k.onUpdate&&k.onUpdate(k)}G.__version=k.version}function O(G,k,lt,H,J,Z){const ct=s.convert(lt.format,lt.colorSpace),ht=s.convert(lt.type),Mt=M(lt.internalFormat,ct,ht,lt.colorSpace),mt=i.get(k),ft=i.get(lt);if(ft.__renderTarget=k,!mt.__hasExternalTextures){const pt=Math.max(1,k.width>>Z),Dt=Math.max(1,k.height>>Z);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,Z,Mt,pt,Dt,k.depth,0,ct,ht,null):e.texImage2D(J,Z,Mt,pt,Dt,0,ct,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),gt(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,J,ft.__webglTexture,0,at(k)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,J,ft.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function W(G,k,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,G),k.depthBuffer){const H=k.depthTexture,J=H&&H.isDepthTexture?H.type:null,Z=_(k.stencilBuffer,J),ct=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=at(k);gt(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Z,k.width,k.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Z,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Z,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,G)}else{const H=k.textures;for(let J=0;J<H.length;J++){const Z=H[J],ct=s.convert(Z.format,Z.colorSpace),ht=s.convert(Z.type),Mt=M(Z.internalFormat,ct,ht,Z.colorSpace),mt=at(k);lt&&gt(k)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,Mt,k.width,k.height):gt(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,Mt,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function B(G,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=i.get(k.depthTexture);H.__renderTarget=k,(!H.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),L(k.depthTexture,0);const J=H.__webglTexture,Z=at(k);if(k.depthTexture.format===jr)gt(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(k.depthTexture.format===Yr)gt(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function K(G){const k=i.get(G),lt=G.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==G.depthTexture){const H=G.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),H){const J=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),k.__depthDisposeCallback=J}k.__boundDepthTexture=H}if(G.depthTexture&&!k.__autoAllocateDepthBuffer){if(lt)throw new Error("target.depthTexture not supported in Cube render targets");const H=G.texture.mipmaps;H&&H.length>0?B(k.__webglFramebuffer[0],G):B(k.__webglFramebuffer,G)}else if(lt){k.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[H]),k.__webglDepthbuffer[H]===void 0)k.__webglDepthbuffer[H]=n.createRenderbuffer(),W(k.__webglDepthbuffer[H],G,!1);else{const J=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=k.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Z)}}else{const H=G.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),W(k.__webglDepthbuffer,G,!1);else{const J=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(G,k,lt){const H=i.get(G);k!==void 0&&O(H.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&K(G)}function N(G){const k=G.texture,lt=i.get(G),H=i.get(k);G.addEventListener("dispose",A);const J=G.textures,Z=G.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=k.version,r.memory.textures++),Z){lt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(k.mipmaps&&k.mipmaps.length>0){lt.__webglFramebuffer[ht]=[];for(let Mt=0;Mt<k.mipmaps.length;Mt++)lt.__webglFramebuffer[ht][Mt]=n.createFramebuffer()}else lt.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){lt.__webglFramebuffer=[];for(let ht=0;ht<k.mipmaps.length;ht++)lt.__webglFramebuffer[ht]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(ct)for(let ht=0,Mt=J.length;ht<Mt;ht++){const mt=i.get(J[ht]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),r.memory.textures++)}if(G.samples>0&&gt(G)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let ht=0;ht<J.length;ht++){const Mt=J[ht];lt.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[ht]);const mt=s.convert(Mt.format,Mt.colorSpace),ft=s.convert(Mt.type),pt=M(Mt.internalFormat,mt,ft,Mt.colorSpace,G.isXRRenderTarget===!0),Dt=at(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,pt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,lt.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),W(lt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Q(n.TEXTURE_CUBE_MAP,k);for(let ht=0;ht<6;ht++)if(k.mipmaps&&k.mipmaps.length>0)for(let Mt=0;Mt<k.mipmaps.length;Mt++)O(lt.__webglFramebuffer[ht][Mt],G,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Mt);else O(lt.__webglFramebuffer[ht],G,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);d(k)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){for(let ht=0,Mt=J.length;ht<Mt;ht++){const mt=J[ht],ft=i.get(mt);let pt=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(pt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,ft.__webglTexture),Q(pt,mt),O(lt.__webglFramebuffer,G,mt,n.COLOR_ATTACHMENT0+ht,pt,0),d(mt)&&g(pt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ht=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,H.__webglTexture),Q(ht,k),k.mipmaps&&k.mipmaps.length>0)for(let Mt=0;Mt<k.mipmaps.length;Mt++)O(lt.__webglFramebuffer[Mt],G,k,n.COLOR_ATTACHMENT0,ht,Mt);else O(lt.__webglFramebuffer,G,k,n.COLOR_ATTACHMENT0,ht,0);d(k)&&g(ht),e.unbindTexture()}G.depthBuffer&&K(G)}function $(G){const k=G.textures;for(let lt=0,H=k.length;lt<H;lt++){const J=k[lt];if(d(J)){const Z=y(G),ct=i.get(J).__webglTexture;e.bindTexture(Z,ct),g(Z),e.unbindTexture()}}}const st=[],it=[];function ot(G){if(G.samples>0){if(gt(G)===!1){const k=G.textures,lt=G.width,H=G.height;let J=n.COLOR_BUFFER_BIT;const Z=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(G),ht=k.length>1;if(ht)for(let mt=0;mt<k.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer);const Mt=G.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let mt=0;mt<k.length;mt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[mt]);const ft=i.get(k[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,lt,H,0,0,lt,H,J,n.NEAREST),c===!0&&(st.length=0,it.length=0,st.push(n.COLOR_ATTACHMENT0+mt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(st.push(Z),it.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<k.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[mt]);const ft=i.get(k[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){const k=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function at(G){return Math.min(o.maxSamples,G.samples)}function gt(G){const k=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function bt(G){const k=r.render.frame;h.get(G)!==k&&(h.set(G,k),G.update())}function Lt(G,k){const lt=G.colorSpace,H=G.format,J=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||lt!==nr&&lt!==_o&&(Ue.getTransfer(lt)===He?(H!==fn||J!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",lt)),k}function Rt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=P,this.setTexture3D=R,this.setTextureCube=I,this.rebindTextures=et,this.setupRenderTarget=N,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=O,this.useMultisampledRTT=gt}function yx(n,t){function e(i,o=_o){let s;const r=Ue.getTransfer(o);if(i===Xi)return n.UNSIGNED_BYTE;if(i===Du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ud)return n.BYTE;if(i===hd)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===Lu)return n.INT;if(i===zo)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===pd)return n.ALPHA;if(i===md)return n.RGB;if(i===fn)return n.RGBA;if(i===jr)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===No)return n.RED;if(i===Iu)return n.RED_INTEGER;if(i===gc)return n.RG;if(i===Uu)return n.RG_INTEGER;if(i===Fu)return n.RGBA_INTEGER;if(i===Xa||i===ja||i===Ya||i===$a)if(r===He)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Fl||i===Nl||i===kl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ul)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===Vl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ol||i===Bl)return r===He?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hl||i===Gl||i===Wl||i===ql||i===Xl||i===jl||i===Yl||i===$l||i===Zl||i===Kl||i===Jl||i===Ql||i===tu||i===eu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return r===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nu||i===iu||i===ou)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===nu)return r===He?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===iu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ou)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===au||i===cu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===su)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===au)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Cd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ke({vertexShader:_x,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends dr{constructor(t,e){super();const i=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",d=new wx,g={},y=e.getContextAttributes();let M=null,_=null;const S=[],w=[],A=new Nt;let E=null;const x=new $n;x.viewport=new me;const b=new $n;b.viewport=new me;const T=[x,b],C=new W1;let z=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let U=S[q];return U===void 0&&(U=new jc,S[q]=U),U.getTargetRaySpace()},this.getControllerGrip=function(q){let U=S[q];return U===void 0&&(U=new jc,S[q]=U),U.getGripSpace()},this.getHand=function(q){let U=S[q];return U===void 0&&(U=new jc,S[q]=U),U.getHandSpace()};function L(q){const U=w.indexOf(q.inputSource);if(U===-1)return;const O=S[U];O!==void 0&&(O.update(q.inputSource,q.frame,l||r),O.dispatchEvent({type:q.type,data:q.inputSource}))}function P(){o.removeEventListener("select",L),o.removeEventListener("selectstart",L),o.removeEventListener("selectend",L),o.removeEventListener("squeeze",L),o.removeEventListener("squeezestart",L),o.removeEventListener("squeezeend",L),o.removeEventListener("end",P),o.removeEventListener("inputsourceschange",R);for(let q=0;q<S.length;q++){const U=w[q];U!==null&&(w[q]=null,S[q].disconnect(U))}z=null,D=null,d.reset();for(const q in g)delete g[q];t.setRenderTarget(M),p=null,u=null,f=null,o=null,_=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(o,e)),f},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(M=t.getRenderTarget(),o.addEventListener("select",L),o.addEventListener("selectstart",L),o.addEventListener("selectend",L),o.addEventListener("squeeze",L),o.addEventListener("squeezestart",L),o.addEventListener("squeezeend",L),o.addEventListener("end",P),o.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,W=null,B=null;y.depth&&(B=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=y.stencil?Yr:jr,W=y.stencil?Xr:zo);const K={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(K),o.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ai(u.textureWidth,u.textureHeight,{format:fn,type:Xi,depthTexture:new Wu(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const O={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(o,e,O),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ai(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),xt.setContext(o),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function R(q){for(let U=0;U<q.removed.length;U++){const O=q.removed[U],W=w.indexOf(O);W>=0&&(w[W]=null,S[W].disconnect(O))}for(let U=0;U<q.added.length;U++){const O=q.added[U];let W=w.indexOf(O);if(W===-1){for(let K=0;K<S.length;K++)if(K>=w.length){w.push(O),W=K;break}else if(w[K]===null){w[K]=O,W=K;break}if(W===-1)break}const B=S[W];B&&B.connect(O)}}const I=new Y,F=new Y;function V(q,U,O){I.setFromMatrixPosition(U.matrixWorld),F.setFromMatrixPosition(O.matrixWorld);const W=I.distanceTo(F),B=U.projectionMatrix.elements,K=O.projectionMatrix.elements,et=B[14]/(B[10]-1),N=B[14]/(B[10]+1),$=(B[9]+1)/B[5],st=(B[9]-1)/B[5],it=(B[8]-1)/B[0],ot=(K[8]+1)/K[0],at=et*it,gt=et*ot,bt=W/(-it+ot),Lt=bt*-it;if(U.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Lt),q.translateZ(bt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),B[10]===-1)q.projectionMatrix.copy(U.projectionMatrix),q.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const Rt=et+bt,G=N+bt,k=at-Lt,lt=gt+(W-Lt),H=$*N/G*Rt,J=st*N/G*Rt;q.projectionMatrix.makePerspective(k,lt,H,J,Rt,G),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function j(q,U){U===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(U.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let U=q.near,O=q.far;d.texture!==null&&(d.depthNear>0&&(U=d.depthNear),d.depthFar>0&&(O=d.depthFar)),C.near=b.near=x.near=U,C.far=b.far=x.far=O,(z!==C.near||D!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,D=C.far),C.layers.mask=q.layers.mask|6,x.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;const W=q.parent,B=C.cameras;j(C,W);for(let K=0;K<B.length;K++)j(B[K],W);B.length===2?V(C,x,b):C.projectionMatrix.copy(x.projectionMatrix),Q(q,C,W)};function Q(q,U,O){O===null?q.matrix.copy(U.matrixWorld):(q.matrix.copy(O.matrixWorld),q.matrix.invert(),q.matrix.multiply(U.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(U.projectionMatrix),q.projectionMatrixInverse.copy(U.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$r*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(q){return g[q]};let rt=null;function dt(q,U){if(h=U.getViewerPose(l||r),m=U,h!==null){const O=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let W=!1;O.length!==C.cameras.length&&(C.cameras.length=0,W=!0);for(let N=0;N<O.length;N++){const $=O[N];let st=null;if(p!==null)st=p.getViewport($);else{const ot=f.getViewSubImage(u,$);st=ot.viewport,N===0&&(t.setRenderTargetTextures(_,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(_))}let it=T[N];it===void 0&&(it=new $n,it.layers.enable(N),it.viewport=new me,T[N]=it),it.matrix.fromArray($.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray($.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(st.x,st.y,st.width,st.height),N===0&&(C.matrix.copy(it.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),W===!0&&C.cameras.push(it)}const B=o.enabledFeatures;if(B&&B.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const N=f.getDepthInformation(O[0]);N&&N.isValid&&N.texture&&d.init(N,o.renderState)}if(B&&B.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let N=0;N<O.length;N++){const $=O[N].camera;if($){let st=g[$];st||(st=new Cd,g[$]=st);const it=f.getCameraImage($);st.sourceTexture=it}}}}for(let O=0;O<S.length;O++){const W=w[O],B=S[O];W!==null&&B!==void 0&&B.update(W,U,l||r)}rt&&rt(q,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),m=null}const xt=new Bd;xt.setAnimationLoop(dt),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}}const $o=new ti,Ex=new Ee;function Ax(n,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function i(d,g){g.color.getRGB(d.fogColor.value,Ed(n)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function o(d,g,y,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(d,g):g.isMeshToonMaterial?(s(d,g),f(d,g)):g.isMeshPhongMaterial?(s(d,g),h(d,g)):g.isMeshStandardMaterial?(s(d,g),u(d,g),g.isMeshPhysicalMaterial&&p(d,g,_)):g.isMeshMatcapMaterial?(s(d,g),m(d,g)):g.isMeshDepthMaterial?s(d,g):g.isMeshDistanceMaterial?(s(d,g),v(d,g)):g.isMeshNormalMaterial?s(d,g):g.isLineBasicMaterial?(r(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?c(d,g,y,M):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===wn&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===wn&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);const y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(d.envMap.value=M,$o.copy(_),$o.x*=-1,$o.y*=-1,$o.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($o.y*=-1,$o.z*=-1),d.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler($o)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function r(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,y,M){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*y,d.scale.value=M*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,y){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){const y=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Tx(n,t,e,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const _=M.program;i.uniformBlockBinding(y,_)}function l(y,M){let _=o[y.id];_===void 0&&(m(y),_=h(y),o[y.id]=_,y.addEventListener("dispose",d));const S=M.program;i.updateUBOMapping(y,S);const w=t.render.frame;s[y.id]!==w&&(u(y),s[y.id]=w)}function h(y){const M=f();y.__bindingPointIndex=M;const _=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=o[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const E=Array.isArray(_[w])?_[w]:[_[w]];for(let x=0,b=E.length;x<b;x++){const T=E[x];if(p(T,w,x,S)===!0){const C=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let D=0;for(let L=0;L<z.length;L++){const P=z[L],R=v(P);typeof P=="number"||typeof P=="boolean"?(T.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,C+D,T.__data)):P.isMatrix3?(T.__data[0]=P.elements[0],T.__data[1]=P.elements[1],T.__data[2]=P.elements[2],T.__data[3]=0,T.__data[4]=P.elements[3],T.__data[5]=P.elements[4],T.__data[6]=P.elements[5],T.__data[7]=0,T.__data[8]=P.elements[6],T.__data[9]=P.elements[7],T.__data[10]=P.elements[8],T.__data[11]=0):(P.toArray(T.__data,D),D+=R.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,M,_,S){const w=y.value,A=M+"_"+_;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{const E=S[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[A]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function m(y){const M=y.uniforms;let _=0;const S=16;for(let A=0,E=M.length;A<E;A++){const x=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,T=x.length;b<T;b++){const C=x[b],z=Array.isArray(C.value)?C.value:[C.value];for(let D=0,L=z.length;D<L;D++){const P=z[D],R=v(P),I=_%S,F=I%R.boundary,V=I+F;_+=F,V!==0&&S-V<R.storage&&(_+=S-V),C.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=R.storage}}}const w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function d(y){const M=y.target;M.removeEventListener("dispose",d);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function g(){for(const y in o)n.deleteBuffer(o[y]);r=[],o={},s={}}return{bind:c,update:l,dispose:g}}class Cx{constructor(t={}){const{canvas:e=wp(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),v=new Int32Array(4);let d=null,g=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Po,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let S=!1;this._outputColorSpace=en;let w=0,A=0,E=null,x=-1,b=null;const T=new me,C=new me;let z=null;const D=new Vt(0);let L=0,P=e.width,R=e.height,I=1,F=null,V=null;const j=new me(0,0,P,R),Q=new me(0,0,P,R);let rt=!1;const dt=new Gu;let xt=!1,q=!1;const U=new Ee,O=new Y,W=new me,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function et(){return E===null?I:1}let N=i;function $(X,ut){return e.getContext(X,ut)}try{const X={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pu}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Et,!1),N===null){const ut="webgl2";if(N=$(ut,X),N===null)throw $(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(X){throw console.error("THREE.WebGLRenderer: "+X.message),X}let st,it,ot,at,gt,bt,Lt,Rt,G,k,lt,H,J,Z,ct,ht,Mt,mt,ft,pt,Dt,zt,It,Yt;function nt(){st=new kg(N),st.init(),zt=new yx(N,st),it=new Lg(N,st,t,zt),ot=new xx(N,st),it.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),at=new Vg(N),gt=new sx,bt=new Mx(N,st,ot,gt,it,zt,at),Lt=new zg(_),Rt=new Ng(_),G=new j1(N),It=new Rg(N,G),k=new Og(N,G,at,It),lt=new Gg(N,k,G,at),ft=new Hg(N,it,bt),ht=new Dg(gt),H=new ox(_,Lt,Rt,st,it,It,ht),J=new Ax(_,gt),Z=new ax,ct=new dx(st),mt=new Cg(_,Lt,Rt,ot,lt,p,c),Mt=new gx(_,lt,it),Yt=new Tx(N,at,it,ot),pt=new Pg(N,st,at),Dt=new Bg(N,st,at),at.programs=H.programs,_.capabilities=it,_.extensions=st,_.properties=gt,_.renderLists=Z,_.shadowMap=Mt,_.state=ot,_.info=at}nt();const Ot=new Sx(_,N);this.xr=Ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const X=st.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){const X=st.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(X){X!==void 0&&(I=X,this.setSize(P,R,!1))},this.getSize=function(X){return X.set(P,R)},this.setSize=function(X,ut,_t=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=X,R=ut,e.width=Math.floor(X*I),e.height=Math.floor(ut*I),_t===!0&&(e.style.width=X+"px",e.style.height=ut+"px"),this.setViewport(0,0,X,ut)},this.getDrawingBufferSize=function(X){return X.set(P*I,R*I).floor()},this.setDrawingBufferSize=function(X,ut,_t){P=X,R=ut,I=_t,e.width=Math.floor(X*_t),e.height=Math.floor(ut*_t),this.setViewport(0,0,X,ut)},this.getCurrentViewport=function(X){return X.copy(T)},this.getViewport=function(X){return X.copy(j)},this.setViewport=function(X,ut,_t,vt){X.isVector4?j.set(X.x,X.y,X.z,X.w):j.set(X,ut,_t,vt),ot.viewport(T.copy(j).multiplyScalar(I).round())},this.getScissor=function(X){return X.copy(Q)},this.setScissor=function(X,ut,_t,vt){X.isVector4?Q.set(X.x,X.y,X.z,X.w):Q.set(X,ut,_t,vt),ot.scissor(C.copy(Q).multiplyScalar(I).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(X){ot.setScissorTest(rt=X)},this.setOpaqueSort=function(X){F=X},this.setTransparentSort=function(X){V=X},this.getClearColor=function(X){return X.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(X=!0,ut=!0,_t=!0){let vt=0;if(X){let tt=!1;if(E!==null){const wt=E.texture.format;tt=wt===Fu||wt===Uu||wt===Iu}if(tt){const wt=E.texture.type,Pt=wt===Xi||wt===zo||wt===qr||wt===Xr||wt===Du||wt===zu,Gt=mt.getClearColor(),Ut=mt.getClearAlpha(),Xt=Gt.r,se=Gt.g,ne=Gt.b;Pt?(m[0]=Xt,m[1]=se,m[2]=ne,m[3]=Ut,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=Xt,v[1]=se,v[2]=ne,v[3]=Ut,N.clearBufferiv(N.COLOR,0,v))}else vt|=N.COLOR_BUFFER_BIT}ut&&(vt|=N.DEPTH_BUFFER_BIT),_t&&(vt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),mt.dispose(),Z.dispose(),ct.dispose(),gt.dispose(),Lt.dispose(),Rt.dispose(),lt.dispose(),It.dispose(),Yt.dispose(),H.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Se),Ot.removeEventListener("sessionend",Ve),Ae.stop()};function jt(X){X.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const X=at.autoReset,ut=Mt.enabled,_t=Mt.autoUpdate,vt=Mt.needsUpdate,tt=Mt.type;nt(),at.autoReset=X,Mt.enabled=ut,Mt.autoUpdate=_t,Mt.needsUpdate=vt,Mt.type=tt}function Et(X){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function yt(X){const ut=X.target;ut.removeEventListener("dispose",yt),Ht(ut)}function Ht(X){Qt(X),gt.remove(X)}function Qt(X){const ut=gt.get(X).programs;ut!==void 0&&(ut.forEach(function(_t){H.releaseProgram(_t)}),X.isShaderMaterial&&H.releaseShaderCache(X))}this.renderBufferDirect=function(X,ut,_t,vt,tt,wt){ut===null&&(ut=B);const Pt=tt.isMesh&&tt.matrixWorld.determinant()<0,Gt=oe(X,ut,_t,vt,tt);ot.setMaterial(vt,Pt);let Ut=_t.index,Xt=1;if(vt.wireframe===!0){if(Ut=k.getWireframeAttribute(_t),Ut===void 0)return;Xt=2}const se=_t.drawRange,ne=_t.attributes.position;let de=se.start*Xt,Le=(se.start+se.count)*Xt;wt!==null&&(de=Math.max(de,wt.start*Xt),Le=Math.min(Le,(wt.start+wt.count)*Xt)),Ut!==null?(de=Math.max(de,0),Le=Math.min(Le,Ut.count)):ne!=null&&(de=Math.max(de,0),Le=Math.min(Le,ne.count));const ke=Le-de;if(ke<0||ke===1/0)return;It.setup(tt,vt,Gt,_t,Ut);let Ye,Ge=pt;if(Ut!==null&&(Ye=G.get(Ut),Ge=Dt,Ge.setIndex(Ye)),tt.isMesh)vt.wireframe===!0?(ot.setLineWidth(vt.wireframeLinewidth*et()),Ge.setMode(N.LINES)):Ge.setMode(N.TRIANGLES);else if(tt.isLine){let ue=vt.linewidth;ue===void 0&&(ue=1),ot.setLineWidth(ue*et()),tt.isLineSegments?Ge.setMode(N.LINES):tt.isLineLoop?Ge.setMode(N.LINE_LOOP):Ge.setMode(N.LINE_STRIP)}else tt.isPoints?Ge.setMode(N.POINTS):tt.isSprite&&Ge.setMode(N.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ge.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Ge.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ue=tt._multiDrawStarts,Je=tt._multiDrawCounts,ze=tt._multiDrawCount,ii=Ut?G.get(Ut).bytesPerElement:1,vs=gt.get(vt).currentProgram.getUniforms();for(let oi=0;oi<ze;oi++)vs.setValue(N,"_gl_DrawID",oi),Ge.render(ue[oi]/ii,Je[oi])}else if(tt.isInstancedMesh)Ge.renderInstances(de,ke,tt.count);else if(_t.isInstancedBufferGeometry){const ue=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Je=Math.min(_t.instanceCount,ue);Ge.renderInstances(de,ke,Je)}else Ge.render(de,ke)};function le(X,ut,_t){X.transparent===!0&&X.side===Pe&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,Ct(X,ut,_t),X.side=qi,X.needsUpdate=!0,Ct(X,ut,_t),X.side=Pe):Ct(X,ut,_t)}this.compile=function(X,ut,_t=null){_t===null&&(_t=X),g=ct.get(_t),g.init(ut),M.push(g),_t.traverseVisible(function(tt){tt.isLight&&tt.layers.test(ut.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),X!==_t&&X.traverseVisible(function(tt){tt.isLight&&tt.layers.test(ut.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),g.setupLights();const vt=new Set;return X.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const wt=tt.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){const Gt=wt[Pt];le(Gt,_t,tt),vt.add(Gt)}else le(wt,_t,tt),vt.add(wt)}),g=M.pop(),vt},this.compileAsync=function(X,ut,_t=null){const vt=this.compile(X,ut,_t);return new Promise(tt=>{function wt(){if(vt.forEach(function(Pt){gt.get(Pt).currentProgram.isReady()&&vt.delete(Pt)}),vt.size===0){tt(X);return}setTimeout(wt,10)}st.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ee=null;function Be(X){ee&&ee(X)}function Se(){Ae.stop()}function Ve(){Ae.start()}const Ae=new Bd;Ae.setAnimationLoop(Be),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(X){ee=X,Ot.setAnimationLoop(X),X===null?Ae.stop():Ae.start()},Ot.addEventListener("sessionstart",Se),Ot.addEventListener("sessionend",Ve),this.render=function(X,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(ut),ut=Ot.getCamera()),X.isScene===!0&&X.onBeforeRender(_,X,ut,E),g=ct.get(X,M.length),g.init(ut),M.push(g),U.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),dt.setFromProjectionMatrix(U,Hi,ut.reversedDepth),q=this.localClippingEnabled,xt=ht.init(this.clippingPlanes,q),d=Z.get(X,y.length),d.init(),y.push(d),Ot.enabled===!0&&Ot.isPresenting===!0){const wt=_.xr.getDepthSensingMesh();wt!==null&&De(wt,ut,-1/0,_.sortObjects)}De(X,ut,0,_.sortObjects),d.finish(),_.sortObjects===!0&&d.sort(F,V),K=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,K&&mt.addToRenderList(d,X),this.info.render.frame++,xt===!0&&ht.beginShadows();const _t=g.state.shadowsArray;Mt.render(_t,X,ut),xt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const vt=d.opaque,tt=d.transmissive;if(g.setupLights(),ut.isArrayCamera){const wt=ut.cameras;if(tt.length>0)for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++){const Ut=wt[Pt];gi(vt,tt,X,Ut)}K&&mt.render(X);for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++){const Ut=wt[Pt];ni(d,X,Ut,Ut.viewport)}}else tt.length>0&&gi(vt,tt,X,ut),K&&mt.render(X),ni(d,X,ut);E!==null&&A===0&&(bt.updateMultisampleRenderTarget(E),bt.updateRenderTargetMipmap(E)),X.isScene===!0&&X.onAfterRender(_,X,ut),It.resetDefaultState(),x=-1,b=null,M.pop(),M.length>0?(g=M[M.length-1],xt===!0&&ht.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function De(X,ut,_t,vt){if(X.visible===!1)return;if(X.layers.test(ut.layers)){if(X.isGroup)_t=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(ut);else if(X.isLight)g.pushLight(X),X.castShadow&&g.pushShadow(X);else if(X.isSprite){if(!X.frustumCulled||dt.intersectsSprite(X)){vt&&W.setFromMatrixPosition(X.matrixWorld).applyMatrix4(U);const Pt=lt.update(X),Gt=X.material;Gt.visible&&d.push(X,Pt,Gt,_t,W.z,null)}}else if((X.isMesh||X.isLine||X.isPoints)&&(!X.frustumCulled||dt.intersectsObject(X))){const Pt=lt.update(X),Gt=X.material;if(vt&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),W.copy(X.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),W.copy(Pt.boundingSphere.center)),W.applyMatrix4(X.matrixWorld).applyMatrix4(U)),Array.isArray(Gt)){const Ut=Pt.groups;for(let Xt=0,se=Ut.length;Xt<se;Xt++){const ne=Ut[Xt],de=Gt[ne.materialIndex];de&&de.visible&&d.push(X,Pt,de,_t,W.z,ne)}}else Gt.visible&&d.push(X,Pt,Gt,_t,W.z,null)}}const wt=X.children;for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++)De(wt[Pt],ut,_t,vt)}function ni(X,ut,_t,vt){const tt=X.opaque,wt=X.transmissive,Pt=X.transparent;g.setupLightsView(_t),xt===!0&&ht.setGlobalState(_.clippingPlanes,_t),vt&&ot.viewport(T.copy(vt)),tt.length>0&&kt(tt,ut,_t),wt.length>0&&kt(wt,ut,_t),Pt.length>0&&kt(Pt,ut,_t),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function gi(X,ut,_t,vt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[vt.id]===void 0&&(g.state.transmissionRenderTarget[vt.id]=new Ai(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Hn:Xi,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const wt=g.state.transmissionRenderTarget[vt.id],Pt=vt.viewport||T;wt.setSize(Pt.z*_.transmissionResolutionScale,Pt.w*_.transmissionResolutionScale);const Gt=_.getRenderTarget(),Ut=_.getActiveCubeFace(),Xt=_.getActiveMipmapLevel();_.setRenderTarget(wt),_.getClearColor(D),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),K&&mt.render(_t);const se=_.toneMapping;_.toneMapping=Po;const ne=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),g.setupLightsView(vt),xt===!0&&ht.setGlobalState(_.clippingPlanes,vt),kt(X,_t,vt),bt.updateMultisampleRenderTarget(wt),bt.updateRenderTargetMipmap(wt),st.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Le=0,ke=ut.length;Le<ke;Le++){const Ye=ut[Le],Ge=Ye.object,ue=Ye.geometry,Je=Ye.material,ze=Ye.group;if(Je.side===Pe&&Ge.layers.test(vt.layers)){const ii=Je.side;Je.side=wn,Je.needsUpdate=!0,At(Ge,_t,vt,ue,Je,ze),Je.side=ii,Je.needsUpdate=!0,de=!0}}de===!0&&(bt.updateMultisampleRenderTarget(wt),bt.updateRenderTargetMipmap(wt))}_.setRenderTarget(Gt,Ut,Xt),_.setClearColor(D,L),ne!==void 0&&(vt.viewport=ne),_.toneMapping=se}function kt(X,ut,_t){const vt=ut.isScene===!0?ut.overrideMaterial:null;for(let tt=0,wt=X.length;tt<wt;tt++){const Pt=X[tt],Gt=Pt.object,Ut=Pt.geometry,Xt=Pt.group;let se=Pt.material;se.allowOverride===!0&&vt!==null&&(se=vt),Gt.layers.test(_t.layers)&&At(Gt,ut,_t,Ut,se,Xt)}}function At(X,ut,_t,vt,tt,wt){X.onBeforeRender(_,ut,_t,vt,tt,wt),X.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),tt.onBeforeRender(_,ut,_t,vt,X,wt),tt.transparent===!0&&tt.side===Pe&&tt.forceSinglePass===!1?(tt.side=wn,tt.needsUpdate=!0,_.renderBufferDirect(_t,ut,vt,tt,X,wt),tt.side=qi,tt.needsUpdate=!0,_.renderBufferDirect(_t,ut,vt,tt,X,wt),tt.side=Pe):_.renderBufferDirect(_t,ut,vt,tt,X,wt),X.onAfterRender(_,ut,_t,vt,tt,wt)}function Ct(X,ut,_t){ut.isScene!==!0&&(ut=B);const vt=gt.get(X),tt=g.state.lights,wt=g.state.shadowsArray,Pt=tt.state.version,Gt=H.getParameters(X,tt.state,wt,ut,_t),Ut=H.getProgramCacheKey(Gt);let Xt=vt.programs;vt.environment=X.isMeshStandardMaterial?ut.environment:null,vt.fog=ut.fog,vt.envMap=(X.isMeshStandardMaterial?Rt:Lt).get(X.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&X.envMap===null?ut.environmentRotation:X.envMapRotation,Xt===void 0&&(X.addEventListener("dispose",yt),Xt=new Map,vt.programs=Xt);let se=Xt.get(Ut);if(se!==void 0){if(vt.currentProgram===se&&vt.lightsStateVersion===Pt)return Kt(X,Gt),se}else Gt.uniforms=H.getUniforms(X),X.onBeforeCompile(Gt,_),se=H.acquireProgram(Gt,Ut),Xt.set(Ut,se),vt.uniforms=Gt.uniforms;const ne=vt.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(ne.clippingPlanes=ht.uniform),Kt(X,Gt),vt.needsLights=ce(X),vt.lightsStateVersion=Pt,vt.needsLights&&(ne.ambientLightColor.value=tt.state.ambient,ne.lightProbe.value=tt.state.probe,ne.directionalLights.value=tt.state.directional,ne.directionalLightShadows.value=tt.state.directionalShadow,ne.spotLights.value=tt.state.spot,ne.spotLightShadows.value=tt.state.spotShadow,ne.rectAreaLights.value=tt.state.rectArea,ne.ltc_1.value=tt.state.rectAreaLTC1,ne.ltc_2.value=tt.state.rectAreaLTC2,ne.pointLights.value=tt.state.point,ne.pointLightShadows.value=tt.state.pointShadow,ne.hemisphereLights.value=tt.state.hemi,ne.directionalShadowMap.value=tt.state.directionalShadowMap,ne.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ne.spotShadowMap.value=tt.state.spotShadowMap,ne.spotLightMatrix.value=tt.state.spotLightMatrix,ne.spotLightMap.value=tt.state.spotLightMap,ne.pointShadowMap.value=tt.state.pointShadowMap,ne.pointShadowMatrix.value=tt.state.pointShadowMatrix),vt.currentProgram=se,vt.uniformsList=null,se}function te(X){if(X.uniformsList===null){const ut=X.currentProgram.getUniforms();X.uniformsList=Za.seqWithValue(ut.seq,X.uniforms)}return X.uniformsList}function Kt(X,ut){const _t=gt.get(X);_t.outputColorSpace=ut.outputColorSpace,_t.batching=ut.batching,_t.batchingColor=ut.batchingColor,_t.instancing=ut.instancing,_t.instancingColor=ut.instancingColor,_t.instancingMorph=ut.instancingMorph,_t.skinning=ut.skinning,_t.morphTargets=ut.morphTargets,_t.morphNormals=ut.morphNormals,_t.morphColors=ut.morphColors,_t.morphTargetsCount=ut.morphTargetsCount,_t.numClippingPlanes=ut.numClippingPlanes,_t.numIntersection=ut.numClipIntersection,_t.vertexAlphas=ut.vertexAlphas,_t.vertexTangents=ut.vertexTangents,_t.toneMapping=ut.toneMapping}function oe(X,ut,_t,vt,tt){ut.isScene!==!0&&(ut=B),bt.resetTextureUnits();const wt=ut.fog,Pt=vt.isMeshStandardMaterial?ut.environment:null,Gt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:nr,Ut=(vt.isMeshStandardMaterial?Rt:Lt).get(vt.envMap||Pt),Xt=vt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,se=!!_t.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),ne=!!_t.morphAttributes.position,de=!!_t.morphAttributes.normal,Le=!!_t.morphAttributes.color;let ke=Po;vt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ke=_.toneMapping);const Ye=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Ge=Ye!==void 0?Ye.length:0,ue=gt.get(vt),Je=g.state.lights;if(xt===!0&&(q===!0||X!==b)){const Fn=X===b&&vt.id===x;ht.setState(vt,X,Fn)}let ze=!1;vt.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==Je.state.version||ue.outputColorSpace!==Gt||tt.isBatchedMesh&&ue.batching===!1||!tt.isBatchedMesh&&ue.batching===!0||tt.isBatchedMesh&&ue.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ue.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ue.instancing===!1||!tt.isInstancedMesh&&ue.instancing===!0||tt.isSkinnedMesh&&ue.skinning===!1||!tt.isSkinnedMesh&&ue.skinning===!0||tt.isInstancedMesh&&ue.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ue.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ue.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ue.instancingMorph===!1&&tt.morphTexture!==null||ue.envMap!==Ut||vt.fog===!0&&ue.fog!==wt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==ht.numPlanes||ue.numIntersection!==ht.numIntersection)||ue.vertexAlphas!==Xt||ue.vertexTangents!==se||ue.morphTargets!==ne||ue.morphNormals!==de||ue.morphColors!==Le||ue.toneMapping!==ke||ue.morphTargetsCount!==Ge)&&(ze=!0):(ze=!0,ue.__version=vt.version);let ii=ue.currentProgram;ze===!0&&(ii=Ct(vt,ut,tt));let vs=!1,oi=!1,Mr=!1;const Qe=ii.getUniforms(),vi=ue.uniforms;if(ot.useProgram(ii.program)&&(vs=!0,oi=!0,Mr=!0),vt.id!==x&&(x=vt.id,oi=!0),vs||b!==X){ot.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),Qe.setValue(N,"projectionMatrix",X.projectionMatrix),Qe.setValue(N,"viewMatrix",X.matrixWorldInverse);const Wn=Qe.map.cameraPosition;Wn!==void 0&&Wn.setValue(N,O.setFromMatrixPosition(X.matrixWorld)),it.logarithmicDepthBuffer&&Qe.setValue(N,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&Qe.setValue(N,"isOrthographic",X.isOrthographicCamera===!0),b!==X&&(b=X,oi=!0,Mr=!0)}if(tt.isSkinnedMesh){Qe.setOptional(N,tt,"bindMatrix"),Qe.setOptional(N,tt,"bindMatrixInverse");const Fn=tt.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Qe.setValue(N,"boneTexture",Fn.boneTexture,bt))}tt.isBatchedMesh&&(Qe.setOptional(N,tt,"batchingTexture"),Qe.setValue(N,"batchingTexture",tt._matricesTexture,bt),Qe.setOptional(N,tt,"batchingIdTexture"),Qe.setValue(N,"batchingIdTexture",tt._indirectTexture,bt),Qe.setOptional(N,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Qe.setValue(N,"batchingColorTexture",tt._colorsTexture,bt));const xi=_t.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ft.update(tt,_t,ii),(oi||ue.receiveShadow!==tt.receiveShadow)&&(ue.receiveShadow=tt.receiveShadow,Qe.setValue(N,"receiveShadow",tt.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(vi.envMap.value=Ut,vi.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&ut.environment!==null&&(vi.envMapIntensity.value=ut.environmentIntensity),oi&&(Qe.setValue(N,"toneMappingExposure",_.toneMappingExposure),ue.needsLights&&Ft(vi,Mr),wt&&vt.fog===!0&&J.refreshFogUniforms(vi,wt),J.refreshMaterialUniforms(vi,vt,I,R,g.state.transmissionRenderTarget[X.id]),Za.upload(N,te(ue),vi,bt)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Za.upload(N,te(ue),vi,bt),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&Qe.setValue(N,"center",tt.center),Qe.setValue(N,"modelViewMatrix",tt.modelViewMatrix),Qe.setValue(N,"normalMatrix",tt.normalMatrix),Qe.setValue(N,"modelMatrix",tt.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){const Fn=vt.uniformsGroups;for(let Wn=0,Ec=Fn.length;Wn<Ec;Wn++){const Go=Fn[Wn];Yt.update(Go,ii),Yt.bind(Go,ii)}}return ii}function Ft(X,ut){X.ambientLightColor.needsUpdate=ut,X.lightProbe.needsUpdate=ut,X.directionalLights.needsUpdate=ut,X.directionalLightShadows.needsUpdate=ut,X.pointLights.needsUpdate=ut,X.pointLightShadows.needsUpdate=ut,X.spotLights.needsUpdate=ut,X.spotLightShadows.needsUpdate=ut,X.rectAreaLights.needsUpdate=ut,X.hemisphereLights.needsUpdate=ut}function ce(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(X,ut,_t){const vt=gt.get(X);vt.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,vt.__autoAllocateDepthBuffer===!1&&(vt.__useRenderToTexture=!1),gt.get(X.texture).__webglTexture=ut,gt.get(X.depthTexture).__webglTexture=vt.__autoAllocateDepthBuffer?void 0:_t,vt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,ut){const _t=gt.get(X);_t.__webglFramebuffer=ut,_t.__useDefaultFramebuffer=ut===void 0};const Te=N.createFramebuffer();this.setRenderTarget=function(X,ut=0,_t=0){E=X,w=ut,A=_t;let vt=!0,tt=null,wt=!1,Pt=!1;if(X){const Ut=gt.get(X);if(Ut.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(N.FRAMEBUFFER,null),vt=!1;else if(Ut.__webglFramebuffer===void 0)bt.setupRenderTarget(X);else if(Ut.__hasExternalTextures)bt.rebindTextures(X,gt.get(X.texture).__webglTexture,gt.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){const ne=X.depthTexture;if(Ut.__boundDepthTexture!==ne){if(ne!==null&&gt.has(ne)&&(X.width!==ne.image.width||X.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(X)}}const Xt=X.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Pt=!0);const se=gt.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(se[ut])?tt=se[ut][_t]:tt=se[ut],wt=!0):X.samples>0&&bt.useMultisampledRTT(X)===!1?tt=gt.get(X).__webglMultisampledFramebuffer:Array.isArray(se)?tt=se[_t]:tt=se,T.copy(X.viewport),C.copy(X.scissor),z=X.scissorTest}else T.copy(j).multiplyScalar(I).floor(),C.copy(Q).multiplyScalar(I).floor(),z=rt;if(_t!==0&&(tt=Te),ot.bindFramebuffer(N.FRAMEBUFFER,tt)&&vt&&ot.drawBuffers(X,tt),ot.viewport(T),ot.scissor(C),ot.setScissorTest(z),wt){const Ut=gt.get(X.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut.__webglTexture,_t)}else if(Pt){const Ut=ut;for(let Xt=0;Xt<X.textures.length;Xt++){const se=gt.get(X.textures[Xt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Xt,se.__webglTexture,_t,Ut)}}else if(X!==null&&_t!==0){const Ut=gt.get(X.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,_t)}x=-1},this.readRenderTargetPixels=function(X,ut,_t,vt,tt,wt,Pt,Gt=0){if(!(X&&X.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=gt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut){ot.bindFramebuffer(N.FRAMEBUFFER,Ut);try{const Xt=X.textures[Gt],se=Xt.format,ne=Xt.type;if(!it.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=X.width-vt&&_t>=0&&_t<=X.height-tt&&(X.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Gt),N.readPixels(ut,_t,vt,tt,zt.convert(se),zt.convert(ne),wt))}finally{const Xt=E!==null?gt.get(E).__webglFramebuffer:null;ot.bindFramebuffer(N.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(X,ut,_t,vt,tt,wt,Pt,Gt=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=gt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut)if(ut>=0&&ut<=X.width-vt&&_t>=0&&_t<=X.height-tt){ot.bindFramebuffer(N.FRAMEBUFFER,Ut);const Xt=X.textures[Gt],se=Xt.format,ne=Xt.type;if(!it.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,de),N.bufferData(N.PIXEL_PACK_BUFFER,wt.byteLength,N.STREAM_READ),X.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Gt),N.readPixels(ut,_t,vt,tt,zt.convert(se),zt.convert(ne),0);const Le=E!==null?gt.get(E).__webglFramebuffer:null;ot.bindFramebuffer(N.FRAMEBUFFER,Le);const ke=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Sp(N,ke,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,de),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,wt),N.deleteBuffer(de),N.deleteSync(ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,ut=null,_t=0){const vt=Math.pow(2,-_t),tt=Math.floor(X.image.width*vt),wt=Math.floor(X.image.height*vt),Pt=ut!==null?ut.x:0,Gt=ut!==null?ut.y:0;bt.setTexture2D(X,0),N.copyTexSubImage2D(N.TEXTURE_2D,_t,0,0,Pt,Gt,tt,wt),ot.unbindTexture()};const Fe=N.createFramebuffer(),vn=N.createFramebuffer();this.copyTextureToTexture=function(X,ut,_t=null,vt=null,tt=0,wt=null){wt===null&&(tt!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=tt,tt=0):wt=0);let Pt,Gt,Ut,Xt,se,ne,de,Le,ke;const Ye=X.isCompressedTexture?X.mipmaps[wt]:X.image;if(_t!==null)Pt=_t.max.x-_t.min.x,Gt=_t.max.y-_t.min.y,Ut=_t.isBox3?_t.max.z-_t.min.z:1,Xt=_t.min.x,se=_t.min.y,ne=_t.isBox3?_t.min.z:0;else{const xi=Math.pow(2,-tt);Pt=Math.floor(Ye.width*xi),Gt=Math.floor(Ye.height*xi),X.isDataArrayTexture?Ut=Ye.depth:X.isData3DTexture?Ut=Math.floor(Ye.depth*xi):Ut=1,Xt=0,se=0,ne=0}vt!==null?(de=vt.x,Le=vt.y,ke=vt.z):(de=0,Le=0,ke=0);const Ge=zt.convert(ut.format),ue=zt.convert(ut.type);let Je;ut.isData3DTexture?(bt.setTexture3D(ut,0),Je=N.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(bt.setTexture2DArray(ut,0),Je=N.TEXTURE_2D_ARRAY):(bt.setTexture2D(ut,0),Je=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ut.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ut.unpackAlignment);const ze=N.getParameter(N.UNPACK_ROW_LENGTH),ii=N.getParameter(N.UNPACK_IMAGE_HEIGHT),vs=N.getParameter(N.UNPACK_SKIP_PIXELS),oi=N.getParameter(N.UNPACK_SKIP_ROWS),Mr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ne);const Qe=X.isDataArrayTexture||X.isData3DTexture,vi=ut.isDataArrayTexture||ut.isData3DTexture;if(X.isDepthTexture){const xi=gt.get(X),Fn=gt.get(ut),Wn=gt.get(xi.__renderTarget),Ec=gt.get(Fn.__renderTarget);ot.bindFramebuffer(N.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ec.__webglFramebuffer);for(let Go=0;Go<Ut;Go++)Qe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(X).__webglTexture,tt,ne+Go),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(ut).__webglTexture,wt,ke+Go)),N.blitFramebuffer(Xt,se,Pt,Gt,de,Le,Pt,Gt,N.DEPTH_BUFFER_BIT,N.NEAREST);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(tt!==0||X.isRenderTargetTexture||gt.has(X)){const xi=gt.get(X),Fn=gt.get(ut);ot.bindFramebuffer(N.READ_FRAMEBUFFER,Fe),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,vn);for(let Wn=0;Wn<Ut;Wn++)Qe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xi.__webglTexture,tt,ne+Wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xi.__webglTexture,tt),vi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fn.__webglTexture,wt,ke+Wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fn.__webglTexture,wt),tt!==0?N.blitFramebuffer(Xt,se,Pt,Gt,de,Le,Pt,Gt,N.COLOR_BUFFER_BIT,N.NEAREST):vi?N.copyTexSubImage3D(Je,wt,de,Le,ke+Wn,Xt,se,Pt,Gt):N.copyTexSubImage2D(Je,wt,de,Le,Xt,se,Pt,Gt);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vi?X.isDataTexture||X.isData3DTexture?N.texSubImage3D(Je,wt,de,Le,ke,Pt,Gt,Ut,Ge,ue,Ye.data):ut.isCompressedArrayTexture?N.compressedTexSubImage3D(Je,wt,de,Le,ke,Pt,Gt,Ut,Ge,Ye.data):N.texSubImage3D(Je,wt,de,Le,ke,Pt,Gt,Ut,Ge,ue,Ye):X.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,wt,de,Le,Pt,Gt,Ge,ue,Ye.data):X.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,wt,de,Le,Ye.width,Ye.height,Ge,Ye.data):N.texSubImage2D(N.TEXTURE_2D,wt,de,Le,Pt,Gt,Ge,ue,Ye);N.pixelStorei(N.UNPACK_ROW_LENGTH,ze),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ii),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vs),N.pixelStorei(N.UNPACK_SKIP_ROWS,oi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Mr),wt===0&&ut.generateMipmaps&&N.generateMipmap(Je),ot.unbindTexture()},this.initRenderTarget=function(X){gt.get(X).__webglFramebuffer===void 0&&bt.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?bt.setTextureCube(X,0):X.isData3DTexture?bt.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?bt.setTexture2DArray(X,0):bt.setTexture2D(X,0),ot.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,ot.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}}const Tr=new Y;function yi(n,t,e,i,o,s){const r=2*Math.PI*o/4,a=Math.max(s-2*o,0),c=Math.PI/4;Tr.copy(t),Tr[i]=0,Tr.normalize();const l=.5*r/(r+a),h=1-Tr.angleTo(n)/c;return Math.sign(Tr[e])===1?h*l:a/(r+a)+l+l*(1-h)}class li extends Re{constructor(t=1,e=1,i=1,o=2,s=.1){const r=o*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:o,radius:s},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new Y,l=new Y,h=new Y(t,e,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,v=new Y,d=.5/r;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*s,f[g+1]=h.y*Math.sign(c.y)+l.y*s,f[g+2]=h.z*Math.sign(c.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),p[y+0]=yi(v,l,"z","y",s,i),p[y+1]=1-yi(v,l,"y","z",s,e);break;case 1:v.set(-1,0,0),p[y+0]=1-yi(v,l,"z","y",s,i),p[y+1]=1-yi(v,l,"y","z",s,e);break;case 2:v.set(0,1,0),p[y+0]=1-yi(v,l,"x","z",s,t),p[y+1]=yi(v,l,"z","x",s,i);break;case 3:v.set(0,-1,0),p[y+0]=1-yi(v,l,"x","z",s,t),p[y+1]=1-yi(v,l,"z","x",s,i);break;case 4:v.set(0,0,1),p[y+0]=1-yi(v,l,"x","y",s,t),p[y+1]=1-yi(v,l,"y","x",s,e);break;case 5:v.set(0,0,-1),p[y+0]=yi(v,l,"x","y",s,t),p[y+1]=1-yi(v,l,"y","x",s,e);break}}static fromJSON(t){return new li(t.width,t.height,t.depth,t.segments,t.radius)}}function Qu(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},r={},a=n[0].morphTargetsRelative,c=new we;let l=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<n.length;++u){const p=n[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(const h in s){const f=pf(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const p=[];for(let v=0;v<r[h].length;++v)p.push(r[h][v][u]);const m=pf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function pf(n){let t,e,i,o=-1,s=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),a=new rn(r,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){const v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else r.set(h.array,c);c+=h.count*e}return o!==void 0&&(a.gpuType=o),a}const Oe=Math.PI/180,Ze=n=>[Math.sin(n*Oe),-Math.cos(n*Oe)],rr=n=>Math.PI/2-n*Oe;function Rx(n,t,[[e,i],[o,s]]){const r=o-e,a=s-i,c=Math.max(0,Math.min(1,((n-e)*r+(t-i)*a)/(r*r+a*a)));return Math.hypot(n-e-c*r,t-i-c*a)}function Ri(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function Px(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Is=(n,t,e)=>Math.min(1,Math.max(0,(e-n)/(t-n)));function Uo(n,t,e,i,o=!1){const s=[],r=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=t;h++){const f=n(h/t,l/e);s.push(f.x,f.y,f.z),a.push(h/t,l/e)}for(let l=0;l<e;l++)for(let h=0;h<t;h++){const f=l*(t+1)+h,u=f+1,p=f+t+1,m=p+1;r.push(f,u,m,f,m,p)}const c=new we;if(c.setAttribute("position",new qt(s,3)),o&&c.setAttribute("uv",new qt(a,2)),c.setIndex(r),c.computeVertexNormals(),i){const[l,h,f]=i,u=Math.round(h*e)*(t+1)+Math.round(l*t);if(new Y().fromBufferAttribute(c.attributes.normal,u).dot(f)<0){for(let m=0;m<r.length;m+=3)[r[m+1],r[m+2]]=[r[m+2],r[m+1]];c.setIndex(r),c.computeVertexNormals()}}return c}function th(n,t,e=6,i=!1,o=4){const s=new di(n,i,"centripetal");return new hs(s,Math.max(2,n.length*o),t,e,i)}function hn(n,t,e,i=8){const o=new Y().subVectors(t,n),s=new Xe(e,e,o.length(),i);return s.translate(0,o.length()/2,0),s.applyQuaternion(new fi().setFromUnitVectors(new Y(0,1,0),o.normalize())),s.translate(n.x,n.y,n.z),s}function Lx(n){let t=0;return n.traverse(e=>{if(!e.isMesh||!e.geometry)return;const i=e.geometry,o=(i.index?i.index.count:i.attributes.position.count)/3;t+=o*(e.isInstancedMesh?e.count:i.isInstancedBufferGeometry?i.instanceCount:1)}),Math.round(t)}const ae=(n,t,e)=>new Y(n,t,e),Ia=n=>n.isVector3?n:ae(...n);function Dx(){const e=new Uint16Array(524288),i=Ri(1083),o=mr.toHalfFloat,s=new Vt;for(let a=0;a<512;a++){const c=2*Math.PI*a/512,l=.072+.068*Math.cos(c*18)+.032*Math.sin(41*c)+.017*Math.cos(23*c)+.018*i();for(let h=0;h<256;h++){const f=Math.sin(Math.PI*(h/256-.5));if(f>l+.019*i()){const p=1-fe.smoothstep(f,.07,.9),m=Math.max(0,Math.sin(17*f+1.36*Math.cos(c*11))+.49*Math.sin(c*19-f*23)-.4);s.setRGB(.42+.94*p+m,.66+.85*p+m,1+.68*p+m)}else if(f<-.06)s.setRGB(.135,.12,.104).multiplyScalar(.73+.33*-f);else{const p=Math.cos(c*57)>.3&&f>.007&&f<.046;s.setRGB(.06,.069,.055).multiplyScalar(p?5:.41+.68*i())}const u=4*(a+h*512);e[u]=o(s.r),e[u+1]=o(s.g),e[u+2]=o(s.b),e[u+3]=o(1)}}const r=new Gn(e,512,256,fn,Hn);return r.mapping=ic,r.magFilter=r.minFilter=je,r.needsUpdate=!0,r}let zx;function Ix(n,t){const e=new Set;return n.traverse(i=>{const o=i.material;!o?.isMeshStandardMaterial||o.roughness>.58||e.has(o)||t&&o.roughness>.24||(o.envMap=zx??=Dx(),e.add(o))}),i=>{const o=Math.min(1,.32*i.sunColor.g+.55*i.skyLight.g);for(const s of e)s.envMapIntensity=(s.userData.gloss??.44)*o}}const Ux={body:[.246,.19,.68],lens:[.12,.36,.78],chrome:[.23,.76,.76],tissu:[.902,0,0],rubber:[.74,.04,0],trim:[.41,.135,.34],glass:[.083,.32,1.02]},al=new Map;function Fx(n){if(!al.has(n)){const[t,e,i]=Ux[n],o=new $t({roughness:t,metalness:e,vertexColors:!0,side:Pe});o.userData.gloss=i,al.set(n,o)}return al.get(n)}function $e(){const n=new Map;function t(a,c,l="trim",h,f){if(f&&a.applyMatrix4(new Ee().makeRotationFromEuler(new ti(...f))),h&&a.translate(...h),!a.index){const v=a.attributes.position.count;a.setIndex(Array.from({length:v},(d,g)=>g))}a.deleteAttribute("uv"),a.clearGroups();const u=a.attributes.position.count,p=new Vt(c),m=new Float32Array(3*u);for(let v=0;v<u;v++)p.toArray(m,3*v);return a.setAttribute("color",new rn(m,3)),n.has(l)||n.set(l,[]),n.get(l).push(a),a}function e(a,c,l,h,f=0,u){const p=f>0?new li(...c,2,f):new Re(...c);return t(p,l,h,a,u)}function i(a,c,l,h,f,u=12){a=Ia(a),c=Ia(c);const p=c.clone().sub(a),m=new Xe(l,l,p.length(),u);return m.applyQuaternion(new fi().setFromUnitVectors(ae(0,1,0),p.normalize())),t(m,h,f,a.clone().lerp(c,.5).toArray())}function o(a,c,l,h,f=5,u=!1){return t(th(a.map(Ia),c,f,u,2),l,h)}function s(a,c,l,h,f,u){return t(Uo(a,c,l,[.5,.5,Ia(h)]),f,u)}function r(a){const c=new pe;c.name=a;for(const[l,h]of n){const f=new Tt(Qu(h),Fx(l));f.name=l,c.add(f)}return n.clear(),c}return{add:t,box:e,cylinder:i,line:o,grid:s,finish:r}}const Nx=new Mc(-1,1,1,-1,0,1);class kx extends we{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const Ox=new kx;class Bx{constructor(t){this._mesh=new Tt(Ox,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Nx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const Vx=`
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`,qd=`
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
`,Hx=qd+`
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
  }`,Gx=`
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
  }`,Wx=qd+`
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
  }`;function qx(n,t,e){if(e||!n.extensions.has("EXT_color_buffer_float"))return{render:d=>n.render(d,t),resize(){}};const i=new Ai(1,1,{type:Hn,samples:4,depthTexture:new Wu(1,1,zo)}),o=(d=fn,g=je)=>new Ai(1,1,{type:Hn,format:d,depthBuffer:!1,minFilter:g,magFilter:g}),s=o(gc,In),r=o(),a=o(),c={distanceMap:{value:i.depthTexture},sceneMap:{value:i.texture},contacts:{value:s.texture},glowMap:{value:a.texture},pixel:{value:new Nt},smallPixel:{value:new Nt},angle:{value:new Nt},farLog:{value:Math.log2(t.far+1)},source:{value:i.texture},stepUV:{value:new Nt},gain:{value:1}},l=d=>new Bx(new Ke({uniforms:c,vertexShader:Vx,fragmentShader:d,depthTest:!1,depthWrite:!1})),h=l(Hx),f=l(Gx),u=l(Wx);function p(d,g){i.setSize(d,g),s.setSize(Math.ceil(d/2),Math.ceil(g/2)),r.setSize(Math.ceil(d/4),Math.ceil(g/4)),a.setSize(r.width,r.height),c.pixel.value.set(1/d,1/g),c.smallPixel.value.set(1/s.width,1/s.height)}const m=n.getDrawingBufferSize(new Nt);p(m.x,m.y);function v(d){const g=t.projectionMatrix.elements;c.angle.value.set(2/g[0],2/g[5]),n.setRenderTarget(i),n.render(d,t),n.setRenderTarget(s),h.render(n),c.source.value=i.texture,c.gain.value=n.toneMappingExposure,c.stepUV.value.set(1/r.width,0),n.setRenderTarget(r),f.render(n),c.source.value=r.texture,c.gain.value=0,c.stepUV.value.set(0,1/r.height),n.setRenderTarget(a),f.render(n),n.setRenderTarget(null),u.render(n)}return{render:v,resize:p}}const Ka=n=>new URL(`data/${n}`,document.baseURI).href;async function Xx(n,t,e){const i=await fetch(Ka(n));if(!i.ok)throw Error(`Impossible de charger ${n}`);const o=new Uint16Array(await i.arrayBuffer()),s=new Float32Array(o.length),r=e.heightBase-e.waterLevel;for(let a=0;a<o.length;a++)s[a]=r+o[a]*e.heightScale;return{...t,y:s}}function Ua(n,t,e,i=!1){const o=(t-n.x0)/n.cell-.5,s=(e-n.z0)/n.cell-.5;if(o<0||s<0||o>n.w-1||s>n.h-1)return null;const r=Math.min(n.w-2,Math.floor(o)),a=Math.min(n.h-2,Math.floor(s)),c=o-r,l=s-a,h=r+a*n.w,f=n.y[h],u=n.y[h+1],p=n.y[h+n.w],m=n.y[h+n.w+1];return i?c+l<=1?f+(u-f)*c+(p-f)*l:m+(p-m)*(1-c)+(u-m)*(1-l):(f*(1-c)+u*c)*(1-l)+(p*(1-c)+m*c)*l}function jx(n){const t=n.w,e=n.y;for(let i=0;i<2;i++){const o=e.slice();for(let s=1;s<n.h-1;s++)for(let r=1;r<t-1;r++){const a=s*t+r,c=o[a];if(c>1.3||c<-.77)continue;let l=c,h=c,f=0;for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++){const v=o[a+p*t+m];v<l&&(l=v),v>h&&(h=v),f+=v*(p?1:2)*(m?1:2)}if(h<-.035||l>.012)continue;const u=Math.min(.93,(h-l)*.88)*(i?.63:1);e[a]=c+u*(f/16-c)}}}async function Yx(n){const t=await(await fetch(Ka("lake.json"))).json();n?.(.1,"Relief IGN du lac");const[e,i,o]=await Promise.all(["lake","near","far"].map(l=>Xx(`${l}_dem.bin`,t.levels[l],t)));n?.(.2,"Bâtiments de la BD TOPO");const s=await(await fetch(Ka("buildings.json"))).json();jx(e);const r={lake:e,near:i,far:o},a=(l,h)=>Ua(e,l,h)??Ua(i,l,h)??Ua(o,l,h)??40;return{meta:t,levels:r,buildings:s,heightAt:a,groundAt:(l,h)=>Ua(e,l,h,!0)??a(l,h),url:Ka}}function $x(n){const t=n?512:1024,e=Ri(5722),i=new Float32Array(t*t*4);for(let r=8,a=.235;r<=t;r*=2,a*=.817){const c=Float32Array.from({length:2*r*r},()=>2*e()-1),l=r-1;for(let h=0;h<t;h++){const f=h*r/t,u=Math.floor(f),p=f-u,m=p*p*(3-2*p);for(let v=0;v<t;v++){const d=v*r/t,g=Math.floor(d),y=d-g,M=y*y*(3-2*y),_=4*(v+h*t),S=2*g,w=2*(g+1&l),A=2*u*r,E=2*(u+1&l)*r;for(let x=0;x<2;x++){const b=c[A+S+x]*(1-M)+c[A+w+x]*M,T=c[E+S+x]*(1-M)+c[E+w+x]*M,C=b*(1-m)+T*m;i[_+x]+=a*C,r>32&&(i[_+2]+=a*(.442-Math.abs(C)))}}}}const o=new Uint8ClampedArray(i.length);for(let r=0;r<o.length;r+=4){const a=e();o[r]=127.5+i[r]*243,o[r+1]=127.5+i[r+1]*263,o[r+2]=122+i[r+2]*470+97*(a-.5),o[r+3]=e()<.061?255*a:0}const s=new Gn(new Uint8Array(o.buffer),t,t);return s.wrapS=s.wrapT=An,s.generateMipmaps=!0,s.magFilter=je,s.minFilter=Kn,s.anisotropy=4,s.needsUpdate=!0,s}const Zx=`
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
`;function cl(n){const t=new sa(1,0),e=t.attributes.position,i=[];for(let o=0;o<e.count;o++){const s=e.getX(o),r=e.getY(o),a=e.getZ(o),c=1+.205*Math.sin(47*s+97*r+67*a+n);e.setXYZ(o,c*s,(.79+.21*c)*r,c*a);const l=.52+.56*r+.12*c;i.push(l,l,l*.95)}return t.setAttribute("color",new qt(i,3)),t.computeVertexNormals(),t}function Kx(n,t,e){const i=Ri(885),o=n.groundAt??n.heightAt,s=new pe;s.name="grèves";const r=[cl(1),cl(93),cl(117)],a=new $t({roughness:.86,vertexColors:!0}),c=new $t({roughness:.91,vertexColors:!0,side:Pe}),l=new Ee,h=new ti,f=new fi,u=new Y,p=new Y,m=[9402212,9733231,11836288,6841440,7891029,11774364,8878962,8616052,6116681,12627356].map(g=>new Vt(g)),v=new Vt;function d(g,y,M,_,S,w,A,E=1){const x=[[],[],[]],b=[],T=[];for(let D=0;D<Math.round(S*(t?.37:1));D++){const L=2*Math.PI*i(),P=Math.sqrt(i()),R=g+Math.cos(L)*P*M,I=y+Math.sin(L)*P*_,F=o(R,I);if(F<-.048||!A(R,I,F,P))continue;const V=i(),j=E*(.009+.044*V**3)*(.56+i()*.91),Q=j*(.45+i()*.54),rt=Q*(.5+.55*i()),dt=m[Math.floor(i()*m.length)],xt=.46+.54*fe.smoothstep(F,0,.224);v.copy(dt).multiplyScalar((.57+.94*i())*xt),h.set((i()-.5)*.8,i()*Math.PI,(i()-.5)*.8,"YXZ"),u.set(R,F+.12*rt,I),p.set(j,rt,Q),l.compose(u,f.setFromEuler(h),p),x[D%3].push([l.clone(),v.clone()])}x.forEach((D,L)=>{if(!D.length)return;const P=new Gi(r[L],a,D.length);D.forEach(([R,I],F)=>{P.setMatrixAt(F,R),P.setColorAt(F,I)}),P.receiveShadow=!0,P.userData.noCast=!0,s.add(P)});for(let D=0;D<w*(t?.42:1);D++){const L=i()*2*Math.PI,P=Math.sqrt(i()),R=g+M*P*Math.cos(L),I=y+_*P*Math.sin(L);if(o(R,I)<.016)continue;const V=i()<.17,j=(V?.334:.175)*(.141+i()**1.79),Q=V?.0054:.0027,rt=i()*Math.PI+1.6*Math.sin(R*3+I),dt=Math.cos(rt),xt=Math.sin(rt),q=(i()-.5)*j*.159;v.set(V?5849387:i()<.56?11770214:9467207).multiplyScalar(.38+i());const U=(O,W)=>{const B=R+j*O*dt+(q*Math.sin(O*Math.PI)+Q*W)*xt,K=I+j*O*xt-(q*Math.sin(O*Math.PI)+Q*W)*dt;b.push(B,o(B,K)+.004+.007*Math.sin(O*Math.PI),K),T.push(v.r,v.g,v.b)};for(let O=0;O<3;O++){const W=O/3,B=(O+1)/3;U(W,1),U(B,1),U(W,-1),U(W,-1),U(B,1),U(B,-1)}}if(!b.length)return;const C=new we;C.setAttribute("position",new qt(b,3)),C.setAttribute("color",new qt(T,3)),C.computeVertexNormals();const z=new Tt(C,c);z.userData.noCast=!0,s.add(z)}return d(-699.58,-259.92,2.38,1.94,12500,1790,(g,y,M,_)=>i()>_**3*.83),d(-697.7,-257.86,3.669,3.73,1734,3704,()=>!0,.652),d(-367.39,293.03,4.52,4.144,3641,1932,()=>!0,.711),d(-556.5,254.4,4.28,3.54,1046,1174,()=>!0,.757),d(-653.6,-348.52,5.417,4.79,3634,1815,(g,y)=>e(g,y)<2.79),d(-689.84,-267.44,6.51,9.52,11733,0,(g,y)=>e(g,y)<1.17+.28*i(),1.183),s}const mf=["lake","near","far"],Ja=[{x:-698.6,z:-258.6,r:6.5,p:1},{x:-367.6,z:297.2,r:7,p:0},{x:-699.4,z:-259.9,r:1.9,p:2},{x:-556.3,z:254.1,r:2.45,p:1.38}];function Jx(n,t,e=0){for(const i of Ja)if(Math.hypot(n-i.x,t-i.z)<i.r*.82+e)return!0;return!1}const Vs=[[-680,-307,-693,-261.4,3.5],[-694,-293,-701,-263,9.47],[-666,-335,-654,-315,6.7],[-725,-239,-742,-205,11],[-718.6,-254.1,-725,-239,8.5]];function Qx(n,t){for(const[e,i,o,s,r]of Vs){const a=o-e,c=s-i,l=Math.max(0,Math.min(1,((n-e)*a+(t-i)*c)/(a*a+c*c)));if(Math.hypot(n-e-l*a,t-i-l*c)<r)return!0}return!1}function t3(n,t){const e=(i,o,s)=>{const r=Math.min(1,Math.max(0,(s-i)/(o-i)));return r*r*(3-2*r)};return Math.min(1,e(-590,-620,n)+e(180,140,Math.hypot(n-790,t-470)))}function e3(n,t,e,i,o){const s=Math.floor((n.w-1)/t)+1,r=Math.floor((n.h-1)/t)+1,a=e?2*(s+r):0,c=o?2:4,l=new Uint8Array(s*r);let h=0;if(t===1)for(let x=0;x<r-1;x++)for(let b=0;b<s-1;b++){const T=x*s+b,C=n.y[T],z=n.y[T+1],D=n.y[T+s],L=n.y[T+s+1];Math.min(C,z,D,L)<.096&&Math.max(C,z,D,L)>-.121&&(l[T]=1,h++)}const f=s*r+a+h*(c+1)**2,u=new Float32Array(f*3),p=new Float32Array(f*2),m=n.x1-n.x0,v=n.z1-n.z0;let d=0;const g=(x,b,T)=>{const C=n.x0+(x+.5)*n.cell,z=n.z0+(b+.5)*n.cell;return u[d*3]=C,u[d*3+1]=n.y[x+b*n.w]-T,u[d*3+2]=z,p[d*2]=(C-n.x0)/m,p[d*2+1]=1-(z-n.z0)/v,d++};for(let x=0;x<r;x++)for(let b=0;b<s;b++)g(b*t,x*t,0);const y=new Uint32Array((s-1)*(r-1)*6+a*6+h*6*(c*c-1));let M=0;function _(x,b,T,C,z,D){y[M++]=x,y[M++]=b,y[M++]=T,y[M++]=C,y[M++]=z,y[M++]=D}const S=[],w=i?104:86;for(let x=0;x<r-1;x+=w)for(let b=0;b<s-1;b+=w){const T=M,C=Math.min(b+w,s-1),z=Math.min(x+w,r-1);let D=1/0,L=-1/0;for(let P=x;P<z;P++)for(let R=b;R<C;R++){const I=R+P*s,F=I+1,V=I+s,j=V+1;if(i&&u[I*3]>i.x0+i.cell&&u[j*3]<i.x1-i.cell&&u[I*3+2]>i.z0+i.cell&&u[j*3+2]<i.z1-i.cell)continue;const Q=u[I*3+1],rt=u[F*3+1],dt=u[V*3+1],xt=u[j*3+1];if(D=Math.min(D,Q,rt,dt,xt),L=Math.max(L,Q,rt,dt,xt),!l[I]){_(I,V,F,F,V,j);continue}const q=d;for(let U=0;U<=c;U++)for(let O=0;O<=c;O++){const W=O/c,B=U/c,K=u[I*3]+W*n.cell,et=u[I*3+2]+B*n.cell,N=(1-B)*(Q+(rt-Q)*W)+B*(dt+(xt-dt)*W),$=.037*Math.sin(6*K+4*et)+.028*Math.cos(11*K-8*et)+.02*Math.sin(3*K+et*2);u[d*3]=K,u[d*3+1]=N+$*(1-fe.smoothstep(Math.abs(N),.025,.095)),u[d*3+2]=et,p[d*2]=(K-n.x0)/m,p[d*2+1]=1-(et-n.z0)/v,d++}for(let U=0;U<c;U++)for(let O=0;O<c;O++){const W=q+O+U*(c+1),B=W+c+1;_(W,B,W+1,W+1,B,B+1)}}if(M>T){const P=new Y(u[b*3],D-.13,u[x*s*3+2]),R=new Y(u[C*3],L+.13,u[z*s*3+2]),I=new ko(P,R);S.push({from:T,to:M,bounds:I,sphere:I.getBoundingSphere(new mi)})}}const A=M;if(e){const x=T=>{const C=T.map(([D,L])=>D+L*s),z=T.map(([D,L])=>g(D*t,L*t,e));for(let D=0;D<T.length-1;D++)_(C[D],z[D],C[D+1],C[D+1],z[D],z[D+1])},b=T=>Array.from({length:T},(C,z)=>z);x(b(s).map(T=>[T,0])),x(b(s).map(T=>[s-1-T,r-1])),x(b(r).map(T=>[0,r-1-T])),x(b(r).map(T=>[s-1,T]))}const E=new we;return E.setAttribute("position",new rn(u.subarray(0,d*3),3)),E.setAttribute("uv",new rn(p.subarray(0,d*2),2)),E.setIndex(new rn(y.subarray(0,M),1)),E.computeVertexNormals(),M>A&&(E.computeBoundingSphere(),S.push({from:A,to:M,sphere:E.boundingSphere})),S.map(({from:x,to:b,bounds:T,sphere:C})=>{const z=new we;for(const[D,L]of Object.entries(E.attributes))z.setAttribute(D,L);return z.setIndex(new rn(y.subarray(x,b),1)),z.boundingSphere=C,T&&(z.boundingBox=T),z})}function n3(n,t){const{w:e,h:i,cell:o}=n,s=new Float32Array(e*i),r=document.createElement("canvas");r.width=e,r.height=i;const a=r.getContext("2d",{willReadFrequently:!0}),c=d=>{a.beginPath(),d.forEach(([g,y],M)=>a[M?"lineTo":"moveTo"]((g-n.x0)/o,(y-n.z0)/o)),a.closePath()};a.fillStyle="#fff",c(t.outline),a.fill(),a.fillStyle="#000";for(const d of t.islands)c(d),a.fill();const l=a.getImageData(0,0,e,i).data;for(let d=0;d<s.length;d++)s[d]=l[d*4]>127?0:1e6;const h=o,f=o*Math.SQRT2;for(let d=0;d<i;d++)for(let g=0;g<e;g++){const y=g+d*e;g>0&&(s[y]=Math.min(s[y],s[y-1]+h)),d>0&&(s[y]=Math.min(s[y],s[y-e]+h),g>0&&(s[y]=Math.min(s[y],s[y-e-1]+f)),g<e-1&&(s[y]=Math.min(s[y],s[y-e+1]+f)))}for(let d=i-1;d>=0;d--)for(let g=e-1;g>=0;g--){const y=g+d*e;g<e-1&&(s[y]=Math.min(s[y],s[y+1]+h)),d<i-1&&(s[y]=Math.min(s[y],s[y+e]+h),g<e-1&&(s[y]=Math.min(s[y],s[y+e+1]+f)),g>0&&(s[y]=Math.min(s[y],s[y+e-1]+f)))}const u=new Float32Array(e*i),p=new Uint16Array(e*i);for(let d=0;d<s.length;d++)u[d]=Math.min(60,s[d]===0?-o/2:s[d]-o/2),p[d]=mr.toHalfFloat(u[d]);const m=new Gn(p,e,i,No,Hn);return m.minFilter=m.magFilter=je,m.needsUpdate=!0,{tex:m,at:(d,g)=>{const y=(d-n.x0)/o-.5,M=(g-n.z0)/o-.5;if(y<0||M<0||y>e-2||M>i-2)return 60;const _=Math.floor(y),S=Math.floor(M),w=y-_,A=M-S,E=_+S*e;return(u[E]*(1-w)+u[E+1]*w)*(1-A)+(u[E+e]*(1-w)+u[E+e+1]*w)*A}}}function i3(n,{low:t,loader:e,anisotropy:i}){const o=n.levels.lake,s=n3(o,n.meta.lake),r=new pe;r.name="terrain";const a={lakeTint:{value:new Vt(1843479)},soilMap:{value:$x(t)},shoreMap:{value:s.tex},shoreRect:{value:new me(o.x0,o.z0,o.x1-o.x0,o.z1-o.z0)}};return mf.forEach((c,l)=>{const h=n.levels[c],f=l>0?n.levels[mf[l-1]]:null,p=e3(h,c==="far"?t?5:3:c==="near"?t?3:2:1,c!=="far"?c==="lake"?4:12:0,f,t),m=e.load(n.url(`${c}_ortho${t?"_small":""}.jpg`));m.colorSpace=en,m.anisotropy=i;const v=new $t({map:m,roughness:.96,metalness:0,side:Pe}),d=f?new me(f.x0+f.cell,f.z0+f.cell,f.x1-f.cell,f.z1-f.cell):new me(1,1,-1,-1);v.onBeforeCompile=g=>{g.uniforms.hole={value:d},g.uniforms.gravelBand={value:c==="lake"?1:0},g.uniforms.greves={value:Ja.map(y=>new me(y.x,y.z,y.r,y.p))},g.uniforms.nopave={value:Vs.map(([y,M,_,S])=>new me(y,M,_,S))},g.uniforms.nopaveR={value:Vs.map(y=>y[4])},Object.assign(g.uniforms,a),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLand=(modelMatrix*vec4(transformed,1.)).xyz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLand;
uniform vec4 hole;
float wetFilm=0.;
uniform vec3 lakeTint;
uniform float gravelBand;
uniform sampler2D shoreMap;
uniform vec4 shoreRect;
uniform vec4 greves[`+Ja.length+`];
uniform vec4 nopave[`+Vs.length+`];
uniform float nopaveR[`+Vs.length+`];
float th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}`+Zx).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor=mix(roughnessFactor,.2,wetFilm);`).replace("#include <map_fragment>",`#include <map_fragment>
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
          // Grève mouillée au ras de l'eau (Sierra Water, landscape.js : film d'eau sombre et brillant) : le reflet du ciel
          // continue sur la berge au lieu de s'arrêter net sur la ligne d'eau.
          float wetGrain=vn(vLand.xz*3.7);
          wetFilm=(1.-smoothstep(.025,.246,vLand.y+.077*(wetGrain-.5)))*smoothstep(-.186,-.019,vLand.y);
          diffuseColor.rgb*=1.-.45*wetFilm;
          if(near>0.&&vLand.y>-.51){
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
            for(int k=0;k<${Vs.length};k++){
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
            for(int k=0;k<${Ja.length};k++){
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
          normal=surfaceBump(normal, -vViewPosition, groundRelief);`)};for(const g of p){const y=new Tt(g,v);y.name="terrain-"+c,r.add(y)}}),r.add(Kx(n,t,s.at)),{group:r,shared:a,shoreAt:s.at}}async function gf(n,t){const e=new Image;e.src=n,await e.decode();const i=document.createElement("canvas");i.width=e.width,i.height=e.height;const o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0);const{data:s}=o.getImageData(0,0,i.width,i.height);return(r,a,c)=>{const l=(r-t.x0)/(t.x1-t.x0),h=(a-t.z0)/(t.z1-t.z0),f=Math.max(0,Math.min(i.width-1,Math.round(l*i.width))),u=Math.max(0,Math.min(i.height-1,Math.round(h*i.height))),p=4*(f+u*i.width);return c.setRGB(s[p]/255,s[p+1]/255,s[p+2]/255,en)}}async function o3(n,t,{skip:e}={}){const i=[],o=[],s=[],r=new Vt,a=new Vt,c=new Vt,l=new Vt;let h=7;const f=()=>(h=h*16807%2147483647)/2147483647;for(const v of n.buildings){if(e&&e(v))continue;let d=v.r;if(d.length>3&&d[0][0]===d.at(-1)[0]&&d[0][1]===d.at(-1)[1]&&(d=d.slice(0,-1)),d.length<3)continue;let g=1/0,y=0,M=0;for(const[T,C]of d)g=Math.min(g,n.heightAt(T,C)),y+=T,M+=C;y/=d.length,M/=d.length,g-=.6;const _=g+.6+Math.max(2.5,v.h),S=v.u==="Industriel"||v.u==="Commercial et services"||v.n==="Industriel, agricole ou commercial",w=v.u==="Religieux";w?r.setHSL(.1,.08,.98):S?r.setHSL(.08,.05,.62+.12*f()):r.setHSL(.09+.03*f(),.15+.15*f(),.62+.3*f()),r.convertSRGBToLinear(),w&&r.multiplyScalar(1.6),a.setRGB(0,0,0);const A=[[y,M],...d.slice(0,4).map(([T,C])=>[(T*2+y)/3,(C*2+M)/3])];for(const[T,C]of A)a.add(t(T,C,c));a.multiplyScalar(1/A.length),!S&&!w&&f()<.8&&a.lerp(l.setRGB(.285,.121,.076),.54);for(let T=0;T<d.length;T++){const[C,z]=d[T],[D,L]=d[(T+1)%d.length],P=[[C,g,z],[D,g,L],[D,_,L],[C,g,z],[D,_,L],[C,_,z]],R=Math.hypot(D-C,L-z),I=(S||w?2:1)+Math.min(.49,(_-g-.6)/100),F=f(),V=[[0,-.6],[R,-.6],[R,_-g-.6],[0,-.6],[R,_-g-.6],[0,_-g-.6]];for(let j=0;j<6;j++)i.push(...P[j]),o.push(r.r,r.g,r.b),s.push(V[j][0],V[j][1],I,F)}if(w&&v.h>8){const C=_+.35*v.h,z=[y,C+.5*v.h,M],D=[[y-2.2,M-2.2],[y+2.2,M-2.2],[y+2.2,M+2.2],[y-2.2,M+2.2]];for(let L=0;L<4;L++){const[P,R]=D[L],[I,F]=D[(L+1)%4];for(const V of[[P,_,R],[I,_,F],[I,C,F],[P,_,R],[I,C,F],[P,C,R]])i.push(...V),o.push(r.r,r.g,r.b),s.push(0,0,0,0);for(const V of[[P,C,R],[I,C,F],z])i.push(...V),o.push(.035,.035,.04),s.push(0,0,0,0)}}let E=0;for(let T=0;T<d.length;T++){const[C,z]=d[T],[D,L]=d[(T+1)%d.length];E+=C*L-D*z}if(E=Math.abs(E)/2,!S&&!w&&E<600&&d.length<=12){const T=Math.min(5,Math.max(1.5,.32*Math.sqrt(E))),C=d.map(([z,D])=>{const L=z-y,P=D-M,R=Math.hypot(L,P)||1,I=.45;return[z+L/R*I,_-T*I/R,D+P/R*I]});for(let z=0;z<d.length;z++){const D=(z+1)%d.length;for(const V of[C[z],C[D],[y,_+T,M]])i.push(...V),o.push(a.r,a.g,a.b),s.push(0,0,-1,0);const[L,P]=d[z],[R,I]=d[D],F=[[L,_,P],C[D],C[z],[L,_,P],[R,_,I],C[D]];for(const V of F)i.push(...V),o.push(r.r*.45,r.g*.45,r.b*.45),s.push(0,0,-3,0)}continue}const x=d.map(([T,C])=>new Nt(T,C)),b=Jn.triangulateShape(x,[]);for(const T of b)for(const C of T)i.push(d[C][0],_,d[C][1]),o.push(a.r,a.g,a.b),s.push(0,0,-2,0)}const u=new we;u.setAttribute("position",new qt(i,3)),u.setAttribute("color",new qt(o,3)),u.setAttribute("facade",new qt(s,4)),u.computeVertexNormals();const p=new $t({vertexColors:!0,roughness:.9,side:Pe});p.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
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
      }`)};const m=new Tt(u,p);return m.name="batiments",m}function s3(n){const t=document.createElement("canvas");t.width=t.height=4*n;const e=t.getContext("2d",{willReadFrequently:!0});for(let s=0;s<16;s++){let f=function(M,_,S,w,A,E,x){const b=S-M,T=w-_,C=M+b*.5+T*(a()-.5)*.19,z=_+T*.5+b*(a()-.5)*.16;if(e.lineWidth=A,e.beginPath(),e.moveTo(M,_),e.lineTo(C,z),e.lineTo(S,w),e.stroke(),E===0){h.push([S,w,x]);return}for(let D=-1;D<=1;D++){const L=D?.44+a()*.5:1,P=D*(.5+.55*a())+(a()-.5)*.48,R=M+b*L,I=_+T*L,F=.35+a()*.32,V=(b*Math.cos(P)-T*Math.sin(P))*F,j=(T*Math.cos(P)+b*Math.sin(P))*F;f(R,I,R+V*.85,I+j*.7-Math.abs(V)*.19,Math.max(.43,A*.57),E-1,x+(a()-.5)*.26)}};var o=f;let r=8093+s*751;const a=()=>(r=r*16807%2147483647)/2147483647,c=s>=8&&s<12,l=s>=12,h=[];e.save(),e.translate(s%4*n,(s>>2)*n),e.scale(n/256,n/256),e.beginPath(),e.rect(1,1,254,254),e.clip(),e.strokeStyle="#0000ff",e.lineCap="round";const u=c?225+8*a():185+a()*43,p=(a()-.5)*(c?9:26);for(let M=0;M<20;M++){const _=M/20;f(128+p*_,254-_*215,128+p*(_+.05),254-(_+.05)*215,(c?10:7)*(1-_),0,.25)}for(let M=0;M<58;M++){const _=M/58,S=M*2.4,w=Math.sin(S),A=Math.sqrt(Math.max(0,1-(2*_-1)**2)),E=u-_*(u-49),b=(.91+.13*Math.cos(S*4+s)+.093*Math.sin(16*_+s+w*4.2))*(c?17+A*39:17+A*(s%2?54:47)),T=128+p*(254-E)/215,C=E-(c?43:29)*(1-_)-5-a()*18;f(T,E,T+w*b*(.66+.35*a()),C,(c?3.5:2.8)*(1-.63*_),4,.39+.27*a()+.15*Math.cos(S))}if(l)for(let M=0;M<250;M++){const _=128+(a()-.5)*169,S=60+a()*49+.53*Math.abs(_-128),w=(_-128)*.14,A=(228-S)*(.4+a()*.6);e.beginPath(),e.moveTo(_,S),e.quadraticCurveTo(_+w,S+A*.3,_+w,S+A),e.lineWidth=.63,e.stroke();const E=.22+a()*.49;for(let x=0;x<1;x+=.12)h.push([_+w*x*(2-x),S+A*x,E])}const m=n*(s%4),v=n*(s>>2),d=e.getImageData(m,v,n,n).data;e.clearRect(0,0,256,256);for(const[M,_,S]of h){const w=.115*Math.sin(M*.091+_*.138)+.11*Math.cos(_*.18-M*.083),A=Math.min(1,Math.max(.07,S+.21-_*.0016+w));e.fillStyle="rgba("+Math.round(255*A)+",255,0,0.58)";for(let E=0;E<4;E++){const x=a()*6.28,b=a()*9;e.fillRect(M-1+Math.cos(x)*b,_-1+Math.sin(x)*b,1.2+a()*2.6,1.6+a()*2.1)}}e.restore();const g=e.getImageData(m,v,n,n),y=g.data;for(let M=0;M<y.length;M+=4)y[M]=y[M]*y[M+3]/255,y[M+1]=y[M+3],y[M+2]=d[M+3],y[M+3]=255;e.putImageData(g,m,v)}const i=new uo(t);return i.anisotropy=2,i.flipY=!1,i}function r3(n,t,e){const i=new Io,o=new ei(1,1);i.setAttribute("position",o.attributes.position),i.setIndex(o.index);const s=(f,u)=>{const p=new Qn(new Float32Array(n.length*u),u);return i.setAttribute(f,p),p},r=s("origin",4),a=s("shade",4),c=s("shape",2);n.forEach(({x:f,y:u,z:p,h:m,rad:v,k:d,seed:g,col:y,willow:M},_)=>{const S=M?12:d===4||d===5?8:d%2*4;r.setXYZW(_,f,u-.12,p,m*(1.002+g*.094)),a.setXYZW(_,y.r,y.g,y.b,g),c.setXY(_,v*(S===8?2.49:3.08),S+Math.floor(g*4))});const l=new Ke({uniforms:{...t,crowns:{value:s3(e?128:256)},limit:{value:0}},side:Pe,fog:!0,alphaToCoverage:!e,vertexShader:`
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
      }`}),h=new Tt(i,l);return h.name="ramures-lointaines",h.frustumCulled=!1,h}function ar(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Dn=(n=0,t=0,e=0)=>new Y(n,t,e),cc=Math.PI*2,vf=2.399963;function a3(n){const t=n/2,e=()=>{const x=document.createElement("canvas");return x.width=x.height=n,[x,x.getContext("2d")]},[i,o]=e(),[s,r]=e(),[a,c]=e();o.fillStyle="rgb(115,128,0)",o.fillRect(0,0,n,n),r.fillStyle="#000",r.fillRect(0,0,n,n),c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,n,n);const l=[o,r,c],h=(x,b,T)=>`rgb(${x|0},${b|0},${T|0})`,f=(x,b)=>{const T=Math.sqrt(Math.max(0,1-x*x-b*b));return[128+127*x,128+127*b,128+127*T]},u=[x=>Math.pow(Math.sin(Math.PI*Math.pow(x,.75)),.85)*.55,x=>Math.pow(Math.sin(Math.PI*Math.pow(x,.9)),1.1)*.24,x=>Math.min(1,x*5)*Math.pow(1-x,.85)*.62],p=[26,34,22],m=[.09,.04,.06];function v(x,b,T,C,z,D){const L=z,P=u[x],R=.42+.38*D(),I=D(),F=(D()-.5)*.9,V=(D()-.5)*.6,j=.25+.3*D(),Q=[],rt=40;for(let W=0;W<=rt;W++){const B=W/rt,K=1-m[x]*Math.abs(Math.sin(B*p[x]*Math.PI));Q.push([B*z,-P(B)*L*K])}for(let W=rt;W>=0;W--){const B=W/rt,K=1-m[x]*Math.abs(Math.sin(B*p[x]*Math.PI+.7));Q.push([B*z,P(B)*L*K])}const dt=W=>{W.beginPath(),Q.forEach(([B,K],et)=>et?W.lineTo(B,K):W.moveTo(B,K)),W.closePath()},xt=Math.cos(C),q=Math.sin(C);for(const W of l)W.setTransform(xt,q,-q,xt,b,T);dt(r),r.fillStyle="#fff",r.fill();const U=o.createLinearGradient(0,0,z,0);U.addColorStop(0,h(255*(R-.06),255*I,0)),U.addColorStop(1,h(255*(R+.06),255*I,0)),dt(o),o.fillStyle=U,o.fill(),o.lineWidth=Math.max(1,z*.025),o.strokeStyle=h(255*(R-.14),255*I,0),o.stroke(),o.strokeStyle=h(255*Math.min(1,R+.2),255*I,0),o.lineWidth=Math.max(1,z*.03),o.beginPath(),o.moveTo(0,0),o.lineTo(z*.95,0),o.stroke(),o.lineWidth=Math.max(.6,z*.012),o.strokeStyle=h(255*(R-.07),255*I,0);const O=x===1?9:6;for(let W=1;W<O;W++){const B=W/O*.9,K=P(Math.min(1,B+.12))*L*.85;for(const et of[-1,1])o.beginPath(),o.moveTo(B*z,0),o.quadraticCurveTo((B+.06)*z,et*K*.5,(B+.14)*z,et*K),o.stroke()}for(const W of[-1,1]){c.save(),dt(c),c.clip();const B=F,K=V+W*j,et=B*xt-K*q,N=-(B*q+K*xt);c.fillStyle=h(...f(Math.max(-.9,Math.min(.9,et)),Math.max(-.9,Math.min(.9,N)))),c.fillRect(0,W<0?-L:0,z*1.1,L),c.restore()}for(const W of l)W.setTransform(1,0,0,1,0,0)}function d(x,b,T,C,z,D,L,P){const R=x,I=6;for(let F=0;F<I;F++){const V=F/I,j=(F+1)/I;R.lineWidth=D+(L-D)*V,R.lineCap="round",R.beginPath(),R.moveTo(b+(C-b)*V,T+(z-T)*V),R.lineTo(b+(C-b)*j,T+(z-T)*j),R.stroke()}}function g(x,b,T,C,z,D,L){const P=.25+.12*L();r.strokeStyle="#fff",d(r,x,b,T,C,z,D),o.strokeStyle=h(255*P,0,255),d(o,x,b,T,C,z,D),c.strokeStyle="rgb(128,128,255)",d(c,x,b,T,C,z*.6,D*.6)}function y(x,b,T,C){const z=ar(C),D=[x+t/2,b+t-2],L=[x+t/2+(z()-.5)*t*.12,b+t*.07],P=[],R=t*(T===1?.2:T===2?.17:.16),I=[[D,L,3.2,1.2]],F=T===1?4:5;for(let V=0;V<F;V++){const j=.2+.62*(V+z()*.5)/F,Q=V%2?1:-1,rt=[D[0]+(L[0]-D[0])*j,D[1]+(L[1]-D[1])*j],dt=-Math.PI/2+Q*(.55+.4*z()),xt=t*(.2+.2*(1-j)+.08*z());I.push([rt,[rt[0]+Math.cos(dt)*xt,rt[1]+Math.sin(dt)*xt],2,.8])}for(const[V,j,Q,rt]of I){g(V[0],V[1],j[0],j[1],Q,rt,z);const dt=j[0]-V[0],xt=j[1]-V[1],q=Math.hypot(dt,xt),U=Math.atan2(xt,dt),O=R*(T===1?.26:.5);let W=z()<.5?1:-1;for(let B=O*.6;B<q;B+=O*(.8+.4*z())){W=-W;const K=B/q,et=V[0]+dt*K,N=V[1]+xt*K,$=U+W*(.7+.5*z()),st=R*(T===2?.35:.12),it=et+Math.cos($)*st,ot=N+Math.sin($)*st;g(et,N,it,ot,1,.7,z),P.push([it,ot,$+W*(T===1?-.35:-.1)+(z()-.5)*.3,R*(.75+.45*z()*(1-.4*K))])}P.push([j[0],j[1],U+(z()-.5)*.3,R*(.9+.3*z())])}for(let V=P.length-1;V>0;V--){const j=z()*(V+1)|0;[P[V],P[j]]=[P[j],P[V]]}for(const[V,j,Q,rt]of P)v(T,V,j,Q,rt,z)}function M(x,b,T){const C=ar(T),z=(D,L,P,R,I,F)=>{const V=D+Math.cos(P)*R,j=L+Math.sin(P)*R;if(g(D,L,V,j,I,I*.6,C),F>=3||I<.7){r.fillStyle="#fff",r.fillRect(V-1,j-1,2.4,2.4);return}const Q=3+(C()*2|0);for(let rt=0;rt<Q;rt++){const dt=.3+.6*(rt+C()*.6)/Q,xt=rt%2?1:-1;z(D+(V-D)*dt,L+(j-L)*dt,P+xt*(.45+.35*C()),R*(.45+.2*C())*(1.1-.5*dt),I*.62,F+1)}z(V,j,P+(C()-.5)*.4,R*.45,I*.7,F+1)};z(x+t/2,b+t-2,-Math.PI/2+(C()-.5)*.2,t*.5,3.4,0)}y(0,0,0,11),y(t,0,1,23),y(0,t,2,37),M(t,t,51);const _=i.getContext("2d").getImageData(0,0,n,n).data,S=s.getContext("2d").getImageData(0,0,n,n).data,w=new Uint8Array(n*n*4);for(let x=0;x<w.length;x+=4)w[x]=_[x],w[x+1]=_[x+1],w[x+2]=_[x+2],w[x+3]=S[x];const A=new Uint8Array(a.getContext("2d").getImageData(0,0,n,n).data),E=x=>{const b=new Gn(x,n,n,fn);return b.flipY=!1,b.generateMipmaps=!0,b.minFilter=Kn,b.magFilter=je,b.anisotropy=4,b.needsUpdate=!0,b};return{albedo:E(w),normal:E(A)}}const c3=[{name:"rond",fill:.75,H:8,R:3.8,cell:0,crown:.3,nl:[8,6,4],LR:[.62,.55,.5],ANG:[.85,.85,.8],Q:[.5,.5,.55],up:.05,droop:.03,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.05)),.7),sprayL:.8,spacing:.24,bark:[.33,.31,.28],fissure:.55,tint:[1,1,1]},{name:"grand",fill:.6,H:16,R:5.6,cell:0,crown:.32,nl:[9,6,4],LR:[.66,.55,.5],ANG:[.8,.85,.8],Q:[.52,.5,.55],up:.05,droop:.025,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.02)),.6),sprayL:.95,spacing:.24,bark:[.3,.28,.25],fissure:.9,tint:[.95,1,.95]},{name:"aulne",fill:.7,H:12,R:3.6,cell:0,crown:.22,nl:[11,5,4],LR:[.5,.55,.5],ANG:[1.15,.9,.8],Q:[.45,.5,.55],up:.03,droop:.04,shape:n=>.35+1.1*Math.pow(1-n,.7)*Math.min(1,n*4),sprayL:.85,spacing:.24,bark:[.22,.2,.19],fissure:.45,tint:[.82,.9,.8]},{name:"saule",silver:.55,fill:.6,H:12,R:5.2,cell:1,crown:.28,nl:[7,6,5],LR:[.7,.6,.55],ANG:[.75,.7,.75],Q:[.55,.5,.55],up:.08,droop:.07,lean:.25,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.5),sprayL:.95,spacing:.24,bark:[.34,.32,.28],fissure:1,tint:[1.1,1.05,1.1]},{name:"peuplier",fill:.5,H:25,R:3.4,cell:2,crown:.12,nl:[22,4,3],LR:[.32,.55,.5],ANG:[.42,.6,.7],Q:[.4,.5,.55],up:.1,droop:.015,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*.95)),.6),sprayL:.9,spacing:.24,bark:[.4,.39,.35],fissure:.8,tint:[.95,1.02,.9]},{name:"peuplier2",fill:.55,H:25,R:4.2,cell:2,crown:.25,nl:[14,5,3],LR:[.42,.55,.5],ANG:[.6,.7,.75],Q:[.45,.5,.55],up:.08,droop:.02,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.7),sprayL:.95,spacing:.24,bark:[.36,.34,.3],fissure:.9,tint:[.92,.98,.88]},{name:"frene",fill:.55,H:18,R:5,cell:1,crown:.35,nl:[8,5,4],LR:[.6,.55,.5],ANG:[.7,.8,.8],Q:[.5,.5,.55],up:.07,droop:.03,shape:n=>.45+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.8),sprayL:1,spacing:.24,bark:[.36,.36,.33],fissure:.7,tint:[.85,.95,.8]},{name:"negundo",fill:.42,H:10,R:4.6,cell:0,crown:.2,stems:3,nl:[5,6,4],LR:[.7,.55,.5],ANG:[.9,.85,.8],Q:[.5,.5,.55],up:.03,droop:.05,lean:.35,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.6),sprayL:.85,spacing:.24,bark:[.38,.35,.3],fissure:.35,tint:[1.2,1.22,.85]}];function l3(n,t){const e=ar(t),i=2.3,o=n.H,s=[],r=[],a=Dn(0,1,0),c=Dn(),l=Dn(),h=[.7,.5,.4,.35],f=.1+o*.016;function u(S,w,A){const E=w.clone();E.y=E.y*.6+(e()-.3)*.5,E.normalize();const x=Dn().crossVectors(E,a);x.lengthSq()<1e-4&&x.set(1,0,0),x.normalize().applyAxisAngle(E,(e()-.5)*2.2);const b=Dn().crossVectors(x,E).normalize();b.y<0&&(b.negate(),x.negate()),r.push({b:S.clone(),ax:E,n:b,side:x,L:n.sprayL*(.8+.4*e()),ord:A})}function p(S,w,A,E,x,b){const T=Math.max(2,Math.round(A/h[x])),C=A/T,z=[S.clone()],D=[E],L=w.clone(),P=S.clone(),R=x<3?n.nl[x]:0,I=x===0?n.crown:x===1?.25:.3,F=[];for(let dt=0;dt<R;dt++)F.push(I+(.94-I)*(dt+.25+.5*e())/R);let V=0,j=E,Q=e()*cc,rt=e()<.5?1:-1;for(let dt=1;dt<=T;dt++){const xt=dt/T;for(x===0?(L.x+=(e()-.5)*.08+(n.lean||0)*.06*(1-xt),L.z+=(e()-.5)*.08,L.y+=n.up):(L.x+=(e()-.5)*.18,L.z+=(e()-.5)*.18,L.y+=x===1?n.up*(1-xt)-n.droop*xt*1.5:-n.droop*(.5+xt)),L.normalize(),P.addScaledVector(L,C);V<R&&F[V]<=xt;){const q=F[V++],U=Math.max(j*(n.Q[x]+.1*(e()-.5)),.006);if(U>=j*.95)break;j=Math.pow(Math.pow(j,i)-Math.pow(U,i),1/i);let O,W;const B=n.ANG[x]*(.85+.3*e());if(x===0){Q+=vf,c.set(Math.cos(Q),0,Math.sin(Q));const N=(q-n.crown)/(1-n.crown),$=B*(1.15-.35*N);O=L.clone().multiplyScalar(Math.cos($)).addScaledVector(c,Math.sin($)).normalize(),W=o*n.LR[0]*n.shape(N)*(.85+.3*e())}else rt=-rt,c.crossVectors(L,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(rt),l.crossVectors(c,L).normalize(),c.addScaledVector(l,(e()-.35)*.7).normalize(),O=L.clone().multiplyScalar(Math.cos(B)).addScaledVector(c,Math.sin(B)).normalize(),W=A*n.LR[x]*(1.1-.5*q)*(.85+.3*e());const K=(xt-q)*T*C,et=P.clone().addScaledVector(L,-K);x<3&&p(et,O,Math.max(W,.4),U,x+1)}if(z.push(P.clone()),D.push(Math.max(j*(1-.2*xt),.005)),x===3||x===2&&xt>.3||x===1&&xt>.7){const q=z[dt-1],U=Math.max(1,Math.round(C/n.spacing));for(let O=0;O<U;O++){if(e()>n.fill)continue;const W=(O+.2+.6*e())/U;l.copy(q).lerp(P,W),c.crossVectors(L,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(O%2?1:-1),u(l,L.clone().multiplyScalar(.6).addScaledVector(c,.8).normalize(),x)}}}x>=2&&u(P,L,x),s.push({pts:z,radii:D,ord:x})}const m=n.stems||1;for(let S=0;S<m;S++){const w=S*vf+e(),A=m>1?(n.lean||0)*(S?1:.4):n.lean||0,E=Dn(Math.cos(w)*A+(e()-.5)*.1,1,Math.sin(w)*A+(e()-.5)*.1).normalize();p(Dn(Math.cos(w)*.15*(m>1),-.3,Math.sin(w)*.15*(m>1)),E,o*(n.name.startsWith("peuplier")?.97:.82)*(S?.8:1),f*(m>1?.7:1),0)}const v=r.map(S=>Math.hypot(S.b.x,S.b.z)).sort((S,w)=>S-w),d=Math.max(...r.map(S=>S.b.y))+.4,g=n.R/(v[Math.floor(v.length*.9)]+.3),y=n.H/d,M=Math.sqrt(g*y),_=S=>{S.x*=g,S.z*=g,S.y=(S.y+.3)*y-.3};for(const S of s)S.pts.forEach(_),S.radii=S.radii.map(w=>w*M);for(const S of r)_(S.b);return{axes:s,sprays:r}}function u3(n,t){const e=[],i=[],o=[],s=[],r=[],a=[9,6,4,3],c=n.slice().sort((v,d)=>v.ord-d.ord),l=[0,0,0,0],h=Dn(),f=Dn(),u=Dn(),p=Dn();for(const v of c){const d=a[v.ord],g=v.pts,y=v.radii,M=e.length/3;let _=0;h.subVectors(g[1],g[0]).normalize(),f.set(0,1,0).cross(h),f.lengthSq()<1e-4&&f.set(1,0,0).cross(h),f.normalize();for(let S=0;S<g.length;S++){S>0&&(_+=g[S].distanceTo(g[S-1])),p.subVectors(g[Math.min(S+1,g.length-1)],g[Math.max(S-1,0)]).normalize(),f.addScaledVector(p,-f.dot(p)).normalize(),u.crossVectors(p,f);const w=v.ord===0?1+.6*Math.exp(-(g[S].y+.3)*2.2):1;for(let A=0;A<=d;A++){const E=A/d*cc,x=Math.cos(E),b=Math.sin(E),T=f.x*x+u.x*b,C=f.y*x+u.y*b,z=f.z*x+u.z*b,D=y[S]*w;e.push(g[S].x+T*D,g[S].y+C*D,g[S].z+z*D),i.push(T,C,z),o.push(A/d*Math.max(1,Math.round(y[0]*12)),_),s.push(v.ord,y[S])}}for(let S=0;S<g.length-1;S++)for(let w=0;w<d;w++){const A=M+S*(d+1)+w,E=A+d+1;r.push(A,E,A+1,A+1,E,E+1)}l[v.ord]=r.length}for(let v=1;v<4;v++)l[v]=Math.max(l[v],l[v-1]);const m=new Io;return m.setAttribute("position",new qt(e,3)),m.setAttribute("normal",new qt(i,3)),m.setAttribute("uv",new qt(o,2)),m.setAttribute("wdata",new qt(s,2)),m.setIndex(r),{geometry:m,counts:l}}function h3(n,t,e){const i=ar(e*7+1);for(let M=n.length-1;M>0;M--){const _=i()*(M+1)|0;[n[M],n[_]]=[n[_],n[M]]}const o=Dn();for(const M of n)o.add(M.b);o.multiplyScalar(1/n.length);let s=0,r=0;for(const M of n)s=Math.max(s,Math.hypot(M.b.x-o.x,M.b.z-o.z)),r=Math.max(r,Math.abs(M.b.y-o.y));const a=[],c=[],l=[],h=[],f=[],u=[],p=[],m=[],v=Dn(),d=Dn(),g=Dn(0,-1,0);n.forEach((M,_)=>{const S=M.L,w=M.L,A=.12+.1*i(),E=.1+.15*i(),x=M.b.clone().addScaledVector(M.ax,w*.5);v.subVectors(x,o),v.x/=s+.5,v.z/=s+.5,v.y/=r+.5;const b=Math.min(1.2,v.length()),T=v.clone().normalize().multiplyScalar(.8).add(Dn(0,.35,0)).normalize(),C=(.25+.75*xf(.2,1,b))*(.75+.25*xf(-1,1,v.y)),z=i(),D=.85+.3*i(),L=_/n.length,P=a.length/3;for(let R=0;R<=1;R++)for(let I=0;I<=2;I++){const F=I/2,V=R,j=F-.5;d.copy(M.b).addScaledVector(M.ax,V*w).addScaledVector(M.side,j*S).addScaledVector(M.n,-Math.abs(j)*S*A).addScaledVector(g,V*w*E),a.push(d.x,d.y,d.z),c.push(x.x,x.y,x.z),l.push(M.n.x,M.n.y,M.n.z),h.push(M.ax.x,M.ax.y,M.ax.z,V),f.push(F,V),u.push(C,z,D,L),p.push(T.x,T.y,T.z)}for(let R=0;R<2;R++){const I=P+R,F=I+1,V=I+3,j=I+4;m.push(I,F,V,F,j,V)}});const y=new Io;return y.setAttribute("position",new qt(a,3)),y.setAttribute("center",new qt(c,3)),y.setAttribute("normal",new qt(l,3)),y.setAttribute("axis",new qt(h,4)),y.setAttribute("uv",new qt(f,2)),y.setAttribute("sdata",new qt(u,4)),y.setAttribute("crown",new qt(p,3)),y.setIndex(m),{geometry:y,count:n.length,perSpray:12,top:Math.max(...n.map(M=>M.b.y))+.5}}function xf(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Xd=`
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
`,jd=`
  uniform vec3 sunDir, sunColor, skyLight;
`,f3=Xd+`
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
`,d3=jd+`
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
`,p3=Xd+`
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
`,m3=jd+`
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
`;function Mf(n,t){const{uniforms:e,vertexShader:i}=n.material,o=`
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
    }`;n.customDepthMaterial=new Ke({uniforms:e,vertexShader:i,fragmentShader:o,defines:t?{LEAVES:1}:{}}),n.castShadow=!0}const Fa=[{d:37,keep:1,wood:3},{d:79,keep:.36,wood:2},{d:145,keep:.155,wood:1}];function g3(n){return c3.map((t,e)=>{const i=l3(t,100+e*17),o=u3(i.axes),s=h3(i.sprays,t,100+e);return n&&(s.count=Math.round(s.count*.6)),{sp:t,wood:o,leaves:s,top:s.top}})}async function v3(n,{low:t,orthoColor:e,list:i}){const o=i||(await(await fetch(n.url("trees.json"))).json()).filter(([S,w])=>!(S===-783&&w===-247||S===-779&&w===-267||S===-731&&w===-311)),s=new pe;s.name="arbres";const r=a3(t?512:1024),a={sunDir:{value:new Y(0,1,0)},sunColor:{value:new Vt(1,1,1)},skyLight:{value:new Vt(.4,.45,.55)},time:{value:0},wind:{value:.5}},c=ms.clone(Zt.fog),l={albedo:{value:r.albedo},relief:{value:r.normal},autumn:{value:0},leafAmount:{value:1}},h=g3(t),f=ar(99);if(!i){const S=ar(826),w=new Vt,A=[];for(const[E,x,b,T]of o)if(!(b<8||E<-640||E>730||x<-590||x>480||n.heightAt(E,x)>5))for(let C=0;C<4;C++){const z=S()*cc,D=T*(.68+S()),L=E+D*Math.cos(z),P=x+D*Math.sin(z);if(n.heightAt(L,P)<.12||(e(L,P,w),w.g<w.r||w.g<w.b||w.r>.19))continue;const R=3+S()*Math.min(9,b*.61);A.push([L,P,R,R*(.35+S()*.23),0,S()>.5?2:7])}o.push(...A,[-762,-318.21,6.8,3.44,0,0],[-773,-322.7,12,5,0,7],[-748.04,-323.8,4.2,2.1,0,1],[-741.61,-320.6,6.6,3.6,0,1],[-736.5,-301,7.9,3.27,0,7],[-732.5,-298,7,3.68,0,2],[-756.83,-284.04,8,4.31,0,3,!0],[-756.39,-280.61,8.7,3.65,0,3,!0],[-738.73,-278.79,7.59,4.37,0,2],[-697.35,-337,11,4,0,1],[-682.34,-337,8.74,4.38,0,2],[-687,-339.2,7.64,4,0,0],[-772,-236,6.2,3.6,0,0],[-782,-237,4,2,0,0],[-792,-241,4.2,2,0,2],[-800,-232,9,4,0,6],[-780,-275,13,5.9,0,3,!0],[-771,-272,11,4.4,0,3,!0],[-759,-283,8,4,0,7],[-773,-287,13,5,0,1],[-738,-303,9,4,0,6],[-727,-277,8,4.5,0,0],[-724,-280,9.3,4,0,0],[-721,-277,8,4,0,0],[-713,-251,6,3.8,0,7],[-723,-254,4.4,2.4,0,2]),o.push([-588,-455,14,7.8,0,3,!0],[-493,-438,16,8,0,3,!0],[-459,-435,15,7,0,3,!0],[-46,79,13,6.4,0,3,!0])}const u=o.map(([S,w,A,E,x,b,T])=>{const C=n.heightAt(S,w);let z;if(b!=null)z=b;else if(x===1)z=f()<.6?4:5;else if(C<1.6){const F=f();z=F<.35?3:F<.55?2:F<.75?A>9?6:2:7}else{const F=f();z=A>14?F<.5?1:6:F<.3?6:F<.45?7:0}const D=h[z].sp,L=A/h[z].top,P=Math.min(L*1.5,Math.max(L*.65,E/D.R)),R=new Vt;e(S,w,R);const I=R.r*.3+R.g*.59+R.b*.11;return R.lerp(new Vt(.085,.155,.055),I<.02?.8:.5).multiplyScalar(.85+.3*f()),R.r*=D.tint[0],R.g*=D.tint[1],R.b*=D.tint[2],D.silver&&R.lerp(new Vt(.15,.17,.13),D.silver),R.lerp(new Vt(.053,.098,.025),.48),R.multiplyScalar(Math.min(1,.147/R.g)),{k:z,x:S,y:C,z:w,h:A,rad:E,willow:T,rot:f()*cc,sx:P,sy:L,seed:f(),col:R}}),p=r3(u,{...a,...c,...l},t);s.add(p);const m=[];h.forEach((S,w)=>{const A=u.filter(b=>b.k===w).length,E={...a,...c,...l,lodScale:{value:1},cellLeaf:{value:S.sp.cell}},x={...a,...c,lodScale:{value:1},barkColor:{value:new Vt(...S.sp.bark)},fissure:{value:S.sp.fissure},snowy:{value:0}};Fa.forEach((b,T)=>{const C=new Qn(new Float32Array(A*4),4).setUsage(Fi),z=new Qn(new Float32Array(A*4),4).setUsage(Fi),D=new Qn(new Float32Array(A*3),3).setUsage(Fi),L=new Io;for(const Q of["position","center","normal","axis","uv","sdata","crown"])L.setAttribute(Q,S.leaves.geometry.getAttribute(Q));L.setIndex(S.leaves.geometry.getIndex());const P=Math.max(1,Math.round(S.leaves.count*b.keep));L.setDrawRange(0,P*S.leaves.perSpray),L.setAttribute("iPos",C),L.setAttribute("iSize",z),L.setAttribute("iTint",D),L.instanceCount=0,L.boundingSphere=new mi(new Y,1e6);const R=new Ke({uniforms:{...E,lodScale:{value:Math.min(5,1/Math.sqrt(P/S.leaves.count))}},alphaToCoverage:!t,vertexShader:f3,fragmentShader:d3,fog:!0,side:Pe}),I=new Tt(L,R);I.frustumCulled=!1,s.add(I);const F=new Io;for(const Q of["position","normal","uv","wdata"])F.setAttribute(Q,S.wood.geometry.getAttribute(Q));F.setIndex(S.wood.geometry.getIndex()),F.setDrawRange(0,S.wood.counts[b.wood]),F.setAttribute("iPos",C),F.setAttribute("iSize",z),F.setAttribute("iTint",D),F.instanceCount=0,F.boundingSphere=L.boundingSphere;const V=new Ke({uniforms:x,vertexShader:p3,fragmentShader:m3,fog:!0}),j=new Tt(F,V);j.frustumCulled=!1,s.add(j),(T===0||T===1&&!t)&&(Mf(j,!1),Mf(I,!0)),m.push({k:w,li:T,iPos:C,iSize:z,iTint:D,geos:[L,F]})})});const v=new Y(1e9,0,0);let d=0;function g(S){const w=S.position.x,A=S.position.z,E=t?75:fe.clamp(5200/S.fov,96,145);if(Math.hypot(w-v.x,A-v.z)<3&&Math.abs(S.position.y-v.y)<3&&Math.abs(E-d)<1)return;d=E,p.material.uniforms.limit.value=E,v.copy(S.position);const x=m.map(()=>0);for(const b of u){const T=Math.hypot(b.x-w,b.z-A,b.y-S.position.y);if(T>E+4)continue;let C=0;for(;C<Fa.length-1&&T>Fa[C].d;)C++;const z=b.k*Fa.length+C,D=m[z],L=x[z]++;D.iPos.array.set([b.x,b.y,b.z,b.rot],L*4),D.iSize.array.set([b.sx,b.sy,b.seed,0],L*4),D.iTint.array.set([b.col.r,b.col.g,b.col.b],L*3)}m.forEach((b,T)=>{for(const C of[b.iPos,b.iSize,b.iTint])C.needsUpdate=!0,C.clearUpdateRanges?.();for(const C of b.geos)C.instanceCount=x[T]})}function y(S,w){const A=Math.round((Date.UTC(2001,S,w)-Date.UTC(2001,0,1))/864e5),E=(T,C,z)=>Math.min(1,Math.max(0,(z-T)/(C-T))),x=A<200?E(95,130,A):1-.98*E(275,310,A),b=A<200?0:E(255,300,A);return{leaves:x,autumn:b}}const M=new Ku;function _(S,w,A){A&&g(A),a.sunDir.value.copy(S.sunDir),a.sunColor.value.copy(S.sunColor),a.skyLight.value.copy(S.skyLight),a.time.value=M.getElapsedTime(),w.windSpeed!=null&&(a.wind.value=Math.min(2,.2+w.windSpeed/6));const E=y(w.month,w.day);l.leafAmount.value=E.leaves,l.autumn.value=E.autumn}return{group:s,update:_,sort:g,trees:u,species:h}}function Yd(n,t,e){const[i,o]=Ze(e);return{x:n,z:t,heading:e,at:(a,c)=>({x:n+a*i-c*o,z:t+a*o+c*i}),local:(a,c)=>[(a-n)*i+(c-t)*o,(c-t)*i-(a-n)*o]}}const We=Yd(-648,-358,124),Wi=Yd(-557.4+8.9*Math.sin(10*Oe),261.1-8.9*Math.cos(10*Oe),10),cr=3.12,$d=8.59,Zo=(n,t,e)=>t<=n&&n<=e,Hs=n=>.278+(n-1)*.025;function x3(){const n=$e(),t=cr;for(let i=0;i<38;i++){const o=.99+(i+.5)*.2;n.box([t,Hs(o)-.036,o],[1.731,.066,.195],i%4?10193263:8484193,"trim",.008,[-.025,0,0]);for(const s of[-1,1])n.cylinder([t+s*.731,Hs(o)-.008,o],[t+s*.731,Hs(o)+.002,o],.014,6910067,"chrome",6)}for(const i of[-1,1]){const o=t+i*.849;n.box([o,Hs(4.79)-.079,4.79],[.085,.176,7.605],9476764,"chrome",.014,[-.025,0,0]);const s=[];for(let r=0;r<=6;r++){const a=1.154+1.21*r,c=Hs(a);n.cylinder([o,c-.119,a],[o,c+.832,a],.028,10857127,"chrome",10),n.box([o,c+.83,a],[.081,.105,.083],2766651,"rubber",.014),s.push([o,c+.805,a]),r!==6&&s.push([o,c+.706,a+.605])}n.line(s,.026,12627342,"rubber",7)}n.box([t,.265,8.805],[1.914,.415,.747],8947332,"rubber"),n.box([t,.456,8.623],[1.755,.052,.511],8751493,"trim",.009);const e=n.finish("passerelle-base");return e.position.set(We.x,0,We.z),e.rotation.y=rr(We.heading),e}function gu(n,t,e=0){if(Math.abs(n-We.x)<34&&Math.abs(t-We.z)<34){const[i,o]=We.local(n,t);if(Zo(i,-e,26+e)&&Math.abs(o)<=.951+e||Math.abs(i-25.25)<=.732+e&&Zo(o,.84,6.12+e))return .278;if(Math.abs(i-cr)<=.812+e&&Zo(o,.946,8.6+e))return Hs(o);if(Math.abs(i-cr)<=.956+e&&Zo(o,8.6,9.23+e))return .473}if(Math.abs(n-Wi.x)<16&&Math.abs(t-Wi.z)<16){const[i,o]=Wi.local(n,t);if(Zo(i,6.44-e,9.11+e)&&Zo(o,-4.21-e,1.81+e))return .354;if(Zo(i,-.84-e,6.51+e)&&Math.abs(o)<=.61+e)return .933-.613*Math.max(i,0)/6.5}return null}function M3(n,t){const[e,i]=We.local(n,t);return Math.hypot(e-Math.max(0,Math.min(26,e)),i)}const y3=Math.PI*2,{sin:Ii,cos:Gs,sqrt:_3,abs:vu,sign:b3}=Math,$s=1518395,Zd=2771032,lc=3561316,lo=1515560,Kd=13124136,yf=15031349,lr=2698544,xu=11695697,Mu=15131093,yu=13950680,Ie="tissu",_f=(n,t)=>b3(n)*Math.pow(vu(n),t),w3=ae(0,1,0);function Yn(n,t,e,i,o=Ie,s){n.add(new Ti(1,22,14).scale(...e),i,o,t,s)}function Zs(n,t,e,i=.879,o=0,s=28){const r=(a,c)=>{const l=c*(t.length-1),h=Math.min(Math.floor(l),t.length-2),f=v=>fe.lerp(t[h][v]||0,t[h+1][v]||0,l-h),u=y3*a,p=f(0),m=(.51*Ii(27*c+3*Ii(u*3+c))+.391*Ii(c*54+2*Ii(4*u+c*5))+.22*Ii(5*u+8*c))*o*Ii(Math.PI*c);return ae(f(3)+(f(1)+m)*_f(Gs(u),i),p,(f(2)+m)*_f(Ii(u),i))};return n.grid(r,s,(t.length-1)*(o?5:1),[-1,0,0],e,Ie),r}function S3(){const n=$e();Zs(n,[[-.055,.052,.09],[0,.124,.168],[.082,.139,.174],[.125,.129,.15],[.226,.121,.156],[.366,.134,.193],[.459,.118,.217],[.521,.095,.191],[.577,.077,.089],[.587,.043,.045]],Zd,.825,.008);const t=Zs(n,[[.17,.142,.156],[.19,.166,.178],[.26,.17,.184],[.369,.168,.185],[.432,.154,.172],[.482,.143,.171],[.521,.114,.166],[.554,.086,.146],[.568,.066,.132]],Kd,.696,.0038),e=(i,o,s,r)=>{n.grid((a,c)=>{const l=t(a,i+(o-i)*c);return l.x*=s,l.z*=s,l},46,5,[-1,0,0],r,Ie)};e(.054,.133,1.039,$s),e(.238,.303,1.047,lr),e(.312,.331,1.018,yf),e(.539,.566,1.038,11350558);for(const i of[-1,1]){const o=(s,r,a,c)=>{n.grid((l,h)=>{const f=(i<0?.075:.925)+i*(l-.5)*a;let u=t(f+(i<0?.5:-.5),s+(r-s)*h);return u.x*=1.054,u.z*=1.042,u.y+=h*.004,u},8,24,[-1,0,0],c,Ie)};o(.297,.969,.054,$s),o(.635,.782,.038,yu),n.line([[.13,.418,i*.111],[.118,.471,i*.113],[.09,.529,i*.101],[.032,.57,i*.098],[-.051,.574,i*.103],[-.094,.533,i*.104]],.024,lr,Ie,8),n.box([.157,.399,i*.069],[.04,.141,.129],yf,Ie,.017,[0,-i*.18,0]),n.box([.177,.433,i*.068],[.009,.022,.111],yu,Ie,.004,[0,-i*.18,0]),n.box([.176,.359,i*.072],[.013,.018,.104],10563357,Ie,.006,[0,-i*.18,0]),n.box([-.164,.359,i*.138],[.046,.044,.052],lo,Ie,.007)}n.box([.172,.274,0],[.019,.353,.022],lo,Ie,.004),n.box([.183,.262,0],[.028,.051,.064],lo,Ie,.009),n.box([-.173,.34,0],[.022,.119,.14],12006176,Ie,.01);for(let i=0;i<8;i++){const o=.004+.0053*i;n.box([-.186,.379-.007*i,-.023+o*.5],[.004,.007,o],Mu,Ie)}return n.line([[-.186,.321,-.042],[-.186,.316,0],[-.186,.324,.043]],.0033,Mu,Ie),n.cylinder([0,.53,0],[0,.666,0],.066,xu,Ie,18),Zs(n,[[.519,.106,.114],[.56,.116,.118],[.583,.11,.119],[.598,.103,.096],[.609,.074,.074]],$s,.88,.007),n.finish("Gilet et vareuse")}function E3(){const n=$e();Zs(n,[[-.104,.026,.031,.067],[-.099,.052,.048,.045],[-.088,.077,.061,.023],[-.064,.091,.069,.009],[-.036,.1,.076,.002],[-.011,.101,.082,0],[.019,.098,.082,0],[.041,.102,.083,-.002],[.078,.084,.079,-.008],[.101,.043,.051,-.017],[.11,.01,.01,-.018]],xu,.86),Yn(n,[-.052,.005,0],[.066,.084,.085],3944488),Yn(n,[.098,-.023,0],[.022,.027,.016],12550487,Ie,[0,0,.33]),n.line([[.096,-.058,-.024],[.103,-.057,0],[.096,-.058,.024]],.0022,7423287,Ie);for(const e of[-1,1])Yn(n,[-.003,-.02,e*.08],[.021,.031,.013],xu),Yn(n,[-.002,-.018,e*.089],[.011,.019,.005],9591877),Yn(n,[.088,.003,e*.046],[.017,.026,.047],lo,"trim",[0,e*.394,0]),Yn(n,[.092,.005,e*.046],[.015,.022,.04],1980998,"lens",[0,e*.394,0]),n.line([[.076,.007,e*.079],[.035,.004,e*.085],[-.019,.009,e*.083],[-.038,-.014,e*.083]],.0054,lr,Ie);n.cylinder([.105,.007,-.021],[.105,.007,.021],.0053,lo,Ie,8);const t=Zs(n,[[.034,.112,.093,-.002],[.048,.114,.095,-.003],[.091,.103,.092,-.008],[.113,.082,.075,-.014],[.131,.052,.043,-.014],[.137,.003,.003,-.014]],$s,.913,0,36);for(let e=0;e<6;e++)n.line(Array.from({length:11},(i,o)=>t(e/6+.08,o/10)),.00145,lc,Ie);return Yn(n,[.129,.032,0],[.074,.005,.103],1187884,Ie,[0,0,-.099]),Yn(n,[.13,.038,0],[.075,.005,.104],lc,Ie,[0,0,-.099]),n.box([-.116,.046,0],[.012,.025,.071],lr,Ie,.004),n.box([-.124,.046,-.016],[.006,.019,.018],8487030,"chrome",.003),n.finish("Barreur · casquette et lunettes")}function Na(n){const t=$e(),e=n==="bras",i=n==="avant-bras",o=n==="cuisse",s=e?[.071,.078,.073,.064,.061]:i?[.059,.063,.056,.046,.039]:o?[.091,.098,.086,.077,.066]:[.067,.072,.062,.047,.044],r=e?Zd:i?lc:$s,a=s[0],c=s.map((h,f)=>[f*.25,h,h*.932]);Zs(t,c,r,.93,e||i?.006:.005,18),Yn(t,[0,0,0],[a,a*2.7,a*.936],r);const l=s[4];return Yn(t,[0,1,0],[l,l*1.94,l*.95],r),(i||n==="mollet")&&(t.cylinder([0,.78,0],[0,.954,0],l*1.23,lo,Ie,15),t.cylinder([0,.77,0],[0,.808,0],l*1.26,i?yu:lc,Ie,15)),e&&(t.cylinder([0,.28,0],[0,.353,0],a*1.109,Mu,Ie,19),t.cylinder([0,.348,0],[0,.39,0],a*1.085,Kd,Ie,19)),o&&t.cylinder([0,.817,0],[0,.994,0],l*1.109,lo,Ie,18),t.finish(n)}function A3(n){const t=$e();Yn(t,[-.013,.005,0],[.051,.041,.042],lo);for(let e=0;e<4;e++){const i=n*(e-1.5)*.021;t.line([[-.029,.026,i],[.015,.032,i],[.034,.019,i],[.032,-.011,i],[.015,-.024,i]],.011,e===0?4608603:3753296,Ie,7)}return t.line([[-.035,.006,-n*.032],[-.013,-.024,-n*.042],[.017,-.021,-n*.031]],.015,lr,Ie,8),t.box([-.016,.043,0],[.044,.009,.054],$s,Ie,.004),t.finish("Gant")}function T3(){const n=$e();Yn(n,[.044,-.026,0],[.128,.056,.049],lr),Yn(n,[.047,-.064,0],[.135,.018,.052],6054499),Yn(n,[.002,.003,0],[.066,.068,.046],lo);for(let t=0;t<3;t++)n.box([.056+t*.019,.035-t*.008,0],[.012,.008,.079],7503227,Ie,.002,[0,0,-.46]);return n.finish("Chausson")}const bo=ae(),bf=ae(),ll=ae();function wf(n,t,e){bo.subVectors(e,t),n.position.copy(t),n.scale.y=Math.max(.01,bo.length()),n.quaternion.setFromUnitVectors(w3,bo.normalize())}function Sf(n,t,e,i,o,s){bo.subVectors(t,n);const r=bo.length();bo.normalize(),bf.copy(e).addScaledVector(bo,-e.dot(bo)).normalize(),ll.lerpVectors(n,t,.5).addScaledVector(bf,_3(Math.max(5e-4,i*i-r*r*.25))),wf(o,n,ll),wf(s,ll,t)}function Jd(){const n=new pe;n.name="Équipage";const t=S3(),e=E3();n.add(t,e);const i=[-1,1].map(m=>{const v=Na("bras"),d=Na("avant-bras"),g=A3(m),y=Na("cuisse"),M=Na("mollet"),_=T3();return n.add(v,d,g,y,M,_),{side:m,arm:v,fore:d,hand:g,thigh:y,calf:M,foot:_}}),o=ae(),s=ae(),r=ae(),a=ae();let c=0,l=1;function h(m,v){n.parent!==m&&m.add(n),n.visible=!0,c=0,l=-v.side||1}function f(){n.visible=!1}function u(m,v,d,g,y){if(n.visible=y,!y)return;c+=d;const M=m.id,_=M==="kayak",S=m.type==="voile",w=M==="dart",A=M==="optimist",E=M==="pedales",x=M==="zodiac",b=_?v.stroke*Ii(v.phase):0,T=_?v.stroke*Gs(v.phase):0,C=v.heel;l=S?fe.damp(l,-v.side,6.163,d):1;const z=1-vu(l),D=_?-.202:x?-.971:E?-.226:w?-1.039:A?-.49:M==="barque"?-.892:-1.27,L=_?.228:x?.612:E?.692:w?.612:A?.449:M==="barque"?.501:.493,P=S?l*(w?1.013:A?.442:.653):x?-.106:E?-.339:M==="barque"?-.293:0,R=A?.892:1;n.scale.setScalar(R),n.position.set(D,L,P),t.rotation.set(-C*.75+.092*b+(S?l*.08:0),S?l*.701:_?.52*T:x?.109:.08*v.rudder,(S?.035-.82*z:_?-.086-.132*vu(b):x?-.316:E?-.176:-.11)+.013*Gs(3.41*c),"YZX"),t.position.y=-z*.118,e.position.set(.03,.674,0).applyQuaternion(t.quaternion).add(t.position),e.rotation.set(-C*.75,.25*t.rotation.y-.32*v.rudder+.052*Ii(1.48*c),-.074+.22*t.rotation.z+.023*Gs(c*2.71),"YXZ"),e.visible=t.visible=g;for(const{side:I,arm:F,fore:V,hand:j,thigh:Q,calf:rt,foot:dt}of i){if(o.set(.008,.469,I*.192).applyQuaternion(t.quaternion).add(t.position),_)s.copy(v.paddleGrips[I===1?1:0]),j.quaternion.copy(v.paddleRotation);else if(x){const q=v.rudder*.84,U=I<0?.164*Ii(.47-q):.149;s.set(I<0?-.247+.25*U:-.148+v.throttle*.045,.922+U,I<0?-.108-.164*Gs(.47-q):.327),j.rotation.set(0,I*.13,.68)}else if(S){const q=I*l<0;q&&v.grip?s.fromArray(v.grip):s.set(D+(q?-.126:.371),L+(q?.334:.277),P-.315*l),j.rotation.set(0,I*.38,-.519)}else E?(I>0?s.set(.648,.924,0):s.set(.064,.881,-.527),j.rotation.set(0,.23,-.52)):(I>0?s.set(-1.155,.806,0):s.set(-.542,.614,-.416),j.rotation.set(.21,0,-.53));s.sub(n.position).multiplyScalar(1/R),r.set(-.39,_?-.731+I*b*.293:-1,I*.684),Sf(o,s,r,.334,F,V),j.position.copy(s);const xt=S?l:0;if(o.set(0,.009,I*.093).applyQuaternion(t.quaternion),E){const q=v.phase+(I===1?Math.PI:0);s.set(.394+.097*Gs(q),.839+.097*Ii(q),-.338+I*.134)}else _?s.set(D+.784,.157,I*.117):S?s.set(D+.396+I*.104*l,w?.634:A?.147:.189,P-xt*(w?.591:A?.342:.416)+I*.113):s.set(D+.537,x?.235:.208,P+I*.155);s.sub(n.position).multiplyScalar(1/R),r.set(.46,1,I*.301),Sf(o,s,r,.422,Q,rt),dt.position.copy(s),dt.rotation.set(0,.84*xt,_?.38:E?.13:0),Q.visible=rt.visible=dt.visible=!_}}function p(){return a.set(.104,.03,0).applyQuaternion(e.quaternion).add(e.position),n.localToWorld(a)}return{root:n,mount:h,hide:f,pose:u,cameraPosition:p}}const C3=1.2,R3={caravelle:{length:4.6,mass:360,sail:12,arm:2.3,stiffness:3400,limit:2.6,drag:28,draft:.35},dart:{length:5,mass:292,sail:13.6,arm:2.73,stiffness:5740,limit:5.7,drag:14,draft:.28},optimist:{length:2.31,mass:96,sail:3.5,arm:1.55,stiffness:678,limit:2.05,drag:14,draft:.27},planche:{length:2.7,mass:105,sail:6,arm:1.7,stiffness:1500,limit:3.6,drag:11,draft:.25}};function P3(n){const t=Math.max(0,n)*Oe,e=n<=0?0:1.45*Math.sin(2*t)*(n<22?1:.8+.2*Math.cos(Math.min(1,(n-22)/40)*Math.PI)),i=.12+1.25*Math.sin(t)**2;return{CL:e,CD:i}}function eh(n,t,e){const i=R3[e],o={x:-560,z:-300,heading:120,u:0,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:!0,boomAngle:0,side:1,jibAngle:0,awa:0,twa:0,aws:0,tws:0,alpha:0,drive:0,luff:0,gust:1},s=(g,y)=>-n.heightAt(g,y);function r(g,y,M,_=0){Object.assign(o,{x:g,z:y,heading:M,u:_,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:!0,boomAngle:0,side:1,luff:0,drive:0,stroke:0})}const a=new Nt,c=new Nt,l=new Nt,h=new Nt,f=new Nt,u=new Nt,p=new Nt,m=new Nt;let v=0;function d(g,y){v+=g;const M=!y;y||={rudder:0,sheet:0};const _=o.heading*Oe;a.set(Math.sin(_),-Math.cos(_)),c.set(Math.cos(_),Math.sin(_));const S=t.state,w=1+S.gustiness*.25*(Math.sin(v*.19+1.3)*.6+Math.sin(v*.071+.4)*.4+Math.sin(v*.43)*.2);o.gust=w,l.copy(S.dir).multiplyScalar(S.U*w),o.tws=S.U*w;const A=a.x*o.u+c.x*o.v,E=a.y*o.u+c.y*o.v;h.set(l.x-A,l.y-E),o.aws=h.length();const x=-h.x,b=-h.y;o.awa=Math.atan2(x*c.x+b*c.y,x*a.x+b*a.y)/Oe,o.twa=Math.atan2(-l.x*c.x-l.y*c.y,-l.x*a.x-l.y*a.y)/Oe;const T=o.awa>=0?-1:1;T!==o.side&&Math.abs(o.awa)>4&&Math.abs(o.awa)<176&&(o.side=T),M&&(o.side=1);const C=Math.abs(o.awa);y.sheet&&(o.auto=!1,o.sheet=fe.clamp(o.sheet+y.sheet*g*.35,0,1));const z=M?4:o.auto?fe.clamp(C-17,4,85):4+o.sheet*81;o.auto&&!M&&(o.sheet=(z-4)/81);const D=Math.min(C,88),L=Math.min(z,D);o.boomAngle+=(L-o.boomAngle)*Math.min(1,g*2.5),o.alpha=C-o.boomAngle,o.luff=fe.clamp(1-o.alpha/6,0,1);const{CL:P,CD:R}=P3(o.alpha),I=Math.cos(o.heel)**2,F=.5*C3*o.aws*o.aws*i.sail*I;m.copy(h).normalize();const V=o.boomAngle*Oe;f.set(-a.x*Math.cos(V)+c.x*o.side*Math.sin(V),-a.y*Math.cos(V)+c.y*o.side*Math.sin(V)),u.set(-f.y,f.x),u.dot(m)<0&&u.negate(),p.set(-m.y,m.x),p.dot(u)<0&&p.negate();const j=F*(P*p.x+R*m.x),Q=F*(P*p.y+R*m.y),rt=y.scull||0;o.sculling=!!rt;const dt=rt?(rt*1.35-o.u)*i.mass*.91:0,xt=M?0:j*a.x+Q*a.y+dt,q=M?0:j*c.x+Q*c.y;o.drive=xt;const U=i.mass,O=o.u,W=i.limit,B=Math.sign(O)*(i.drag*O*O+6*Math.abs(O)+260*Math.max(0,Math.abs(O)-W*.85)**2),K=o.v*(260+520*Math.min(Math.abs(O),3))+120*o.v*Math.abs(o.v);o.u+=(xt-B)/(U*1.1)*g,o.v+=(q-K)/(U*1.6)*g;const et=fe.clamp(q*i.arm/i.stiffness,-.55,.55);o.heel+=(et-o.heel)*Math.min(1,g*1.5),o.rudder+=(fe.clamp(y.rudder,-1,1)-o.rudder)*Math.min(1,g*4);const N=o.rudder*32*Oe,$=Math.abs(o.u)+(rt?1.48:.22),st=Math.sign(o.awa)*Math.abs(o.heel)*.06*Math.min(1,Math.abs(o.u)),it=Math.abs(o.awa)<30?-Math.sign(o.awa)*(30-Math.abs(o.awa))/30*.12:0,ot=Math.sign(o.u||1)*$*Math.tan(N)/(i.length*.415)+st*$+(M?0:it);o.r+=(ot-o.r)*Math.min(1,g*2.2);const at=(o.heading+o.r/Oe*g+360)%360;!y.clear||Math.abs(o.r)<1e-5||y.clear(o.x,o.z,at)?o.heading=at:o.r=0;const gt=o.heading*Oe,bt=Math.sin(gt),Lt=-Math.cos(gt);let Rt=o.x+(bt*o.u+Math.cos(gt)*o.v)*g,G=o.z+(Lt*o.u+Math.sin(gt)*o.v)*g;!M&&s(Rt+bt*i.length/2*Math.sign(o.u||1),G+Lt*i.length/2*Math.sign(o.u||1))<i.draft&&(Rt=o.x,G=o.z,o.u*=-.15,o.v*=.3),y.clear&&!y.clear(Rt,G,o.heading)&&(Rt=o.x,G=o.z,o.u*=.24,o.v*=.22),o.x=Rt,o.z=G;const k=t.heightAt(o.x,o.z),lt=t.heightAt(o.x+bt*1.8,o.z+Lt*1.8)-t.heightAt(o.x-bt*1.8,o.z-Lt*1.8);o.y+=(k-o.y)*Math.min(1,g*3),o.pitch+=(Math.atan2(lt,3.6)-o.pitch)*Math.min(1,g*2.5)}return{state:o,reset:r,update:d}}const Qd={length:4.6,boom:2.9},bi=Math.PI/180,Ef=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},t0=Qd.length,nh=n=>n<.4?-.17+.09*((.4-n)/.4)**2:-.17+.47*((n-.4)/.6)**2,as=n=>n<.45?.51+.05*((.45-n)/.45)**2:.51+.21*((n-.45)/.55)**2,Qa=n=>n<.5?.9-.28*((.5-n)/.5)**2:.9-.52*((n-.5)/.5)**2.2,e0=(n,t)=>(n-.5)*t0+.1*t*Ef(.9,1,n)-.07*t*(1-Ef(0,.1,n));function na(n,t){const e=nh(n),i=as(n),o=Qa(n),s=.84*o,r=e+.06+.05*n,a=[0,e],c=[s*.85,e+(r-e)*.85],l=[o+(s-o)*.7,i+(r-i)*.7],h=[o,i],f=1-t,u=f*f*f*a[0]+3*f*f*t*c[0]+3*f*t*t*l[0]+t*t*t*h[0],p=f*f*f*a[1]+3*f*f*t*c[1]+3*f*t*t*l[1]+t*t*t*h[1];return[e0(n,t),p,u]}function Us(n,t){let e=na(n,0);if(t<=e[1])return 0;for(let i=1;i<=64;i++){const o=na(n,i/64);if(o[1]>=t)return e[2]+(o[2]-e[2])*(t-e[1])/Math.max(1e-6,o[1]-e[1]);e=o}return e[2]}const Qi=n=>n/t0+.5;function L3(){const i=[],o=[],s=[],r=[];for(let l=0;l<=48;l++){const h=l/48,f=as(h),u=[];for(let p=-18;p<=18;p++){const m=na(h,Math.abs(p)/18),v=[m[0],m[1],Math.sign(p)*m[2]];u.push(v),i.push(...v),o.push(v[1],f-v[1])}r.push(u)}for(let l=0;l<48;l++)for(let h=0;h<36;h++){const f=l*37+h,u=(l+1)*37+h,p=f+1,m=u+1;s.push(f,u,p,u,m,p)}const a=new we;a.setAttribute("position",new qt(i,3)),a.setAttribute("aHull",new qt(o,2)),a.setIndex(s),a.computeVertexNormals();const c=(l,h,f)=>{const u=[],p=[],m=as(h),v=l.reduce((M,_)=>M+_[0],0)/l.length,d=(nh(h)+m)/2,g=l.length;for(let M=0;M<g;M++){const _=l[M],S=l[(M+1)%g],w=f?[[v,d,0],S,_]:[[v,d,0],_,S];for(const A of w)u.push(...A),p.push(A[1],m-A[1])}const y=new we;return y.setAttribute("position",new qt(u,3)),y.setAttribute("aHull",new qt(p,2)),y.computeVertexNormals(),y};return{g:a,stern:c(r[0],0,!1),bow:c(r[48],1,!0),ring:r}}function n0(n,t,e,i){const o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);const s=new uo(o);return s.colorSpace=en,s.anisotropy=4,i&&(s.wrapS=s.wrapT=An,s.repeat.set(...i)),s}let _u=1234;const wo=()=>(_u=_u*16807%2147483647)/2147483647;function Af(n,t){return n0(512,256,(e,i,o)=>{e.fillStyle=n,e.fillRect(0,0,i,o);for(let s=0;s<260;s++){const r=wo()*o,a=.05+.12*wo();e.strokeStyle=wo()<.5?`rgba(40,15,5,${a})`:`rgba(255,210,160,${a*.6})`,e.lineWidth=.5+wo()*1.8,e.beginPath(),e.moveTo(0,r);for(let c=0;c<=i;c+=32)e.lineTo(c,r+Math.sin(c*.02+s)*2.5*wo());e.stroke()}if(t){e.fillStyle="rgba(20,8,2,.85)";for(let s=1;s<t;s++)e.fillRect(0,s*o/t-1.5,i,3)}},[1,1])}function ul({main:n,number:t,mirror:e,numberV:i,w:o=512,h:s=1024}){return n0(o,s,r=>{r.fillStyle="#f2f0e9",r.fillRect(0,0,o,s);for(let c=0;c<2500;c++)r.fillStyle=`rgba(${wo()<.5?"0,0,0":"255,255,255"},.035)`,r.fillRect(wo()*o,wo()*s,2,2);r.lineWidth=2;for(let c=.085;c<.97;c+=.085){const l=(1-c)*s;r.strokeStyle="rgba(120,115,105,.55)",r.beginPath(),r.moveTo(0,l+10),r.lineTo(o,l-6),r.stroke(),r.strokeStyle="rgba(150,145,135,.35)",r.beginPath(),r.moveTo(0,l+16),r.lineTo(o,l),r.stroke()}r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,0,o*.025,s),r.fillStyle="rgba(175,170,160,1)",r.fillRect(o*.985,0,o*.015,s),r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,s*.985,o,s*.015);const a=(c,l,h)=>{for(let f=3;f>=1;f--)r.fillStyle=`rgba(${215-f*8},${210-f*8},${198-f*8},.95)`,r.strokeStyle="rgba(130,125,115,.6)",r.beginPath(),r.ellipse(c,l,h*f/3,h*f/3*.5,0,0,Math.PI*2),r.fill(),r.stroke()};if(a(0,s,o*.13),a(o,s,o*.13),r.fillStyle="rgba(200,195,183,.95)",r.fillRect(0,0,o,s*.06),r.strokeStyle="rgba(130,125,115,.6)",r.strokeRect(0,0,o,s*.06),n)for(const c of[.2,.4,.6,.8]){const l=(1-c)*s;r.fillStyle="rgba(225,221,210,1)",r.fillRect(o*.74,l-9,o*.26,18),r.strokeStyle="rgba(110,105,95,.7)",r.strokeRect(o*.74,l-9,o*.26,18)}else for(const[c,l]of[[.3,"#c0392b"],[.5,"#1e8449"],[.7,"#c0392b"]])r.strokeStyle=l,r.lineWidth=4,r.beginPath(),r.moveTo(o*.14,(1-c)*s),r.lineTo(o*.24,(1-c)*s+6),r.stroke();t&&(r.save(),r.translate(o*.5,(1-i)*s),r.scale(e?-1:1,.5),r.fillStyle="#1b2d66",r.font=`bold ${o*.26}px Arial, Helvetica, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(t,0,0),r.restore())})}function hl(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        { float bl = max(0., -dot(normal, directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * bl * ${t.toFixed(2)}; }
      #endif`)},n}function Tf(n,t){const{nu:e,nv:i}=t,o=new we,s=new Float32Array((e+1)*(i+1)*3),r=new Float32Array((e+1)*(i+1)*2),a=[];let c=0;for(let h=0;h<=i;h++)for(let f=0;f<=e;f++)r[c++]=f/e,r[c++]=h/i;for(let h=0;h<i;h++)for(let f=0;f<e;f++){const u=h*(e+1)+f,p=u+1,m=u+e+1,v=m+1;a.push(u,p,v,u,v,m)}o.setAttribute("position",new rn(s,3)),o.setAttribute("uv",new rn(r,2)),o.setIndex(a);const l=new pe;for(const h of n)l.add(new Tt(o,h));return l.userData={...t,geo:o},l}function Cf(n,t,e,i,o,s,r){const{nu:a,nv:c,luff:l,chord:h,elev:f,geo:u}=n.userData,p=u.attributes.position.array,m=Math.cos(f),v=Math.sin(f);let d=0;for(let g=0;g<=c;g++){const y=g/c,M=h(y),_=i*bi*Math.pow(y,1.2),S=Math.cos(_),w=Math.sin(_),A=e*(1+.25*Math.sin(Math.PI*y))*(1-.35*y);for(let E=0;E<=a;E++){const x=E/a,b=x*M,T=A*M*Math.sin(Math.PI*Math.pow(x,.85)),C=o*.07*M*Math.sin(x*11-r*24+y*6)*Math.sin(Math.PI*x)+s*.012*Math.sin(r*31+y*13)*x**4,z=T+C;p[d++]=-m*S*b+w*z,p[d++]=y*l+v*b,p[d++]=t*(m*w*b+S*z)}}u.attributes.position.needsUpdate=!0,u.computeVertexNormals()}function D3(n,t){const e=new pe,i=new pe;e.add(i),_u=1234;const o=new ts({color:16777215,roughness:.32,clearcoat:1,clearcoatRoughness:.12});o.onBeforeCompile=St=>{St.vertexShader=St.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aHull;
varying vec2 vHull;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHull = aHull;`),St.fragmentShader=St.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vHull;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 navy = vec3(.025, .05, .14);
        float aa = fwidth(vHull.x) + fwidth(vHull.y);
        float band = smoothstep(.105 + aa, .105 - aa, vHull.y);
        float boot = smoothstep(.025 + aa, .025 - aa, abs(vHull.x - .055));
        vec3 hc = mix(vec3(.93, .93, .91), navy, max(band, boot));
        hc = mix(hc, vec3(.62, .66, .62), smoothstep(.03, .0, vHull.x));
        diffuseColor.rgb = hc;`)};const s=new $t({color:15197663,roughness:.7,side:wn}),r=new $t({color:15658214,roughness:.75,side:Pe}),a=new ts({map:Af("#6e3417"),roughness:.38,clearcoat:.8,clearcoatRoughness:.2}),c=Af("#a06a3a",6);c.wrapS=c.wrapT=An,c.repeat.set(3,1);const l=new ts({map:c,roughness:.5,clearcoat:.5,clearcoatRoughness:.3,side:Pe}),h=new $t({color:13620442,roughness:.32,metalness:.25}),f=new $t({color:1776671,roughness:.55}),u=new $t({color:9080984,roughness:.3,metalness:.4}),p=new $t({color:15328210,roughness:.9}),m=new $t({color:2772890,roughness:.85}),v=(St,Et,yt,Ht)=>(Array.isArray(Et)?St.position.set(...Et):St.position.set(Et,yt,Ht),St),{g:d,stern:g,bow:y,ring:M}=L3();for(const St of[d,g,y])i.add(new Tt(St,o),new Tt(St,s));const _=new Xe(1,1,1,6,1);_.translate(0,.5,0);const S=new Y(0,1,0),w=new Y,A=new Y,E=new Y;function x(St,Et,yt,Ht){w.set(...Et),A.set(...yt),E.subVectors(A,w);const Qt=E.length();return St.position.copy(w),St.quaternion.setFromUnitVectors(S,E.normalize()),St.scale.set(Ht,Qt,Ht),St}const b=(St,Et,yt,Ht,Qt=i)=>{const le=x(new Tt(_,Ht),St,Et,yt);return Qt.add(le),le};for(const St of[-1,1]){const Et=M.map(yt=>{const Ht=yt[St<0?0:yt.length-1];return new Y(Ht[0],Ht[1]+.012,Ht[2]+St*.012)});i.add(new Tt(new hs(new di(Et),60,.024,7),a))}for(const St of[M[0],M[M.length-1]]){const Et=St[0],yt=St[St.length-1];b([Et[0],Et[1]+.012,Et[2]-.012],[yt[0],yt[1]+.012,yt[2]+.012],.022,a)}const T=.1;{const Et=[],yt=[],Ht=[];for(let Be=0;Be<=30;Be++){const Se=-2.28+4*Be/30,Ve=Math.max(.05,Us(Qi(Se),T)-.004);if(Et.push(Se,T,-Ve,Se,T,Ve),yt.push(Se/1.2,0,Se/1.2,1),Be<30){const Ae=Be*2;Ht.push(Ae,Ae+1,Ae+2,Ae+1,Ae+3,Ae+2)}}const ee=new we;ee.setAttribute("position",new qt(Et,3)),ee.setAttribute("uv",new qt(yt,2)),ee.setIndex(Ht),ee.computeVertexNormals(),i.add(new Tt(ee,l))}const C=.4;for(const St of[-1,1]){const yt=[],Ht=[],Qt=[],le=[];for(let Ae=0;Ae<=20;Ae++){const De=-2.25+2.6*Ae/20,ni=Qi(De),gi=Us(ni,C)-.01,kt=gi-.3;if(yt.push(De,C,St*kt,De,T,St*(kt+.02)),Qt.push(De,C+.012,St*kt,De,C+.012,St*gi),Ae<20){const At=Ae*2;St>0?Ht.push(At,At+2,At+1,At+1,At+2,At+3):Ht.push(At,At+1,At+2,At+1,At+3,At+2),le.push(At,At+2,At+1,At+1,At+2,At+3)}}const Se=new we;Se.setAttribute("position",new qt(yt,3)),Se.setIndex(Ht),Se.computeVertexNormals(),i.add(new Tt(Se,r));const Ve=new we;Ve.setAttribute("position",new qt(Qt,3)),Ve.setAttribute("uv",new qt(Qt.flatMap((Ae,De)=>De%3===0?[Ae/1.5,De/3%2]:[]),2)),Ve.setIndex(le),Ve.computeVertexNormals(),i.add(new Tt(Ve,new ts({map:a.map,roughness:.4,clearcoat:.7,side:Pe})))}{const Et=Us(Qi(-2.12),C)-.01,yt=new Tt(new Re(.28,C-T,2*Et),r);yt.position.set(-2.12,(C+T)/2,0),i.add(yt)}const z=.95;{const St=Us(Qi(z),.44)-.005,Et=new Tt(new Re(.24,.035,2*St),a);Et.position.set(z,.44,0),i.add(Et);const yt=new Tt(new Re(.85,.36-T,.07),a);yt.position.set(.35,(T+.36)/2,0),i.add(yt);const Ht=new Tt(new Re(.9,.02,.11),a);Ht.position.set(.35,.37,0),i.add(Ht);const Qt=new or([[0,0],[.68,0],[.62,-.85],[.35,-1],[.08,-.9]].map(Be=>new Nt(...Be))),le=new ac(Qt,{depth:.02,bevelEnabled:!1});le.translate(0,0,-.01);const ee=new Tt(le,new ts({color:16053231,roughness:.3,clearcoat:.8}));ee.position.set(.02,nh(Qi(.35))+.02,0),i.add(ee)}{const St=Qi(1.72),Et=10,yt=10,Ht=[],Qt=[];for(let Se=0;Se<=Et;Se++){const Ve=St+(1-St)*Se/Et,Ae=as(Ve),De=Qa(Ve);for(let ni=0;ni<=yt;ni++){const gi=(ni/yt*2-1)*De;Ht.push(e0(Ve,1),Ae+.006+.04*(1-(gi/De)**2),gi)}}for(let Se=0;Se<Et;Se++)for(let Ve=0;Ve<yt;Ve++){const Ae=Se*(yt+1)+Ve,De=Ae+yt+1;Qt.push(Ae,Ae+1,De,Ae+1,De+1,De)}const le=new we;le.setAttribute("position",new qt(Ht,3)),le.setIndex(Qt),le.computeVertexNormals(),i.add(new Tt(le,r));const ee=as(St),Be=Qa(St);for(const Se of[-1,1]){const Ve=new Tt(new Re(Math.hypot(.22,Be*.75),.07,.018),a);Ve.position.set(1.72+.11,ee+.07,Se*Be*.375),Ve.rotation.y=-Se*Math.atan2(.22,Be*.75),i.add(Ve)}}const L=[na(1,1)[0]-.02,as(1)+.05,0];i.add(v(new Tt(new Re(.08,.04,.05),u),...L));const P=St=>{const Et=Qi(z-.12);return[z-.12,as(Et)+.03,St*(Qa(Et)+.005)]},R=1.42,I=6.55,F=new Xe(.028,.045,I-T,12);F.translate(0,(I-T)/2+T,0);const V=new Tt(F,h);V.position.x=z,V.scale.z=.8,i.add(V);const j=[z,5.35,0],Q=3.55;for(const St of[-1,1]){const Et=[z-.1,Q,St*.42];b([z,Q,0],Et,.012,h),b(j,Et,.0035,u),b(Et,P(St),.0035,u),i.add(v(new Tt(new Re(.03,.08,.012),u),...P(St)))}b(L,[z,5,0],.0035,u),b([z+.04,.55,.02],[z+.04,I-.05,.02],.003,p);const rt=new pe;rt.position.set(z,I+.02,0),rt.add(v(new Tt(new Re(.32,.004,.004),f),.08,0,0));const dt=new Tt(new Re(.07,.05,.003),new $t({color:13643818,roughness:.6}));dt.position.set(.22,.02,0),rt.add(dt),i.add(rt);const xt=new pe;xt.position.set(z-.04,R,0),i.add(xt);const q=Qd.boom,U=new Xe(.032,.032,q,10);U.rotateZ(Math.PI/2),U.translate(-q/2,0,0);const O=new Tt(U,h);O.scale.z=.75,xt.add(O),xt.add(v(new Tt(new Re(.08,.06,.05),f),-.02,0,0));const W=new Ti(.028,8,6),B=new Tt(W,f);B.position.set(-q+.12,-.06,0),xt.add(B);const K=hl(new $t({map:ul({main:!0,number:"F 1953",numberV:.6}),roughness:.8,side:qi}),.45),et=hl(new $t({map:ul({main:!0,number:"F 1953",mirror:!0,numberV:.5}),roughness:.8,side:wn}),.45),N=q*.98,$=Tf([K,et],{nu:14,nv:26,luff:5.08,elev:0,chord:St=>N*(1-St)+.13*St+.46*Math.sin(Math.PI*Math.pow(St,.9))*(1-.55*St)});$.position.set(-.03,.05,0),xt.add($);const st=[L[0]-.06,L[1]+.04,0],it=[z+.03,4.95,0],ot=new pe;ot.position.set(...st);const at=Math.atan2(st[0]-it[0],it[1]-st[1]);ot.rotation.z=at,i.add(ot);const gt=Math.hypot(st[0]-it[0],it[1]-st[1])*.98,bt=hl(new $t({map:ul({main:!1,w:256}),roughness:.8,side:Pe}),.45),Lt=Tf([bt],{nu:10,nv:20,luff:gt,elev:at+8*bi,chord:St=>1.3*(1-St)+.04*St});ot.add(Lt);const Rt=[-2.18,C+.04,0];i.add(v(new Tt(W,f),...Rt)),b([-2.18,C+.02,-.5],[-2.18,C+.02,.5],.008,u);const G=[0,1].map(()=>{const St=new Tt(_,p);return i.add(St),St}),k=new Tt(_,f);i.add(k);const lt=new Tt(_,m);i.add(lt);const H=new Tt(_,m);i.add(H);const J=new pe,Z=na(0,1);J.position.set(Z[0]-.06,0,0),i.add(J);{const St=new or([[0,.62],[0,-.62],[-.05,-.74],[-.2,-.78],[-.31,-.66],[-.32,-.25],[-.2,.12],[-.14,.3],[-.12,.62]].map(Qt=>new Nt(...Qt))),Et=new ac(St,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:4});Et.translate(0,0,-.011);const yt=new ts({color:16053231,roughness:.3,clearcoat:.8});J.add(new Tt(Et,yt));const Ht=new Tt(new Re(.16,.34,.075),a);Ht.position.set(-.04,.5,0),J.add(Ht)}const ct=new Xe(.017,.026,1.12,8);ct.rotateZ(-Math.PI/2),ct.translate(.56,0,0);const ht=new Tt(ct,a);ht.position.set(-.02,.6,0),ht.rotation.z=.07,J.add(ht);const Mt=new Tt(_,f);i.add(Mt);const mt=new Tt(new Ti(.018,8,6),f);i.add(mt);const ft=eh(n,t,"caravelle"),pt=ft.state,Dt=new Y,zt=new Ee;let It=0;function Yt(St,Et,yt,Ht=0){e.visible=!0,ft.reset(St,Et,yt,Ht)}e.visible=!1;function nt(St,Et){It+=St,ft.update(St,Et);const yt=pt.heading*bi,Ht=pt.rudder*32*bi;e.position.set(pt.x,pt.y,pt.z),e.rotation.order="YXZ",e.rotation.set(0,Math.PI/2-yt,0),i.rotation.set(pt.heel,0,pt.pitch),xt.rotation.y=pt.side*pt.boomAngle*bi;const Qt=Math.max(7,pt.boomAngle*.78);Lt.rotation.y=pt.side*Qt*bi;const le=pt.luff,ee=Math.min(1,pt.aws/4)*(1-pt.luff),Be=5+12*pt.boomAngle/85;Cf($,pt.side,pt.luff>.9?.025:.1,Be,le,ee,It),Cf(Lt,pt.side,pt.luff>.9?.025:.11,Be*.8,le,ee,It+.3),J.rotation.y=Ht,rt.rotation.y=Math.PI-pt.awa*bi,i.updateMatrixWorld(!0),zt.copy(i.matrixWorld).invert();const Se=(te,Kt,oe,Ft)=>Dt.set(Kt,oe,Ft).applyMatrix4(te.matrixWorld).applyMatrix4(zt).toArray(),Ve=Se(xt,-q+.12,-.08,0);x(G[0],Ve,[Rt[0],Rt[1]+.02,-.015],.006),x(G[1],Ve,[Rt[0],Rt[1]+.02,.015],.006),x(k,Se(xt,-.62,-.03,0),[z+.02,.55,0],.007);const Ae=Lt.userData.geo.attributes.position.array,De=Lt.userData.nu,ni=Se(Lt,Ae[De*3],Ae[De*3+1],Ae[De*3+2]),gi=[.05,C+.03,pt.side*(Us(Qi(.05),C)-.08)];x(lt,ni,gi,.005);const kt=[.05,C+.03,-pt.side*(Us(Qi(.05),C)-.08)];x(H,ni,[kt[0]-.3,T+.02,kt[2]*.7],.005);const At=Se(ht,1.1,0,0),Ct=[-1.43+.094*pt.rudder,.866,-pt.side*.304];x(Mt,At,Ct,.007),mt.position.set(...Ct),pt.grip=Ct}const Ot=new Y;function jt(St,Et,yt){if(e.updateMatrixWorld(!0),yt){const Qt=(pt.heading+Et.heading)*bi;St.position.set(pt.x-Math.sin(Qt)*11,pt.y+3.4,pt.z+Math.cos(Qt)*11),St.rotation.set(0,0,0,"YXZ"),St.rotation.y=-Qt,St.rotation.x=(Et.pitch-9)*bi;return}const Ht=-pt.side;Ot.set(-1.5,1.12,Ht*.72),i.localToWorld(Ot),St.position.copy(Ot),St.rotation.set(0,0,0,"YXZ"),St.rotation.y=-(pt.heading+Et.heading)*bi,St.rotation.x=(Et.pitch+pt.pitch/bi*.6)*bi,St.rotation.z=-pt.heel*.8}return{group:e,deck:i,update:nt,eye:jt,launch:Yt,state:pt}}const _e=(n,t,e)=>new Y(n,t,e),os=fe.lerp,z3=[[[.62,1.95],[.95,2.38],[.68,2.55],[.42,2.3],[.5,1.9],[.42,1.2],[.28,.45],[.1,.08],[.3,-.04],[.5,.14],[.32,.26],[.55,.06],[.95,.04],[1.3,.42],[1.5,.95]],[[1.5,.95],[1.22,.86],[1.13,.42],[1.33,.02],[1.62,.2],[1.62,.72],[1.5,.95],[1.72,.9],[1.95,.86]],[[1.95,.86],[2.05,.98],[2.02,.5],[2.05,.12],[2.3,.02],[2.58,.35],[2.68,.98],[2.64,.45],[2.7,.1],[2.85,.02],[3.05,.25],[3.17,.98]],[[3.17,.98],[3.14,.45],[3.18,.1],[3.35,.02],[3.55,.25],[3.78,.98]],[[3.78,.98],[3.98,.55],[4.02,.2],[3.85,0],[3.62,.1],[3.8,.06],[4.05,.1],[4.25,.3],[4.55,.62],[4.52,.95],[4.28,.82],[4.22,.38],[4.4,.03],[4.72,.12],[4.9,.4]],[[4.9,.4],[4.98,1.7],[4.92,.7],[4.93,.15],[5.1,.01],[5.35,.25],[5.47,1.7],[5.42,.7],[5.43,.15],[5.6,.01],[5.85,.22]],[[5.85,.22],[6.15,.62],[6.1,.95],[5.86,.82],[5.8,.38],[6,.02],[6.35,.1],[6.6,.35]]],I3=[[[3.22,1.42],[3.27,1.47]],[[4.72,1.08],[5.12,1.13],[5.72,1.1]]];function U3(n,t=10){const e=[];for(let i=0;i<n.length-1;i++){const o=n[Math.max(0,i-1)],s=n[i],r=n[i+1],a=n[Math.min(n.length-1,i+2)];for(let c=0;c<t;c++){const l=c/t,h=l*l,f=h*l;e.push([0,1].map(u=>.5*(2*s[u]+(-o[u]+r[u])*l+(2*o[u]-5*s[u]+4*r[u]-a[u])*h+(-o[u]+3*s[u]-3*r[u]+a[u])*f)))}}return e.push(n[n.length-1]),e}function F3(){const n=document.createElement("canvas");n.width=1024,n.height=384;const t=n.getContext("2d"),e=125,i=40,o=345;t.strokeStyle="#fff",t.fillStyle="#fff",t.lineCap=t.lineJoin="round";for(const r of[0,1])for(const a of[...z3,...I3]){const c=U3(a,12);for(let l=1;l<c.length;l++){const[h,f]=c[l-1],[u,p]=c[l],m=Math.max(0,f-p)/Math.max(.001,Math.hypot(u-h,p-f));t.lineWidth=e*(.105+.04*m+.012*Math.sin(l*1.7+r))*(r?.8:1),t.globalAlpha=r?.6:1,t.beginPath(),t.moveTo(i+h*e+r*1.5,o-f*e),t.lineTo(i+u*e+r*1.5,o-p*e),t.stroke()}}const s=new uo(n);return s.colorSpace=en,s.anisotropy=8,s}function Vr(n,t=256,e=128){const i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);const o=new uo(i);return o.colorSpace=en,o.anisotropy=4,o}let Fs;function i0(){return Fs||(Fs=Vr((n,t,e)=>{n.fillStyle="#9ea2a4",n.fillRect(0,0,t,e);for(let i=0;i<e;i+=16)for(let o=i/16%2?8:0;o<t;o+=16)n.save(),n.translate(o+4,i+8),n.rotate(i/16%2?.7:-.7),n.fillStyle="#c9cdcf",n.fillRect(-5,-1.5,10,3),n.fillStyle="#6f7375",n.fillRect(-5,1.5,10,1),n.restore()},128,128),Fs.wrapS=Fs.wrapT=An,Fs)}function N3(n,t){const e=[[.5,0],[.495,.39],[.467,.714],[.405,.904],[.264,.991],[0,1],[-.285,.971],[-.443,.902],[-.498,.761],[-.5,.483],[-.5,0]],i=new di(e.map(([r,a])=>_e(r*n,0,a*t)));i.arcLengthDivisions=512;const o=i.getLength();return{point:(r,a,c=0)=>{const l=i.getPointAt(Math.min(1,Math.abs(r)));l.z*=Math.sign(r);const h=.051*Math.pow(Math.max(0,2*l.x/n),3)+.058*Math.pow(Math.max(0,-2*l.x/n),6);return _e(l.x*(1-2*c/n),a+h*Math.min(1,1.9*a),l.z*(1-c/t))},length:o}}function o0({L:n=2.46,B:t=.858,color:e=3164230,inner:i=2967876,name:o=!1,motor:s=!1,plank:r=!0,hump:a=!0}={}){const{point:c,length:l}=N3(n,t),h=$e(),f=[[.017,.215],[.029,.161],[.071,.127],[.138,.061],[.186,.027],[.218,.014],[.231,.009],[.238,-.005],[.259,-.004],[.265,.008],[.32,.014],[.392,.03],[.444,.052],[.481,.088],[.501,.13],[.505,.159],[.513,.172],[.537,.18],[.541,.193],[.529,.21],[.48,.21],[.393,.204],[.193,.233],[.127,.254],[.098,.293]],u=(M,_,S,w,A)=>{const E=h.grid((b,T)=>{const C=os(M,_,T),z=Math.min(_-1,Math.floor(C)),[D,L]=f[z],[P,R]=f[z+1];return c(b*2-1,os(D,P,C-z),os(L,R,C-z))},160,_-M,[A?-1:1,0,0],S,w),x=E.attributes.color;for(let b=0;b<x.count;b++){const T=E.attributes.position.getY(b),C=.39+.61*fe.smoothstep(T,.07,.5);x.setXYZ(b,x.getX(b)*C,x.getY(b)*C,x.getZ(b)*C)}};u(0,6,e,"trim",!1),u(6,19,e,"body",!1),u(19,24,i,"body",!0);for(const[M,_]of[[.017,.215],[.098,.293]])h.grid((S,w)=>{const A=c(S*2-1,M,_);return _e(A.x*w,A.y,A.z*w)},128,4,[0,M>.05?1:-1,0],M>.05?i:e,"trim");for(const M of[-1,1])for(let _=0;_<6;_++)h.box([-.037,.104,M*(.211+_*.044)],[1.624-_*.068,.018,.021],i,"body",.008);h.box([-n*.421,.236,0],[.233,.331,t*1.35],i,"body",.084),a&&(h.box([.084,.224,0],[1.421,.28,.369],i,"body",.099),h.box([.074,.12,0],[1.471,.069,.439],e,"body",.031),h.box([.175,.371,0],[1.185,.043,.337],i,"body",.021));for(const M of[-1,1]){h.box([-n*.46,.509,M*.389],[.185,.177,.289],e,"body",.049);const _=-n*.456;h.cylinder([_,.595,M*.379],[_,.607,M*.379],.039,9673621,"chrome"),h.cylinder([_,.607,M*.379],[_,.609,M*.379],.027,1448735,"rubber")}const p=[-.797,-.578,-.36,-.247,-.14,.074,.226,.36,.578,.797],m=(M,_=0)=>c(M,.489+_,.074+_*.93),v=[];for(let M=0;M<p.length;M++){const _=p[M],S=p[M+1],w=m(_);if(h.add(new Ti(1,14,9).scale(.041,.045,.041),e,"body",w.toArray()),h.cylinder(c(_,.49,.032),c(_,.49,.026),.019,2438452,"trim",14),S!=null)for(let A=0;A<12;A++){const E=A/12,x=(Math.abs(_)<.15&&Math.abs(S)<.15?.009:.026)*Math.sin(E*Math.PI),b=m(os(_,S,E),-x);b.x*=1.011,b.z*=1.016,v.push(b)}}v.push(m(p.at(-1))),h.line(v,.0086,15131092,"rubber",7);for(const M of[-.346,.346]){const _=c(M,.524,.105);h.cylinder(_,_.clone().add(_e(0,.026,0)),.037,11974831,"chrome",18),h.cylinder(_.clone().add(_e(0,.026,0)),_.clone().add(_e(0,.028,0)),.021,1647401,"rubber")}const d=c(.071,.207,-.006);h.add(new Oo(.034,.009,9,24),11383989,"chrome",d.toArray(),[0,-.31,0]);const g=h.finish("canot");if(o){const M=new $t({map:F3(),alphaTest:.42,side:Pe,roughness:.49,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),_=Uo((S,w)=>{const A=.249+w*.191,E=w<.08?8:w<.36?9:w<.71?10:w<.947?11:12,[x,b]=f[E],[T,C]=f[E+1];return c((.5-S)*.713/l-.066,A,os(b,C,(A-x)/(T-x))-.004)},52,19,[.5,.5,_e(1,0,0)],!0);g.add(new Tt(_,M)),g.userData.towing=d}if(r){const M=Vr((E,x,b)=>{const T=Ri(566);E.fillStyle="#b79877",E.fillRect(0,0,x,b);for(let C=0;C<800;C++){E.strokeStyle=T()<.5?"rgba(75,49,26,.17)":"rgba(224,190,141,.28)",E.lineWidth=.2+T()*1.14;const z=T()*x,D=T()*b;E.beginPath(),E.moveTo(z,D),E.lineTo(z+T()*x*.22,D+T()*4-2),E.stroke()}},512,88),_=new $t({map:M,roughness:.71}),S=new Tt(new li(1.19,.041,.176,2,.009),_);S.rotation.y=1.584,S.position.set(-n*.287,.414,0),g.add(S);const w=new Tt(new li(.024,.121,.343,2,.008),new $t({color:11646388,map:i0(),roughness:.48,metalness:.36}));w.position.set(-n*.5+.207,.471,0),g.add(w);const A=$e();for(const E of[-1,1]){A.box([-n*.287,.364,E*.49],[.147,.071,.213],8608572,"trim",.011);for(const x of[-.054,.054]){const b=-n*.287+x;A.cylinder([b,.433,E*.514],[b,.437,E*.514],.008,8420722,"chrome")}}g.add(A.finish("banc"))}const y=.511;if(s){const M=new pe,_=new Tt(new li(.42,.36,.3,4,.08),new $t({color:15000800,roughness:.35}));_.position.set(-.12,.32,0);const S=new Tt(new li(.43,.1,.31,3,.03),new $t({color:1908514,roughness:.5}));S.position.set(-.12,.15,0);const w=new Tt(new li(.12,.75,.08,2,.03),new $t({color:2763823,roughness:.5}));w.position.set(-.08,-.28,0);const A=new Tt(new Re(.1,.14,.14),new $t({color:2763823,roughness:.5}));A.position.set(.02,.05,0);const E=new Tt(new Xe(.022,.022,.5,8),new $t({color:1908514,roughness:.6}));E.rotation.z=Math.PI/2-.25,E.position.set(.22,.3,0),M.add(_,S,w,A,E),M.position.set(-n/2-.05,y-.05,0),g.add(M)}return g.userData.size={halfL:n/2,halfW:t+.06},g}function tc({hull:n=15921644,hood:t=13115436,number:e=null,flag:i=!1,detail:o=!0,pilot:s=!1}={}){const r=$e(),a=1.41,c=.789,l=10266537,h=2567473,f=new Vt(n).multiplyScalar(.82),u=new Vt(n).multiplyScalar(.43),p=(w,A)=>Math.sign(w)*Math.pow(Math.abs(w),A),m=w=>Math.sqrt(Math.max(0,1-Math.abs(2*w-1)**8));for(const w of[-1,1]){const A=(E,x)=>{const b=2*E-1,T=x*2*Math.PI,C=m(E),z=.218*Math.max(0,b)**3+.06*Math.max(0,-b)**4,D=.262+.62*z;return _e(b*a,D+(.242-z*.38)*C*p(Math.sin(T),.634),w*(.488-.057*b*b+.302*C*p(Math.cos(T),.612)))};r.grid(A,o?56:33,o?32:20,[0,-1,0],f,"body")}r.box([-.013,.411,0],[2.655,.208,1.502],n,"body",.098),r.box([-.012,.512,0],[2.734,.079,1.598],n,"body",.039);for(const w of[-1,1]){const A=[[-1.33,.516,w*.616],[-1.272,.511,w*.742],[-1.17,.503,w*.794],[.724,.503,w*.793],[1.191,.507,w*.791],[1.346,.536,w*.679],[1.397,.544,w*.584]];if(r.line(A,.0168,h,"rubber",6),r.line(A.map(([E,x,b])=>[E,x+.018,b]),.0095,l,"chrome",5),r.box([.118,.608,w*.729],[2.361,.201,.151],n,"body",.063),r.box([.989,.664,w*.692],[.511,.211,.144],n,"body",.068),r.box([-.598,.697,w*.705],[.597,.35,.167],n,"body",.08,[0,0,-.268]),r.box([-.181,.543,w*.335],[.56,.116,.557],n,"body",.049),r.box([-.437,.727,w*.338],[.124,.446,.559],n,"body",.061,[0,0,.207]),r.box([.443,.561,w*.345],[.799,.023,.54],u,"trim",.011),r.box([.453,.581,w*.345],[.704,.018,.446],f,"rubber"),r.line([[-.894,.826,w*.716],[-.81,.928,w*.723],[-.472,.925,w*.727],[-.349,.777,w*.723]],.015,l,"chrome",7),o){for(let x=0;x<9;x++)r.box([.207+x*.061,.593,w*.345],[.018,.012,.379],n,"trim");for(const x of[-.333,.307,.929])r.cylinder([x,.581,w*.796],[x,.581,w*.805],.009,l,"chrome");if(s&&w===-1)continue;const E=w*.071;for(const x of[.203,.472]){const b=x<.4?-1:1;r.cylinder([.475,.762,w*x],[.475+b*E,.762-.068*b,w*x],.014,l,"chrome"),r.box([.475+b*E,.762-.068*b,w*x],[.092,.047,.124],h,"rubber",.014,[0,0,.17*b])}}}if(r.box([-.998,.611,0],[.73,.178,1.478],n,"body",.088),r.box([.289,.626,0],[1.708,.247,.165],n,"body",.078),r.cylinder([.475,.762,-.608],[.475,.762,.608],.019,l,"chrome"),r.box([.511,.726,0],[.504,.295,.144],n,"body",.071),r.line([[.862,.61,.039],[.873,.806,.019],[.839,.891,.012],[.671,.92,.008]],.025,14916641,"body",9),r.cylinder([.626,.93,.003],[.771,.908,.011],.036,14983719,"trim",14),r.box([1.116,.629,0],[.556,.191,1.473],n,"body",.095),r.box([1.313,.724,0],[.166,.077,1.269],n,"body",.038),r.line([[1.217,.735,-.654],[1.339,.761,-.598],[1.352,.764,-.348],[1.352,.767,.347],[1.339,.761,.598],[1.217,.735,.654]],.023,n,"body",8),o){for(const w of[-.333,.333])r.grid((A,E)=>{const x=A*Math.PI*2,b=.044+.132*E;return _e(1.122+b*Math.sin(x)*.95,.725+.042*Math.sin(Math.PI*E),w+b*Math.cos(x))},32,9,[0,1,0],n,"body"),r.cylinder([1.122,.721,w],[1.122,.729,w],.05,h,"trim",20),r.add(new Oo(.041,.007,7,21),l,"chrome",[1.122,.737,w],[Math.PI/2,0,0]),r.cylinder([1.122,.731,w-.024],[1.122,.746,w+.026],.012,l,"chrome");r.line([[.46,.658,-.709],[.707,.714,-.66],[.877,.764,-.593],[1.074,.744,-.594],[1.306,.791,-.54],[1.402,.718,-.564],[1.433,.317,-.59]],.013,12038039,"trim",7),r.box([1.291,.771,-.557],[.116,.022,.054],l,"chrome",.01),r.cylinder([1.29,.784,-.612],[1.289,.785,-.466],.012,l,"chrome")}const v=-.911,d=.652,g=.367,y=1.361,M=(w,A,E=0)=>_e(v+(g+E)*Math.sin(w),d+(g+E)*Math.cos(w),A);function _(w,A,E,x,b,T){r.grid((C,z)=>M(os(w,A,C),os(E,x,z),b),25,2,[0,1,0],T,"body")}_(-1.571,1.571,-y/2,y/2,0,t);for(const w of[-1,1])r.grid((A,E)=>{const x=M(Math.PI*(A-.5),w*y/2);return _e(v+E*(x.x-v),d+(x.y-d)*E,x.z)},24,3,[0,0,w],t,"body"),_(-1.571,1.571,w*(y/2-.078),w*(y/2-.058),.0015,new Vt(t).multiplyScalar(.74)),r.box([v,.624,w*.665],[.903,.062,.083],t,"body",.03);r.cylinder([v+.291,d+.29,-.665],[v+.291,d+.29,.665],.016,l,"chrome");const S=r.finish("pédalo");if(e!=null){const w=Vr((E,x,b)=>{E.fillStyle="#eeeae5",E.fillRect(0,0,x,b),E.fillStyle="#151a23",E.textAlign="center",E.textBaseline="middle",E.font="900 157px Arial",E.fillText(String(e),x/2,b*.536)},192,192),A=Uo((E,x)=>M(.98-x*1.11,(E-.5)*.367,.004),4,16,[.5,.5,_e(0,1,0)],!0);S.add(new Tt(A,new $t({map:w,side:Pe,roughness:.43})))}if(i){const w=new pe;w.add(new Tt(hn(_e(0,0,0),_e(0,1.416,0),.011),new $t({color:l,roughness:.28,metalness:.61})));const A=Uo((T,C)=>_e(-T*(.189-.126*C),.651+.762*C,(-.273+.206*C)*T+(.029+.033*T)*Math.sin(7*T+C*2)*T),18,14,null,!0),E=Vr((T,C,z)=>{T.fillStyle="#f6f1e7",T.fillRect(0,0,C,z),T.fillStyle="#b4222c",T.beginPath(),T.moveTo(C,.34*z),T.lineTo(0,.63*z),T.lineTo(C,.72*z),T.fill()},128,256);w.add(new Tt(A,new $t({map:E,side:Pe,roughness:.92}))),w.position.set(1.165,.679,.651),w.rotation.x=-.217,w.rotation.z=.014,S.add(w);const x=Vr((T,C,z)=>{T.font="bold italic 56px Arial",T.fillStyle="#253851",T.textAlign="center",T.fillText("BLUMARINE",C/2,z*.8,C*.96)},384,78),b=new Tt(new ei(.384,.086),new $t({map:x,alphaTest:.3,roughness:.56}));b.position.set(.991,.656,.811),S.add(b)}if(s){const w=[];for(const A of[-.204,-.472]){const E=$e();E.cylinder([0,0,0],[.097,0,0],.014,l,"chrome");const x=E.finish("Manivelle");x.position.set(.475,.762,A);const b=new Tt(new li(.092,.044,.124,2,.014),new $t({color:h}));b.position.x=.097,x.add(b),S.add(x),w.push([x,b])}S.userData.spin=A=>w.forEach(([E,x],b)=>{E.rotation.z=A+(1-b)*Math.PI,x.rotation.z=-E.rotation.z})}return S.userData.size={halfL:a,halfW:c},S}function s0({trolley:n=!1,hull:t=15987695}={}){const e=new pe,i=2.31,o=m=>.5+.065*Math.sin(Math.PI*m)-.2*m*m,s=m=>.05*(2*m-1)**2+.1*m**3,r=m=>.36+.06*m,a=(m,v)=>{const d=Math.abs(v),g=o(m),y=g-.1;if(d<.55)return _e((m-.5)*i,s(m),y*v/.55);const M=(d-.55)/.45;return _e((m-.5)*i,s(m)+(r(m)-s(m))*M,Math.sign(v)*(y+(g-y)*M))},c=Uo((m,v)=>a(m,v*2-1),20,22,[.5,0,_e(0,-1,0)]);e.add(new Tt(c,new $t({color:t,roughness:.35,side:qi})),new Tt(c,new $t({color:14211540,roughness:.5,side:wn})));for(const m of[0,1]){const v=[];for(let M=0;M<=22;M++)v.push(a(m,M/11-1));const d=_e((m-.5)*i,(s(m)+r(m))/2,0),g=[];for(let M=0;M<22;M++)g.push(...d.toArray(),...v[M].toArray(),...v[M+1].toArray());const y=new we;y.setAttribute("position",new qt(g,3)),y.computeVertexNormals(),e.add(new Tt(y,new $t({color:t,roughness:.35,side:Pe})))}const l=new $t({color:9277588,roughness:.5}),h=[];for(let m=0;m<=20;m++)h.push(a(m/20,1));for(let m=20;m>=0;m--)h.push(a(m/20,-1));e.add(new Tt(th(h,.018,6,!0,2),l));const f=new Tt(new Re(.2,.03,2*o(.62)-.02),new $t({color:15263971,roughness:.4}));f.position.set((.62-.5)*i,r(.62)-.03,0);const u=new Tt(new Re(.4,.25,.08),new $t({color:15263971,roughness:.4}));u.position.set((.5-.5)*i,s(.5)+.13,0),e.add(f,u);const p=new $t({color:3956620,roughness:.8});for(const m of[-.33,.33]){const v=new Tt(new li(.7,.2,.18,3,.07),p);v.position.set(-.05,s(.45)+.14,m),e.add(v)}if(n){const m=new $t({color:12172736,roughness:.35,metalness:.7}),v=new $t({color:1776670,roughness:.85}),d=new pe;for(const g of[-.3,.3])d.add(new Tt(hn(_e(-.9,.32,g),_e(.75,.32,g),.02),m));d.add(new Tt(hn(_e(-.1,.2,-.62),_e(-.1,.2,.62),.018),m));for(const g of[-.3,.3])d.add(new Tt(hn(_e(-.1,.2,g),_e(-.1,.32,g),.018),m));d.add(new Tt(hn(_e(.75,.32,0),_e(1.55,.62,0),.02),m));for(const g of[-.66,.66]){const y=new Tt(new Xe(.2,.2,.1,20),v);y.rotation.x=Math.PI/2,y.position.set(-.1,.2,g),d.add(y)}d.position.y=-.34,e.add(d),e.userData.lift=.34}return e.userData.size={halfL:i/2,halfW:.57},e}function r0(n=!1){const t=new pe,e=5,i=2.3,o=new $t({color:16053489,roughness:.28}),s=b=>.21*Math.pow(Math.sin(Math.PI*(.06+.94*b)),.5)*(1-.35*b*b),r=b=>.5+.08*b+.22*Math.pow(b,4),a=b=>.02+.2*Math.pow(Math.max(0,2*b-1.1),2)+.1*Math.pow(Math.max(0,.35-b)/.35,2),c=2.4,l=(b,T)=>Math.sign(b)*Math.pow(Math.abs(b),T),h=Uo((b,T)=>{const C=.01+.98*b,z=T*Math.PI*2,D=a(C),L=r(C),P=Math.max(.008,s(C));return _e((C-.5)*e,(D+L)/2+(L-D)/2*l(Math.sin(z),2/c),P*l(Math.cos(z),2/c))},44,24,[.5,.25,_e(0,1,0)]),f=[],u=new $t({color:12962252,roughness:.3,metalness:.75});for(const b of[-i/2,i/2]){const T=new Tt(h,o);T.position.z=b,t.add(T);const C=[];for(let R=0;R<=30;R++){const I=.02+.96*R/30;C.push(_e((I-.5)*e,r(I)-.06,b+Math.sign(b)*(s(I)+.003)))}t.add(new Tt(th(C,.012,4,!1,2),new $t({color:2906784,roughness:.4})));const z=new $t({color:2303530,roughness:.45}),D=new pe;D.position.set(-e/2-.07,r(0)-.02,b);const L=new Tt(new Re(.1,.32,.07),z);L.position.y=-.08,D.add(L);const P=new Tt(new li(.26,.8,.025,2,.01).translate(0,-.42,0),z);P.rotation.z=n?-.06:-1.25,D.add(P),D.name="safran",t.add(D);for(const R of[.12,.42]){const I=new Tt(new Re(.09,.035,.05),u);I.position.set(-e/2-.02,R,b),t.add(I)}f.push(_e(-e/2-.07,r(0)+.1,b))}{const b=new $t({color:12962252,roughness:.3,metalness:.75}),T=f.map(C=>_e(C.x+.6,C.y+.02,C.z*.92));f.forEach((C,z)=>t.add(new Tt(hn(C,T[z],.016,6),b))),t.add(new Tt(hn(T[0],T[1],.014,6),b))}const p=new $t({color:12962252,roughness:.3,metalness:.75}),m=.9,v=-1.55;for(const b of[m,v])t.add(new Tt(hn(_e(b,r(.5+b/e)+.02,-i/2),_e(b,r(.5+b/e)+.02,i/2),.05,12),p));const d=new Tt(new ei(m-v,i-.3),new $t({color:2500909,roughness:.85,side:Pe}));d.rotation.x=-Math.PI/2,d.position.set((m+v)/2,r(.45)-.01,0),t.add(d);const g=_e(m,r(.68)+.05,0),y=8,_=_e(m-y*.07,g.y+y,0);t.add(new Tt(hn(g,_,.045,10),p));const S=new $t({color:9343637,roughness:.4,metalness:.8}),w=_.clone().lerp(g,.12),A=_e(e/2-.3,r(.95)+.3,0);t.add(new Tt(hn(w,A,.004,4),S));for(const b of[-i/2,i/2])t.add(new Tt(hn(A,_e(e/2-.15,r(.97),b),.004,4),S)),t.add(new Tt(hn(w,_e(.15,r(.53)+.02,b),.004,4),S));const E=_e(m-.1,g.y+.7,0),x=_e(m-2.6,g.y+.55,.4);return n||t.add(new Tt(hn(E,x,.035,8),p)),t.userData.size={halfL:e/2,halfW:i/2+.2},t}const Bi=9740705,Bn=1581098,Ks=2237993,bu=15723744,k3=13023899,zn=Math.PI,So=zn*2,_n=Math.sin,ci=Math.cos,O3=(n,t)=>Math.sign(n)*Math.pow(Math.abs(n),t),B3=(n,t,e,i)=>[t,e+n*_n(i),n*ci(i)];function V3(){const n=$e(),t=1.41,e=.847;function i(v,d,g=0){const y=2*v-1,M=Math.abs(y),_=Math.min(1,M/.289)*zn/2,S=Math.max(0,(M-.289)/.711),w=t+e*ci(_)-S*3.764,A=Math.sign(y)*e*_n(_),E=Math.max(0,(S-.883)/.117),x=(.264+.013*ci(M*zn))*(1-.89*E**1.45)+g,b=.171+.241*(1-Math.min(1,M/.63))**2+.064*E;return ae(w+x*ci(d)*ci(_),b+x*_n(d),A+x*ci(d)*_n(_)*Math.sign(y))}n.grid((v,d)=>i(v,d*So),132,33,[0,-1,0],13224383,"rubber");for(const[v,d,g]of[[.06,.143,Bn],[.258,.035,5857384],[-.149,.028,9185313],[1.17,.029,9671303]])n.grid((y,M)=>i(y,v+(M-.5)*2*d,.0046),108,4,[1,0,0],g,"rubber");for(const v of[-1,1]){for(const g of[.125,.316,.48,.705,.865]){const y=.5+v*g*.5;n.grid((_,S)=>i(y+.0032*(_-.5),S*So,.002),2,21,[0,1,0],10987935,"rubber");const M=i(y+.016,1.81);n.cylinder(M,M.clone().add(ae(0,.026,0)),.033,Ks,"rubber",18)}const d=[];for(let g=0;g<=7;g++){const y=.5+v*(.063+.117*g)/2,M=i(y,.989,.005),_=zn*.5*(1-Math.min(1,Math.abs(2*y-1)/.289))*v;if(n.box(M.toArray(),[.129,.052,.096],Ks,"rubber",.022,[-v*.52,_,0]),d.push([M.x,M.y+.038,M.z]),g!==7){const S=i(y+v*.02925,.847,.069);d.push([S.x,S.y-.069,S.z])}}n.line(d,.012,Bn,"rubber",7);for(const g of[-1.368,-.548,.633,1.224])n.box([g,.427,v*.838],[.335,.019,.113],Ks,"rubber",.009),n.line([[g-.121,.427,v*.84],[g-.098,.471,v*.842],[g+.094,.47,v*.842],[g+.124,.427,v*.84]],.018,Bn,"rubber",8)}n.grid((v,d)=>{const g=-1.928+4.177*v,y=2*d-1,M=Math.sqrt(1-v**6);return ae(g,-.25+.51*v**5+.36*Math.abs(y)**1.39*M,.896*M*y)},46,28,[0,-1,0],14540250,"body"),n.box([-.105,.083,0],[3.673,.132,1.34],12895932,"body",.041),n.box([-1.89,.054,0],[.091,.649,1.443],bu,"body",.04);for(let v=-6;v<=6;v++)n.box([-.072,.149,v*.089],[3.564,.011,.078],k3,"rubber",.005);for(const v of[-1.247,1.321]){n.box([v,.253,0],[.694,.304,1.168],bu,"body",.068),n.box([v,.449,0],[.832,.156,1.202],9868426,"trim",.073);for(let d=-2;d<=2;d++)n.box([v,.527,.203*d],[.572,.004,.006],6842469,"rubber")}n.box([-1.611,.604,0],[.135,.425,1.204],10065804,"trim",.064,[0,0,.229]),n.line([[-1.71,.221,-.626],[-1.69,.795,-.616],[-1.68,.884,-.47],[-1.68,.884,.47],[-1.69,.795,.616],[-1.71,.221,.626]],.024,Bi,"chrome",8),n.box([.269,.52,0],[.648,.799,.823],16053224,"body",.089),n.box([.072,.928,0],[.314,.117,.711],3423036,"trim",.034,[0,0,.34]),n.line([[.38,.817,-.405],[.154,1.326,-.354],[.132,1.371,-.239],[.132,1.371,.239],[.154,1.326,.354],[.38,.817,.405]],.016,Bi,"chrome",9);const o=new Tt(Uo((v,d)=>ae(.393-.25*d+.071*_n(zn*v),.88+.46*d,(v-.5)*(.827-.142*d)),26,8,[.5,.5,ae(1,0,0)]),new $t({color:10405325,transparent:!0,opacity:.23,depthWrite:!1,side:Pe,roughness:.18}));for(const[v,d]of[[-.225,.057],[-.107,.046],[.007,.043]]){const g=[-.015,.976,v];n.cylinder(g,[-.095,1.023,v],d,Bi,"chrome",20),n.cylinder([-.094,1.023,v],[-.099,1.026,v],d*.874,Bn,"lens",20),n.cylinder([-.101,1.028,v],[-.104,1.038,v+d*.56],.0025,15881777,"trim",6)}const s=$e();s.add(new Oo(.164,.019,10,40),Bn,"rubber",[0,0,0],[0,zn/2,0]);for(let v=0;v<3;v++)s.cylinder([0,0,0],B3(.16,0,0,.2+So*v/3),.011,Bi,"chrome",10);s.cylinder([-.036,0,0],[.052,0,0],.047,Bn,"trim"),n.cylinder([-.059,.874,-.108],[-.234,.916,-.108],.038,Bi,"chrome");const r=s.finish("volant");r.position.set(-.247,.922,-.108),r.rotation.z=-.249,n.box([-.071,.831,.327],[.216,.179,.137],Bn,"trim",.041);const a=$e();a.cylinder([0,0,0],[-.051,.216,0],.014,Bi,"chrome"),a.box([-.051,.217,0],[.079,.054,.084],12859684,"trim",.026);const c=a.finish("Gaz");c.position.set(-.101,.854,.327);for(let v=0;v<4;v++)n.box([-.061,.857,.024+v*.054],[.023,.043,.039],v===2?11551791:Bn,"rubber");const l=$e();l.box([-.231,.488,0],[.592,.586,.466],2238771,"body",.145),l.box([-.233,.376,0],[.601,.032,.47],10106663,"body",.014),l.box([-.19,-.026,0],[.218,.624,.153],3553596,"body",.063),l.box([-.22,-.23,0],[.411,.033,.29],2632750,"body",.008),l.cylinder([-.056,-.306,0],[-.492,-.306,0],.074,Bn,"body",14);for(const v of[-1,1]){for(let d=0;d<5;d++)l.box([-.387,.46+d*.033,.234*v],[.102,.015,.013],1119508,"rubber");l.box([-.191,.583,.235*v],[.201,.035,.009],12832718,"trim"),n.line([[-1.695,.207,.421*v],[-1.805,.447,.295*v],[-2.08,.363,.149*v]],.016,Bn,"rubber",8)}const h=l.finish("hors-bord");h.position.set(-1.921,0,0);const f=$e();for(let v=0;v<3;v++){const d=So*v/3;f.box([0,.076*ci(d),.076*_n(d)],[.016,.138,.08],Bi,"chrome",.007,[d,.43,0])}const u=f.finish("hélice");u.position.set(-.438,-.306,0),h.add(u);const p=n.finish("semi-rigide");p.add(o,r,h,c);function m(v,d){r.rotation.x=v.rudder*.84,c.rotation.z=-v.throttle*.21,h.rotation.y=-v.rudder*.52,u.rotation.x=(u.rotation.x-d*(2+v.u*4))%So}return{group:p,pose:m}}function H3(){const n=$e(),t=2.037,e=u=>.319*Math.pow(Math.max(2e-5,1-Math.abs(u)**1.71),.841),i=u=>.203-.066*u*u+.169*Math.abs(u)**5,o=(u,p)=>{const m=e(u),v=_n(p),d=m*O3(ci(p),.83);return ae(u*t,i(u)-(.11+.07*Math.abs(u))*(1-v)+.077*u**6,d)};n.grid((u,p)=>o(2*u-1,zn+zn*p),68,21,[0,-1,0],15724257,"body");for(const u of[-1,1]){n.grid((m,v)=>{const d=2*m-1,g=Math.max(0,1-((d+.063)/.258)**2),y=o(d,zn*.5*v),M=1-.81*Math.sqrt(g),_=o(d,Math.asin(Math.sin(v*zn*.5*Math.max(.123,M))));return ae(y.x,_.y,u*_.z)},108,14,[0,1,0],15500826,"body"),n.line(Array.from({length:34},(m,v)=>{const d=o(v/16.5-1,0);return d.z*=u,d}),.009,Ks,"rubber",6);const p=[];for(let m=0;m<16;m++){const v=-.933+m*.124,d=o(v,.86);d.z*=u,p.push(d),m%2===0&&n.box(d.toArray(),[.055,.019,.057],Ks,"rubber",.008)}n.line(p,.0045,bu,"rubber")}const s=Array.from({length:68},(u,p)=>ae(-.129+.542*ci(So*p/68),.236+.019*ci(So*p/68),.233*_n(So*p/68)));n.line(s,.018,Bn,"rubber",8,!0),n.add(new Xe(1,1,.21,48).scale(.54,1,.234),Bn,"rubber",[-.129,.126,0]),n.box([-.439,.294,0],[.114,.204,.419],3751485,"trim",.042,[0,0,.39]);for(const u of[1.01,-1.21]){n.cylinder([u,.162,0],[u,.211,0],.119,Bn,"rubber",32),n.cylinder([u,.211,0],[u,.218,0],.092,3422780,"trim",32);for(let p=-1;p<2;p++){const m=u+.165*p,v=e(m/t)*.81;n.line([[m,.15,-v],[m+.058,.213,0],[m+.104,.157,v]],.004,Bn,"rubber")}}const r=$e();r.cylinder([0,0,-.933],[0,0,.933],.015,2434856,"trim",14);for(const u of[-1,1])r.cylinder([0,0,u*.627],[0,0,u*.641],.033,Ks,"rubber",16),r.grid((p,m)=>{const v=(m-.5)*(.036+.154*Math.pow(Math.max(0,_n(p*zn)),.54));return ae(.033*_n(zn*p)*_n(zn*m)+.067*v*u,v+.038*p,u*(.698+.462*p))},26,12,[1,0,0],15253841,"body"),r.cylinder([0,0,u*.367],[0,0,u*.507],.017,4540743,"rubber");const a=r.finish("pagaie");a.position.set(.17,.273,0);const c=n.finish("kayak");c.add(a);const l=ae(),h=[ae(),ae()];function f(u){const p=u.phase,m=u.stroke,v=_n(p),d=ci(p);a.position.set(.164+.168*m*d*v,.278+m*(.254-.069*v*v),.154*m*v),a.rotation.set(m*.627*v,m*.59*d,.246*v*m,"YXZ");for(let g=0;g<2;g++)h[g].set(0,0,g===0?-.406:.406).applyQuaternion(a.quaternion).add(a.position);u.paddleGrips=h,u.paddleRotation=a.quaternion,u.bladeSide=v<0?-1:1,l.set(.011,.033,1.139*u.bladeSide).applyQuaternion(a.quaternion).add(a.position),u.bladeX=l.x,u.bladeZ=l.z,u.bladeWet=m*fe.smoothstep(-l.y+.052,-.026,.146)}return{group:c,pose:f}}function Rf(n,t,e,i,o,s,r=0){const a=n==="dart",c=n==="foc",l=document.createElement("canvas");l.width=512,l.height=1024;const h=l.getContext("2d");if(h.fillStyle=a?"#eeeade":"#f1f0e2",h.fillRect(0,0,512,1024),a)for(const[_,S,w]of[[56,111,"#24577b"],[172,53,"#2191a7"],[244,18,"#d69128"],[758,108,"#126580"],[872,71,"#16405a"]])h.fillStyle=w,h.fillRect(0,_,512,S);h.lineWidth=2,h.strokeStyle="rgba(68,56,48,.25)";for(let _=0;_<10;_++){const S=114*_;h.beginPath(),h.moveTo(0,S),h.quadraticCurveTo(245,S+19,512,S-28),h.stroke(),a&&_%2===1&&(h.fillStyle="rgba(255,255,255,.44)",h.fillRect(0,S-3,512,8))}h.strokeStyle="#b8b2a1",h.lineWidth=8,h.strokeRect(0,0,512,1024);for(const _ of[0,512])h.fillStyle="rgba(100,91,67,.25)",h.beginPath(),h.moveTo(_,1024),h.lineTo(_,932),h.lineTo(_===0?135:401,1024),h.fill();c||(h.fillStyle="#213950",h.textAlign="center",h.font="600 64px Helvetica, sans-serif",h.fillText(a?"DART 16":"FRA",236,382),h.font="500 93px Helvetica, sans-serif",h.fillText(a?"276":"148",233,502));const f=new uo(l);f.colorSpace=en,f.anisotropy=4;const u=17,p=26,m=Uo((_,S)=>ae(-_,S,0),u,p,null,!0),v=new $t({map:f,side:Pe,roughness:.88,emissive:1382163}),d=new Tt(m,v);d.position.copy(t),d.name=c?"foc":"grand-voile",m.boundingSphere=new mi(ae(0,o*.5,0),Math.max(e,o));const g=m.attributes.position;g.setUsage(Fi);function y(_,S){const w=_.boomAngle*Oe*(c?.715:1),A=.036+.12*w,E=Math.min(1,_.aws*.38)*(1-_.luff);for(let x=0;x<=p;x++){const b=x/p,T=M(b),C=(w+A*b*b)*_.side;for(let z=0;z<=u;z++){const D=z/u,L=D*T,P=(.015+.108*E)*_n(zn*D**.86)*(.67+.33*_n(b*zn)),R=_.luff*.065*D*D*_n(17*b-12*S+3*D);g.setXYZ(z+x*(u+1),i*b-L*ci(C),o*b+D*(s*(1-b)+r*b),L*_n(C)+_.side*T*P+R)}}g.needsUpdate=!0,m.computeVertexNormals()}function M(_){return e*(1-_)+(.027+(a?.16:c?0:1.291))*_+.126*_n(zn*_)}return{mesh:d,pose:y}}function G3(n){const t=n==="dart",e=t?r0(!0):s0(),i=t?ae(.855,1.19,0):ae(.742,.813,0),o=t?ae(.34,8.637,0):ae(.742,2.77,0),s=t?2.846:1.702,r=Rf(n,i,s,o.x-i.x,o.y-i.y,t?-.146:.076,t?0:.594);e.add(r.mesh);const a=t?Rf("foc",ae(2.2,1.02,0),1.743,-1.793,6.652,.303):null;a&&e.add(a.mesh);const c=$e(),l=[];if(!t){c.cylinder([.742,.028,0],o,.026,Bi,"chrome",10),c.box([0,-.153,0],[.243,.74,.024],14336925,"trim",.011);const S=$e();S.box([0,-.295,0],[.223,.754,.045],13019766,"trim",.022),S.cylinder([0,.021,0],[.913,.155,0],.024,7617563,"body");const w=S.finish("safran");w.position.set(-1.233,.276,0),e.add(w);const A=$e();A.cylinder([0,.211,0],[-1.319,o.y-i.y+.592,0],.0145,Bi,"chrome");const E=A.finish("livarde");E.name="livarde",E.position.copy(i),e.add(E),l.push(E)}const h=$e();h.cylinder([0,-.019,0],[-s,t?-.158:.054,0],t?.028:.018,Bi,"chrome");const f=h.finish("bôme");f.position.copy(i),e.add(f),e.add(c.finish("gréement"));const u=[];e.traverse(S=>{S.name==="safran"&&u.push(S)});const p=new Tt(new Xe(.006,.006,1,6),new $t({color:5005417}));e.add(p);const m=new Tt(new Xe(.011,.011,1,7),new $t({color:Bn,roughness:.48})),v=new Tt(new Ti(.023,12,8),m.material);e.add(m,v);const d=ae(t?-1.49:-.58,t?.613:.26,0),g=ae(),y=ae(0,1,0);let M=0;function _(S,w){M+=w,r.pose(S,M),a&&a.pose(S,M+.27),f.rotation.y=S.side*S.boomAngle*Oe;for(const E of l)E.rotation.y=f.rotation.y+.08*S.side;for(const E of u)E.rotation.y=S.rudder*.558;const A=t?ae(-1.97,.632,0):ae(-1.233+.913*ci(S.rudder*.558),.43,-.913*_n(S.rudder*.558));S.grip=t?[-1.137,.94,-S.side*.709]:[-.618,.751,-S.side*.165],v.position.fromArray(S.grip),g.subVectors(v.position,A),m.position.copy(A).addScaledVector(g,.5),m.scale.y=g.length(),m.quaternion.setFromUnitVectors(y,g.normalize()),g.set(-s*.94,t?-.14:.043,0).applyQuaternion(f.quaternion).add(i).sub(d),p.position.copy(d).addScaledVector(g,.5),p.scale.y=g.length(),p.quaternion.setFromUnitVectors(y,g.normalize())}return{group:e,pose:_}}const ur=[{id:"caravelle",name:"Caravelle",type:"voile",slot:3.1,length:4.6,beam:1.8,seat:1.12,y:0},{id:"dart",name:"Dart 16",type:"voile",slot:7.84,length:5.1,beam:2.72,seat:1.29,y:-.171},{id:"optimist",name:"Optimist",type:"voile",slot:11.86,length:2.31,beam:1.13,seat:.949,y:-.091},{id:"kayak",name:"Kayak",type:"pagaie",slot:14.86,length:4.08,beam:.66,seat:.886,y:-.052},{id:"zodiac",name:"Zodiac",type:"moteur",slot:18.46,length:4.93,beam:2.21,seat:1.277,y:0},{id:"pedales",name:"Pédalo",type:"pédales",slot:22.49,length:2.88,beam:1.58,seat:1.19,y:-.12},{id:"barque",name:"Canot rouge",type:"moteur",south:!0,length:3.23,beam:1.45,seat:1.04,y:-.057}],Hr=fe.clamp,oo=(n,t,e,i)=>fe.damp(n,t,e,i),fl=n=>((n+540)%360+360)%360-180,Pf=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function W3(n){return n==="kayak"?H3():n==="zodiac"?V3():n==="pedales"?{group:tc({hull:15920870,hood:10430263,number:12,pilot:!0})}:n==="barque"?{group:o0({L:3.1,B:.72,color:12850718,inner:11016736,motor:!0,plank:!0,hump:!1})}:G3(n)}function q3(n,t){const e=t.type==="moteur",i=t.type==="pagaie",o=t.id==="zodiac"?12.4:e?5.39:i?3.46:2.19,s={};function r(c,l,h,f=0){Object.assign(s,{x:c,z:l,u:f,v:0,heading:h,heel:0,pitch:0,y:0,phase:0,stroke:0,rudder:0,throttle:0,r:0,bladeWet:0,bladeSide:1,planing:0,reverse:!1,auto:!1})}function a(c,l){const h=l?.forward||0;s.rudder=oo(s.rudder,l?.rudder||0,5.6,c);const f=Math.abs(s.u),u=h<0&&s.u>.34||h>0&&s.u<-.34;s.throttle=oo(s.throttle,h,u?7:e?2.36:4.7,c),s.stroke=oo(s.stroke,Math.abs(h),h?8:3.41,c),s.phase=(s.phase+c*s.throttle*(i?4.71:5.47))%(Math.PI*2);const p=e?o*.472:i?2.91:1.85,m=i?.12+1.76*Math.sin(s.phase)**2:1,v=p/(o*o),d=u?2.1:h?0:e?.54:.16;s.u+=c*(s.throttle*m*p*(s.throttle<0?.65:1)-s.u*(f*v+d)),s.u=Hr(s.u,-o*.37,o*1.04),l||(s.u=0),!h&&Math.abs(s.u)<.008&&(s.u=0);const g=e?.293+.585*Math.min(1,f/3.2):i?1.31:.664,y=s.u<-.08&&!i,M=g*s.rudder*(y?-1:1);s.r=oo(s.r,l?M:0,e?3.69:5.71,c);const _=(s.heading+s.r*c/Oe+360)%360,S=_*Oe-s.r*Math.min(.22,f*.024),w=s.x+Math.sin(S)*s.u*c,A=s.z-Math.cos(S)*s.u*c;!l?.clear||l.clear(w,A,_)?(s.x=w,s.z=A,s.heading=_):(s.u*=.08,l.clear(s.x,s.z,_)&&(s.heading=_));const[E,x]=Ze(s.heading),b=t.length*.377,T=(R,I)=>n.heightAt(s.x+E*R-x*I,s.z+x*R+E*I),C=(T(b,0)-T(-b,0))/(2*b),z=(T(0,-.441)-T(0,.441))/.882,D=e?fe.smoothstep(s.u,1.7,8.6):0,L=D*.126,P=e?.098*Math.sin(Math.PI*D)+.031*D+.027*(s.throttle-s.u/o):0;s.planing=D,s.y=oo(s.y,T(0,0)+L,e?6.14:9.32,c),s.pitch=oo(s.pitch,Hr(C,-.28,.28)+P,5.34,c),s.heel=oo(s.heel,Hr(z,-.174,.174)+s.r*s.u*(e?.015:.038)+(i?.091*s.stroke*Math.sin(s.phase):0),4.8,c)}return{state:s,reset:r,update:a}}function a0(n,t,e){if(e.id==="caravelle")return D3(n,t);const i=W3(e.id),o=e.type==="voile"?eh(n,t,e.id):q3(t,e),s=new pe;s.add(i.group);const r=o.state,a=new Y;function c(h,f){o.update(h,f),s.position.set(r.x,r.y,r.z),s.rotation.y=rr(r.heading),i.group.position.y=e.y,i.group.rotation.set(r.heel,0,r.pitch,"XZY"),i.pose?.(r,h),i.group.userData.spin?.(r.phase)}function l(h,f){const u=e.type==="voile";a.set(e.id==="kayak"?-.36:e.id==="pedales"?-.249:-e.length*.268,e.seat-e.y,u?-r.side*e.beam*.296:e.id==="pedales"?-.274:e.id==="zodiac"?-.119:0),i.group.localToWorld(a),h.position.copy(a),h.rotation.set(f.pitch*Oe+r.pitch*.49,-(r.heading+f.heading)*Oe,-r.heel*.56,"YXZ")}return{group:s,deck:i.group,state:r,launch:o.reset,update:c,eye:l}}function X3(n,t){const e=new pe;e.name="flotte";let i=!1,o=0,s=null,r=0,a=!1,c=0,l=0,h=0,f=0;const u=ur.map(E=>{const x=E.south?Wi.at(6.72,4.83):We.at(E.slot,-1.47-E.length*.5),b=E.south?108:We.heading-90,T=a0(n,t,E);T.group.name=E.name,Object.assign(T.state,{id:E.id,type:E.type,length:E.length,beam:E.beam}),T.launch(x.x,x.z,b),T.update(0);const C=$e();if(!E.south)for(const D of[-1,1]){const L=We.at(E.slot+D*(E.beam*.44+.361),-.88),P=We.at(E.slot+D*E.beam*.271,-1.58);C.line([[L.x,.383,L.z],[(L.x+P.x)*.5,.226,(L.z+P.z)*.5],[P.x,.374,P.z]],.013,12038030,"rubber")}const z=C.finish("amarres");return e.add(T.group,z),{spec:E,boat:T,loc:x,heading:b,lines:z}}),p=u[0],m=Jd();e.add(m.root),m.hide();const v=(E,x)=>Math.hypot(E-We.x,x-We.z)<52;function d(){if(!s)return;const{boat:E,loc:x,heading:b,lines:T}=s;E.launch(x.x,x.z,b),E.update(0),m.hide(),T.visible=!0,s=null,a=!1}function g(E,x,b,T){d(),o++;const C=u.find(D=>D.spec.id===E)||p;r=0,s=C,C.lines.visible=!1,C.boat.group.visible=!0;const z=x==null?C.loc:{x,z:b};c=T??C.heading,h=0,f=-6,l=0,C.boat.launch(z.x,z.z,c,x==null?1.48:0),m.mount(C.boat.deck,C.boat.state)}function y(E,x,b){const{length:T,beam:C}=s.spec,[z,D]=Ze(b),L=v(E,x);for(const P of[-.424,0,.434]){const R=E+z*T*P,I=x+D*T*P;if(gu(R,I,C*.35)!=null||n.groundAt(R,I)>-.19)return!1;for(const F of[-1,1]){const V=C*(P===0?.391:.247)*F;if(n.groundAt(R-D*V,I+z*V)>-.134)return!1}if(L){const[F,V]=We.local(R,I);for(const j of u)if(!(j===s||j.spec.south)&&Math.abs(F-j.spec.slot)<.42*(C+j.spec.beam)&&V<-1.38&&V>-1.5-j.spec.length)return!1}}return!0}function M(E,x,b){for(const P of u)if(P!==s){if(b){const R=Pf(P.loc,b);if(P.boat.group.visible=P.lines.visible=R<480,R>160)continue}P.boat.update(E)}if(!s||!x)return;r+=E,a=!1;const T={...x,clear(P,R,I){const F=y(P,R,I);return F||(a=!0),F}},C=s.boat.state,[z,D]=We.local(C.x,C.z);v(C.x,C.z)&&z>=0&&z<=26&&D>-7.21&&D<-1&&r<6&&(T.rudder*=.062,(s.spec.type==="voile"||T.forward>=0)&&(C.u=Math.max(C.u,1.28),C.v=0)),s.boat.update(E,T)}function _(E,x,b,T){if(!s)return;const{boat:C,spec:z}=s,D=C.state;if(m.pose(z,D,T,b,i),!b){C.eye(E,x,!1),i&&E.position.copy(m.cameraPosition());return}Math.abs(x.heading-h)+Math.abs(x.pitch-f)>.01&&(l=2.1),l=Math.max(0,l-T),l||(x.heading=oo(fl(x.heading),0,2.1,T),x.pitch=oo(x.pitch,-6,2.1,T)),h=x.heading,f=x.pitch,c+=fl(D.heading-c)*(1-Math.exp(-T*5.7));const L=Oe*(c+x.heading),P=z.type==="voile",R=Math.abs(D.u),F=((P?z.id==="optimist"?7.66:12.3:z.id==="kayak"?6.89:8.42)+R*.119)*Math.max(1,Math.min(1.46,1.06/E.aspect)),V=Hr(x.pitch,-47,53)*Oe,j=P?z.id==="optimist"?1.06:2.12:.671,Q=Hr(.268-V,.062,1.24),rt=D.x-Math.sin(L)*F*Math.cos(Q),dt=D.z+Math.cos(L)*F*Math.cos(Q),xt=Math.max(j+F*Math.sin(Q)+D.y*.32,n.groundAt(rt,dt)+1.2);E.position.set(rt,xt,dt);const q=E.aspect>1.92?-.081*F:0;E.lookAt(D.x+Math.sin(L)*1.25,j+D.y*.31+q,D.z-Math.cos(L)*1.25)}function S(E,x){const[b,T]=We.local(E,x);if(M3(E,x)<13.4&&T>=-1.42&&T<13.36&&b>-8&&b<31)return{id:u.slice(0,-1).reduce((L,P)=>Math.abs(P.spec.slot-b)<Math.abs(L.spec.slot-b)?P:L,p).spec.id,south:!1};const[C,z]=Wi.local(E,x);return C>=-5.22&&C<10.26&&Math.abs(z)<4.4?{id:"barque",south:!0}:null}function w(){const E=s?.spec,x=E?.south?Wi.at(7.5,.57):We.at(E?.slot??3.1,.12);return d(),{...x,heading:E?.south?190:114,pitch:-9,mode:"pied",fov:66}}function A(){if(!s)return null;const E=s.spec.south?Wi.at(7.37,1):We.at(s.spec.slot,-1),x=s.boat.state,b=(Math.atan2(E.x-x.x,x.z-E.z)/Oe+360)%360;return{bearing:b,distance:Pf(E,x),bearingOffset:fl(b-x.heading)}}return{group:e,entries:u,update:M,eye:_,enter:g,moor:d,disembark:w,boarding:S,home:A,get state(){return(s||p).boat.state},set showCrew(E){i=!!E},get showCrew(){return i},get voyage(){return o},get current(){return s?.spec},get blocking(){return a}}}const ec={x:-701.64,z:-270.91,heading:103.67,pitch:-3.4,fov:34};function c0(n,t){const e=(ec.heading+(n-.5)*25.83)*Math.PI/180;return[ec.x+Math.sin(e)*t,ec.z-Math.cos(e)*t]}function j3(n){const t=n.meta.lake.islands[0]||[[120,-300]],e=t.reduce((r,[a,c])=>[r[0]+a/t.length,r[1]+c/t.length],[0,0]),i=n.meta.works.find(r=>r.nature==="Barrage"),o=i?i.line.reduce((r,[a,c])=>[r[0]+a/i.line.length,r[1]+c/i.line.length],[0,0]):[1029,192],s={date:"2026-06-20",h:16.5,sky:"cumulus",wind:3,from:270};return[{id:"papa",label:"Devant la maison bleue",mode:"pied",x:-768,z:-247.9,heading:277,pitch:4,fov:64},{id:"fenetre",label:"Par la fenêtre de l'étage",mode:"vol",x:-778.75,z:-246.4,above:6,heading:93,pitch:-9,fov:55},{id:"depart",label:"Au ponton de la base",mode:"pied",...We.at(.53,.24),heading:103,pitch:-4,fov:66,ambiance:s},{id:"passerelle",label:"La passerelle, côté plage",mode:"pied",...We.at(cr,$d+1),heading:34,pitch:-7,fov:59,ambiance:s},...ur.map(r=>({id:r.id,label:"À bord · "+r.name,mode:"bateau",pitch:-6,fov:59,ambiance:s})),{id:"large",label:"La Caravelle au large",mode:"bateau",vessel:"caravelle",x:-560,z:-300,heading:0,pitch:-5,fov:66,ambiance:{...s,h:15,from:225}},{id:"photo1",label:"Rive ouest, face à la Motte",mode:"pied",...ec,ambiance:{date:"2026-06-20",h:17.75,sky:"cumulus",wind:2,from:90}},{id:"roseaux",label:"Rive nord-ouest, les roseaux",mode:"pied",x:-697.2,z:-452.3,heading:112,pitch:-.7,fov:28.4,ambiance:{date:"2019-05-30",h:20.27,sky:"voile",wind:0,from:225,exposure:1.35}},{id:"basevoile",label:"Pelouse de la base de voile",mode:"pied",x:-664.58,z:-334.97,heading:141.86,pitch:.8,fov:70,ambiance:{date:"2025-11-09",h:11.9,sky:"nuageux",wind:1,from:225,exposure:.52,secchi:.45}},{id:"ponton",label:"Ponton de la base de voile",mode:"pied",x:-657,z:-348.5,heading:88,pitch:-2.4,fov:69.4,ambiance:{date:"2025-11-09",h:12.2,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"cygne",label:"Le cygne dans la brume (novembre)",mode:"pied",x:-732.9,z:-187.8,eye:1.53,heading:104,pitch:-4.72,fov:18.8,ambiance:{date:"2021-11-12",h:11.75,sky:"brume",wind:1,from:225,secchi:.45,exposure:1.25}},{id:"roseauxsud",label:"Les roseaux de la rive sud (novembre)",mode:"pied",x:-368.5,z:294.8,heading:39.7,pitch:-13,fov:54.9,ambiance:{date:"2021-11-13",h:11.7,sky:"couvert",wind:1,from:225,secchi:.45}},{id:"chemin",label:"Le chemin du bord du lac",mode:"pied",x:-131,z:287.5,heading:57,pitch:-7,fov:51.4,ambiance:{date:"2019-05-31",h:10.3,sky:"beau",wind:1,from:225}},{id:"louisette",label:"La Louisette, le petit canot vert",mode:"pied",x:-700.68,z:-259.286,heading:110.7,pitch:-17.32,fov:69.4,ambiance:{date:"2022-05-26",h:14.95,sky:"nuageux",wind:1,from:225,exposure:1.16}},{id:"pedalo",label:"La base de voile vue d'un pédalo",mode:"eau",x:-651,z:-272,eye:1.36,heading:309,pitch:.6,fov:69.4,ambiance:{date:"2022-05-26",h:15.13,sky:"sombre",wind:3,from:135}},{id:"maison",label:"Le jardin de la maison bleue",mode:"pied",x:-756.59,z:-240,eye:2.46,heading:300,pitch:-8.2,fov:76.6,ambiance:{date:"2025-06-21",h:8.52,exposure:1.34,sky:"beau",wind:1,from:225}},{id:"rue",label:"L'avenue, en face de l'aire de camping-cars",mode:"pied",x:-743.2,z:-232,heading:287,pitch:0,fov:50,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"avenue",label:"L’avenue vers le virage",mode:"pied",x:-750.9,z:-248.5,eye:2.41,heading:340,pitch:-5.7,fov:47.8,ambiance:{date:"2025-06-21",h:10.5,exposure:1.18,sky:"beau",wind:1,from:225}},{id:"virage",label:"Le virage",mode:"pied",x:-745.7,z:-289.97,eye:2.44,heading:351,pitch:-6.1,fov:56.9,ambiance:{date:"2025-06-21",h:12.46,exposure:1.18,sky:"beau",wind:1,from:225}},{id:"entree",label:"Base de voile, côté rue",mode:"pied",x:-731.2,z:-289.29,eye:2.42,heading:84.4,pitch:-2.2,fov:49.8,ambiance:{date:"2025-07-12",h:10.7,exposure:1.28,sky:"beau",wind:1,from:225}},{id:"approche",label:"Le carrefour vers la base de voile",mode:"pied",x:-742.75,z:-289.42,eye:2.45,heading:90.5,pitch:-5.35,fov:53,ambiance:{date:"2025-07-12",h:10.7,exposure:1.27,sky:"beau",wind:1,from:225}},{id:"parking",label:"Base de voile, les ateliers",mode:"pied",x:-709.6,z:-319.2,eye:2.42,heading:69.2,pitch:-5.3,fov:47,ambiance:{date:"2025-07-12",h:10.55,exposure:1.16,sky:"beau",wind:1,from:225}},{id:"aire-haut",label:"L’aire de camping-cars vue du ciel",mode:"vol",x:-760,z:-209,above:45,heading:40,pitch:-50,fov:68,ambiance:{date:"2025-06-21",h:14.2,sky:"beau",wind:1,from:225}},{id:"aire",label:"L’aire de camping-cars, vers le lac",mode:"pied",x:-742.38,z:-252.97,heading:126,pitch:-5.5,fov:59,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"hauteur",label:"En hauteur, depuis une fenêtre de l'étage",mode:"vol",x:-778.75,z:-246.4,above:6,heading:93,pitch:-10,fov:49,ambiance:{date:"2019-05-31",h:11.45,exposure:1.07,sky:"epars",wind:2,from:225}},{id:"amarrage",label:"Le ponton d'amarrage (rive sud)",mode:"pied",x:-556.65,z:256.47,heading:8.6,pitch:-6.4,fov:65.2,ambiance:{date:"2025-11-09",h:11.55,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"nuit",label:"Clair de lune sur la Motte",mode:"vol",x:-778.75,z:-246.4,above:6.37,heading:99.87,pitch:.47,fov:12.27,ambiance:{date:"2025-08-11",h:22.277,sky:"beau",wind:0,from:225}},{id:"colvert",label:"Un couple de colverts, tout près",mode:"pied",x:-730,z:-200.4,eye:.8,heading:101,pitch:-10,fov:38,ambiance:{date:"2026-04-18",h:10.5,sky:"cumulus",wind:1,from:225}},{id:"cygne-pres",label:"Un cygne, de près",mode:"pied",x:-732,z:-177,heading:98,pitch:-8.5,fov:21,ambiance:{date:"2026-05-10",h:17,sky:"voile",wind:0,from:225}},{id:"eau",label:"Au milieu du lac",mode:"eau",x:-180,z:40,heading:80,pitch:-3},{id:"ile",label:"Près de l'île aux hérons",mode:"eau",x:e[0]-70,z:e[1]+60,heading:50,pitch:-2},{id:"plage",label:"La plage",mode:"pied",x:790,z:470,heading:300,pitch:-3},{id:"barrage",label:"Le barrage (Durgeon)",mode:"pied",x:o[0]-25,z:o[1]+10,heading:60,pitch:-6},{id:"survol",label:"Survol du lac",mode:"vol",x:-900,z:700,y:180,heading:50,pitch:-16},{id:"motte",label:"Depuis la Motte de Vesoul",mode:"vol",x:2600,z:520,y:175,heading:285,pitch:-6}]}function Y3(n,t,e,i,o){const s=new Set,r={mode:"pied",x:0,z:0,y:2,heading:0,pitch:0,speed:0,roll:0,bob:0,chase:!1,eye:1.65,eyeEau:1.05},a={forward:0,turn:0,scull:0,fast:!1};let c=null;addEventListener("keydown",m=>{m.target.closest?.("dialog,input,select,textarea")||m.metaKey||m.ctrlKey||m.altKey||m.code==="Space"&&m.target.closest?.("button")||((m.code==="Space"||m.code.startsWith("Arrow"))&&m.preventDefault(),s.add(m.code))}),addEventListener("keyup",m=>s.delete(m.code));function l(){s.clear(),Object.assign(a,{forward:0,turn:0,scull:0,fast:!1}),c=null}addEventListener("blur",l),t.addEventListener("pointerdown",m=>{document.activeElement?.blur(),c={x:m.clientX,y:m.clientY,id:m.pointerId},t.setPointerCapture(m.pointerId)}),t.addEventListener("pointermove",m=>{if(!c||c.id!==m.pointerId)return;const v=120/t.clientHeight*(n.fov/60);r.heading-=(m.clientX-c.x)*v*.9,r.pitch=fe.clamp(r.pitch-(m.clientY-c.y)*v*.9,-85,80),c.x=m.clientX,c.y=m.clientY});const h=m=>{c?.id===m.pointerId&&(c=null)};t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h),t.addEventListener("wheel",m=>{m.preventDefault(),n.fov=fe.clamp(n.fov*Math.exp(m.deltaY*.001),12,75),n.updateProjectionMatrix()},{passive:!1});function f(m){l(),Object.assign(r,{mode:m.mode,x:m.x,z:m.z,heading:m.heading,pitch:m.pitch,speed:0,eye:m.eye??1.65,eyeEau:m.eye??1.05}),m.mode==="bateau"?(o.enter(m.vessel||m.id,m.x,m.z,m.heading),Object.assign(r,{x:o.state.x,z:o.state.z,heading:0,pitch:m.chase?m.pitch:-5,chase:m.chase??!1})):o.moor(),r.y=m.above!=null?e.heightAt(m.x,m.z)+m.above:m.y??0,n.near=m.mode==="bateau"?.075:.21,n.fov=m.fov??55,n.updateProjectionMatrix()}const u=(m,v)=>e.heightAt(m,v)<-.25;function p(m){const v=L=>s.has(L),d=fe.clamp((v("KeyW")||v("ArrowUp")||v("KeyZ")?1:0)-(v("KeyS")||v("ArrowDown")?1:0)+a.forward,-1,1),g=(v("KeyD")?1:0)-(v("KeyA")||v("KeyQ")&&r.mode!=="vol"?1:0),y=(v("ArrowRight")?1:0)-(v("ArrowLeft")?1:0)+a.turn;if(r.mode==="bateau"){o.update(m,{rudder:fe.clamp(y+g,-1,1),sheet:-d,forward:d,scull:v("Space")||a.scull?1:0},n.position),o.eye(n,r,r.chase,m),Object.assign(r,{x:o.state.x,z:o.state.z});return}o.update(m,null,n.position),r.heading+=y*m*79;const M=v("ShiftLeft")||v("ShiftRight")||a.fast,_=r.mode==="vol"?M?160:45:r.mode==="eau"?2.2:M?8.6:3.6,S=d*_;r.speed+=(S-r.speed)*Math.min(1,m*(r.mode==="eau"?.8:9));const w=r.heading*Math.PI/180,A=Math.sin(w),E=-Math.cos(w),x=(A*r.speed-E*g*_*.84)*m,b=(E*r.speed+A*g*_*.84)*m,T=(L,P)=>gu(L,P)!=null||!u(L,P),C=r.mode==="pied"?Math.max(1,Math.ceil(Math.hypot(x,b)/.15)):1;for(let L=0;L<C;L++){const P=r.x+x/C,R=r.z+b/C;r.mode==="pied"&&!T(P,R)?T(P,r.z)?r.x=P:T(r.x,R)?r.z=R:r.speed=0:r.mode==="eau"&&!u(P,R)?r.speed=0:(r.x=P,r.z=R)}const z=e.heightAt(r.x,r.z);let D;if(r.mode==="pied")D=(gu(r.x,r.z)??Math.max(z,.2))+r.eye;else if(r.mode==="eau"){const L=i.heightAt(r.x,r.z),P=i.heightAt(r.x-E*.8,r.z+A*.8)-i.heightAt(r.x+E*.8,r.z-A*.8);r.bob+=(L-r.bob)*Math.min(1,m*3),r.roll+=(P*.35-r.roll)*Math.min(1,m*2),D=r.eyeEau+r.bob}else{const L=(v("KeyE")||v("Space")?1:0)-(v("KeyC")||v("KeyQ")?1:0);r.y=Math.max(z+3,r.y+L*m*_*.6),D=r.y}n.position.set(r.x,D,r.z),n.rotation.set(0,0,0,"YXZ"),n.rotation.order="YXZ",n.rotation.y=-w,n.rotation.x=r.pitch*Math.PI/180,n.rotation.z=r.mode==="eau"?r.roll:0}return{go:f,update:p,state:r,touch:a,stop:l}}function $3(n,t,e){const i=new pe;i.position.set(n,0,t);const o=new Ke({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),s=[];for(let c=0;c<=12;c++){const l=c/12;s.push(new Nt(.3+.6*l*l+.15*Math.sin(l*3),l*e))}s.push(new Nt(0,e*1.02));const r=new Tt(new Yu(s,16),o);i.add(r);const a=new Tt(new Xe(3.2,4.5,1.6,20,1,!0).translate(0,.6,0),o);return i.add(a),{group:i,update(c){o.uniforms.time.value=c}}}function Z3(n,t){const e=new pe;e.position.set(n,0,t);const i=new $t({color:16773754,emissive:3814672,roughness:.45}),o=new Tt(new Xe(.07,.09,1.1,10).translate(0,.2,0),i);return e.add(o),e}function K3(n,t){const e=new pe;e.name="elements";const i=$3(325,139,19);e.add(i.group);const o=Z3(...c0(.778,74));e.add(o);function s(r,a,c=0,l=0){i.update(a),i.group.visible=c<.3&&!l,o.position.y=t.heightAt(o.position.x,o.position.z)-.05}return{group:e,update:s}}const J3=`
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
`,Q3=`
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
`;function tM(n){const e=[];let i=1e9,o=1e9,s=-1e9,r=-1e9;const a=new Y,c=new Y,l=new Y,h=new Y,f=new Y;for(const v of n)v.updateMatrixWorld(!0),v.traverse(d=>{if(!d.isMesh||!d.geometry?.attributes.position||d.isInstancedMesh)return;const g=d.geometry.attributes.position,y=d.geometry.index,M=y?y.count:g.count;for(let _=0;_+2<M;_+=3){const S=y?y.getX(_):_,w=y?y.getX(_+1):_+1,A=y?y.getX(_+2):_+2;a.fromBufferAttribute(g,S).applyMatrix4(d.matrixWorld),c.fromBufferAttribute(g,w).applyMatrix4(d.matrixWorld),l.fromBufferAttribute(g,A).applyMatrix4(d.matrixWorld),h.subVectors(c,a),f.subVectors(l,a),h.cross(f);const E=h.length();E<1e-6||Math.abs(h.y)/E<.6||(e.push(a.x,a.z,c.x,c.z,l.x,l.z),i=Math.min(i,a.x,c.x,l.x),s=Math.max(s,a.x,c.x,l.x),o=Math.min(o,a.z,c.z,l.z),r=Math.max(r,a.z,c.z,l.z))}});if(!e.length)return()=>!1;const u=Math.ceil((s-i)/.2)+1,p=Math.ceil((r-o)/.2)+1;if(u*p>4e7)return()=>!1;const m=new Uint8Array(u*p);for(let v=0;v<e.length;v+=6){const[d,g,y,M,_,S]=e.slice(v,v+6),w=Math.floor((Math.min(d,y,_)-i)/.2),A=Math.ceil((Math.max(d,y,_)-i)/.2),E=Math.floor((Math.min(g,M,S)-o)/.2),x=Math.ceil((Math.max(g,M,S)-o)/.2),b=(M-S)*(d-_)+(_-y)*(g-S);if(!(Math.abs(b)<1e-9))for(let T=E;T<=x;T++)for(let C=w;C<=A;C++){const z=i+(C+.5)*.2,D=o+(T+.5)*.2,L=((M-S)*(z-_)+(_-y)*(D-S))/b,P=((S-g)*(z-_)+(d-_)*(D-S))/b;L>-.08&&P>-.08&&L+P<1.08&&(m[C+T*u]=1)}}return(v,d)=>{const g=Math.floor((v-i)/.2),y=Math.floor((d-o)/.2);return g>=0&&y>=0&&g<u&&y<p&&m[g+y*u]===1}}function eM(n,{low:t,shoreAt:e,orthoColor:i,covers:o=[]}){const s=tM(o),r=t?6e4:38e4,a=t?16:26,c=new Io,l=[-.5,0,0,.5,0,0,-.5,.58,0,.5,.58,0,0,1,0],h=[0,1,2,1,3,2,2,3,4];c.setAttribute("position",new qt(l,3)),c.setIndex(h);const f=new Qn(new Float32Array(r*4),4),u=new Qn(new Float32Array(r*4),4);f.setUsage(Fi),u.setUsage(Fi),c.setAttribute("blade",f),c.setAttribute("shape",u),c.instanceCount=0,c.boundingSphere=new mi(new Y,1e5);const p=new Ke({lights:!0,uniforms:{...ms.clone(Zt.lights),time:{value:0},windForce:{value:.3},windDir:{value:new Nt(1,0)},fadeStart:{value:a*.7},fadeEnd:{value:a},sunDir:{value:new Y(0,1,0)},sunColor:{value:new Vt},skyLight:{value:new Vt},dull:{value:0}},vertexShader:J3,fragmentShader:Q3,side:Pe}),m=new Tt(c,p);m.name="herbe",m.receiveShadow=!0,m.frustumCulled=!1;const v=new Vt;let d=1e9,g=1e9,y=1e9;const M=(x,b,T)=>{let C=(Math.imul(x|0,73856093)^Math.imul(b|0,19349663)^Math.imul(T,83492791))>>>0;return C=Math.imul(C^C>>>13,1274126177)>>>0,((C^C>>>16)>>>0)/4294967296};function _(x,b){const T=n.groundAt(x,b);if(T<.12||e(x,b)<(t3(x,b)>.5?1.1:.4)+.25*M(x*9,b*9,7)||s(x,b)||Jx(x,b,.3*M(x*7,b*7,3)))return null;if(!w(x,b))return T;if(S)return null;let C=0;for(const[z,D]of[[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]])C+=w(x+z,b+D);return C>=3?null:T}let S=!1;function w(x,b){i(x+.8*(M(x*31,b*31,11)-.5),b+.8*(M(x*37,b*37,13)-.5),v);const T=Math.max(v.r,v.g,v.b),C=Math.min(v.r,v.g,v.b);return S=(T-C)/Math.max(T,.001)<.15&&v.r*.3+v.g*.59+v.b*.11>.3,S&&Qx(x,b)&&(S=!1),S||v.g-Math.max(v.r,v.b)*.92<-.02&&v.r+v.g+v.b>.35?1:0}function A(x,b,T){d=x,g=b,y=T;const C=f.array,z=u.array;let D=0;const L=.25,P=Math.ceil(a/L),R=Math.sin(T),I=-Math.cos(T),V=5e3*(2*Math.PI*.47)*8*Math.log((1+(a/4)**2)/(1+(.6/4)**2)),j=Math.min(1,r*.92/V);for(let Q=-P;Q<=P&&D<r;Q++)for(let rt=-P;rt<=P&&D<r;rt++){const dt=Math.floor(x/L)+rt,xt=Math.floor(b/L)+Q,q=(dt+.5)*L,U=(xt+.5)*L,O=q-x,W=U-b,B=Math.hypot(O,W);if(B>a||B<.6||(O*R+W*I)/B<Math.cos(Math.PI*.47))continue;const K=5e3/(1+(B/4)**2)*L*L*(B<4?1:j);let et=Math.floor(K)+(M(dt,xt,1)<K%1?1:0);if(!(!et||_(q,U)===null))for(let $=0;$<et&&D<r;$++){const st=q+(M(dt,xt,10+$)-.5)*L,it=U+(M(dt,xt,30+$)-.5)*L,ot=M(dt,xt,50+$),at=.06+.09*M(dt,xt,70+$)**1.5+(ot>.993?.03:0);C[D*4]=st,C[D*4+1]=it,C[D*4+2]=n.groundAt(st,it),C[D*4+3]=at,z[D*4]=M(dt,xt,90+$)*Math.PI*2,z[D*4+1]=.2+1.1*M(dt,xt,110+$)**2,z[D*4+2]=.005+.006*M(dt,xt,130+$)+(ot>.993?.012:0),z[D*4+3]=ot,D++}}c.instanceCount=D,f.needsUpdate=!0,u.needsUpdate=!0}function E(x,b,T,C,z,D){const L=p.uniforms;if(D){const F=(Date.UTC(2001,D.month,D.day)-Date.UTC(2001,0,1))/864e5;L.dull.value=F>200?fe.smoothstep(F,280,320):1-fe.smoothstep(F,70,110)}L.time.value=T,L.sunDir.value.copy(C.sunDir),L.sunColor.value.copy(C.sunColor),L.skyLight.value.copy(C.skyLight),z&&(L.windDir.value.copy(z.state.dir),L.windForce.value=Math.min(1,.15+z.state.U/8));const P=n.heightAt(x.position.x,x.position.z);if(m.visible=x.position.y-P<12,!m.visible)return;const R=Math.hypot(x.position.x-d,x.position.z-g);let I=Math.abs(b-y)%(Math.PI*2);I>Math.PI&&(I=Math.PI*2-I),(R>3||I>.35)&&A(x.position.x,x.position.z,b)}return{mesh:m,update:E}}const l0=Math.PI/180,Lf=n=>(n%360+540)%360-180,Df=(n,t)=>(Math.atan2(n,-t)/l0+360)%360,wu=fe.clamp;function nM(n){const t=new pe,e=new $t({color:16053488,roughness:.35}),i=new Tt(new Jr(.34,2.1,6,16),e),o=new pe;o.add(i),i.scale.set(.22,1,1),i.rotation.set(0,0,Math.PI/2),i.position.y=.06;const s=new Tt(new Re(1.3,.012,.5),new $t({color:10134440,roughness:.9}));s.position.set(-.25,.135,0),o.add(s),t.add(o);const r=new pe;r.position.set(.25,.13,0);const a=new Tt(new Xe(.02,.025,4.4,8),new $t({color:14540253,roughness:.4}));a.position.y=2.2,r.add(a);const c=new or;c.moveTo(0,.35),c.lineTo(0,4.35),c.quadraticCurveTo(-1.4,2.6,-2.25,1.05),c.lineTo(-1.9,.5),c.lineTo(0,.35);const l=new xc(c,12),h=new $t({color:15265522,roughness:.25,transparent:!0,opacity:.62,side:Pe,depthWrite:!1}),f=new Tt(l,h);r.add(f);const u=[[0,4.35],[-1.4*.5-.35,3.5],[-2.25,1.05],[-1.9,.5],[0,.35]].map(([D,L])=>new Y(D,L,0)),p=new Tt(new hs(new di(u),40,.03,5),new $t({color:n%2?15759902:3112912,roughness:.5}));r.add(p);const m=new pe;for(const D of[-1,1]){const L=[];for(let P=0;P<=12;P++){const R=P/12;L.push(new Y(-R*2.05,1.55-.2*R,D*.22*Math.sin(Math.PI*Math.min(1,R*1.15))))}m.add(new Tt(new hs(new di(L),16,.018,6),new $t({color:3159610,roughness:.5})))}r.add(m),t.add(r);const v=new $t({color:1910317,roughness:.7}),d=new $t({color:[14172202,15909424,3114697][n%3],roughness:.6}),g=new $t({color:12618340,roughness:.6}),y=new pe,M=(D,L,P)=>new Tt(new Jr(D,L,4,10),P),_=[-1,1].map(D=>{const L=M(.065,.78,v);return L.position.set(0,.48,D*.17),L.rotation.x=-D*.12,y.add(L),L}),S=M(.16,.42,d);S.position.set(0,1.18,0),y.add(S);const w=new Tt(new Ti(.115,14,10),g);w.position.set(0,1.66,0),y.add(w);const A=new Tt(new Ti(.12,12,8,0,Math.PI*2,0,Math.PI*.5),new $t({color:[2759956,8018474,1118481][n%3]}));A.position.copy(w.position),A.position.x-=.01,y.add(A);const E=[-1,1].map(()=>{const D=M(.05,.55,v);return t.add(D),D});y.position.set(-.35,.13,0),t.add(y);const x=new Y,b=new Y,T=new Y(0,1,0);let C=n*3.1;function z(D,L){C+=L;const P=D.side||1,R=(D.boomAngle||20)*l0;r.rotation.set(0,0,0),r.rotateY(P*R),r.rotateX(P*.32+.05*Math.sin(C*.9)),r.rotateZ(-.18);const I=wu(.25+Math.abs(D.heel)*1.6,.2,.62);y.position.z=-P*.22,y.rotation.set(-P*I,P*(.95-R*.4),0),r.updateMatrixWorld(!0),y.updateMatrixWorld(!0),E.forEach((F,V)=>{x.set(0,1.4,(V?1:-1)*.16),y.localToWorld(x),b.set(V?-.35:-.85,1.5,-P*.2),r.localToWorld(b),t.worldToLocal(x),t.worldToLocal(b),F.position.copy(x).add(b).multiplyScalar(.5);const j=b.clone().sub(x);F.scale.y=wu(j.length()/.65,.4,1.6),F.quaternion.setFromUnitVectors(T,j.normalize())}),_.forEach((F,V)=>{F.rotation.z=(V?.08:-.08)+.05*Math.sin(C*1.3+V)})}return{group:t,deck:o,pose:z}}function iM(n,t,e){const i=nM(e),o=eh(n,t,"planche"),s=new pe;s.add(i.group);const r=o.state;return{group:s,state:r,launch:o.reset,update(a,c){o.update(a,c),s.position.set(r.x,r.y,r.z),s.rotation.y=rr(r.heading),i.group.rotation.set(r.heel*.25,0,r.pitch,"XZY"),i.pose(r,a)}}}const zf=[{id:"dart"},{id:"optimist"},{id:"optimist"},{id:"optimist"},{id:"caravelle"},{id:"planche"},{id:"planche"}];function oM(n,t,{low:e}={}){const i=new pe;i.name="voisins";const o=n.meta.lake.outline,s=(f,u)=>{let p=!1;for(let m=0,v=o.length-1;m<o.length;v=m++){const[d,g]=o[m],[y,M]=o[v];g>u!=M>u&&f<(y-d)*(u-g)/(M-g)+d&&(p=!p)}return p},r=(f,u)=>n.heightAt(f,u)<-.9&&s(f,u),a=(()=>{let f=1234567;return()=>((f=Math.imul(f^f>>>15,2246822507)^Math.imul(f^f>>>13,3266489909))>>>0)/4294967296})();function c(f,u){for(let p=0;p<200;p++){const m=a()*Math.PI*2,v=120+260*a(),d=f+Math.cos(m)*v,g=u+Math.sin(m)*v;if(r(d,g)&&r(d+18,g)&&r(d-18,g)&&r(d,g+18)&&r(d,g-18))return[d,g]}return[-300,-100]}const l=(e?zf.slice(0,4):zf).map((f,u)=>{const p=f.id==="planche"?{id:"planche",type:"voile",length:2.7,beam:.7}:ur.find(y=>y.id===f.id),m=f.id==="planche"?iM(n,t,u):a0(n,t,p);let v=-600,d=-330;for(let y=0;y<300;y++){const M=a()*Math.PI*2,_=60+200*a(),S=-648+Math.cos(M)*_,w=-340+Math.sin(M)*_;if(r(S,w)&&r(S+10,w)&&r(S,w+10)){v=S,d=w;break}}m.launch(v,d,a()*360,.8),m.state&&(m.state.auto=!0);let g=null;return f.id!=="planche"&&(g=Jd(),g.mount(m.deck,m.state)),i.add(m.group),{spec:p,boat:m,crew:g,target:c(v,d),tack:a()<.5?1:-1,tackTime:20+30*a()}});function h(f,u){const p=t.state,m=Df(-p.dir.x,-p.dir.y);for(const v of l){const d=v.boat.state,g=u?Math.hypot(d.x-u.position.x,d.z-u.position.z):0;v.boat.group.visible=g<1800;let[y,M]=v.target;Math.hypot(y-d.x,M-d.z)<25&&(v.target=c(d.x,d.z)),[y,M]=v.target;let _=Df(y-d.x,M-d.z);Math.abs(Lf(_-m))<48?(v.tackTime-=f,v.tackTime<0&&(v.tack=-v.tack,v.tackTime=25+35*a()),_=m+v.tack*52):v.tackTime=Math.max(v.tackTime,8);const[S,w]=Ze(d.heading);r(d.x+S*22,d.z+w*22)||(_=d.heading+70*v.tack,a()<f&&(v.target=c(d.x,d.z)));const A=wu(Lf(_-d.heading)/28,-1,1);v.boat.update(f,{rudder:A,sheet:0,forward:0,clear:(E,x)=>n.heightAt(E,x)<-.35}),v.crew&&v.boat.group.visible&&g<400&&v.crew.pose(v.spec,d,f,!0,!0)}}return{group:i,update:h,list:l}}const Ns=[{id:"ecole",title:"Premiers bords",description:"Un tour court devant la base. Vire à droite après le départ.",points:[[-611,-381],[-528,-334],[-546,-248],[-603,-314]]},{id:"triangle",title:"Le triangle",description:"Deux longs bords puis une remontée vers le ponton.",points:[[-611,-381],[-334,-325],[-440,-79]]},{id:"ile",title:"Le tour de l’île",description:"Contourne l’île aux hérons. Il faudra tirer des bords au retour.",points:[[-611,-381],[-311,-296],[-52,-205],[190,-222],[246,-345],[75,-393],[5,-272],[-261,-244],[-417,-116]]}],sM=26,If=n=>((n+540)%360+360)%360-180,Xs=([n,t],[e,i])=>Math.hypot(e-n,i-t),dl=([n,t],[e,i])=>(Math.atan2(e-n,t-i)*180/Math.PI+360)%360,rM=({points:n})=>n.reduce((t,e,i)=>t+Xs(e,n[(i+1)%n.length]),0);function pl(n){const t=Math.round(10*n);return Math.floor(t/600)+"′ "+(t%600/10).toFixed(1).padStart(4,"0").replace(".",",")+"″"}function u0(n,t){const e=n.length,[i,o]=n[t],[s,r]=n[(t+1)%e],[a,c]=n[(t+e-1)%e],l=Math.hypot(i-a,o-c),h=Math.hypot(s-i,r-o),f=(i-a)/l+(s-i)/h,u=(o-c)/l+(r-o)/h,p=sM*.5/Math.max(1e-4,Math.hypot(f,u));return[[i-u*p,o+f*p],[i+u*p,o-f*p]]}function aM(n,t,e){const[i,o]=e,s=o[0]-i[0],r=o[1]-i[1],a=s*(n[1]-i[1])-r*(n[0]-i[0]),c=s*(t[1]-i[1])-r*(t[0]-i[0]);if(a*c>0||Math.abs(a-c)<1e-10)return!1;const l=a/(a-c),h=n[0]+(t[0]-n[0])*l-i[0],f=n[1]+(t[1]-n[1])*l-i[1],u=h*s+f*r;return u>=0&&u<=s*s+r*r}function cM(){let n=null,t=null,e=null,i=null,o=0,s=0,r=!1;function a(h){t=h,i=n?u0(n.points,s%n.points.length):null}function c(h,f){n=h||null,e=null,o=0,s=0,r=!1,a(n?.points[0]||f||null)}function l(h,f,u){if(!t||r)return;const p=[f,u];s&&(o+=h);const m=i?e&&aM(e,p,i):Xs(p,t)<9;if(e=p,!!m)return!n||s===n.points.length?(r=!0,"arrivee"):(s++,a(n.points[s%n.points.length]),s===1?"depart":"porte")}return{start:c,update:l,get course(){return n},get goal(){return t},get ends(){return i},get index(){return s},get elapsed(){return o},get finished(){return r}}}const xe=n=>document.getElementById(n),ml=n=>n<1e3?Math.round(n)+" m":(n/1e3).toFixed(2).replace(".",",")+" km",gl=n=>String(Math.round((n+360)%360)%360).padStart(3,"0")+"°",ka=({x:n,z:t})=>[n,t];function Uf(n){const t=$e(),e=n?15751712:16760087,i=(s,r,a,c)=>t.cylinder([0,s,0],[0,s+r,0],a,c,"rubber",28);i(-.187,1.02,.413,e),i(.014,.097,.424,2699308),i(.54,.156,.419,16116696),i(.733,.028,.42,2763303),i(.824,.06,.36,e),t.add(new Oo(.081,.015,8,18),6975080,"chrome",[0,.897,0]);const o=t.finish(n?"Balise de départ":"Balise du parcours");return o.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),o}function lM({data:n,boat:t,controls:e,instruments:i,water:o,camera:s,weather:r,params:a}){const c=cM(),l=e.state,h=xe("chart"),f=xe("map"),u=f.getContext("2d"),p=new pe;p.name="Parcours de voile";let m=!1,v=.664;const d=[554,414],g=([W,B])=>[d[0]+W*v,d[1]+B*v];let y=null,M=null,_=null,S=0,w=null,A="",E=!1;const x=ka(We.at(7,0)),b=ka(Wi.at(8,0)),T=W=>{try{return Number(localStorage.getItem(W))||0}catch{return 0}},C=(W,B)=>{try{localStorage.setItem(W,String(B))}catch{}},z=(W,B)=>"lac/chrono/"+W.id+"/"+B+"/"+r.state.windSpeed+"/"+r.state.windFrom,D=({points:W})=>W.map((B,K)=>u0(W,K)),L=[Uf(!1),Uf(!0)],P=Array.from({length:Math.max(...Ns.map(W=>W.points.length))*2},(W,B)=>{const K=L[B<2?1:0].clone();return p.add(K),K.visible=!1,K}),R=new Y,I=(W,B)=>R.set(W,1.95,B).project(s);function F(){const W=n.meta.lake;if(xe("zoomMap").hidden=!y,xe("zoomMap").textContent=m?"Tout le lac":"Agrandir le parcours",v=.664,d[0]=554,d[1]=414,m&&y){const at=y.points.map(bt=>bt[0]),gt=y.points.map(bt=>bt[1]);v=Math.min(830/(Math.max(...at)-Math.min(...at)),566/(Math.max(...gt)-Math.min(...gt))),d[0]=570-v*(Math.max(...at)+Math.min(...at))*.5,d[1]=400-v*(Math.max(...gt)+Math.min(...gt))*.5}u.clearRect(0,0,f.width,f.height),u.strokeStyle="#e6eddb1c",u.lineWidth=1,u.beginPath();for(let at=-8;at<=8;at++){const[gt,bt]=g([at*100,at*100]);u.moveTo(gt,0),u.lineTo(gt,800),u.moveTo(0,bt),u.lineTo(1140,bt)}u.stroke();function B(at){at.forEach((gt,bt)=>{const[Lt,Rt]=g(gt);bt===0?u.moveTo(Lt,Rt):u.lineTo(Lt,Rt)}),u.closePath()}u.beginPath(),B(W.outline);for(const at of W.islands)B(at);u.fillStyle="#33626f",u.fill("evenodd"),u.strokeStyle="#8cbbb1",u.lineWidth=3,u.stroke(),u.save(),u.clip("evenodd");for(const[at,gt]of[[22,"#80c2bc2e"],[8,"#b4d2ae45"]])u.strokeStyle=gt,u.lineWidth=at,u.stroke();u.restore(),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#b9d1c9",u.font="29px system-ui";for(const[at,gt]of[[[-588,-504],"Base de voile"],[[-462,336],"Ponton sud"],[[518,334],"Plage"],[[122,-454],"Île aux hérons"],[[246,192],"Jet d’eau"]])u.fillText(gt,...g(at));u.strokeStyle="#f8efd3",u.fillStyle="#f8efd3",u.lineWidth=3;for(const at of[x,b,[325,139],[751,454]]){const[gt,bt]=g(at);u.beginPath(),u.arc(gt,bt,5,0,Math.PI*2),u.fill()}u.fillText("N",1070,48),u.beginPath(),u.moveTo(1070,72),u.lineTo(1081,115),u.lineTo(1070,107),u.lineTo(1059,115),u.closePath(),u.fill();const K=v>3?50:v>1?100:200;u.beginPath(),u.moveTo(54,722),u.lineTo(54,735),u.lineTo(54+v*K,735),u.lineTo(54+v*K,722),u.stroke(),u.fillText(K+" m",54+v*K*.5,765);const et=ka(l);if(y||M){const at=y?y.points:[et,M],gt=y?y===c.course?c.index%at.length:0:1,bt=at[gt];if(u.strokeStyle="#fed582",u.lineWidth=m?4.6:3.1,u.setLineDash([11,7]),u.beginPath(),B(at),u.stroke(),u.setLineDash([]),y){at.forEach((Lt,Rt)=>{const G=g(Lt),k=g(at[(Rt+1)%at.length]);Xs(G,k)<73||(u.save(),u.translate((G[0]+k[0])*.5,(G[1]+k[1])*.5),u.rotate(dl(G,k)*Oe),u.beginPath(),u.moveTo(-8,5),u.lineTo(0,-6),u.lineTo(8,5),u.stroke(),u.restore())}),u.strokeStyle="#fff9ea",u.lineWidth=3;for(const[Lt,Rt]of D(y))u.beginPath(),u.moveTo(...g(Lt)),u.lineTo(...g(Rt)),u.stroke()}at.forEach((Lt,Rt)=>{if(M&&Rt===0)return;const[G,k]=g(Lt);u.beginPath(),u.arc(G,k,m?25:y===Ns[0]?12:19,0,Math.PI*2),u.fillStyle=Rt===gt?"#fffbd9":"#ffd88a",u.fill(),u.fillStyle="#0b2936",u.font="bold "+(m?33:y===Ns[0]?18:25)+"px system-ui",u.fillText(M?"•":Rt===0?"D":String(Rt),G,k)}),xe("mapDistance").textContent=ml(Xs(et,bt))+" · "+gl(dl(et,bt))}else xe("mapDistance").textContent="";const[N,$]=g(et);u.save(),u.translate(N,$),u.scale(1.34,1.34),u.rotate(Oe*(t.current?t.state.heading:l.heading)),u.fillStyle="#a1edda",u.strokeStyle="#092427",u.lineWidth=3.5,u.beginPath(),u.moveTo(0,-22),u.lineTo(13,15),u.lineTo(0,9),u.lineTo(-13,15),u.closePath(),u.fill(),u.stroke(),u.restore(),xe("mapWind").textContent="Vent du "+gl(r.state.windFrom)+" · "+Math.round(r.state.windSpeed*1.944)+" nd";const st=t.current?.id||i.selected||"caravelle",it=y?T(z(y,st)):0;for(const at of xe("routeList").children)at.setAttribute("aria-pressed",String(at.dataset.course===y?.id));const ot=!!c.goal&&!c.finished&&(y&&y===c.course||M&&M===c.goal);xe("setCourse").disabled=!y&&!M,xe("clearCourse").hidden=!c.goal,xe("setCourse").textContent=ot?"Reprendre":M?"Viser ce point":t.current?"Rejoindre le départ":"Embarquer · "+(i.selected?xe("dockName").textContent:"Caravelle"),xe("routeInfo").textContent=M?"Une flèche indique le cap direct. Vérifie les rives et les îles en chemin.":y?y.description+(it?" Record "+pl(it)+".":""):""}function V(W,B=null){y=W,M=B,m=!!W&&Xs(ka(l),W.points[0])<110,F()}for(const W of Ns){const B=document.createElement("button");B.dataset.course=W.id,B.innerHTML="<span>"+W.title+"</span><small>"+ml(rM(W))+"</small>",B.onclick=()=>V(W),xe("routeList").append(B)}xe("zoomMap").onclick=()=>{m=!m,F()};function j(W,B,K){let et=!1;for(let N=0,$=K.length-1;N<K.length;$=N++){const[st,it]=K[N],[ot,at]=K[$];it>B!=at>B&&W<st+(ot-st)*(B-it)/(at-it)&&(et=!et)}return et}f.addEventListener("click",W=>{const B=f.getBoundingClientRect(),K=((W.clientX-B.left)*f.width/B.width-d[0])/v,et=((W.clientY-B.top)*f.height/B.height-d[1])/v,N=n.meta.lake;if(!j(K,et,N.outline)||N.islands.some($=>j(K,et,$))||n.groundAt(K,et)>-.69){xe("routeInfo").textContent="Choisis une zone en eau plus profonde.";return}V(null,[K,et])});function Q(){h.close(),document.activeElement?.blur(),e.stop()}function rt(){e.stop(),V(c.course||(c.goal?null:Ns[0]),c.course?null:c.goal),h.showModal()}function dt(W,B=4){xe("routeTip").textContent=W,xe("routeTip").hidden=!1,S=B}function xt(){c.start(null),_=null;for(const W of P)W.visible=!1;xe("leg").hidden=xe("pin").hidden=xe("routeTip").hidden=!0}function q(W,B){if(!t.current)if(i.selected)i.embark();else{const K=xe("view");K.value="caravelle",K.dispatchEvent(new Event("change"))}t.current&&(xt(),_=t.current,w=t.voyage,c.start(W,B),E=!1,W&&(A=z(W,_.id),D(W).flat().forEach(([K,et],N)=>{const $=P[N];$.position.set(K,0,et),$.visible=!0}),dt("Passe entre les deux bouées orange pour lancer le chrono.",5)))}xe("chartOpen").onclick=xe("leg").onclick=rt,xe("closeChart").onclick=Q,h.addEventListener("cancel",W=>{W.preventDefault(),Q()}),xe("clearCourse").onclick=()=>{xt(),Q()},xe("setCourse").onclick=()=>{Q(),!(!c.finished&&(y&&c.course===y||M&&M===c.goal))&&q(y,M)},addEventListener("keydown",W=>{W.repeat||W.metaKey||W.altKey||W.ctrlKey||W.target.closest?.("input,textarea,select")||W.code==="KeyN"&&(W.preventDefault(),h.open?Q():rt())});function U(W,B){if(!_||h.open)return;if(!t.current||w!==t.voyage){xt();return}const K=t.state,et=c.update(W,K.x,K.z),N=c.course;if(S-=W,S<=0&&(xe("routeTip").hidden=!0),N){et==="depart"&&dt("Chrono lancé · passe la première porte",2.4),et==="porte"&&dt("Porte "+(c.index-1)+" franchie",1.8),c.index&&(K.sculling||z(N,_.id)!==A)&&(E=!0);for(let G=0;G<N.points.length*2;G++){const k=P[G],lt=k.position;lt.y=o.heightAt(lt.x,lt.z)+.041*Math.sin(1.65*B+G),k.rotation.z=.067*Math.sin(B*1.5+G*2.9)}}if(et==="arrivee"){const G=T(A),k=!E&&(!G||c.elapsed<G);k&&N&&C(A,c.elapsed),dt(N?"Arrivée · "+pl(c.elapsed)+(E?" · hors classement":k?" · meilleur temps":""):"Destination atteinte",6)}if(xe("leg").hidden=!1,xe("elapsed").textContent=N?pl(c.elapsed):"",c.finished){xe("leg").firstElementChild.style.transform="",xe("legName").textContent=N?N.title+" · Arrivée":"Destination atteinte",xe("legDesc").textContent="Choisir une autre sortie",xe("pin").hidden=!0;return}const $=[K.x,K.z],st=dl($,c.goal),it=Xs($,c.goal),ot=If(st-K.heading),at=_.type==="voile"&&Math.abs(If(st-r.state.windFrom))<37,gt=N&&c.index===N.points.length,bt=N?c.index===0?"Départ":gt?"Arrivée":"Porte "+c.index+"/"+(N.points.length-1):"Destination";xe("legName").textContent=bt+" · "+ml(it),xe("legDesc").textContent="Cap "+gl(st)+(at?" · Louvoie":Math.abs(ot)<5?" · Garde le cap":ot>0?" · Tribord":" · Bâbord"),xe("leg").firstElementChild.style.transform="rotate("+ot+"deg)";const Lt=I(...c.goal),Rt=Lt.z>0&&Lt.z<1&&Math.abs(Lt.x)<.934&&Lt.y>-.62&&Lt.y<.59;xe("pin").hidden=!Rt||it<9,Rt&&(xe("pin").style.left=(1+Lt.x)*50+"%",xe("pin").style.top=(1-Lt.y)*50+"%")}xe("atlas").hidden=!1;const O=Ns.find(W=>W.id===a.get("course"));return O&&q(O),{group:p,open:rt,stop:xt,update:U,reg:c,launch:q,get paused(){return h.open}}}const Ne=n=>document.getElementById(n),uM=n=>fe.clamp(n,-1,1),Ff=n=>String((Math.round(n)+360)%360).padStart(3,"0")+"°",Nf=n=>(1.943844*n).toFixed(1).replace(".",","),to=(n,t)=>{const e=Ne(n);e.textContent!==t&&(e.textContent=t)},hM={caravelle:"M3 22h33l-6 5H9ZM20 21V2L7 18h10M23 7l10 11H23Z",dart:"M3 21h34l-7 3H7ZM7 28h23l6-3M20 2v17H6Q16 10 20 2ZM23 8l10 11H23",optimist:"M5 22h30l-4 5H8ZM26 21V2M10 6l16-3v14H12ZM10 6l16 11",kayak:"M2 18q18 5 36 0l-7 6H9ZM9 8l22 10M5 4l5 2 3 4-6-1ZM27 16l6 1 4 4-7-2Z",zodiac:"M5 18h23l7-3q4 0 2 5l-8 5H9L5 21ZM4 24 2 14h6v4M15 18l1-8h6l3 8M9 22h18",pedales:"M3 20h35l-7 6H9ZM9 20V9l4-1 3 9h6l6-6h5l4 9M24 13l-2-2m-2 2 4-4",barque:"M4 17h23l10-4-7 11H9ZM3 23V12h5v5M14 17l-2-6h10l4 6"},fM={caravelle:"Dériveur école · Grand-voile et foc",dart:"Catamaran · Deux coques, deux voiles",optimist:"Petit dériveur · Une voile",kayak:"Monoplace · Pagaie double",zodiac:"Semi-rigide · Moteur hors-bord",pedales:"Deux places · Roue à aubes",barque:"Rive sud · Moteur hors-bord"};function dM({views:n,controls:t,boat:e,weather:i,canvas:o,camera:s}){const r=t.state,a=x=>n.find(b=>b.id===x);let c,l,h,f=[];const u=x=>{if(!f.some(T=>T.id===x))return;l=x,h={x:r.x,z:r.z};const b=ur.find(T=>T.id===x);to("dockName",b.name),to("dockHelp",fM[x]);for(const T of Ne("vessels").children)T.setAttribute("aria-pressed",String(T.dataset.id===x));Ne("board").setAttribute("aria-label","Embarquer · "+b.name)};function p(x){const b=ur.filter(C=>!!C.south===x.south);if(b[0]!==f[0]){f=b,Ne("vessels").replaceChildren();for(const[C,z]of b.entries()){const D=document.createElement("button");D.dataset.id=z.id,D.title=z.name+" ("+(C+1)+")",D.innerHTML='<svg viewBox="0 0 40 30" aria-hidden="true"><path d="'+hM[z.id]+'"/></svg><span>'+z.name+"</span>",D.onclick=()=>{u(z.id),D.blur()},Ne("vessels").append(D)}Ne("vessels").hidden=b.length===1,l=null}const T=h&&Math.hypot(r.x-h.x,r.z-h.z)>.94;(!l||T&&l!==x.id)&&u(x.id),c=x.id}function m(x=l){r.mode!=="pied"||!e.boarding(r.x,r.z)||!f.some(b=>b.id===x)||(t.go(a(x)),Ne("view").value=x,M())}function v(){if(!e.current)return;const x=e.current.south;t.go(e.disembark()),Ne("view").value=x?"amarrage":"depart",M()}function d(){if(e.current){v();return}Ne("view").value="depart",Ne("view").dispatchEvent(new Event("change"))}function g(){e.current&&(r.chase=!r.chase,r.heading=0,r.pitch=r.chase?-6:-5,M())}function y(){e.current?.type==="voile"&&(e.state.auto=!0),M()}function M(){const x=e.current,b=e.state,T=x?.type==="voile",C=r.mode==="pied"&&e.boarding(r.x,r.z);if(Ne("dock").hidden=!C,Ne("back").hidden=!!x||!!C,Ne("hud").hidden=!x,Ne("scull").hidden=!T,Ne("fast").hidden=!["pied","vol"].includes(r.mode),C?p(C):l=c=h=null,!x)return;const z=Math.abs(b.twa),D=T?b.awa:i.state.windFrom-b.heading,L=i.state.windSpeed<.5,P=e.home(),R=P.distance<10,I=T?"↑ Border · ↓ Choquer":x.id==="kayak"?"↑ Pagayer · ↓ Dénager":x.id==="pedales"?"↑ Pédaler · ↓ Reculer":"↑ Gaz · ↓ Frein et recul";to("hudSpeed",Nf(b.u)),to("hudCap",Ff(b.heading)),to("windLabel",T?"Vent app.":"Vent"),to("hudWind",Nf(T?b.aws:i.state.windSpeed)+" nd"),Ne("windNeedle").style.transform="rotate("+D+"deg)",Ne("boom").style.transform="rotate("+(-b.side*b.boomAngle||0)+"deg)",Ne("noGo").style.display=Ne("boom").style.display=T?"":"none",Ne("auto").hidden=!T,Ne("auto").setAttribute("aria-pressed",String(b.auto));const F=z<35?"Face au vent":z<60?"Au près":z<80?"Bon plein":z<105?"Au travers":z<160?"Au largue":"Vent arrière";to("hudAllure",T?L?"Vent calme":F+" · "+Math.round(Math.abs(b.heel)*57.3)+"° de gîte":x.name);const V=x.type==="moteur"?b.throttle<-.01?"Marche arrière":b.throttle<.03?"Ralenti":(b.planing>.96?"Déjaugé · ":"Gaz ")+Math.round(b.throttle*100)+" %":Math.round(Math.abs(b.throttle)*(x.id==="kayak"?90:52))+(x.id==="kayak"?" coups/min":" tr/min"),j=L||z<35?"Espace pour godiller":b.luff>.53?"Voile qui faseye · ↑ border":(b.auto?"Écoute auto":"Écoute manuelle")+" · "+Math.round(b.boomAngle)+"°";to("hudSheet",e.blocking?"Obstacle · change de cap":T?j:V),to("hint","← → Barre   ·   "+I),Ne("changeView").lastElementChild.textContent=r.chase?"À bord":"Extérieur",Ne("land").firstElementChild.textContent=R?"E":"P",Ne("land").lastElementChild.textContent=R?"Débarquer":"Ponton",Ne("land").title="Retour au ponton · "+Math.round(P.distance)+" m · cap "+Ff(P.bearing)}for(const[x,b]of Object.entries({board:()=>m(),back:d,land:v,auto:y,changeView:g}))Ne(x).onclick=T=>{T.currentTarget.blur(),b()};Ne("view").addEventListener("change",()=>{l=null,M()}),addEventListener("keydown",x=>{if(!(Ne("chart").open||x.repeat||x.metaKey||x.ctrlKey||x.altKey||x.target.closest?.("input,select,textarea"))){if(x.code==="KeyP"){d();return}x.code==="KeyE"&&r.mode!=="vol"&&(e.current?e.home().distance<10&&v():m()),e.current&&(x.code==="KeyV"&&g(),x.code==="KeyR"&&y()),c&&/^Digit[1-6]$/.test(x.code)&&u(f[+x.code.at(-1)-1]?.id)}});const _=new q1,S=new Nt;let w;o.addEventListener("pointerdown",x=>{w=c?[x.clientX,x.clientY]:null}),o.addEventListener("pointerup",x=>{if(!c||!w||Math.hypot(x.clientX-w[0],x.clientY-w[1])>5)return;const b=o.getBoundingClientRect();S.set(2*(x.clientX-b.left)/b.width-1,1-2*(x.clientY-b.top)/b.height),_.setFromCamera(S,s);let T,C=39;for(const z of e.entries){if(!f.includes(z.spec))continue;const D=_.intersectObject(z.boat.group,!0).find(L=>L.object.visible&&!L.object.material.transparent);D&&D.distance<C&&(C=D.distance,T=z.spec.id)}T&&m(T)});const A=new Map;function E(){const x=t.touch;x.turn=x.forward=x.scull=x.fast=0;for(const b of A.values())for(const T of Object.keys(x))x[T]=uM(x[T]+Number(b[T]||0));for(const b of Ne("pad").querySelectorAll("button"))b.classList.toggle("held",[...A.values()].includes(b.dataset))}for(const x of Ne("pad").querySelectorAll("button"))x.addEventListener("pointerdown",b=>{b.preventDefault(),x.setPointerCapture(b.pointerId),A.set(b.pointerId,x.dataset),E()}),x.addEventListener("lostpointercapture",b=>{A.delete(b.pointerId),E()}),x.oncontextmenu=b=>b.preventDefault();return addEventListener("blur",()=>{A.clear(),E()}),Ne("navigation").hidden=!1,M(),{refresh:M,embark:m,home:d,get selected(){return l}}}const Nn=n=>document.getElementById(n),Oa=[[-768,-247.9],[-767.5,-248.9],[-765.2,-248.9],[-760.5,-248.2],[-757.5,-244],[-746,-244],[-744.3,-252],[-744,-270],[-743,-284],[-737,-291],[-725,-292],[-712,-280],[-700,-272],[-690,-282],[-680,-295],[-670,-312],[-662,-328],[-655,-341],[-651.2,-347.6],[-646.4,-355.2],[-647,-357.9]],kf={2:"Le portillon du jardin",4:"Le passage piéton",9:"Le carrefour de la base de voile",12:"Le club de voile",18:"La passerelle du ponton"},Of={caravelle:"Caravelle",dart:"Catamaran",optimist:"Optimist",kayak:"Kayak",zodiac:"Zodiac",pedales:"Pédalo",barque:"Canot rouge"},pM=(n,t)=>(Math.atan2(n,-t)*180/Math.PI+360)%360,mM=n=>(n+540)%360-180;function gM({controls:n,boat:t,instruments:e}){const i=n.state;let o=null;const s=speechSynthesis?.getVoices?speechSynthesis:null;function r(M){const _=Nn("simpleSay");if(_.textContent=M,_.classList.add("vu"),clearTimeout(r.t),r.t=setTimeout(()=>_.classList.remove("vu"),3500),!s||Nn("simple").dataset.voix==="non")return;s.cancel();const S=new SpeechSynthesisUtterance(M);S.lang="fr-FR",S.rate=.95;const w=s.getVoices().find(A=>A.lang?.startsWith("fr"));w&&(S.voice=w),s.speak(S)}function a(M){const _=Nn("view");_.value=M,_.dispatchEvent(new Event("change"))}function c(){f(),p(),a("papa"),r("Devant la maison bleue. Appuyez sur PONTON pour marcher jusqu'aux bateaux.")}function l(){f(),p(),a("fenetre"),r("À la fenêtre de l'étage.")}function h(){if(p(),t.current){e.home(),r("Retour au ponton.");return}if(o){f(),r("Arrêt.");return}if(i.mode==="pied"){let M=-1,_=30;if(Oa.forEach(([S,w],A)=>{const E=Math.hypot(S-i.x,w-i.z);E<_&&(_=E,M=A)}),M>=0&&M<Oa.length-1){o={i:M,said:new Set},r("En route vers le ponton de la base de voile.");return}}a("depart"),r("Au ponton de la base de voile. Appuyez sur BATEAUX pour monter à bord.")}function f(){o=null}function u(){f();const M=Nn("simpleBoats");if(!M.hidden){p();return}M.hidden=!1,r("Choisissez un bateau."),M.querySelector("button")?.focus()}function p(){Nn("simpleBoats").hidden=!0}function m(M){if(p(),t.current&&e.home(),a(M==="barque"?"amarrage":"depart"),e.refresh(),e.embark(M),!t.current){r("Impossible de monter à bord ici.");return}t.current.type==="voile"&&(t.state.auto=!0),r("À bord : "+Of[M]+". Flèches gauche et droite pour barrer. PONTON pour rentrer.")}function v(M,_,S){const w=E=>{E.preventDefault(),M.setPointerCapture?.(E.pointerId),n.touch[_]=S,M.classList.add("held")},A=()=>{n.touch[_]=0,M.classList.remove("held")};M.addEventListener("pointerdown",w),M.addEventListener("lostpointercapture",A),M.addEventListener("pointerup",A),M.oncontextmenu=E=>E.preventDefault()}const d=Nn("simpleBoats");for(const M of ur){const _=document.createElement("button");_.className="gros",_.textContent=Of[M.id]||M.name,_.onclick=()=>m(M.id),d.append(_)}const g=document.createElement("button");g.className="gros retour",g.textContent="Fermer",g.onclick=p,d.append(g);for(const[M,_]of Object.entries({sMaison:c,sFenetre:l,sPonton:h,sBateaux:u}))Nn(M).onclick=S=>{S.currentTarget.blur(),_()};v(Nn("sGauche"),"turn",-1),v(Nn("sDroite"),"turn",1),v(Nn("sAvant"),"forward",1),Nn("sVoix").onclick=M=>{const _=Nn("simple"),S=_.dataset.voix!=="non";_.dataset.voix=S?"non":"oui",M.currentTarget.setAttribute("aria-pressed",String(!S)),M.currentTarget.lastElementChild.textContent=S?"Voix coupée":"Voix",S?s?.cancel():r("Voix remise.")},addEventListener("keydown",M=>{M.code==="Escape"&&(p(),f())});function y(M){const _=!!t.current;if(Nn("simple").classList.toggle("abord",_),Nn("sPonton").lastElementChild.textContent=_?"Rentrer":o?"Arrêter":"Ponton",!o)return;if(i.mode!=="pied"||n.touch.turn||i.speed>.3){f();return}const[S,w]=Oa[o.i+1],A=S-i.x,E=w-i.z,x=Math.hypot(A,E);if(x<.25){o.i++,kf[o.i]&&r(kf[o.i]),o.i>=Oa.length-1&&(o=null,i.heading=We.heading-20,r("Vous êtes au ponton. Appuyez sur BATEAUX pour choisir un bateau."),e.refresh());return}const b=Math.min(x,1.3*M);i.x+=A/x*b,i.z+=E/x*b,i.heading+=mM(pM(A,E)-i.heading)*Math.min(1,M*2.2),i.pitch+=(-4-i.pitch)*Math.min(1,M*2)}return Nn("simple").hidden=!1,{update:y,dire:r}}const Lo=(n,t,e)=>new Y(n,t,e),vM=`
  vec3 bumpNormal(vec3 n, float h) {
    vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
    float dHx = dFdx(h), dHy = dFdy(h);
    vec3 r1 = cross(dpdy, n), r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);
    vec3 grad = sign(det) * (dHx * r1 + dHy * r2);
    return normalize(abs(det) * n - grad);
  }
`;function xM(){const n=new $t({color:2369323,roughness:.4,metalness:0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCube;
varying float vWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCube = position;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWy = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCube;
varying float vWy;
`+vM).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
        diffuseColor.rgb *= 1. + .25 * smoothstep(.22, .245, max(abs(vCube.x), abs(vCube.z))) * step(.15, vCube.y);`)},n}function MM(n,t,{minDepth:e=.3}={}){const i=new pe,o=[],s=.5;for(const w of t){const[A,E]=Ze(w.heading),[x,b]=Ze(w.heading+90),T=Math.round(w.length/s),C=Math.round(w.width/s),z=Math.PI/2-w.heading*Math.PI/180;for(let D=0;D<T;D++){let L=0;for(let P=0;P<C;P++){const R=w.align==="right"?(P+.5)*s:(P-(C-1)/2)*s,I=w.from[0]+A*(D+.5)*s+x*R,F=w.from[1]+E*(D+.5)*s+b*R;-n.heightAt(I,F)<e||(o.push([I,F,z]),L++)}if(L===0&&D>1)break}}const r=new Gi(new li(.49,.4,.49,1,.045),xM(),o.length);r.name="ponton-cubes";const a=new Ee,c=new fi,l=Lo(1,1,1),h=Lo(0,1,0),f=Ri(5);o.forEach(([w,A,E],x)=>{c.setFromAxisAngle(h,E+(f()-.5)*.02),r.setMatrixAt(x,a.compose(Lo(w,.07+.012*(f()-.5),A),c,l)),r.setColorAt(x,new Vt().setScalar(.9+.2*f()))}),i.add(r);const u=(w,A)=>`${Math.round(w*4)},${Math.round(A*4)}`,p=new Map;for(const[w,A,E]of o){const x=Math.cos(E),b=Math.sin(E);for(const[T,C]of[[-.25,-.25],[-.25,.25],[.25,-.25],[.25,.25]]){const z=w+T*x+C*b,D=A-T*b+C*x,L=u(z,D);p.set(L,{x:z,z:D,n:(p.get(L)?.n||0)+1})}}const m=[...p.values()],v=new Gi(new Xe(.055,.06,.03,10),new $t({color:3027253,roughness:.35}),m.length),d=new Gi(new Xe(.05,.05,.3,10),new $t({color:2040357,roughness:.5}),m.length);let g=0;m.forEach((w,A)=>{v.setMatrixAt(A,a.makeTranslation(w.x,.275,w.z)),w.n<4&&d.setMatrixAt(g++,a.makeTranslation(w.x,.1,w.z))}),d.count=g,i.add(v,d);const y=Qu([new Xe(.07,.08,.025,16).translate(0,.0125,0),new Xe(.04,.045,.11,14).translate(0,.08,0),new Xe(.065,.05,.035,16).translate(0,.15,0)]),M=[];for(const w of m)w.n===2&&M.length<60&&M.push(w);const _=M.filter((w,A)=>A%4===0),S=new Gi(y,new $t({color:15526627,roughness:.45}),_.length);return _.forEach((w,A)=>S.setMatrixAt(A,a.makeTranslation(w.x,.275,w.z))),i.add(S),i.userData.cells=o.length,i}function yM(n=.6,t=3){const e=new sa(n,3),i=e.attributes.position,o=Ri(t),s=Array.from({length:7},()=>[Lo(o()-.5,o()-.5,o()-.5).normalize(),.15+.2*o()]),r=new Float32Array(i.count*3),a=Lo(0,0,0);for(let c=0;c<i.count;c++){a.fromBufferAttribute(i,c);const l=a.clone().normalize();let h=1;for(const[p,m]of s)h+=m*Math.max(0,l.dot(p))**3;a.multiplyScalar(h),a.y*=.55,i.setXYZ(c,a.x,a.y,a.z);const f=Math.max(0,l.y-.1)*(.7+.3*Math.sin(a.x*13+a.z*7)),u=.36+.12*Math.sin(a.x*21+a.y*17);r.set([u*(1-f)+.2*f,u*(1-f)+.32*f,u*.95*(1-f)+.08*f],c*3)}return e.setAttribute("color",new rn(r,3)),e.computeVertexNormals(),new Tt(e,new $t({vertexColors:!0,roughness:.9}))}function _M(n,t){const e=new pe,i=new $t({color:2829873,roughness:.38,metalness:.55}),o=new $t({color:10922927,roughness:.45,metalness:.7}),s=Lo(n[0],n[1]+.22,n[2]),r=Lo(t[0],t[1]+.3,t[2]),a=s.clone().lerp(r,.55);e.add(new Tt(hn(s,a,.055,14),i),new Tt(hn(a.clone().lerp(s,.04),r,.045,14),i)),e.add(new Tt(hn(a.clone().lerp(s,.03),a.clone().lerp(r,.02),.065,14),i));const c=new Tt(new Re(.34,.025,.3),o);c.position.set(n[0],n[1]+.01,n[2]);const l=new Tt(new Re(.12,.18,.12),o);l.position.set(n[0],n[1]+.11,n[2]);const h=new Tt(new Xe(.03,.03,.2,10),o);h.rotation.x=Math.PI/2,h.position.set(n[0],n[1]+.2,n[2]),e.add(c,l,h);const f=new Y().subVectors(r,s).setY(0).normalize(),u=Lo(-f.z,0,f.x),p=r.clone().addScaledVector(u,-.42).setY(t[1]),m=r.clone().addScaledVector(u,.42).setY(t[1]);for(const d of[p,m])e.add(new Tt(hn(d,d.clone().setY(r.y+.06),.022,8),o));e.add(new Tt(hn(p.clone().setY(r.y+.06),m.clone().setY(r.y+.06),.022,8),o));for(const d of[p,m])e.add(new Tt(hn(d,d.clone().addScaledVector(f,-.45),.02,8),o));const v=new Tt(new Re(.14,.12,.14),o);return v.position.copy(r),e.add(v),e}function bM(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#c9bc98",t.fillRect(0,0,256,256);for(let o=0;o<256;o+=8)for(let s=o/8%2?4:0;s<256;s+=8)t.fillStyle="rgba(60,52,38,.75)",t.fillRect(s+2,o+2,3,3),t.fillStyle="rgba(255,250,230,.25)",t.fillRect(s+1,o+1,1,4);t.fillStyle="rgba(70,60,45,.8)",t.fillRect(0,0,256,2),t.fillRect(0,128,256,2),t.fillRect(0,0,2,256);const e=Ri(77);for(let o=0;o<60;o++)t.fillStyle=`rgba(${90+e()*40},${80+e()*30},${50+e()*20},${.05+.08*e()})`,t.beginPath(),t.arc(e()*256,e()*256,6+e()*26,0,7),t.fill();const i=new uo(n);return i.colorSpace=en,i.wrapS=i.wrapT=An,i.anisotropy=8,i}function wM({len:n=6.5,width:t=1.25,y0:e=.92,y1:i=.32,platAlong:o=2.6,platLeft:s=4.2,platRight:r=1.8}={}){const a=new pe,c=new $t({color:12896458,roughness:.32,metalness:.8}),l=bM(),h=new $t({color:16777215,map:l,roughness:.85}),f=Math.atan2(e-i,n),u=Math.hypot(n,e-i),p=new pe,m=new Re(u,.035,t);{const b=m.attributes.uv;for(let T=0;T<b.count;T++)b.setXY(T,b.getX(T)*u/1.2,b.getY(T)*t/1.2)}const v=new Tt(m,h);v.position.set(u/2,-.02,0),p.add(v);for(const b of[-t/2-.03,t/2+.03]){const T=new Tt(new Re(u,.16,.05),c);T.position.set(u/2,-.06,b),p.add(T)}const d=[];for(const b of[-t/2-.03,t/2+.03]){const T=Math.max(2,Math.round(u/1.1));for(let z=0;z<=T;z++){const D=.08+(u-.3)*z/T;d.push(new Re(.045,1,.045).translate(D,.5,b))}d.push(new Xe(.024,.024,u-.2,10).rotateZ(Math.PI/2).translate(u/2-.07,1,b));for(const z of[.22,.42,.62,.82])d.push(new Re(u-.2,.035,.012).translate(u/2-.07,z,b));const C=new Xe(.024,.024,1.15,10);C.rotateZ(-.75),C.translate(u+.2,.55,b),d.push(C)}p.add(new Tt(Qu(d.map(b=>b.index?b.toNonIndexed():b).map(b=>(b.deleteAttribute("uv"),b))),c)),p.rotation.z=-f,p.position.set(0,e,0),a.add(p);const g=new Tt(new Re(.8,.5,t+.5),new $t({color:10263187,roughness:.95}));g.position.set(-.3,e-.27,0);const y=new Tt(new Re(.9,.012,t+.1),new $t({color:14211804,map:i0(),roughness:.6,metalness:.25}));y.position.set(-.35,e+.006,0),a.add(g,y),a.userData.threshold=y;const M=new pe,_=s+r,S=new Re(o,.05,_);{const b=S.attributes.uv;for(let T=0;T<b.count;T++)b.setXY(T,b.getX(T)*o/1.2,b.getY(T)*_/1.2)}const w=new Tt(S,h);w.position.set(o/2,0,(r-s)/2),M.add(w);const A=new Tt(new Re(o+.06,.22,_+.06),c);A.position.set(o/2,-.13,(r-s)/2),M.add(A);const E=new $t({color:2764080,roughness:.6});for(let b=0;b<3;b++)for(let T=0;T<Math.round(_/1.2);T++){const C=new Tt(new li(.75,.45,1,2,.08),E);C.position.set(.45+b*.85,-.45,-s+.6+T*1.2),M.add(C)}const x=new $t({color:6539658,roughness:.35});for(const[b,T]of[[.4,-2.2],[1.9,-.9],[.25,1.3]]){const C=new Tt(new Jr(.11,.2,6,14),x);C.position.set(b,.2,T),M.add(C)}for(const[b,T]of[[.2,-s+.2],[o-.2,-s+.2],[o-.2,r-.2]]){const C=new Tt(new Re(.2,.05,.05),c);C.position.set(b,.05,T),M.add(C)}return M.position.set(n,i,0),a.add(M),a.userData.platform=M,a}const Bf=12,Vf=40,vl=8,SM=`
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
`,EM=`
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
`;function AM(n){const t=[],e=[],i=[],o=(r,a,c,l,h)=>{const f=t.length/3;for(let u=0;u<=r;u++)t.push(-.5,u/r,0,.5,u/r,0),e.push(a,c,l,h,a,c,l,h);for(let u=0;u<r;u++){const p=f+u*2;i.push(p,p+1,p+3,p,p+3,p+2)}};if(n===2)o(1,0,0,0,0),o(1,2,0,0,1);else{const r=n===0;o(r?6:3,0,0,0,0),(r?[[.13,.4],[.23,.45],[.33,.45],[.43,.43],[.53,.38],[.63,.38],[.72,.385],[.79,.357],[.86,.309],[.92,.261]]:[[.2,.44],[.38,.44],[.55,.37],[.7,.26]]).forEach(([l,h],f)=>o(r?8:3,1,l,f%2*Math.PI,h));const c=r?3:2;for(let l=0;l<c;l++)o(r?4:2,2,0,l*Math.PI/c,0)}const s=new Io;return s.setAttribute("position",new qt(t,3)),s.setAttribute("rp",new qt(e,4)),s.setIndex(i),s}function TM(n,t,e,{clumps:i,avoid:o}){const s=e?6e3:18e3,r=n.meta.lake,a=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],c=(R,I)=>{const F=Math.sin(R*.061+Math.sin(I*.043)*2.1)*Math.sin(I*.057-R*.019+1.3);return Math.max(0,F-.25)/.75},l=(R,I)=>{let F=.12*c(R*.7,I*.7)**2;for(const V of a)F+=V.w*Math.exp(-((R-V.x)**2+(I-V.z)**2)/(2*V.r*V.r))*(.35+.65*c(R*2.3,I*2.3));return F},h=(R,I,[F,V,j,Q,rt])=>{const dt=(Math.atan2(R-F,-(I-V))/Oe+360)%360;return Math.hypot(R-F,I-V)<rt&&dt>j&&dt<Q},f=(R,I,F)=>o.some(V=>F&&V.shoreOnly?!1:V.wedge?h(R,I,V.wedge):V.seg?Rx(R,I,V.seg)<V.r:Math.hypot(R-V.x,I-V.z)<V.r),u=Ri(2024),p=new Float32Array(s*4),m=new Float32Array(s*4);let v=0;const d=(R,I,F,V,j=!1,Q=!1)=>{const rt=n.heightAt(R,I);V&&rt<0&&(F-=rt),p.set([R,I,rt-.05,F],v*4),m.set([u()*6.28,.035+(Q?.133:.389)*u()*u(),u(),(j?-1:1)*(.0037+.0026*u())*(Q?1.7:1)],v*4),v++};for(const R of i)for(let I=0;I<R.n&&v<s;I++){const F=u()*6.283,V=R.r*Math.sqrt(u()),j=R.x+Math.cos(F)*V,Q=R.z+Math.sin(F)*V;f(j,Q,!0)||n.heightAt(j,Q)<-.75||d(j,Q,R.h[0]+(R.h[1]-R.h[0])*u(),!0,R.spent,R.lush)}const g=[r.outline,...r.islands||[]],y=[];let M=0;for(const R of g)for(let I=0;I<R.length;I++){const[F,V]=R[I],[j,Q]=R[(I+1)%R.length],rt=Math.hypot(j-F,Q-V),dt=Math.max(1,Math.round(rt/.5));for(let xt=0;xt<dt;xt++){const q=F+(j-F)*xt/dt,U=V+(Q-V)*xt/dt,O=l(q,U);O<.1||(y.push([q,U,(j-F)/rt,(Q-V)/rt,O]),M+=O)}}const _=(s-v)/Math.max(M,1e-6);for(const[R,I,F,V,j]of y){let Q=j*_;Q=Math.floor(Q)+(u()<Q%1?1:0);let rt=-V,dt=F;t(R+rt,I+dt)<t(R-rt,I-dt)&&(rt=-rt,dt=-dt);for(let xt=0;xt<Q&&v<s;xt++){const q=-3.2+4.2*Math.pow(u(),.8),U=(u()-.5)*.5,O=R+rt*q+F*U,W=I+dt*q+V*U,B=t(O,W);if(B<-3.4||B>1.3||n.heightAt(O,W)<-.6||f(O,W))continue;const K=Math.min(1,j/.5);d(O,W,(1.7+1.1*u())*(.72+.28*K))}}const S=ms.merge([Zt.fog,{time:{value:0},windForce:{value:.3},windDir:{value:new Nt(1,0)},sunDir:{value:new Y(0,1,0)},sunColor:{value:new Vt},skyLight:{value:new Vt},dry:{value:0},plumeAmount:{value:1},leafAmount:{value:1},screenH:{value:900},hardAlpha:{value:e?1:0}}]),w=(R,I)=>new Ke({uniforms:{...S,lodMin:{value:R},lodMax:{value:I}},vertexShader:SM,fragmentShader:EM,side:Pe,fog:!0,alphaToCoverage:!e}),A=(R,I,F,V,j,Q)=>{const rt=AM(R),dt=R===2?lu:Fi;rt.setAttribute("reed",new Qn(I,4).setUsage(dt)),rt.setAttribute("rshape",new Qn(F,4).setUsage(dt)),rt.instanceCount=V,rt.boundingSphere=new mi(new Y,1e5);const xt=new Tt(rt,w(j,Q));return xt.frustumCulled=!1,xt},E=A(2,p.slice(0,v*4),m.slice(0,v*4),v,Vf,1e9);E.name="roseaux-loin";const x=(R,I,F,V)=>{const j=new Float32Array(Math.max(4,v*4)),Q=new Float32Array(Math.max(4,v*4)),rt=A(R,j,Q,0,I,F);return rt.name=V,{m:rt,rA:j,sA:Q,lo:Math.max(0,I-vl),hi:F+vl}},b=[x(0,-1,Bf,"roseaux-pres"),x(1,Bf,Vf,"roseaux-moyen")],T=new pe;T.name="roseaux",T.add(E,...b.map(R=>R.m));const C=new Y,z=new Y(1e9,0,1e9);let D=!1;E.onBeforeRender=(R,I,F)=>{F.getWorldPosition(C),D=!0};function L(R){if(!(!R&&(!D||Math.hypot(C.x-z.x,C.z-z.z)<vl*.5))){z.copy(C);for(const I of b){let F=0;const V=I.lo*I.lo,j=I.hi*I.hi;for(let rt=0;rt<v;rt++){const dt=p[rt*4]-C.x,xt=p[rt*4+1]-C.z,q=dt*dt+xt*xt;if(!(q>j||q<V)){for(let U=0;U<4;U++)I.rA[F*4+U]=p[rt*4+U],I.sA[F*4+U]=m[rt*4+U];F++}}const Q=I.m.geometry;Q.attributes.reed.needsUpdate=!0,Q.attributes.rshape.needsUpdate=!0,Q.instanceCount=F}}}function P(R,I){C.set(R,0,I),D=!0,L(!0)}return{mesh:T,uniforms:S,count:v,select:L,at:P,far:E,tiers:b.map(R=>R.m),positions:p.subarray(0,v*4)}}function CM(){const n=document.createElement("canvas");n.width=256,n.height=64;const t=n.getContext("2d"),e=Ri(77);for(let o=0;o<4;o++){if(t.save(),t.translate(32+o*64,32),t.fillStyle="#e6e6e6",t.beginPath(),o%2===0)for(let s=0;s<=10;s++){const r=-Math.PI/2+s/10*Math.PI*2,a=s%2===0?27:13+4*e();t.lineTo(Math.cos(r)*a,Math.sin(r)*a*.95)}else for(let s=0;s<=24;s++){const r=s/24*Math.PI*2,a=o===1?1+.12*Math.sin(r*7):1;t.lineTo(Math.cos(r)*14*a,Math.sin(r)*27*a)}t.fill(),t.strokeStyle="rgba(90,70,50,.7)",t.save(),t.clip();for(let s=0;s<64;s++)t.fillStyle="rgba(68,53,24,"+(.06+.32*e())+")",t.beginPath(),t.ellipse(47*e()-23,54*e()-27,.4+4*e()**3,.3+5*e()**2,4*e(),0,Math.PI*2),t.fill();for(let s=0;s<7;s++){t.lineWidth=.64,t.strokeStyle="rgba(90,64,27,.56)";for(const r of[-1,1])t.beginPath(),t.moveTo(0,20-6*s),t.quadraticCurveTo(6*r,17-6*s,21*r,7-6*s),t.stroke()}t.restore(),t.strokeStyle="rgba(90,67,31,.7)",t.lineWidth=1.3,t.beginPath(),t.moveTo(0,26),t.lineTo(0,-24),t.stroke(),t.restore()}const i=new uo(n);return i.colorSpace=en,i}function RM(n,t,e){const i=new ei(1,1,4,4);i.rotateX(-Math.PI/2);{const l=i.attributes.position;for(let h=0;h<l.count;h++){const f=l.getX(h),u=l.getZ(h);l.setY(h,.22*f*f+.23*u*u+.27*f*u+.019*Math.sin(f*11+u*2))}i.computeVertexNormals()}const o=CM(),s=new pe,r=[],a=Ri(123),c=[[.3,.12,.04],[.36,.16,.05],[.24,.1,.04],[.45,.3,.08],[.2,.09,.035],[.33,.14,.04]];for(let l=0;l<4;l++){const h=i.clone(),f=h.attributes.uv;for(let S=0;S<f.count;S++)f.setX(S,(l+f.getX(S))/4);const u=new $t({map:o,alphaTest:.5,side:Pe,roughness:.85}),p=new Gi(h,u,Math.ceil(e/4));let m=0;const v=new Ee,d=new fi,g=new ti,y=new Y,M=new Y,_=new Vt;for(const{x:S,z:w,heading:A,radius:E,spread:x,share:b=1,size:T=1,tone:C=1}of t){const z=Math.min(p.instanceMatrix.count-m,Math.ceil(e/4/t.length*b));let D=0;for(let L=0;L<z&&D<z*6;D++){const P=(A+(a()*2-1)*x)*Oe,R=1+Math.pow(a(),.7)*E,I=S+Math.sin(P)*R,F=w-Math.cos(P)*R,V=n.groundAt(I,F);if(V<.055)continue;let j=0;if(I<-530&&F>215){const dt=Math.abs(I+555.86+.175*(F-252.34)),xt=F-252.34+.175*(I+555.86);if(dt<.75&&(xt<.82||a()<.9-.31*dt))continue;j=fe.smoothstep(dt,.45,1.07)*a()**2}const Q=(.103+.162*a())*T;y.set(I,V+.004+.026*j,F),g.set((a()-.5)*(.17+.71*j),a()*6.28,(a()-.5)*(.25+.7*j),"YXZ"),d.setFromEuler(g),M.set(Q,Q*(.5+1.4*a()),Q*(.77+.46*a())),p.setMatrixAt(m,v.compose(y,d,M));const rt=c[Math.floor(a()*c.length)];_.setRGB(rt[0],rt[1]*C,rt[2]*C).multiplyScalar((.38+1.14*a())*(.55+.45*C)*(.85+.8*j)),p.setColorAt(m,_),m++,L++}}p.count=m,p.userData.total=m,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.computeBoundingSphere(),s.add(p),r.push(p)}return{group:s,meshes:r}}function PM(n,t,e,i,o,s,r,a){const[c,l]=Ze(o),[h,f]=Ze(o+90),u=(A,E)=>n.heightAt(e+c*A+h*E,i+l*A+f*E),p=u(s,0),m=u(-s,0),v=u(0,r),d=u(0,-r);t.position.set(e,Math.max((p+m+v+d)/4,-.05)+a,i),t.rotation.order="YZX",t.rotation.y=rr(o),t.rotation.z=Math.atan2(p-m,2*s),t.rotation.x=-Math.atan2(v-d,2*r);const g=n.groundAt??n.heightAt;t.updateMatrixWorld(!0);const y=new Y;let M=1/0;t.traverse(A=>{if(!A.isMesh)return;const E=A.geometry.attributes.position;for(let x=0;x<E.count;x++)y.fromBufferAttribute(E,x).applyMatrix4(A.matrixWorld),M=Math.min(M,y.y-g(y.x,y.z))}),t.position.y+=a-M-.024,t.updateMatrixWorld(!0);const _=LM(s,r),S=t.matrixWorld.clone().invert(),w=_.geometry.attributes.position;for(let A=0;A<w.count;A++)y.fromBufferAttribute(w,A).applyMatrix4(t.matrixWorld),y.y=g(y.x,y.z)+.007,y.applyMatrix4(S),w.setXYZ(A,y.x,y.y,y.z);t.add(_)}let ks;function LM(n,t){if(!ks){const o=new Uint8Array(16384);for(let s=0;s<64;s++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,c=(s+.5)/64*2-1,l=(Math.abs(a)**3+Math.abs(c)**3)**(1/3),h=1-fe.smoothstep(l,.43,.97);o.set([0,0,0,Math.round(255*h)],(r+s*64)*4)}ks=new Gn(o,64,64),ks.needsUpdate=!0,ks.magFilter=ks.minFilter=je}const e=new Tt(new ei(n*2.52,t*2.84,15,11).rotateX(-Math.PI/2),new vc({map:ks,transparent:!0,opacity:.85,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-4}));return e.name="ombre-contact",e.renderOrder=1,e}function DM(n,t,{low:e,shoreAt:i,orthoColor:o}){const s=new pe;s.name="objets";const r=[],a=[],c=[];for(const[m,v]of[[-697.2,-452.3],[-664.58,-334.97],[-657,-348.5],[-732.9,-187.8],[-368.5,293],[-701.28,-259.43],[-556.5,256.2],[-557.4,261.1],[-703.18,-271.8]])a.push({x:m,z:v,r:2.2});const l=(m,v)=>(m.name=v,s.add(m),m),h=(m,v,d,g,y,M=0)=>{const{halfL:_,halfW:S}=m.userData.size;return PM(n,m,d,g,y,_,S,M),a.push({x:d,z:g,r:_+.6}),l(m,v)};{const g=h(o0({name:!0}),"Louisette",-697.94,-258.06,311),[y,M]=Ze(110),_=[-697.94-y*2.97,-258.06-M*2.97];a.push({seg:[_,[-697.94,-258.06]],r:1.5});const[S,w]=Ze(85.7);h(tc({hull:15921644,hood:13115436,number:1,flag:!0}),"pedalo-greve",_[0]+S*4.22,_[1]+w*4.22,111);const[A,E]=Ze(136);c.push({x:_[0]+A*5.6,z:_[1]+E*5.6,r:1.33,n:680,h:[1.97,2.67],lush:!0}),g.updateMatrixWorld(!0);const x=g.localToWorld(g.userData.towing.clone()),b=new Gi(new Oo(.0164,.0032,6,12).scale(1.54,1,1),new $t({color:8947579,metalness:.65,roughness:.393}),36),T=new ln;let C=x;for(let z=0;z<b.count;z++){const D=(z+1)*.039,L=-(.083*D+.913*Math.max(0,D-.11)),P=x.x+L,R=x.z-.277*D+.11*Math.sin(5.1*D),I=new Y(P,Math.max(x.y-D,(n.groundAt??n.heightAt)(P,R)+.016),R);T.position.copy(C).lerp(I,.5),T.quaternion.setFromUnitVectors(new Y(1,0,0),I.clone().sub(C).normalize()),T.rotateX(z%2*Math.PI*.5+.32),T.updateMatrix(),b.setMatrixAt(z,T.matrix),C=I}s.add(b),g.userData.camera=_}{const[d,g]=Ze(30),y=-684.08,M=-285.1,_=[11542874,3120708,13377575,3120708,11542874,15778841,13377575,15778841],S=(w,A,E=.05)=>{const[x,b]=Ze(120);for(let T=-8;T<12;T+=.1)if(n.heightAt(w+x*T,A+b*T)<E)return[w+x*T,A+b*T];return[w,A]};_.forEach((w,A)=>{const E=(A-(_.length-1)/2)*1.75,[x,b]=S(y+d*E,M+g*E),[T,C]=Ze(300);h(tc({hull:w,hood:15987695,detail:!1,number:A+2}),`pedalo${A}`,x+T*.16,b+C*.16,300+(A%3-1)*4)});for(let w=0;w<9;w++){const A=9+w*1.35,[E,x]=S(y+d*A,M+g*A),[b,T]=Ze(300);h(s0({trolley:w===3||w===7}),`optimist${w}`,E+b*(2.2+.25*(w%2)),x+T*(2.2+.25*(w%2)),300+(w%2?3:-2))}}{const m=[-660.5,-328.9],[v,d]=Ze(156);h(r0(),"catamaran",m[0]+v*11,m[1]+d*11,60,0)}{const m=[-557.4,261.1],v=Wi.heading,[d,g]=Ze(v),[y,M]=Ze(v+90),{x:_,z:S}=Wi,w=l(wM({len:6.5,width:1.25,y0:n.heightAt(_,S)+.04,y1:.32}),"ponton-amarrage");w.position.set(_,0,S),w.rotation.y=rr(v),a.push({seg:[[_,S],[_+d*10,S+g*10]],r:1.4},{seg:[m,[_,S]],r:1.8}),a.push({seg:[[_+d*6.5-y*4.4,S+g*6.5-M*4.4],[_+d*6.5+y*2,S+g*6.5+M*2]],r:2.4}),c.push({x:_+y*2.46+d*1.29,z:S+M*2.46+g*1.29,r:1.23,n:199,h:[.52,.98],spent:!0});const A=_+y*4.83+d*6.72,E=S+M*4.83+g*6.72;a.push({x:A,z:E,r:2.2})}{const m=[-651,-272],v=309,[d,g]=Ze(v),[y,M]=Ze(v+90),_=m[0]+d*.155+y*.209,S=m[1]+g*.155+M*.209,w=l(tc({hull:16053230,hood:16053230}),"pedalo-photographe");w.position.set(_,-.12,S),w.userData.observer=!0,w.rotation.y=rr(v),r.push({obj:w,x:_,z:S,base:-.12,k:.8,phase:1})}{const m=[We.x,We.z],v=We.heading,d=26,g=2,y=1.5,[M,_]=Ze(v),[S,w]=Ze(v+90),A=[m[0]+M*(d-y/2)+S*g/2,m[1]+_*(d-y/2)+w*g/2],E=l(MM(n,[{from:m,heading:v,length:d,width:g,align:"center"},{from:A,heading:v+90,length:14,width:y,align:"center"}]),"ponton-flottant");r.push({obj:E,x:m[0]+M*13,z:m[1]+_*13,base:0,k:.35,phase:0}),a.push({seg:[m,[m[0]+M*d,m[1]+_*d]],r:2.2},{seg:[A,[A[0]+S*8,A[1]+w*8]],r:1.8});const x=[m[0]+M*1.2+S*(g/2-.25),m[1]+_*1.2+w*(g/2-.25)];let b=x;for(let L=0;L<15;L+=.25){const P=[x[0]+S*L,x[1]+w*L];if(n.heightAt(P[0],P[1])>.15){b=P;break}}const T=n.heightAt(b[0],b[1]);l(yM(.62,9),"rocher-bras").position.set(b[0],T+.05,b[1]),l(_M([b[0],T+.32,b[1]],[x[0],.27,x[1]]),"bras-ponton"),a.push({seg:[x,b],r:1.5}),s.add(x3());const z=We.at(cr,$d),D=We.at(cr,.55);a.push({seg:[[z.x,z.z],[D.x,D.z]],r:1.55}),s.userData.pontoon={W:m,E:A,anchor:b,cells:E.userData.cells}}const f=RM(n,[{x:-557.4,z:261.1,heading:10,radius:8,spread:80},{x:-556.65,z:256.66,heading:10,radius:3.35,spread:57,share:1.6},{x:-650.5,z:-350.5,heading:40,radius:5,spread:90},{x:-368.5,z:294.8,heading:40,radius:6,spread:100,share:.3,size:.55,tone:.75}],e?3600:11e3);s.add(f.group);{const m=[-697.2,-452.3],[v,d]=Ze(99);c.push({x:m[0]+v*6,z:m[1]+d*6,r:1.9,n:260,h:[1.1,1.8]}),a.push({wedge:[m[0],m[1],109,140,40],shoreOnly:!0})}c.push({x:-728.33,z:-188.43,r:.74,n:38,h:[.97,1.61],spent:!0});{const m=[-368.5,294.8];a.push({wedge:[m[0],m[1],8,41,70]});for(const[v,d,g,y]of[[58,3.5,2.2,420],[75,3,1.8,300],[-2,2.2,1,90]]){const[M,_]=Ze(v);c.push({x:m[0]+M*d,z:m[1]+_*d,r:g,n:y,h:[2.4,3.4]})}}const u=TM(n,i,e,{clumps:c,avoid:a});s.add(u.mesh),s.userData.where={};for(const m of s.children)m.name&&(s.userData.where[m.name]=[+m.position.x.toFixed(1),+m.position.z.toFixed(1)]);s.userData.reeds=u.count,s.userData.triangles=()=>Lx(s),s.userData.reedsAt=u.at;function p(m,v,d,g,y){const M=u.uniforms;u.select(),M.time.value=v,M.screenH.value=innerHeight*Math.min(devicePixelRatio,2),M.sunDir.value.copy(d.sunDir),M.sunColor.value.copy(d.sunColor),M.skyLight.value.copy(d.skyLight),t?.state&&(M.windDir.value.copy(t.state.dir),M.windForce.value=Math.min(1.2,.1+t.state.U/7));const _=Px(g.month,g.day);M.dry.value=_<200?1-Is(105,150,_)*.85:Is(235,290,_),M.plumeAmount.value=_>=215||_<100?1:0,M.leafAmount.value=_<200?.3+.7*Is(95,140,_):1-.65*Is(310,360,_);const S=_>=200?Is(285,310,_):1-Is(0,35,_);for(const w of f.meshes)w.count=Math.round(w.userData.total*S);f.group.visible=S>0;for(const w of r){w.obj.userData.observer&&y&&(w.obj.visible=Math.hypot(y.position.x-w.x,y.position.z-w.z)<3);const A=t.heightAt(w.x,w.z);w.obj.position.y=w.base+A*w.k+.01*Math.sin(v*1.1+w.phase)}}return{group:s,update:p}}const ih={lat:47.635,lon:6.1173},an=Math.PI/180,Su=.725607765*(ih.lon-3);function Hf(n,t){const e=new Date(Date.UTC(n,t+1,0));return e.getUTCDate()-e.getUTCDay()}function h0(n,t,e,i){const o=Hf(n,2),s=Hf(n,9);return t>2&&t<9||t===2&&(e>o||e===o&&i>=2)||t===9&&(e<s||e===s&&i<3)?2:1}function f0(n,t,e,i,{lat:o,lon:s}=ih){const r=i-h0(n,t,e,i),c=(Date.UTC(n,t,e)/864e5+24405875e-1+r/24-2451545)/36525,l=(280.46646+c*(36000.76983+c*3032e-7))%360,h=357.52911+c*(35999.05029-1537e-7*c),f=.016708634-c*(42037e-9+1267e-10*c),u=Math.sin(h*an)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*h*an)*(.019993-101e-6*c)+Math.sin(3*h*an)*289e-6,p=l+u-.00569-.00478*Math.sin((125.04-1934.136*c)*an),m=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos((125.04-1934.136*c)*an),v=Math.asin(Math.sin(m*an)*Math.sin(p*an)),d=Math.tan(m*an/2)**2,g=4/an*(d*Math.sin(2*l*an)-2*f*Math.sin(h*an)+4*f*d*Math.sin(h*an)*Math.cos(2*l*an)-.5*d*d*Math.sin(4*l*an)-1.25*f*f*Math.sin(2*h*an)),M=((r*60+g+4*s)/4-180)*an,_=o*an,S=Math.sin(_)*Math.sin(v)+Math.cos(_)*Math.cos(v)*Math.cos(M),w=Math.asin(Math.max(-1,Math.min(1,S))),A=Math.atan2(Math.sin(M),Math.cos(M)*Math.sin(_)-Math.tan(v)*Math.cos(_))+Math.PI,E=Math.cos(w);return{elevation:w/an,azimuth:A/an,direction:{x:E*Math.sin(A-Su*an),y:Math.sin(w),z:-E*Math.cos(A-Su*an)}}}function zM(n,t,e){const i=s=>f0(n,t,e,s).elevation+.833,o=(s,r)=>{for(let a=0;a<40;a++){const c=(s+r)/2;i(s)<0==i(c)<0?s=c:r=c}return(s+r)/2};return{sunrise:o(2,13),sunset:o(13,23.5)}}const ie=Math.PI/180,_i=n=>(n%360+360)%360;function IM(n,t,e,i,{lat:o,lon:s}=ih){const r=i-h0(n,t,e,i),a=Date.UTC(n,t,e)/864e5-Date.UTC(1999,11,31)/864e5+r/24,c=_i(125.1228-.0529538083*a),l=5.1454,h=_i(318.0634+.1643573223*a),f=60.2666,u=.0549,p=_i(115.3654+13.0649929509*a),m=_i(282.9404+470935e-10*a),v=_i(356.047+.9856002585*a);let d=p+u/ie*Math.sin(p*ie)*(1+u*Math.cos(p*ie));for(let $=0;$<5;$++)d=d-(d-u/ie*Math.sin(d*ie)-p)/(1-u*Math.cos(d*ie));const g=f*(Math.cos(d*ie)-u),y=f*Math.sqrt(1-u*u)*Math.sin(d*ie),M=Math.atan2(y,g)/ie,_=Math.hypot(g,y),S=_*(Math.cos(c*ie)*Math.cos((M+h)*ie)-Math.sin(c*ie)*Math.sin((M+h)*ie)*Math.cos(l*ie)),w=_*(Math.sin(c*ie)*Math.cos((M+h)*ie)+Math.cos(c*ie)*Math.sin((M+h)*ie)*Math.cos(l*ie)),A=_*Math.sin((M+h)*ie)*Math.sin(l*ie);let E=Math.atan2(w,S)/ie,x=Math.atan2(A,Math.hypot(S,w))/ie;const b=_i(v+m),T=_i(p+h+c),C=_i(T-b),z=_i(T-c);E+=-1.274*Math.sin((p-2*C)*ie)+.658*Math.sin(2*C*ie)-.186*Math.sin(v*ie)-.059*Math.sin((2*p-2*C)*ie)-.057*Math.sin((p-2*C+v)*ie)+.053*Math.sin((p+2*C)*ie)+.046*Math.sin((2*C-v)*ie)+.041*Math.sin((p-v)*ie)-.035*Math.sin(C*ie),x+=-.173*Math.sin((z-2*C)*ie)-.055*Math.sin((p-z-2*C)*ie)-.046*Math.sin((p+z-2*C)*ie);const D=23.4393-3563e-10*a,L=Math.cos(E*ie)*Math.cos(x*ie),P=Math.sin(E*ie)*Math.cos(x*ie)*Math.cos(D*ie)-Math.sin(x*ie)*Math.sin(D*ie),R=Math.sin(E*ie)*Math.cos(x*ie)*Math.sin(D*ie)+Math.sin(x*ie)*Math.cos(D*ie),I=Math.atan2(P,L)/ie,F=Math.atan2(R,Math.hypot(L,P))/ie,j=_i(b+180)/15+r+s/15,Q=_i(j*15-I),rt=Math.cos(Q*ie)*Math.cos(F*ie),dt=Math.sin(Q*ie)*Math.cos(F*ie),xt=Math.sin(F*ie),q=rt*Math.sin(o*ie)-xt*Math.cos(o*ie),U=rt*Math.cos(o*ie)+xt*Math.sin(o*ie);let O=Math.asin(U)/ie;O-=Math.asin(1/_)/ie*Math.cos(O*ie);const W=_i(Math.atan2(dt,q)/ie+180),B=Math.acos(Math.cos((E-b)*ie)*Math.cos(x*ie))/ie,K=(1-Math.cos(B*ie))/2;O>-1&&O<85&&(O+=1.02/(60*Math.tan((O+10.3/(O+5.11))*ie)));const et=(W-Su)*ie,N=Math.cos(O*ie);return{elevation:O,azimuth:W,phase:K,direction:{x:N*Math.sin(et),y:Math.sin(O*ie),z:-N*Math.cos(et)}}}const UM=`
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
`,FM=`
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
`,NM=`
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
`;async function kM(n,{low:t}){const e=new pe;e.name="nuit";const i=await(await fetch(n.url("buildings.json"))).json(),o=Array.isArray(i)?i:i.buildings||[];let s=4242;const r=()=>(s=s*16807%2147483647)/2147483647,a=[],c=[];let l=null;for(const m of o){const v=m.r||[];if(!v.length)continue;const d=v.reduce((_,S)=>_+S[0],0)/v.length,g=v.reduce((_,S)=>_+S[1],0)/v.length;m.u==="Religieux"&&Math.hypot(d-2657,g-525)<30&&(l={x:d,z:g,h:m.h||12});const y=Math.abs(v.reduce((_,S,w)=>{const A=v[(w+1)%v.length];return _+S[0]*A[1]-A[0]*S[1]},0))/2,M=(r()<.9?1+(r()<.55?1:0):0)+Math.min(6,Math.floor(y/250));for(let _=0;_<M;_++){const S=v[Math.floor(r()*v.length)],w=d+(S[0]-d)*(.8+.5*r()),A=g+(S[1]-g)*(.8+.5*r());a.push(w,n.heightAt(w,A)+3.5+6.5*r(),A),c.push(r()<.82?0:1,1+1.1*r(),r(),0)}}const h=new we;h.setAttribute("position",new qt(a,3)),h.setAttribute("lamp",new qt(c,4));const f={night:{value:0},pixelRatio:{value:Math.min(devicePixelRatio,2)}},u=new Td(h,new Ke({uniforms:f,vertexShader:UM,fragmentShader:FM,transparent:!0,depthWrite:!1,blending:nc}));if(u.frustumCulled=!1,e.add(u),l){const m=l.h*2.4,v=new ei(l.h*1.72,m),d=new Ke({uniforms:f,transparent:!0,depthWrite:!1,blending:nc,vertexShader:`varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:NM}),g=new Tt(v,d);g.position.set(l.x,n.heightAt(l.x,l.z)+m/2-1,l.z),g.onBeforeRender=(y,M,_)=>{g.rotation.y=Math.atan2(_.position.x-g.position.x,_.position.z-g.position.z)},e.add(g)}function p(m){f.night.value=m,e.visible=m>.01}return{group:e,update:p}}const Bo=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Jt=(n,t,e)=>{const i=Bo((e-n)/(t-n));return i*i*(3-2*i)},Un=(n,t,e)=>n+(t-n)*e,OM=n=>{const t=new Vt(n);return[t.r,t.g,t.b]},Wt=n=>OM(n),Me=(n,t,e)=>[Un(n[0],t[0],e),Un(n[1],t[1],e),Un(n[2],t[2],e)];function Ce(n,t,{rz:e=0,ry:i=0,mirror:o=!1}={}){const s=Math.cos(e),r=Math.sin(e),a=Math.cos(i),c=Math.sin(i);return(l,h,f)=>{o&&(f=Math.abs(f));let u=l-n[0],p=h-n[1],m=f-n[2];const v=u*a+m*c,d=-u*c+m*a,g=v*s+p*r,y=-v*r+p*s,M=g/t[0],_=y/t[1],S=d/t[2],w=Math.sqrt(M*M+_*_+S*S),A=g/(t[0]*t[0]),E=y/(t[1]*t[1]),x=d/(t[2]*t[2]),b=Math.sqrt(A*A+E*E+x*x)||1e-9;return w*(w-1)/b}}function hr(n,t,e,i,{mirror:o=!1}={}){const s=t[0]-n[0],r=t[1]-n[1],a=t[2]-n[2],c=s*s+r*r+a*a,l=e-i,h=c-l*l,f=1/c;return(u,p,m)=>{o&&(m=Math.abs(m));const v=u-n[0],d=p-n[1],g=m-n[2],y=v*s+d*r+g*a,M=y-c,_=v*c-s*y,S=d*c-r*y,w=g*c-a*y,A=_*_+S*S+w*w,E=y*y*c,x=M*M*c,b=Math.sign(l)*l*l*A;return Math.sign(M)*h*x>b?Math.sqrt(A+x)*f-i:Math.sign(y)*h*E<b?Math.sqrt(A+E)*f-e:(Math.sqrt(A*h*f)+y*l)*f-e}}function d0(n,t=0,e=28){const i=new di(n.map(l=>new Y(l[0],l[1],l[2])),!1,"centripetal"),o=l=>{const h=l*(n.length-1),f=Math.min(n.length-2,Math.floor(h)),u=h-f,p=u*u*(3-2*u);return n[f][3]+(n[f+1][3]-n[f][3])*p},s=Array.from({length:e+1},(l,h)=>{const f=h/e,u=i.getPoint(f);return[u.x,u.y,u.z,o(f)]}),r=[];for(let l=0;l<e;l++)r.push(hr(s[l],s[l+1],s[l][3],s[l+1][3]));let a=[1e9,1e9,1e9],c=[-1e9,-1e9,-1e9];for(const l of s)for(let h=0;h<3;h++)a[h]=Math.min(a[h],l[h]-l[3]),c[h]=Math.max(c[h],l[h]+l[3]);return(l,h,f)=>{const u=Math.max(a[0]-l,0,l-c[0]),p=Math.max(a[1]-h,0,h-c[1]),m=Math.max(a[2]-f,0,f-c[2]),v=Math.hypot(u,p,m);if(v>.05)return v;let d=r[0](l,h,f);for(let g=1;g<e;g++)d=Eu(d,r[g](l,h,f),t);return d}}function Eu(n,t,e){if(e<=0)return Math.min(n,t);const i=Bo(.5+.5*(t-n)/e);return Un(t,n,i)-e*i*(1-i)}class Vo{constructor(t=1){this.parts=[],this.k=t}add(t,e,i=0){return this.parts.push({name:t,f:e,k:i}),this}sub(t,e,i=0){return this.parts.push({name:t,f:e,k:i,sub:!0}),this}d(t,e,i){const o=this.k;t/=o,e/=o,i/=o;let s=1e9;for(const r of this.parts){const a=r.f(t,e,i);r.sub?s=-Eu(-s,a,r.k):s=Eu(s,a,r.k)}return s*o}only(t){const e=new Vo(this.k);return e.parts=this.parts.filter(i=>t.includes(i.name)),(i,o,s)=>e.d(i,o,s)}nearest2(t,e,i){t/=this.k,e/=this.k,i/=this.k;let o=null,s=1e9,r=null,a=1e9;for(const c of this.parts){if(c.sub)continue;const l=c.f(t,e,i);l<s?(r=o,a=s,o=c.name,s=l):l<a&&(r=c.name,a=l)}return[o,s,r,a]}nearest(t,e,i){t/=this.k,e/=this.k,i/=this.k;let o=null,s=1e9;for(const r of this.parts){if(r.sub)continue;const a=r.f(t,e,i);a<s&&(s=a,o=r.name)}return o}}const xl=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],BM=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function p0(n,t,e,{clipY:i=-1e9}={}){const[o,s,r,a,c,l]=t,h=Math.ceil((a-o)/e)+1,f=Math.ceil((c-s)/e)+1,u=Math.ceil((l-r)/e)+1,p=new Float32Array(h*f*u),m=(E,x,b)=>E+h*(x+f*b);for(let E=0;E<u;E++)for(let x=0;x<f;x++)for(let b=0;b<h;b++)p[m(b,x,E)]=n(o+b*e,s+x*e,r+E*e);const v=new Int32Array((h-1)*(f-1)*(u-1)).fill(-1),d=(E,x,b)=>E+(h-1)*(x+(f-1)*b),g=[],y=new Float32Array(8);for(let E=0;E<u-1;E++)for(let x=0;x<f-1;x++)for(let b=0;b<h-1;b++){let T=0;for(let P=0;P<8;P++){const[R,I,F]=xl[P];y[P]=p[m(b+R,x+I,E+F)],y[P]<0&&(T|=1<<P)}if(T===0||T===255)continue;let C=0,z=0,D=0,L=0;for(const[P,R]of BM){if(y[P]<0==y[R]<0)continue;const I=y[P]/(y[P]-y[R]),F=xl[P],V=xl[R];C+=F[0]+(V[0]-F[0])*I,z+=F[1]+(V[1]-F[1])*I,D+=F[2]+(V[2]-F[2])*I,L++}v[d(b,x,E)]=g.length/3,g.push(o+(b+C/L)*e,s+(x+z/L)*e,r+(E+D/L)*e)}const M=e*.25,_=(E,x,b)=>{const T=n(E+M,x,b)-n(E-M,x,b),C=n(E,x+M,b)-n(E,x-M,b),z=n(E,x,b+M)-n(E,x,b-M),D=Math.hypot(T,C,z)||1;return[T/D,C/D,z/D]},S=new Float32Array(g.length);for(let E=0;E<g.length;E+=3){let x=g[E],b=g[E+1],T=g[E+2];for(let z=0;z<3;z++){const D=n(x,b,T),L=_(x,b,T),P=Bo(D,-e,e);x-=L[0]*P,b-=L[1]*P,T-=L[2]*P}g[E]=x,g[E+1]=b,g[E+2]=T;const C=_(x,b,T);S[E]=C[0],S[E+1]=C[1],S[E+2]=C[2]}const w=[],A=(E,x,b,T,C)=>{E<0||x<0||b<0||T<0||g[E*3+1]<i&&g[x*3+1]<i&&g[b*3+1]<i&&g[T*3+1]<i||(C?w.push(E,b,x,E,T,b):w.push(E,x,b,E,b,T))};for(let E=1;E<u-1;E++)for(let x=1;x<f-1;x++)for(let b=0;b<h-1;b++){const T=p[m(b,x,E)]<0,C=p[m(b+1,x,E)]<0;T!==C&&A(v[d(b,x-1,E-1)],v[d(b,x,E-1)],v[d(b,x,E)],v[d(b,x-1,E)],!T)}for(let E=1;E<u-1;E++)for(let x=0;x<f-1;x++)for(let b=1;b<h-1;b++){const T=p[m(b,x,E)]<0,C=p[m(b,x+1,E)]<0;T!==C&&A(v[d(b-1,x,E-1)],v[d(b-1,x,E)],v[d(b,x,E)],v[d(b,x,E-1)],!T)}for(let E=0;E<u-1;E++)for(let x=1;x<f-1;x++)for(let b=1;b<h-1;b++){const T=p[m(b,x,E)]<0,C=p[m(b,x,E+1)]<0;T!==C&&A(v[d(b-1,x-1,E)],v[d(b,x-1,E)],v[d(b,x,E)],v[d(b-1,x,E)],!T)}for(let E=0;E<w.length;E+=3){const x=w[E]*3,b=w[E+1]*3,T=w[E+2]*3,C=g[b]-g[x],z=g[b+1]-g[x+1],D=g[b+2]-g[x+2],L=g[T]-g[x],P=g[T+1]-g[x+1],R=g[T+2]-g[x+2],I=z*R-D*P,F=D*L-C*R,V=C*P-z*L;if(I*(S[x]+S[b]+S[T])+F*(S[x+1]+S[b+1]+S[T+1])+V*(S[x+2]+S[b+2]+S[T+2])<0){const j=w[E+1];w[E+1]=w[E+2],w[E+2]=j}}return{pos:g,nrm:Array.from(S),idx:w}}function m0(n,t,e,i,o,s,r=.85){let a=0,c=1;for(let l=1;l<=5;l++){const h=l*s;a+=c*Math.max(0,h-n(t+o[0]*h,e+o[1]*h,i+o[2]*h))/h,c*=.6}return Bo(1-r*a,.25,1)}const xo=(n,t,e)=>{let i=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function Gf(n,t,e){const i=Math.floor(n),o=Math.floor(t),s=Math.floor(e),r=n-i,a=t-o,c=e-s,l=r*r*(3-2*r),h=a*a*(3-2*a),f=c*c*(3-2*c),u=(p,m,v)=>p+(m-p)*v;return u(u(u(xo(i,o,s),xo(i+1,o,s),l),u(xo(i,o+1,s),xo(i+1,o+1,s),l),h),u(u(xo(i,o,s+1),xo(i+1,o,s+1),l),u(xo(i,o+1,s+1),xo(i+1,o+1,s+1),l),h),f)}function VM(n,t,{w:e,e:i=.0012,lift:o=()=>.001,n:s=18,nA:r=10,tilt:a=0,yMax:c=3}){const l=new di(t.map(v=>new Y(v[0],0,v[1]))),h=[];let f=null,u=0;for(let v=0;v<=s;v++){const d=l.getPointAt(v/s),g=ra(n,[d.x,c,d.z],[0,-1,0],c+1);let y=g[1];const M=n(g[0],g[1],g[2])<.002&&y>-1,_=t[t.length-1];!M&&_.length>2&&f?y=Un(f[1],_[2],Bo(1/Math.max(s-v,1))):!M&&f&&(y=f[1]+u*Math.hypot(d.x-f[0],d.z-f[2])),M&&f&&(u=(y-f[1])/(Math.hypot(d.x-f[0],d.z-f[2])||1)),f=[d.x,y,d.z],h.push([d.x,y+o(v/s),d.z])}const p=new di(h.map(v=>new Y(...v))),m=.0015;return oh(v=>{const d=p.getPointAt(v),g=p.getTangentAt(v),y=n(d.x+m,d.y,d.z)-n(d.x-m,d.y,d.z),M=n(d.x,d.y+m,d.z)-n(d.x,d.y-m,d.z),_=n(d.x,d.y,d.z+m)-n(d.x,d.y,d.z-m);let S=new Y(y,M,_);(S.lengthSq()<1e-12||n(d.x,d.y,d.z)>.02)&&S.set(0,1,0),S.normalize();const w=new Y().crossVectors(g,S).normalize(),A=new Y().crossVectors(w,g).normalize(),E=Math.cos(a),x=Math.sin(a),b=w.clone().multiplyScalar(E).addScaledVector(A,x),T=A.clone().multiplyScalar(E).addScaledVector(w,-x),C=e(v);return{c:[d.x+T.x*i,d.y+T.y*i,d.z+T.z*i],X:b.toArray(),Y:T.toArray(),w:C,hu:i,hd:i*.6,ew:.6,eh:1}},s*2,r)}function oh(n,t,e,{ts:i=null,capStart:o=!0,capEnd:s=!0}={}){const r=[],a=[],c=[],l=[],h=i||Array.from({length:t+1},(d,g)=>g/t);for(const d of h){const g=n(d);for(let y=0;y<e;y++){const M=y/e*Math.PI*2,_=Math.cos(M),S=Math.sin(M),w=S<0?g.w*(g.wl??1):g.w,A=Math.sign(_)*Math.pow(Math.abs(_),g.ew??1)*w,E=Math.sign(S)*Math.pow(Math.abs(S),g.eh??1)*(S>0?g.hu:g.hd),x=g.disp?g.disp(M,d):0,b=Math.hypot(_/Math.max(w,1e-6),S/Math.max(S>0?g.hu:g.hd,1e-6))||1,T=_/Math.max(w,1e-6)/b*x,C=S/Math.max(S>0?g.hu:g.hd,1e-6)/b*x,z=A+T,D=E+C;r.push(g.c[0]+g.X[0]*z+g.Y[0]*D,g.c[1]+g.X[1]*z+g.Y[1]*D,g.c[2]+g.X[2]*z+g.Y[2]*D),c.push(d,M),l.push(...g.c)}}const f=h.length;for(let d=0;d+1<f;d++)for(let g=0;g<e;g++){const y=d*e+g,M=d*e+(g+1)%e,_=y+e,S=M+e;a.push(y,_,M,M,_,S)}const u=(d,g)=>{const y=[0,0,0];for(let _=0;_<e;_++)for(let S=0;S<3;S++)y[S]+=r[(d*e+_)*3+S]/e;const M=r.length/3;r.push(...y),c.push(d?1:0,0),l.push(...y);for(let _=0;_<e;_++){const S=d*e+_,w=d*e+(_+1)%e;g?a.push(M,S,w):a.push(M,w,S)}};o&&u(0,!1),s&&u(f-1,!0);const p=new we;p.setAttribute("position",new qt(r,3)),p.setIndex(a),p.computeVertexNormals();const m=p.attributes.normal.array;let v=0;for(let d=0;d<f*e;d++)v+=m[d*3]*(r[d*3]-l[d*3])+m[d*3+1]*(r[d*3+1]-l[d*3+1])+m[d*3+2]*(r[d*3+2]-l[d*3+2]);if(v<0){for(let d=0;d<a.length;d+=3){const g=a[d+1];a[d+1]=a[d+2],a[d+2]=g}p.setIndex(a),p.computeVertexNormals()}return{g:p,par:c}}function Eo(n,t,e=12,i=8,o={}){const s=new di(n.map(a=>new Y(...a))),r=s.computeFrenetFrames(e,!1);return oh(a=>{const c=Math.round(a*e),l=s.getPointAt(a),h=r.normals[c],f=r.binormals[c],u=t(a);return{c:[l.x,l.y,l.z],X:[f.x,f.y,f.z],Y:[h.x,h.y,h.z],w:u*(o.flat||1),hu:u,hd:u}},e,i,o)}class Ho{constructor(){this.P=[],this.N=[],this.C=[],this.F=[],this.R=[],this.V=[],this.W=[],this.I=[],this.tris=0}push(t,e,i,o,s=null){const r=this.P.length/3;for(let a=0;a<t.length/3;a++){const c=t[a*3],l=t[a*3+1],h=t[a*3+2],f=[e[a*3],e[a*3+1],e[a*3+2]],u=o(c,l,h,f,s?s(a):null),p=u.ao??1;this.P.push(c,l,h),this.N.push(...f),this.C.push(u.c[0]*p,u.c[1]*p,u.c[2]*p);const m=u.f||[0,0,0,0];this.F.push(m[0],m[1],m[2],m[3]);const v=u.rig||[0,0];this.R.push(v[0],v[1],u.dens??120,u.wet??0);const d=u.piv||[0,0,0];this.V.push(d[0],d[1],d[2]),this.W.push(u.flap||0)}for(const a of i)this.I.push(a+r);return this.tris+=i.length/3,this}pushGeo(t,e,i){const o=t.attributes.position.array,s=t.attributes.normal.array,r=t.index?Array.from(t.index.array):Array.from({length:o.length/3},(a,c)=>c);return this.push(Array.from(o),Array.from(s),r,e,i)}geometry(){const t=new we;return t.setAttribute("position",new qt(this.P,3)),t.setAttribute("normal",new qt(this.N,3)),t.setAttribute("color",new qt(this.C,3)),t.setAttribute("aFeat",new qt(this.F,4)),t.setAttribute("aRig",new qt(this.R,4)),t.setAttribute("aPiv",new qt(this.V,3)),t.setAttribute("aFlap",new qt(this.W,1)),t.setIndex(this.I),t.computeBoundingSphere(),t}}function ra(n,t,e,i=.5){const o=a=>n(t[0]+e[0]*a,t[1]+e[1]*a,t[2]+e[2]*a);let s=0,r=0;if(o(0)<0){let a=0;for(;o(s)<0&&s<i&&a++<2e3;)r=s,s+=Math.max(-o(s)*.8,1e-4);let c=r,l=s;for(let h=0;h<30;h++){const f=(c+l)/2;o(f)<0?c=f:l=f}return s=(c+l)/2,[t[0]+e[0]*s,t[1]+e[1]*s,t[2]+e[2]*s]}for(let a=0;a<400&&s<i;a++){const c=o(s);if(Math.abs(c)<1e-5)break;if(c<0){let l=r,h=s;for(let f=0;f<30;f++){const u=(l+h)/2;o(u)>0?l=u:h=u}s=(l+h)/2;break}r=s,s+=Math.max(c*.8,1e-4)}return[t[0]+e[0]*s,t[1]+e[1]*s,t[2]+e[2]*s]}const Vn=Math.PI,tn=(n,t,e)=>n?t:e;function HM(n,t){const e=[Math.cos(n.dir),Math.sin(n.dir),0],i=[-Math.sin(n.dir),Math.cos(n.dir),0],o=[0,0,1],s=n.ts<1?t>n.ts?Math.sqrt(Bo(1-((t-n.ts)/(1-n.ts))**2)):1:Math.max(1-t,0)**(n.pointe||1),r=Math.max(s,.015),a=(n.wF?n.wF(t):n.ts<1?Un(n.w0,n.w1,t):n.w0)*r,c=n.ts<1?.35+.65*r:r,l=n.huF?n.huF(t):n.ts<1?Un(n.hu0,n.hu1,t):n.hu0,h=l*c,f=(n.hdF?n.hdF(t):n.ts<1?Un(n.hd0,n.hd1,t):n.hd0)*c;let u=n.profil?n.profil(t):0;n.huF&&n.droit&&(u+=n.huF(0)-l);const p=n.L*t;return{c:[n.base[0]+e[0]*p+i[0]*u,n.base[1]+e[1]*p+i[1]*u,n.base[2]||0],X:o,Y:i,w:a,hu:h,hd:f,ew:n.ew??.75,eh:n.eh??.9,wl:n.wl??.92,disp:n.disp?(v,d)=>n.disp(d,v):null}}function vr(n,t){const e=tn(t,64,14),i=tn(t,40,12),o=Array.from({length:e+1},(s,r)=>{const a=r/e;return 1-(1-a)*(1-a)*.35-(1-a)*.65});return oh(s=>HM(n,s),e,i,{ts:o})}function _c(n,t,e){return new Ti(t,tn(e,18,8),tn(e,12,6)).translate(n[0],n[1],n[2])}function bc(n,t,e=.55,i=[0,0,1]){return(o,s,r)=>{const a=[o-n[0],s-n[1],Math.abs(r)-Math.abs(n[2])],c=Math.hypot(...a)||1,h=(a[0]*i[0]+a[1]*i[1]+a[2]*i[2])/c>1-e*.5;return{c:Wt(h?"#050403":t),f:[0,0,1,0]}}}function xr(n,t,e,i,o,{clipY:s=-1e9,aoStep:r=.012,jit:a=0,jitScale:c=80,calme:l=[],couture:h=["aile",.3]}={}){const f=(v,d,g)=>t.d(v,d,g),u=p0(f,e,i,{clipY:s});if(a)for(let v=0;v<u.pos.length;v+=3){const d=u.pos[v],g=u.pos[v+1],y=u.pos[v+2];if(l.includes(t.nearest(d,g,y)))continue;const M=Gf(d*c,g*c,y*c)-.5+.5*(Gf(d*c*2.7+7,g*c*2.7,y*c*2.7)-.5),_=a*M*2;u.pos[v]+=u.nrm[v]*_,u.pos[v+1]+=u.nrm[v+1]*_,u.pos[v+2]+=u.nrm[v+2]*_}const p=t.k,m=1.5*i/p;return n.push(u.pos,u.nrm,u.idx,(v,d,g,y)=>{const[M,_,S,w]=t.nearest2(v,d,g),A=o(v/p,d/p,g/p,y,M),E=S?.5*(1-Jt(0,m,w-_)):0;if(E>.01){const x=o(v/p,d/p,g/p,y,S);A.c=Me(A.c,x.c,E),A.f=(A.f||[0,0,0,0]).map((b,T)=>Un(b,(x.f||[0,0,0,0])[T],E)),A.dens=Un(A.dens??120,x.dens??120,E),A.rig&&x.rig&&A.piv===x.piv&&(A.rig=A.rig.map((b,T)=>Un(b,x.rig[T],E)))}return A.ao=m0(f,v,d,g,y,r),h&&S&&M===h[0]!=(S===h[0])&&(A.ao*=1-h[1]*(1-Jt(0,m*.8,w-_))*Jt(.6,-.2,y[1])),A}),f}function GM(n,t,e,i,o,s,{off:r=6e-4,aoStep:a=.012}={}){const c=p0(t,e,i),l=c.pos.length/3,h=new Float32Array(l);for(let p=0;p<l;p++)h[p]=o(c.pos[p*3],c.pos[p*3+1],c.pos[p*3+2],[c.nrm[p*3],c.nrm[p*3+1],c.nrm[p*3+2]]).w;const f=[];for(let p=0;p<c.idx.length;p+=3)h[c.idx[p]]>.02&&h[c.idx[p+1]]>.02&&h[c.idx[p+2]]>.02&&f.push(c.idx[p],c.idx[p+1],c.idx[p+2]);const u=Array.from(c.pos);for(let p=0;p<l;p++)for(let m=0;m<3;m++)u[p*3+m]+=c.nrm[p*3+m]*r;n.push(u,Array.from(c.nrm),f,(p,m,v,d)=>({...o(p,m,v,d),ao:m0(s,p,m,v,d,a)}))}const fr=(n,t=.5)=>e=>n*Math.sqrt(Jt(0,.12,e))*(1-t*e*e);function wc(n,t,e,i,o={}){for(const s of e)for(const r of[1,-1]){const a=VM(t,s.path.map(([c,l,...h])=>[c,l*r,...h]),{w:s.w,e:s.e??.0012,lift:s.lift??(()=>.0015),tilt:(s.tilt??0)*r,n:tn(i,16,3),nA:tn(i,10,4),yMax:s.yMax??3});n.pushGeo(a.g,(c,l,h,f,u)=>{const[p,m]=u,v=Math.cos(m);let d=Wt(s.c);s.bord&&(d=Me(d,Wt(s.bord),Jt(.55,.9,Math.abs(v))*Jt(.1,.3,p))),s.tige&&(d=Me(d,Wt(s.tige),.7*Jt(.09,.03,Math.abs(v))*Jt(.05,.15,p)));const g=Math.sin(m)<0?.55:1-.25*Jt(.6,.95,Math.abs(v))*(1-Jt(.7,1,p));return{c:d,f:[0,0,s.gloss??.12,s.irid??0],ao:g,...o}},c=>a.par.slice(c*2,c*2+2))}}function Ba(n,t=1){const i=new Vo(.82).add("corps",Ce([0,.022,0],[.19,.086,.112])).add("poitrine",Ce([.11,.025,0],[.1,.078,.098]),.05).add("poupe",Ce([-.15,.045,0],[.1,.055,.075],{rz:-.3}),.04).add("queue",Ce([-.245,.08,0],[.055,.013,.042],{rz:-.4}),.02).add("aile",Ce([-.07,.084,.046],[.175,.03,.046],{rz:.04,ry:.1,mirror:!0}),.02).add("cou",hr([.12,.06,0],[.172,.16,0],.056,.042),.035).add("tete",Ce([.19,.2,0],[.047,.036,.033],{rz:-.14}),.028).add("joue",Ce([.198,.19,.01],[.033,.027,.021],{mirror:!0}),.015).add("front",hr([.2,.228,0],[.233,.206,0],.024,.0142),.018),o=new Ho,s=[.12*.82,.07*.82,0],r=[.12,.06],a=[.172,.16],c=(a[0]-r[0])**2+(a[1]-r[1])**2,l=(M,_)=>((M-r[0])*(a[0]-r[0])+(_-r[1])*(a[1]-r[1]))/c,h=ra((M,_,S)=>i.d(M,_,S),[.207*.82,.207*.82,0],[0,0,1]),f=.0048,u=[h[0],h[1],h[2]-f*.45],p=u.map(M=>M/.82),m=n?{head:Wt("#163c22"),ring:Wt("#e8e5dc"),breast:Wt("#5c2c1b"),flank:Wt("#aaa79f"),back:Wt("#6c5d4b"),wing:Wt("#878075"),prim:Wt("#3c3834"),spec:Wt("#1b2766"),black:Wt("#0d0e10"),tail:Wt("#d7d4cc"),belly:Wt("#c9c6be")}:{head:Wt("#9a7a56"),crown:Wt("#4a3825"),brown:Wt("#7a5a3b"),breast:Wt("#8c6a47"),wing:Wt("#6c5136"),prim:Wt("#3e3022"),spec:Wt("#1b2766"),tail:Wt("#b09878"),belly:Wt("#a68a66")},v={rig:[1,0],piv:s};xr(o,i,[-.28,-.06,-.105,.22,.22,.105],tn(t,.005,.02),(M,_,S,w,A)=>{const E=l(M,_);let x,b=[.3,0,0,0],T=[0,0],C=140;const z=A==="tete"||A==="joue"||A==="front"||A==="cou"&&E>.58;(A==="cou"||z)&&(T=[A==="cou"?Jt(.05,.7,E):1,0]);const D=A==="aile"?Jt(-.002,.006,Math.min(M+.148,-.1-M))*Jt(.003,-.003,_-.076)*Jt(-.003,.003,_-.068)*Jt(.85,.6,w[1]):0,L=A==="aile"?Jt(.012,.006,Math.min(M+.15,-.085-M)):0;if(n)if(z)x=m.head,b=[.04,0,.45,1],C=320;else if(A==="cou")x=Me(m.back,m.breast,Jt(-.6,-.2,w[0])),x=Me(x,m.head,Jt(.53,.6,E)),x=Me(x,m.ring,Jt(.075,.03,Math.abs(E-.49))*Jt(-.75,-.45,w[0])),b=[.25,0,.1,Jt(.53,.6,E)],E>.55&&(C=260);else if(A==="aile"){if(x=Me(m.wing,m.prim,Jt(-.165,-.19,M)),b=[.3,0,.1,0],C=70,D>0){const P=Me(m.spec,L>.5?Wt("#f2f0ea"):m.spec,L);x=Me(x,P,D),b=[.3*(1-D),0,.4*D,.5*D]}}else if(A==="queue")x=Me(m.tail,m.black,Jt(.5,.85,w[1])*Jt(.025,.012,Math.abs(S))*Jt(-.29,-.25,M)),b=[.3,0,.1,0],C=70;else{x=Me(m.flank,m.back,Jt(.078,.094,_)),x=Me(x,m.belly,Jt(-.005,-.02,_)),x=Me(x,m.breast,Jt(-.008,.008,M-(.095-.4*_)));const P=Jt(-.158,-.172,M);x=Me(x,m.belly,Jt(-.13,-.15,M)*(1-P)*Jt(.07,.05,_)),x=Me(x,m.black,P),b=[.06+.25*Jt(.078,.094,_),(1-P)*Jt(.01,-.01,M-(.095-.4*_)),.3*P,0],C=150}else if(z){const P=Jt(.0065,.0035,Math.abs(_-(p[1]+(M-p[0])*.15)))*Jt(.15,.17,M)*Jt(p[0]+.018,p[0]+.01,M),R=Math.max(Jt(-.004,.004,_-(.222-(M-.19)*.3)),A==="cou"?Jt(-.4,-.6,w[0])*Jt(.55,.65,E):0);x=Me(m.head,m.crown,Math.max(P,R)),b=[.1,.7,0,0],C=300}else if(A==="cou")x=Me(m.breast,m.head,Jt(.45,.6,E)),b=[1.5,.3,0,0],C=150;else if(A==="aile"){if(x=Me(m.wing,m.prim,Jt(-.165,-.19,M)),b=[1.6,0,0,0],C=55,D>0){const P=Me(m.spec,Wt("#efe9df"),L);x=Me(x,P,D),b=[1.6-1.6*D,0,.4*D,.5*D]}}else A==="queue"?(x=m.tail,b=[1.5,0,0,0],C=60):(x=Me(m.brown,m.breast,Jt(.02,.08,M)),x=Me(x,m.belly,Jt(-.005,-.02,_)),b=[1.75,0,0,0],C=70);return{c:x,f:b,rig:T,piv:s,dens:C,wet:1}},{clipY:-.05,aoStep:.012,jit:.0011,jitScale:90,calme:["tete","joue","front"]});const d={base:[.226*.82,.2015*.82,0],dir:-.17,L:.074,ts:.8,droit:!0,wF:M=>Un(.0108,.0121,M),huF:M=>Un(.0116,.0043,Jt(.12,.7,M)),hdF:M=>Un(.0092,.0029,Jt(.12,.75,M)),profil:M=>-.0012*Math.sin(Vn*M)+.0012*Jt(.8,1,M),disp:(M,_)=>{let S=0;for(const w of[1,-1]){const A=Vn/2-w*.78,E=(M-.2)/.045,x=(_-A)/.2;E*E+x*x<1&&(S-=.0011*(1-E*E-x*x))}return M>.86&&Math.abs(_-Vn/2)<.85&&(S+=7e-4*Jt(.86,.92,M)*(1-Math.abs(_-Vn/2)/.85)),Math.abs(Math.sin(_))<.07&&(S-=4e-4),S}},g=vr(d,t);o.pushGeo(g.g,(M,_,S,w,A)=>{const[E,x]=A,b=Math.sin(x)>0,T=Math.abs(Math.sin(x));let C;const z=[1,-1].some(L=>{const P=(E-.2)/.045,R=(x-(Vn/2-L*.78))/.2;return P*P+R*R<.7});if(n)C=b?Me(Wt("#a8a83c"),Wt("#d0c043"),Jt(.1,.7,E)):Wt("#c89c3c");else{const L=b&&E>.1&&E<.8&&T>.55+.15*Math.sin(E*40+x*7)*.5;C=Wt(L?"#3b2a1c":b?"#cf7a2c":"#d88a36")}b&&E>.89&&Math.abs(x-Vn/2)<.95&&(C=Wt("#111010")),z&&(C=Me(C,Wt("#1a140c"),.85)),T<.08&&(C=Me(C,Wt("#2a2014"),.7));const D=b&&T<.3&&E<.85?-1:0;return{c:C,f:[0,D,.55,0],rig:[1,0],piv:s}},M=>g.par.slice(M*2,M*2+2));for(const M of[1,-1]){const _=[u[0],u[1],u[2]*M];o.pushGeo(_c(_,f,t),(S,w,A)=>({...bc(_,"#2a1a0e",.7)(S,w,A),...v}))}if(n)for(const M of[.0032,-.0032]){const _=Eo([[-.238,.088,M],[-.239,.104,M],[-.232,.1135,M*1.2],[-.223,.1145,M*1.4]].map(S=>S.map(w=>w*.82)),S=>.0028*(1-.6*S),tn(t,16,6),tn(t,8,4),{flat:2.6});o.pushGeo(_.g,()=>({c:Wt("#0d0e10"),f:[0,0,.5,.5]}))}{const M=(w,A,E)=>i.d(w,A,E),_=[0,1,2,3].map(w=>({path:[[-.06-w*.008,.052-w*.004],[-.17,.034-w*.003],[-.262+w*.008,-.006+w*.0015]].map(([A,E])=>[A*.82,E*.82]),w:fr(.00861),e:.0011,lift:A=>.0012+w*7e-4+.002*A,c:n?"#3e3833":"#3a2e22",tige:"#6a625a",bord:n?"#4a443e":"#6a5440",tilt:.12})),S=[0,1,2].map(w=>({path:[[-.005-w*.02,.05-w*.007],[-.1-w*.02,.046-w*.006],[-.185-w*.01,.03-w*.005]].map(([A,E])=>[A*.82,E*.82]),w:fr(.0135*.82,.45),e:.0012,lift:A=>.0045+w*.0012+.0015*A,tilt:.18,c:n?w===2?"#8a7c6c":"#8f877c":"#5c432c",bord:n?w===2?"#5c3422":"#a29a8e":"#b39272",tige:n?"#6c6258":"#3a2a1a"}));wc(o,M,[..._,...S],t)}const y=o.geometry();return y.userData={tris:o.tris,name:n?"colvert":"cane",spine:[[-.29*.82,.1*.82],[.12*.82,.06*.82],[.19*.82,.2*.82],[d.base[0]+Math.cos(d.dir)*d.L,d.base[1]+Math.sin(d.dir)*d.L]],bill:{tip:[d.base[0]+Math.cos(d.dir)*d.L,d.base[1]+Math.sin(d.dir)*d.L],dir:d.dir,o:d},expect:{len:[.5,.65],bill:[.05,.06],ratio:[.4,.55],neckHead:[.8,1.6]},foot:[.22,.125],sdf:(M,_,S)=>i.d(M,_,S),body:{sdf:i.only(["corps","poitrine","poupe","aile"]),c:[0,.02*.82],ang:0},neck:{a:[r[0]*.82,r[1]*.82],b:[a[0]*.82,a[1]*.82],head:[.19*.82,.2*.82]}},y}function Wf(n=1){const t=[[.272,.107,0,.097],[.353,.197,0,.07],[.39,.317,0,.054],[.372,.432,0,.045],[.34,.523,0,.039],[.361,.6,0,.036],[.42,.64,0,.036]],e=new Vo().add("corps",Ce([0,.058,0],[.408,.162,.213])).add("poitrine",Ce([.238,.073,0],[.157,.13,.166]),.076).add("poupe",Ce([-.294,.089,0],[.142,.101,.142],{rz:.13}),.063).add("queue",Ce([-.414,.105,0],[.065,.021,.064],{rz:-.19}),.023).add("aile",Ce([-.05,.156,.102],[.345,.107,.116],{rz:.012,ry:.07,mirror:!0}),.05).add("voute",Ce([-.092,.206,.068],[.267,.087,.076],{rz:.038,ry:.13,mirror:!0}),.034).add("cou",d0(t),.06).add("tete",Ce([.47,.655,0],[.075,.042,.036],{rz:-.45}),.03).add("tubercule",Ce([.521,.667,0],[.024,.018,.014],{rz:-.6}),.008),i=new Ho,o=[.3,.16,0],s={base:[.508,.633,0],dir:-.7,L:.128,w0:.017,w1:.0135,hu0:.016,hu1:.005,hd0:.012,hd1:.0035,ts:.82,profil:p=>-.003*Math.sin(Vn*p),ew:.8,eh:.9,wl:.9,disp:(p,m)=>{let v=0;for(const d of[1,-1]){const g=(p-.3)/.05,y=(m-(Vn/2-d*.8))/.2;g*g+y*y<1&&(v-=.0014*(1-g*g-y*y))}return p>.88&&Math.abs(m-Vn/2)<.9&&(v+=9e-4),v}},r=ra((p,m,v)=>e.d(p,m,v),[.49,.648,0],[0,0,1]),a=.0065,c=[r[0],r[1],r[2]-a*.5],l=Wt("#fffef9").map(p=>1.26*p);xr(i,e,[-.56,-.1,-.3,.6,.72,.3],tn(n,.011,.04),(p,m,v,d,g)=>{let y=l,M=[.2,0,0,0],_=[0,0],S=80;return g==="cou"&&(_=[Jt(.2,.55,m),0],M=[.15,.2,0,0],S=220,m>.5&&(y=Me(l,Wt("#e6dac4"),.3*Jt(.5,.64,m)))),(g==="tete"||g==="tubercule")&&(_=[1,0],M=[.1,.2,0,0],S=300,y=Me(l,Wt("#e2d2b6"),.4),g==="tubercule"&&(y=Wt("#0b0b0c"),M=[0,0,.45,0])),(g==="aile"||g==="voute")&&(M=[.35,0,.05,0],S=45,p<-.32&&(M=[.45,0,0,0],S=30)),g==="queue"&&(M=[.5,0,0,0],S=50),{c:y,f:M,rig:_,piv:o,dens:S,wet:1}},{clipY:-.06,aoStep:.022,jit:.0022,jitScale:45,calme:["tete","tubercule"]});{const p=e.only(["tete","tubercule"]),m=(v,d,g)=>e.d(v,d,g);GM(i,p,[c[0]-.03,c[1]-.035,-.05,.56,c[1]+.03,.05],.0016,(v,d,g)=>{const y=(v-c[0])/(.52-c[0]),M=.0055+.009*Bo(y),_=Jt(-.3,-.14,y)*Jt(1.4,1.2,y)*Jt(M+.0025,M,Math.abs(d-(c[1]-.002-y*.011)))*Jt(.003,.007,Math.abs(g));return{w:_,c:Me(Me(l,Wt("#e2d2b6"),.4),Wt("#0b0b0c"),Jt(.15,.6,_)),f:[0,0,.4*_,0],rig:[1,0],piv:o,dens:300}},m)}wc(i,(p,m,v)=>e.d(p,m,v),Array.from({length:6},(p,m)=>m).map(p=>({path:[[.113-p*.054,.18-p*.022],[-.103-p*.037,.173-p*.021],[-.258-p*.032,.126-p*.018]],w:fr(.05,.5),e:.0045,lift:m=>.003+p*.001+.032*m*m,tilt:.275,c:"#f1efe8",bord:"#e6e2d8",tige:"#dcd8cc"})),n,{dens:45});const h=vr(s,n);i.pushGeo(h.g,(p,m,v,d,g)=>{const[y,M]=g,_=Math.sin(M)>0,S=Math.abs(Math.sin(M));let w=Wt(_?"#d4561e":"#c84e1c");return y<.1&&(w=Wt("#0b0b0c")),_&&y>.87&&Math.abs(M-Vn/2)<1&&(w=Wt("#151313")),S<.1&&(w=Me(w,Wt("#121010"),.85)),[1,-1].some(E=>{const x=(y-.3)/.05,b=(M-(Vn/2-E*.8))/.2;return x*x+b*b<.7})&&(w=Wt("#1a0e08")),{c:w,f:[0,0,.5,0],rig:[1,0],piv:o}},p=>h.par.slice(p*2,p*2+2));for(const p of[1,-1]){const m=[c[0],c[1],c[2]*p];i.pushGeo(_c(m,a,n),(v,d,g)=>({...bc(m,"#241810",.7)(v,d,g),rig:[1,0],piv:o}))}const f=i.geometry(),u=[s.base[0]+Math.cos(s.dir)*s.L,s.base[1]+Math.sin(s.dir)*s.L];return f.userData={tris:i.tris,name:"cygne",spine:[[-.479,.117],...t.map(p=>[p[0],p[1]]),[.47,.655],u],bill:{tip:u,dir:s.dir,o:s},expect:{len:[1.4,1.6],bill:[.07,.11],ratio:[.33,.5],neckBase:[2.2,3]},foot:[.6,.26],sdf:(p,m,v)=>e.d(p,m,v),body:{sdf:e.only(["corps","poitrine","poupe","aile","voute"]),c:[0,.058],ang:0},neckR:[t[0][3],t[t.length-1][3]]},f}function qf(n=1){const t=new Vo().add("corps",Ce([0,.034,0],[.102,.057,.058])).add("poitrine",Ce([.052,.033,0],[.062,.053,.053]),.03).add("poupe",Ce([-.064,.057,0],[.062,.041,.045],{rz:-.5}),.03).add("queue",Ce([-.112,.095,0],[.043,.011,.027],{rz:-.85}),.015).add("souscaudale",Ce([-.103,.083,.014],[.03,.019,.014],{rz:-.8,mirror:!0}),.01).add("aile",Ce([-.018,.07,.033],[.08,.022,.026],{rz:-.06,ry:.12,mirror:!0}),.008).add("cou",hr([.06,.058,0],[.085,.095,0],.026,.0165),.017).add("tete",Ce([.097,.111,0],[.024,.0205,.0168]),.012).add("plaque",Ce([.116,.119,0],[.011,.013,.0065],{rz:-.9}),.006),e=new Ho,i=[.067,.065,0],o=[-.062,.065,0],s=ra((u,p,m)=>t.d(u,p,m),[.106,.115,0],[0,0,1]),r=.0034,a=[s[0],s[1],s[2]-r*.45];xr(e,t,[-.18,-.04,-.08,.16,.175,.08],tn(n,.0035,.015),(u,p,m,v,d)=>{let g=Wt("#2a2c35"),y=[.3,0,.05,0],M=[0,0],_=220,S=i;d==="cou"&&(M=[Jt(.065,.1,p),0]),d==="tete"&&(M=[1,0]),d==="plaque"&&(g=Wt("#b8231a"),y=[0,0,.6,0],M=[1,0]);const w=Wt("#4a4230");if(d==="aile"?(g=w,y=[.45,0,.05,0],_=110):(d==="corps"||d==="poupe")&&(g=Me(g,w,Jt(.07,.084,p))),d==="corps"||d==="aile"||d==="poupe"){const A=Jt(.004,.0015,Math.abs(p-(.06+(u+.02)*.12)))*Jt(.03,.04,Math.abs(m))*Jt(-.075,-.06,u)*Jt(.045,.03,u)*Jt(-.95,-.75,Math.sin(u*210+1));g=Me(g,Wt("#ecebe6"),A),y=[y[0]*(1-A),0,y[2],0]}if(d==="souscaudale"||d==="poupe"||d==="queue"){const A=d==="souscaudale"?1:d==="poupe"?Jt(-.085,-.108,u)*Jt(.055,.078,p):0;g=Me(g,Me(Wt("#121214"),Wt("#f2f1ed"),Jt(.004,.009,Math.abs(m))),A),M=[0,d==="queue"?1:Math.max(A,d==="poupe"?Jt(-.08,-.108,u):0)],S=o,d==="queue"&&(g=Wt("#17181c"),_=90)}return{c:g,f:y,rig:M,piv:S,dens:_,wet:1}},{clipY:-.03,aoStep:.008,jit:7e-4,jitScale:160,calme:["tete","plaque"]}),wc(e,(u,p,m)=>t.d(u,p,m),[0,1,2].map(u=>({path:[[-.005-u*.006,.032-u*.003],[-.05,.025-u*.002],[-.09+u*.005,.008-u*.001]],w:fr(.0072),e:8e-4,lift:p=>.001+u*5e-4+.0012*p,tilt:.15,c:"#2c2820",bord:"#3d3729",tige:"#4a4436"})),n);const c={base:[.111,.109,0],dir:-.22,L:.036,w0:.0058,w1:.002,hu0:.0068,hu1:.0012,hd0:.0058,hd1:.001,ts:1,pointe:.7,ew:.9,eh:.95},l=vr(c,n);e.pushGeo(l.g,(u,p,m,v,d)=>({c:d[0]>.58?Wt("#e2c128"):Me(Wt("#b8231a"),Wt("#c83a1a"),d[0]),f:[0,0,.6,0],rig:[1,0],piv:i}),u=>l.par.slice(u*2,u*2+2));for(const u of[1,-1]){const p=[a[0],a[1],a[2]*u];e.pushGeo(_c(p,r,n),(m,v,d)=>({...bc(p,"#a0160e",.5)(m,v,d),rig:[1,0],piv:i}))}const h=e.geometry(),f=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return h.userData={tris:e.tris,name:"poule-d-eau",spine:[[-.143,.128],[-.06,.09],[.06,.075],[.097,.111],f],bill:{tip:f,dir:c.dir,o:c,plaque:!0},expect:{len:[.3,.38],bill:[.02,.028],ratio:[.45,.6]},foot:[.13,.07],sdf:(u,p,m)=>t.d(u,p,m),body:{sdf:t.only(["corps","poitrine","poupe","aile"]),c:[0,.034],ang:0}},h}function Xf(n=1){const t=[[.1,.7,0,.045],[.165,.785,0,.03],[.135,.87,0,.022],[.16,.945,0,.019],[.2,.985,0,.0185]],e=new Vo().add("corps",Ce([0,.62,0],[.19,.078,.075],{rz:.55})).add("poitrine",Ce([.085,.655,0],[.08,.088,.072],{rz:.3}),.05).add("aile",Ce([-.04,.655,.05],[.225,.08,.048],{rz:.5,ry:.05,mirror:!0}),.02).add("queue",Ce([-.21,.5,0],[.055,.014,.048],{rz:.75}),.02).add("plumes",Ce([.11,.63,0],[.035,.1,.035],{rz:.1}),.03).add("cou",d0(t),.04).add("tete",Ce([.223,.992,0],[.046,.028,.026],{rz:-.05}),.015),i=new Ho,o=[.1,.7,0],s=ra((p,m,v)=>e.d(p,m,v),[.244,.996,0],[0,0,1]),r=.0055,a=[s[0],s[1],s[2]-r*.45];xr(i,e,[-.32,.42,-.12,.3,1.04,.12],tn(n,.006,.021),(p,m,v,d,g)=>{let y=Wt("#8b929b"),M=[.35,0,0,0],_=[0,0],S=120;if(g==="corps"&&d[1]<-.2&&(y=Wt("#b9bcbe")),g==="aile"&&(y=Me(Wt("#9aa1aa"),Wt("#4a4e55"),Jt(-.17,-.23,p)),M=[.26,0,.03,0],S=80,y=Me(y,Wt("#23252a"),Jt(.085,.115,p)*Jt(.7,.4,d[1]))),g==="queue"&&(y=Wt("#5a6068"),S=60),(g==="plumes"||g==="poitrine")&&(y=Wt("#dcdbd6"),M=[.1,.5,0,0],S=260,d[0]>.2&&Math.abs(v)<.02&&Math.sin(v*700)>.2&&(y=Wt("#3a3b3f"))),g==="cou"&&(_=[Jt(.7,.93,m),0],y=Wt("#d9d8d3"),M=[.1,.4,0,0],S=300,d[0]>.35&&Math.abs(v)<.009&&Math.sin(m*260)>-.2&&(y=Wt("#24252a"))),g==="tete"){_=[1,0],y=Wt("#efeee9"),M=[.05,.2,0,0],S=400;const w=m-(a[1]-.001+(a[0]-p)*.12),A=Jt(a[0]+.012,a[0]+.002,p)*Jt(-.001,.003,w)*(1-Jt(.0075,.0035,Math.abs(v))*Jt(a[0]-.03,a[0]-.005,p));y=Me(y,Wt("#16171b"),A)}return{c:y,f:M,rig:_,piv:o,dens:S,wet:0}},{aoStep:.016,jit:.0016,jitScale:70,calme:["tete"]});{const p=(d,g,y)=>e.d(d,g,y),m=[0,1,2].map(d=>({path:[[.08-d*.03,.045-d*.004],[-.06-d*.03,.05-d*.004],[-.2-d*.02,.033-d*.003,.53-d*.01]],w:fr(.02,.5),e:.0018,lift:g=>.0015+d*.001+.0015*g,tilt:.15,c:"#a2a9b2",bord:"#bcc2c9",tige:"#8a9199",yMax:1.5})),v=[0,1,2,3].map(d=>({path:[[-0-d*.01,.056-d*.004],[-.14,.046-d*.004],[-.275+d*.01,.008+d*.002,.468+d*.004]],w:fr(.016),e:.0016,lift:g=>.0015+d*.001+.003*g,tilt:.12,c:"#2a2c31",bord:"#3b3e44",tige:"#585b61",yMax:1.5}));wc(i,p,[...v,...m],n,{dens:60});for(let d=0;d<9;d++){const g=(d-4)*.0055,y=1-.5*Math.abs(g)/.022,M=Eo([[.12,.72,g*.7],[.152,.655,g],[.162,.6-.02*y,g*1.1],[.152,.62-.1*y,g*1.15]],_=>.0048*(1-.8*_),tn(n,14,5),tn(n,6,3),{flat:2.6});i.pushGeo(M.g,(_,S)=>({c:Me(Wt("#e0dfda"),Wt("#c9c9c6"),Jt(.62,.52,S)),f:[0,.35,.05,0],dens:260}))}}const c={base:[.25,.992,0],dir:-.09,L:.136,w0:.0085,w1:5e-4,hu0:.0095,hu1:5e-4,hd0:.0085,hd1:5e-4,ts:1,pointe:1,ew:.95,eh:.9,wl:.95,profil:p=>-.001*Math.sin(Vn*p)},l=vr(c,n);i.pushGeo(l.g,(p,m,v,d,g)=>{const[y,M]=g;let S=Math.sin(M)>0?Me(Wt("#9a8a48"),Wt("#d8a63a"),Jt(0,.4,y)):Wt("#d9ad42");return Math.abs(Math.sin(M))<.08&&(S=Me(S,Wt("#4a3a1a"),.6)),{c:S,f:[0,0,.55,0],rig:[1,0],piv:o}},p=>l.par.slice(p*2,p*2+2));for(const p of[1,-1]){const m=[a[0],a[1],a[2]*p];i.pushGeo(_c(m,r,n),(d,g,y)=>({...bc(m,"#e2c62a",.45)(d,g,y),rig:[1,0],piv:o}));const v=Eo([[.205,1.007,.004*p],[.15,1.008,.006*p],[.08,.994,.008*p],[.035,.975,.01*p]],d=>.0032*(1-.8*d),tn(n,14,5),tn(n,6,3),{flat:1.6});i.pushGeo(v.g,()=>({c:Wt("#141519"),f:[0,0,.3,0],rig:[1,0],piv:o}))}const h=Wt("#a08a4c");for(const p of[1,-1]){const m=Eo([[.005,.6,.036*p],[.012,.48,.04*p],[.02,.36,.042*p]],d=>Un(.013,.0088,d),tn(n,12,3),tn(n,12,6));i.pushGeo(m.g,(d,g)=>({c:g>.5?Wt("#878e96"):h,f:[g>.5?.3:0,0,.2,0]}));const v=Eo([[.02,.36,.042*p],[.012,.2,.045*p],[.002,.025,.047*p]],d=>Un(.0086,.0072,d),tn(n,12,3),tn(n,12,6));i.pushGeo(v.g,()=>({c:h,f:[0,0,.25,0]}));for(const[d,g]of[[-.45,.1],[0,.11],[.45,.095],[Vn,.05]]){const y=Math.cos(d),M=Math.sin(d)*p,_=Eo([[.002,.022,.047*p],[.002+y*g*.5,.008,.047*p+M*g*.5],[.002+y*g,.004,.047*p+M*g]],S=>.0042*(1-.6*S),tn(n,6,2),tn(n,6,4));i.pushGeo(_.g,()=>({c:h,f:[0,0,.25,0]}))}}const f=i.geometry(),u=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return f.userData={tris:i.tris,name:"heron",spine:[[-.25,.462],[-.08,.565],[.1,.7],...t.slice(1).map(p=>[p[0],p[1]]),[.223,.992],u],bill:{tip:u,dir:c.dir,o:c},expect:{len:[.9,.98],bill:[.11,.13],height:[.85,1.05],ratio:[.4,.5],bodyLen:[.34,.46]},sdf:(p,m,v)=>e.d(p,m,v),body:{sdf:e.only(["corps","poitrine","aile"]),c:[0,.62],ang:.55}},f}function ia(n,t,e,i,{camber:o=.01,droop:s=0,levels:r=2,dens:a=40,scallop:c=.4}={}){const l=Math.max(...t.map(v=>v[1])),h=t.map(v=>new Nt(v[0],v[1])),f=Jn.triangulateShape(h,[]);let u=t.map(v=>[v[0],v[1]]),p=f.flat();for(let v=0;v<r;v++){const d=new Map,g=[],y=(M,_)=>{const S=M<_?M+","+_:_+","+M;return d.has(S)||(d.set(S,u.length),u.push([(u[M][0]+u[_][0])/2,(u[M][1]+u[_][1])/2])),d.get(S)};for(let M=0;M<p.length;M+=3){const _=p[M],S=p[M+1],w=p[M+2],A=y(_,S),E=y(S,w),x=y(w,_);g.push(_,A,x,A,S,E,x,E,w,A,E,x)}p=g}const m=v=>{let d=1e9,g=-1e9;for(let y=0;y<t.length;y++){const M=t[y],_=t[(y+1)%t.length];if((M[1]-v)*(_[1]-v)<=0&&M[1]!==_[1]){const S=M[0]+(_[0]-M[0])*(v-M[1])/(_[1]-M[1]);d=Math.min(d,S),g=Math.max(g,S)}}return d>g?[0,0]:[d,g]};for(const v of[1,-1]){const d=[],g=[],y=[];for(const[_,S]of u){const[w,A]=m(Math.min(S,l-1e-4)),E=A>w?(A-_)/(A-w):0,x=S/l,b=e+o*Math.sin(Vn*Bo(E))*(1-.6*x)+s*x*x;d.push(_,b,S*v),g.push(0,1,0),y.push(x,E)}const M=v>0?p:p.map((_,S)=>p[S-S%3+[0,2,1][S%3]]);n.push(d,g,M,(_,S,w,A,E)=>({c:i(E[0],E[1]),f:[c,0,0,0],dens:a,flap:Math.min(1,E[0])}),_=>y.slice(_*2,_*2+2))}}function sh(n,t,{top:e,under:i,head:o,bill:s="#1a1a1a",billL:r=.07,neck:a=0,legs:c=0,legCol:l="#8c7846",tail:h=0,tailCol:f=null,q:u=0}){const p=new Vo().add("corps",Ce([0,0,0],[t*.3,t*.085,t*.095])).add("poitrine",Ce([t*.14,-.005*t,0],[t*.14,t*.085,t*.088]),t*.04).add("tete",Ce([t*(.31+a),t*.025,0],[t*.075,t*.06,t*.055]),t*.05);a&&p.add("cou",hr([t*.2,0,0],[t*(.31+a),t*.02,0],t*.06,t*.045),t*.03),h&&p.add("queue",Ce([-t*(.3+h*.5),0,0],[t*h*.6,t*.01,t*.07]),t*.03);const m=t/(u>0?70:u===0?34:22);xr(n,p,[-t*(.4+h),-t*.12,-t*.14,t*(.42+a),t*.12,t*.14],m,(g,y,M,_,S)=>({c:S==="tete"||S==="cou"?Wt(o||e):_[1]>-.1?Wt(e):Wt(i),f:[.3,0,S==="tete"?.2:0,0],dens:400/t}),{aoStep:t*.03});const v=t*(.38+a),d=vr({base:[v-t*.02,t*.02,0],dir:-.05,L:r,w0:t*.022,w1:5e-4,hu0:t*.022,hu1:5e-4,hd0:t*.018,hd1:5e-4,ts:1,pointe:1},0);if(n.pushGeo(d.g,()=>({c:Wt(s),f:[0,0,.5,0]})),c)for(const g of[1,-1]){const y=Eo([[-t*.15,-t*.03,.025*g],[-t*.15-c*.5,-t*.045,.028*g],[-t*.15-c,-t*.05,.028*g]],M=>.007*(1-.3*M),6,5);n.pushGeo(y.g,()=>({c:Wt(l),f:[0,0,.2,0]}))}return p}function WM(n=0){const t=new Ho;sh(t,.62,{top:"#8f969f",under:"#a9adb1",head:"#e4e3de",bill:"#d8a63a",billL:.12,neck:-.04,legs:.38,q:n});const e=.9,i=.5,o=[[.11,.02],[.14,i*.6],[.12,i],[.07,.7],[.02,.82],[-.03,.88],[-.07,.9],[-.09,.84],[-.1,.87],[-.12,.8],[-.13,.82],[-.15,.74],[-.16,.7],[-.17,.6],[-.2,.45],[-.2,.2],[-.15,.02]];ia(t,o,.01,(r,a)=>r>.55?Wt(a<.25?"#3a3d44":"#1c1e23"):a>.55?Wt(r<.5&&a<.7&&r>.4?"#23252a":"#a0a7b0"):Wt("#4e545c"),{camber:.025,droop:-.05,dens:25});const s=t.geometry();return s.userData={tris:t.tris,name:"heron-vol",span:e*2},s}function qM(n=0){const t=new Ho;sh(t,.55,{top:"#4c3422",under:"#5a3e28",head:"#9a8c7c",bill:"#2a2a2a",billL:.04,tail:.5,q:n}),ia(t,[[.1,.03],[.13,.38],[.09,.55],[.03,.72],[-.02,.76],[-.05,.7],[-.07,.74],[-.09,.66],[-.1,.68],[-.12,.58],[-.14,.4],[-.13,.03]],.01,(s,r)=>Wt(s>.7?"#1e1610":r>.6?"#6a4a30":s>.5&&r<.4?"#8a7a68":"#4a3424"),{camber:.02,droop:.04,dens:30,scallop:.6}),ia(t,[[-.2,0],[-.2,.05],[-.5,.1],[-.47,.03],[-.5,0]],0,()=>Wt("#5a3c26"),{camber:0,levels:1,dens:30});const o=t.geometry();return o.userData={tris:t.tris,name:"milan",span:1.5},o}function cs({len:n,span:t,body:e,under:i,wingCol:o,wingTip:s=null,tailFork:r=!1,sickle:a=!1,head:c,bill:l="#151515",billL:h,cover:f=null,q:u=-1}){const p=new Ho;sh(p,n,{top:e,under:i,head:c||e,bill:l,billL:h??n*.12,q:u});const m=t/2,v=a?[[n*.08,0],[n*.12,m*.25],[n*.05,m*.6],[-n*.15,m],[-n*.14,m*.82],[-n*.1,m*.4],[-n*.1,0]]:[[n*.1,0],[n*.12,m*.4],[n*.02,m*.8],[-n*.08,m],[-n*.16,m*.9],[-n*.14,m*.5],[-n*.12,0]];ia(p,v,n*.03,(M,_)=>Wt(s&&M>.55?s:f&&_>.55&&M<.5?f:o),{camber:n*.05,levels:2,dens:300/n,scallop:.3});const d=n*(r?.62:.32),g=r?[[-n*.22,0],[-n*.22,n*.07],[-n*.22-d,n*.16],[-n*.22-d*.55,n*.05],[-n*.22-d*.45,0]]:[[-n*.22,0],[-n*.22,n*.06],[-n*.22-d,n*.09],[-n*.22-d,0]];ia(p,g,0,()=>Wt(o),{camber:0,levels:1,dens:300/n});const y=p.geometry();return y.userData={tris:p.tris},y}function XM(n=0,t="#121316"){const e=new Ho,i=new Vo().add("corps",Ce([0,.2,0],[.15,.082,.078],{rz:.25})).add("poitrine",Ce([.07,.2,0],[.075,.08,.07]),.03).add("queue",Ce([-.2,.15,0],[.11,.012,.045],{rz:.18}),.02).add("aile",Ce([-.05,.22,.05],[.16,.045,.03],{rz:.2,mirror:!0}),.01).add("cou",hr([.1,.22,0],[.15,.27,0],.05,.04),.02).add("tete",Ce([.165,.285,0],[.055,.045,.042]),.02);xr(e,i,[-.33,.08,-.1,.24,.35,.1],tn(n,.006,.017),(r,a,c,l,h)=>({c:Wt(t),f:[.3,0,.35,.15],dens:140}),{aoStep:.012});const o=vr({base:[.2,.28,0],dir:-.12,L:.068,w0:.011,w1:.001,hu0:.013,hu1:.0015,hd0:.01,hd1:.001,ts:1,pointe:.8,profil:r=>.004*Math.sin(Vn*r*.8)-.004*r*r},0);e.pushGeo(o.g,()=>({c:Wt("#151515"),f:[0,0,.6,0]}));for(const r of[1,-1]){const a=Eo([[0,.14,.03*r],[.01,.07,.032*r],[.02,0,.034*r]],c=>.007*(1-.25*c),6,5);e.pushGeo(a.g,()=>({c:Wt("#1a1a1a"),f:[0,0,.3,0]}))}const s=e.geometry();return s.userData={tris:e.tris,name:"corneille"},s}function jM(n){const t=new ts({vertexColors:!0,roughness:.85,metalness:0,side:Pe,sheen:.55,sheenRoughness:.55,sheenColor:new Vt("#fff1e0")});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t.customProgramCacheKey=()=>"oiseau-4",t}function Au(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ai=Math.PI*2,YM=(n,t,e)=>n+(t-n)*e,$M=n=>new Vt(n);class g0{constructor(t=1){this.pos=[],this.nrm=[],this.col=[],this.flap=[],this.r=Au(t)}add(t,e,{mottle:i=.08,flap:o=null}={}){t.attributes.normal||t.computeVertexNormals();const s=t.index?t.toNonIndexed():t,r=s.attributes.position,a=s.attributes.normal,c=e instanceof Vt?e:$M(e);for(let l=0;l<r.count;l++){this.pos.push(r.getX(l),r.getY(l),r.getZ(l)),this.nrm.push(a.getX(l),a.getY(l),a.getZ(l));const h=1+(this.r()-.5)*2*i;this.col.push(c.r*h,c.g*h,c.b*h),this.flap.push(o?o(r.getX(l),r.getY(l),r.getZ(l)):0)}return this}ell(t,e,i,o,s,r,a,c={}){const l=new Ti(1,c.seg||10,c.seg2||7).scale(t,e,i);return c.rz&&l.rotateZ(c.rz),c.ry&&l.rotateY(c.ry),l.translate(o,s,r),this.add(l,a,c)}cyl(t,e,i,o,s,r={}){const a=new Y(...t),c=new Y(...e),l=c.clone().sub(a),h=l.length(),f=new Xe(o,i,h,r.seg||6,1,!1).translate(0,h/2,0);return f.applyQuaternion(new fi().setFromUnitVectors(new Y(0,1,0),l.normalize())),f.translate(a.x,a.y,a.z),this.add(f,s,r)}tube(t,e,i,o={}){const s=new di(t.map(a=>new Y(...a))),r=new hs(s,o.n||10,e,o.seg||6);if(o.taper){const a=r.attributes.position,c=(o.seg||6)+1;for(let l=0;l<a.count;l++){const h=Math.floor(l/c)/(o.n||10),f=s.getPointAt(Math.min(1,h)),u=o.taper(h);a.setXYZ(l,f.x+(a.getX(l)-f.x)*u,f.y+(a.getY(l)-f.y)*u,f.z+(a.getZ(l)-f.z)*u)}}return this.add(r,i,o)}wing(t,e,i,o={}){const s=Math.max(...t.map(r=>r[1]));for(const r of[1,-1]){const a=[],c=t.reduce((h,f)=>[h[0]+f[0]/t.length,h[1]+f[1]/t.length],[0,0]);for(let h=0;h<t.length;h++){const f=t[h],u=t[(h+1)%t.length];a.push(c[0],e,c[1]*r,f[0],e+(o.droop||0)*f[1]/s,f[1]*r,u[0],e+(o.droop||0)*u[1]/s,u[1]*r)}const l=new we;l.setAttribute("position",new qt(a,3)),this.add(l,i,{mottle:o.mottle??.05,flap:(h,f,u)=>Math.min(1,Math.abs(u)/s)*(o.flapScale??1)})}return this}geometry(){const t=new we;t.setAttribute("position",new qt(this.pos,3)),t.setAttribute("color",new qt(this.col,3)),t.setAttribute("aFlap",new qt(this.flap,1)),t.setAttribute("normal",new qt(this.nrm,3));const e=this.flap.length;return t.setAttribute("aFeat",new qt(new Float32Array(e*4),4)),t.setAttribute("aRig",new qt(new Float32Array(e*4).map((i,o)=>o%4===2?100:0),4)),t.setAttribute("aPiv",new qt(new Float32Array(e*3),3)),t}}const ZM=()=>cs({len:.34,span:.8,body:"#e8eaec",under:"#f4f4f2",wingCol:"#c6ccd4",wingTip:"#8a9098",tailFork:!0,head:"#141414",bill:"#c8281c",billL:.035}),KM=()=>cs({len:.16,span:.25,body:"#1c8ac8",under:"#d8701c",wingCol:"#0e5a8a",head:"#1270a8",billL:.04}),JM=()=>cs({len:.4,span:.75,body:"#7a8090",under:"#9a8a90",wingCol:"#7a8090",wingTip:"#30343c",cover:"#f0f0f0",head:"#7a8090",bill:"#d8b0a0",billL:.02});function jf(n,t,e){const i=new g0(e);i.cyl([0,0,0],[-t*.75,0,0],t*.025,t*.02,n,{seg:4,mottle:.1}),i.ell(t*.12,t*.05,t*.05,t*.1,0,0,n),i.ell(t*.04,t*.05,t*.08,t*.22,0,0,"#1a2a3a");const o=[[t*.06,0],[t*.07,t*.45],[t*.02,t*.5],[-t*.02,t*.45],[-t*.01,0]];return i.wing(o,t*.04,"#c8d4dc",{mottle:.02}),i.wing(o.map(([s,r])=>[s-t*.1,r]),t*.04,"#c8d4dc",{mottle:.02}),i.geometry()}function QM(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Cr=(n,t,e)=>n>=t&&n<=e,Yf=Math.PI/180;async function t5(n,t,{low:e,shoreAt:i}={}){const o=new pe;o.name="faune";const s={value:0},r=jM(s),a=Au(2008),c=n.levels.lake,l=4,h=Math.ceil((c.x1-c.x0)/l),f=Math.ceil((c.z1-c.z0)/l),u=new Float32Array(h*f);for(let kt=0;kt<f;kt++)for(let At=0;At<h;At++){const Ct=c.x0+(At+.5)*l,te=c.z0+(kt+.5)*l;u[At+kt*h]=n.heightAt(Ct,te)<-.15?1e6:0}const p=l,m=l*Math.SQRT2;for(let kt=0;kt<f;kt++)for(let At=0;At<h;At++){const Ct=At+kt*h;u[Ct]&&(At>0&&(u[Ct]=Math.min(u[Ct],u[Ct-1]+p)),kt>0&&(u[Ct]=Math.min(u[Ct],u[Ct-h]+p),At>0&&(u[Ct]=Math.min(u[Ct],u[Ct-h-1]+m)),At<h-1&&(u[Ct]=Math.min(u[Ct],u[Ct-h+1]+m))))}for(let kt=f-1;kt>=0;kt--)for(let At=h-1;At>=0;At--){const Ct=At+kt*h;u[Ct]&&(At<h-1&&(u[Ct]=Math.min(u[Ct],u[Ct+1]+p)),kt<f-1&&(u[Ct]=Math.min(u[Ct],u[Ct+h]+p),At<h-1&&(u[Ct]=Math.min(u[Ct],u[Ct+h+1]+m)),At>0&&(u[Ct]=Math.min(u[Ct],u[Ct+h-1]+m))))}const v=(kt,At)=>{const Ct=Math.floor((kt-c.x0)/l),te=Math.floor((At-c.z0)/l);return Ct<0||te<0||Ct>=h||te>=f?0:u[Ct+te*h]},d=(kt,At)=>{const Ct=[];for(let te=0;te<u.length;te++)u[te]>=kt&&u[te]<=At&&Ct.push(te);return Ct},g=kt=>[c.x0+(kt%h+.5)*l,c.z0+(Math.floor(kt/h)+.5)*l],y=d(4,16),M=d(40,1e5),_=d(3,6),S=d(8,200),w=(kt,At=a)=>g(kt[Math.floor(At()*kt.length)]),A=(kt,At)=>t?t.heightAt(kt,At):0,E=new Ee,x=new fi,b=new fi,T=new Y,C=new Y,z=new Y(0,1,0);new Y(1,0,0);const D=new Ee().makeScale(0,0,0),L=new Y(1e9,0,0);function P(kt,At,Ct){const te=kt.clone(),Kt=new Qn(new Float32Array(At*4),4),oe=new Qn(new Float32Array(At*4),4);te.setAttribute("iAnim",Kt),te.setAttribute("iPose",oe);const Ft=new Gi(te,r,At);Ft.name=Ct,Ft.frustumCulled=!1;for(let ce=0;ce<At;ce++)Ft.setMatrixAt(ce,D);return o.add(Ft),{mesh:Ft,anim:Kt,pose:oe}}function R(kt,At,Ct,te=null,{lod:Kt=40,cap:oe=6,far:Ft=1/0}={}){const ce=P(kt,At,Ct),Te=te?P(te,Math.min(oe,At),Ct+"-pres"):null,Fe=new Float32Array(At*16),vn=new Uint8Array(At),X=new Float32Array(At*4),ut=new Float32Array(At*4),_t=new Ee;return{n:At,set(vt,tt,wt,Pt,Gt,Ut=0,Xt=0,se=1){x.setFromAxisAngle(z,Gt),(Ut||Xt)&&x.multiply(b.setFromEuler(new ti(Xt,0,Ut,"ZXY"))),E.compose(T.set(tt,wt,Pt),x,C.set(se,se,se)).toArray(Fe,vt*16),vn[vt]=1},hide(vt){vn[vt]=0},flap(vt,tt,wt,Pt,Gt){X[vt*4]=tt,X[vt*4+1]=wt,X[vt*4+2]=Pt,X[vt*4+3]=Gt},pose(vt,tt=0,wt=0,Pt=0,Gt=0){ut[vt*4+3]=Gt,ut[vt*4]=tt,ut[vt*4+1]=wt,ut[vt*4+2]=Pt},done(){let vt=0;const tt=Kt*Kt,wt=Ft*Ft;for(let Pt=0;Pt<At;Pt++){if(ce.anim.array.set(X.subarray(Pt*4,Pt*4+4),Pt*4),ce.pose.array.set(ut.subarray(Pt*4,Pt*4+4),Pt*4),!vn[Pt]){ce.mesh.setMatrixAt(Pt,D);continue}_t.fromArray(Fe,Pt*16);const Gt=Fe[Pt*16+12]-L.x,Ut=Fe[Pt*16+13]-L.y,Xt=Fe[Pt*16+14]-L.z;if(Gt*Gt+Ut*Ut+Xt*Xt>wt){ce.mesh.setMatrixAt(Pt,D);continue}Te&&vt<Te.mesh.instanceMatrix.count&&Gt*Gt+Ut*Ut+Xt*Xt<tt?(Te.mesh.setMatrixAt(vt,_t),Te.anim.array.set(X.subarray(Pt*4,Pt*4+4),vt*4),Te.pose.array.set(ut.subarray(Pt*4,Pt*4+4),vt*4),ce.mesh.setMatrixAt(Pt,D),vt++):ce.mesh.setMatrixAt(Pt,_t)}ce.mesh.instanceMatrix.needsUpdate=!0,ce.anim.needsUpdate=!0,ce.pose.needsUpdate=!0,Te&&(Te.mesh.count=vt,Te.mesh.instanceMatrix.needsUpdate=!0,Te.anim.needsUpdate=!0,Te.pose.needsUpdate=!0)}}}const I=(kt,At)=>Math.atan2(-At,kt);function F(kt,At,Ct,te,Kt={}){for(const oe of kt)oe.a=a()*ai,oe.v=te*(.6+.8*a()),oe.ph=a()*100;return oe=>{kt.forEach((Ft,ce)=>{const Te=Kt.jerky?.55+.45*Math.sin(s.value*9+Ft.ph):1,Fe=Kt.pause&&Math.sin(s.value*.05+Ft.ph)>.3?.05:1;let vn=Ft.v*Te*Fe;if(Ft.fix&&Kt.kind==="cygne"){const Ut=Ft.fix,Xt=s.value*.083+(Ut.still?0:Ft.ph),se=Ut.drift*Math.sin(Xt),ne=.31*Ut.drift*(1-Math.cos(Xt));Ft.x=Ut.x+Math.cos(Ut.a)*se-Math.sin(Ut.a)*ne,Ft.z=Ut.z+Math.sin(Ut.a)*se+Math.cos(Ut.a)*ne,Ft.a=Ut.a+Math.atan2(.31*Math.sin(Xt),Math.cos(Xt)),vn=.083*Ut.drift*Math.hypot(Math.cos(Xt),.31*Math.sin(Xt))}else if(Ft.fix){const Ut=Ft.fix,Xt=Math.sin(s.value*.05+Ft.ph)*Ut.drift;Ft.x=Ut.x+Math.cos(Ut.a)*Xt,Ft.z=Ut.z+Math.sin(Ut.a)*Xt,Ft.a=Ut.a}else{const Ut=v(Ft.x,Ft.z),Xt=v(Ft.x+6,Ft.z)-v(Ft.x-6,Ft.z),se=v(Ft.x,Ft.z+6)-v(Ft.x,Ft.z-6),ne=Ut<Ct[0]?Math.atan2(se,Xt):Ut>Ct[1]?Math.atan2(-se,-Xt):null;if(ne!==null&&(Xt||se)){let ke=ne-Ft.a;ke=Math.atan2(Math.sin(ke),Math.cos(ke)),Ft.a+=Math.sign(ke)*Math.min(Math.abs(ke),oe*.8)}else Ft.a+=Math.sin(s.value*.07+Ft.ph)*oe*.25;const de=Ft.x+Math.cos(Ft.a)*Ft.v*oe*Te*Fe,Le=Ft.z+Math.sin(Ft.a)*Ft.v*oe*Te*Fe;v(de,Le)>.5?(Ft.x=de,Ft.z=Le):Ft.a+=Math.PI*.6}let X=0;const ut=s.value;if(Kt.dabble&&!Ft.fix?.still){const Ut=Math.sin(ut*.21+Ft.ph*3);Ut>.93&&(X=-1.1*Math.min(1,(Ut-.93)*25))}let _t=.35*Math.sin(ut*.23+Ft.ph)+.25*Math.sin(ut*.61+Ft.ph*2.3),vt=0,tt=0;if(Kt.kind==="canard"&&!X&&!Ft.fix?.still){const Ut=Math.sin(ut*.11+Ft.ph*5);if(Ut>.9){const Xt=Math.min(1,(Ut-.9)*30);_t=YM(_t,2.5*Math.sign(Math.sin(Ft.ph))+.15*Math.sin(ut*7),Xt),vt=.55*Xt}}let wt=0;if(Kt.kind==="cygne"){const Ut=.5+.5*Math.sin(Ft.ph*1.72+ut*.22);wt=Ft.fix?.still&&Ft.fix.drift>3?.09:.13+.86*Ut,vt=.026*Math.sin(Ft.ph+ut*1.6)+.071*Ut;const Xt=Math.sin(ut*.08+Ft.ph*4);!Ft.fix?.still&&Xt>.88&&(vt+=1.38*fe.smoothstep(Xt,.88,.97)),X=.009*Math.sin(ut*2.7+Ft.ph)}if(Kt.kind==="poule"){const Ut=Te*Fe;vt=.22*Math.max(0,Math.sin(ut*9+Ft.ph))*(Fe>.5?1:0),tt=.35*Math.pow(Math.max(0,Math.sin(ut*4.5+Ft.ph*2)),6)*(Ut>.1?1:.4),_t*=.6}const Pt=I(Math.cos(Ft.a),Math.sin(Ft.a)),Gt=A(Ft.x,Ft.z);At.set(ce,Ft.x,Gt-(Kt.sink||0),Ft.z,Pt,X,0,Ft.s||1),At.pose(ce,_t,vt,tt,wt),t?.wake?.(Ft.x,Ft.z,Ft.a,Kt.len||.45,vn,Ft.ph)}),At.done()}}const V=[];for(const[kt,At]of[[.12,2],[.2,3],[.29,2],[.38,3],[.46,2],[.53,2]]){const[Ct,te]=c0(kt,700+a()*150);for(let Kt=0;Kt<At;Kt++){const oe=Ct+(a()-.5)*8,Ft=te+(a()-.5)*8;V.push({x:oe,z:Ft,fix:{x:oe,z:Ft,a:a()*ai,drift:2}})}}const j=(kt,At,Ct,te,Kt,oe=1.2,Ft=!1)=>{const ce=Ct*Yf,Te=Kt*Yf;return{x:kt+Math.sin(ce)*te,z:At-Math.cos(ce)*te,fix:{x:kt+Math.sin(ce)*te,z:At-Math.cos(ce)*te,a:Math.atan2(-Math.cos(Te),Math.sin(Te)),drift:oe,still:Ft}}};V.push(j(-732.9,-187.8,101.2,28.5,194,3.8,!0)),V.push(j(-732,-177,98,11.8,7,1.94,!0)),V.push(j(-557.4,261.1,344,120,80,1.5),j(-557.4,261.1,345.5,124,85,1.5));for(let kt=0;kt<3;kt++){const[At,Ct]=w(y);V.push({x:At,z:Ct},{x:At+3,z:Ct+2})}const Q=R(Wf(0),V.length,"cygnes",e?null:Wf(1),{cap:4}),rt=F(V,Q,[6,400],.17,{kind:"cygne",len:1.05,sink:.039}),dt=[],xt=[];for(let kt=0;kt<(e?8:16);kt++){const[At,Ct]=w(y),te=2+Math.floor(a()*4);for(let Kt=0;Kt<te;Kt++)(Kt%2?xt:dt).push({x:At+(a()-.5)*6,z:Ct+(a()-.5)*6})}dt.push(j(-730,-200.4,97,3.6,195,.35,!0)),xt.push(j(-730,-200.4,106,4.4,192,.35,!0));const q=R(Ba(!0,0),dt.length,"colverts",e?null:Ba(!0,1),{far:260}),U=R(Ba(!1,0),xt.length,"canes",e?null:Ba(!1,1),{far:260}),O=F(dt,q,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),W=F(xt,U,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),B=[];for(let kt=0;kt<(e?8:18);kt++){const[At,Ct]=w(_);B.push({x:At,z:Ct})}const K=R(qf(0),B.length,"poules-d-eau",e?null:qf(1),{cap:4,far:200}),et=F(B,K,[3,9],.3,{jerky:!0,pause:!0,kind:"poule",len:.27}),N=n.meta.lake.islands[0]||[],$=(kt,At,Ct)=>{let te=!1;for(let Kt=0,oe=Ct.length-1;Kt<Ct.length;oe=Kt++){const[Ft,ce]=Ct[Kt],[Te,Fe]=Ct[oe];ce>At!=Fe>At&&kt<(Te-Ft)*(At-ce)/(Fe-ce)+Ft&&(te=!te)}return te},st=N.reduce((kt,[At,Ct])=>[kt[0]+At/N.length,kt[1]+Ct/N.length],[0,0]),it=[];try{const kt=await(await fetch(n.url("trees.json"))).json();for(const[At,Ct,te,Kt]of kt)if(N.length&&$(At,Ct,N)){const oe=a()*ai,Ft=n.heightAt(At,Ct);it.push({x:At+Math.cos(oe)*Kt*.45,y:Ft+te*.9,z:Ct+Math.sin(oe)*Kt*.45})}}catch{}if(!it.length&&N.length)for(let kt=0;kt<6;kt++)it.push({x:st[0]+(a()-.5)*30,y:6,z:st[1]+(a()-.5)*10});const ot=new g0(21).add(new Xe(.45,.3,.22,9).translate(0,-.1,0),"#3a2c1e",{mottle:.3}).geometry(),at=R(ot,Math.min(it.length,14),"nids");it.slice(0,14).forEach((kt,At)=>at.set(At,kt.x,kt.y-.15,kt.z,a()*ai)),at.done();const gt=[];for(let kt=0;kt<40;kt++){const[At,Ct]=w(_);gt.push({x:At,z:Ct})}const bt=[],Lt=e?10:18;for(let kt=0;kt<Lt;kt++){const At=kt<Math.min(8,it.length),Ct=At?it[kt]:gt[kt%gt.length];bt.push({mode:"stand",at:{...Ct,y:At?Ct.y:null},yaw:a()*ai,wait:10+a()*120,perched:At,ph:a()*100})}const Rt=R(Xf(0),Lt,"herons",e?null:Xf(1),{cap:3}),G=R(WM(),Lt,"herons-en-vol",null,{far:450});function k(kt,At){bt.forEach((Ct,te)=>{if(Ct.mode==="stand"){Ct.wait-=kt;const Kt=Ct.at.y??A(Ct.at.x,Ct.at.z)-.25,oe=Math.sin(s.value*.3+Ct.ph),Ft=oe>.97?Math.min(1,(oe-.97)*60):0;if(Rt.set(te,Ct.at.x,Kt,Ct.at.z,Ct.yaw),Rt.pose(te,.3*Math.sin(s.value*.09+Ct.ph),.15+1*Ft,0),G.hide(te),Ct.wait<0&&At){const ce=Ct.perched?gt[Math.floor(a()*gt.length)]:it.length?it[Math.floor(a()*it.length)]:gt[0],Te={x:Ct.at.x,y:Kt,z:Ct.at.z},Fe=ce.y??A(ce.x,ce.z)-.25,vn=Math.hypot(ce.x-Te.x,ce.z-Te.z);Ct.mode="fly",Ct.from=Te,Ct.to={x:ce.x,y:Fe,z:ce.z},Ct.t=0,Ct.dur=Math.max(6,vn/8.5),Ct.top=Math.min(35,8+vn*.06),Ct.perched=ce.y!=null,G.flap(te,13.5,.55,Ct.ph,.05)}else Ct.wait<0&&(Ct.wait=30)}else{Ct.t+=kt/Ct.dur;const Kt=Math.min(1,Ct.t),oe=Ct.from,Ft=Ct.to,ce=oe.x+(Ft.x-oe.x)*Kt,Te=oe.z+(Ft.z-oe.z)*Kt,Fe=oe.y+(Ft.y-oe.y)*Kt+Ct.top*4*Kt*(1-Kt)+1.2,vn=I(Ft.x-oe.x,Ft.z-oe.z);G.set(te,ce,Fe,Te,vn,(1-2*Kt)*.12),Rt.hide(te),Kt>=1&&(Ct.mode="stand",Ct.at=Ft,Ct.yaw=vn,Ct.wait=60+a()*240)}}),Rt.done(),G.done()}const lt=cs({len:.18,span:.33,body:"#101a3a",under:"#e2d2b8",wingCol:"#0c1228",tailFork:!0,head:"#6a2a1a"}),H=cs({len:.17,span:.42,body:"#1c1814",under:"#2a241e",wingCol:"#16120e",tailFork:!1,sickle:!0}),J=cs({len:.2,span:.38,body:"#16181a",under:"#202224",wingCol:"#1a1c20",tailFork:!1}),Z=cs({len:.46,span:.95,body:"#121316",under:"#16171a",wingCol:"#101114",tailFork:!1}),ct=e?12:26,ht=e?10:22,Mt=e?20:50,mt=R(lt,ct,"hirondelles",null,{far:140}),ft=R(H,ht,"martinets",null,{far:160}),pt=R(qM(),2,"milans",null,{far:350}),Dt=R(ZM(),3,"sternes",null,{far:220}),zt=R(KM(),1,"martin-pecheur",null,{far:80}),It=R(XM(),6,"corneilles",null,{far:160}),Yt=R(Z,3,"corneilles-en-vol",null,{far:220}),nt=R(JM(),3,"pigeons",null,{far:160}),Ot=R(J,Mt,"etourneaux",null,{far:260}),jt=[R(jf("#2a6ad8",.035,41),10,"agrions"),R(jf("#8a6a3a",.07,42),4,"aeschnes")],St=(kt,At)=>Array.from({length:kt},()=>({p:[a()*ai,a()*ai,a()*ai,a()*ai],w:At*(.7+.6*a()),k:a()})),Et=St(ct,.35),yt=St(ht,.25),Ht=St(Mt,1),Qt=[{c:[0,0],R:90,w:.05,ph:0,h:110},{c:[0,0],R:70,w:-.065,ph:2,h:150}],le=[0,1,2].map(kt=>({ph:a()*ai,c:w(M),R:40+30*a()})),ee={swallow:null,crow:[],last:new Y(1e9,0,0)},Be=new Map;function Se(kt,At,Ct){let te=null,Kt=1e12;for(let oe=0;oe<500;oe++){const[Ft,ce]=g(Ct[Math.floor(a()*Ct.length)]),Te=(Ft-kt)**2+(ce-At)**2;Te<Kt&&(Kt=Te,te=[Ft,ce])}return te}function Ve(kt){ee.last.copy(kt.position),ee.swallow=Se(kt.position.x,kt.position.z,S.length?S:M),ee.crow=[];for(let At=0;At<200&&ee.crow.length<6;At++){const Ct=a()*ai,te=25+a()*95,Kt=kt.position.x+Math.cos(Ct)*te,oe=kt.position.z+Math.sin(Ct)*te,Ft=n.heightAt(Kt,oe);Ft>.5&&Ft<8&&(!i||i(Kt,oe)>8)&&ee.crow.push({x:Kt,y:Ft,z:oe,yaw:a()*ai,ph:a()*50})}ee.edge=Se(kt.position.x,kt.position.z,_)}function Ae(kt,At,Ct,te,Kt){const[oe,Ft,ce,Te]=kt.p,Fe=kt.w;return[Ct*(Math.sin(Fe*At+oe)*.7+.3*Math.sin(2.3*Fe*At+Ft)),te+Kt*(.5+.5*Math.sin(1.7*Fe*At+ce)),Ct*(Math.cos(Fe*At+oe)*.7+.3*Math.sin(1.9*Fe*At+Te))]}function De(kt,At,Ct,te,Kt,oe,Ft=0){const ce=Be.get(Ct);if(ce){const Te=te-ce[0],Fe=oe-ce[2],vn=Kt-ce[1],X=Math.hypot(Te,Fe),ut=X>1e-5?I(Te,Fe):ce[3];let _t=ut-ce[3];_t=Math.atan2(Math.sin(_t),Math.cos(_t));const vt=Math.max(-.9,Math.min(.9,_t*25))+Ft;kt.set(At,te,Kt,oe,ut,Math.atan2(vn,X+1e-4)*.8,-vt),Be.set(Ct,[te,Kt,oe,ut])}else Be.set(Ct,[te,Kt,oe,0]),kt.set(At,te,Kt,oe,0)}function ni(kt,At,Ct,te,Kt){Ct&&Ct.position.distanceTo(ee.last)>150&&Ve(Ct);const oe=Ct?Ct.position.x:0,Ft=Ct?Ct.position.z:0,ce=Kt&&Cr(te,100,265)&&ee.swallow;for(let tt=0;tt<ct;tt++){if(!ce){mt.hide(tt);continue}const wt=Et[tt],[Pt,Gt,Ut]=Ae(wt,At,70+40*wt.k,.6,3);De(mt,tt,"sw"+tt,ee.swallow[0]+Pt,A(ee.swallow[0]+Pt,ee.swallow[1]+Ut)+Gt,ee.swallow[1]+Ut),mt.flap(tt,55,.75*(Math.sin(At*1.3+wt.p[0])>-.3?1:.05),wt.p[1],0)}mt.done();const Te=Kt&&Cr(te,120,218);for(let tt=0;tt<ht;tt++){if(!Te){ft.hide(tt);continue}const wt=yt[tt],[Pt,Gt,Ut]=Ae(wt,At,160,25,60);De(ft,tt,"sf"+tt,oe+Pt,Gt+5,Ft+Ut),ft.flap(tt,48,.55*(Math.sin(At*.9+wt.p[2])>0?1:.05),wt.p[1],0)}ft.done();const Fe=Kt&&Cr(te,70,232);Qt.forEach((tt,wt)=>{if(!Fe){pt.hide(wt);return}const Pt=tt.ph+tt.w*At,Gt=150+Math.cos(Pt)*tt.R+200*Math.sin(At*.004+wt),Ut=-100+Math.sin(Pt)*tt.R;De(pt,wt,"k"+wt,Gt,tt.h+10*Math.sin(At*.03+wt),Ut,0),pt.flap(wt,3,.04+(Math.sin(At*.07+wt*3)>.97?.4:0),wt,-.06)}),pt.done();const vn=Kt&&Cr(te,122,228);le.forEach((tt,wt)=>{if(!vn){Dt.hide(wt);return}const Pt=(At*.05+tt.ph)%1,Gt=tt.ph+At*.12,Ut=tt.c[0]+Math.cos(Gt)*tt.R,Xt=tt.c[1]+Math.sin(Gt*1.3)*tt.R;let se=7+2*Math.sin(At*.5+wt),ne=.6;if(Pt>.8&&Pt<.9&&(ne=.8),Pt>=.9){const de=(Pt-.9)/.1;se=7*(1-Math.sin(de*Math.PI))+.1,ne=.1}De(Dt,wt,"t"+wt,Ut,A(Ut,Xt)+se,Xt),Dt.flap(wt,20,ne,tt.ph,.1)}),Dt.done();const X=At%97/97;if(Kt&&ee.edge&&X<.06){const tt=X/.06,wt=1.1,Pt=ee.edge[0]+Math.cos(wt)*(tt-.5)*80,Gt=ee.edge[1]+Math.sin(wt)*(tt-.5)*80;De(zt,0,"kf",Pt,A(Pt,Gt)+.9,Gt),zt.flap(0,70,.7,0,0)}else zt.hide(0);zt.done();for(let tt=0;tt<6;tt++){const wt=ee.crow[tt];if(!Kt||!wt){It.hide(tt);continue}wt.x+=Math.cos(wt.yaw)*.15*kt*(Math.sin(At*.4+wt.ph)>.5?1:0),wt.z+=Math.sin(wt.yaw)*.15*kt*(Math.sin(At*.4+wt.ph)>.5?1:0),wt.yaw+=Math.sin(At*.2+wt.ph)*kt*.4,It.set(tt,wt.x,n.heightAt(wt.x,wt.z),wt.z,I(Math.cos(wt.yaw),Math.sin(wt.yaw)),Math.sin(At*2.1+wt.ph)>.6?-.6:0)}It.done();for(let tt=0;tt<3;tt++){if(!Kt){Yt.hide(tt),nt.hide(tt);continue}const wt={p:[tt,tt*2,tt*3,tt*4],w:.02+.01*tt},[Pt,Gt,Ut]=Ae(wt,At,260,18,25);De(Yt,tt,"cf"+tt,oe+Pt,n.heightAt(oe+Pt,Ft+Ut)+Gt,Ft+Ut),Yt.flap(tt,18,.5,tt,0);const[Xt,se,ne]=Ae({p:[tt+5,tt,tt+1,tt+2],w:.03+.01*tt},At,220,14,20);De(nt,tt,"pg"+tt,oe-Xt,n.heightAt(oe-Xt,Ft+ne)+se,Ft+ne),nt.flap(tt,24,.6*(Math.sin(At*.8+tt)>-.5?1:.05),tt,.05)}Yt.done(),nt.done();const ut=Kt&&(te>250||te<80),_t=At%180/180;for(let tt=0;tt<Mt;tt++){if(!ut||_t>.3){Ot.hide(tt);continue}const wt=_t/.3,Pt=Ht[tt],Gt=oe-400+800*wt,Ut=Ft-150+60*Math.sin(wt*6),Xt=40+10*Math.sin(wt*9),se=Gt+14*Math.sin(Pt.p[0]+At*.9)+6*Math.sin(Pt.p[1]+At*2.1),ne=Xt+6*Math.sin(Pt.p[2]+At*1.3),de=Ut+14*Math.cos(Pt.p[3]+At*.8);De(Ot,tt,"st"+tt,se,ne,de),Ot.flap(tt,40,.6,Pt.p[0],0)}Ot.done();const vt=Kt&&Cr(te,125,265)&&ee.edge&&Ct;jt.forEach((tt,wt)=>{for(let Pt=0;Pt<tt.n;Pt++){if(!vt){tt.hide(Pt);continue}const Gt=Pt*7.1+wt*3.3,Ut=Math.floor(At/(1.5+Pt%3)+Gt),Xt=Au(Ut*31+Pt),se=oe+(ee.edge[0]-oe)*Math.min(1,18/Math.max(1,Math.hypot(ee.edge[0]-oe,ee.edge[1]-Ft))),ne=Ft+(ee.edge[1]-Ft)*Math.min(1,18/Math.max(1,Math.hypot(ee.edge[0]-oe,ee.edge[1]-Ft))),de=se+(Xt()-.5)*14+.05*Math.sin(At*7+Gt),Le=ne+(Xt()-.5)*14+.05*Math.cos(At*6+Gt),ke=Math.max(A(de,Le),n.heightAt(de,Le));tt.set(Pt,de,ke+.3+Xt()*.7+.03*Math.sin(At*5+Gt),Le,Xt()*ai,0,0,wt?1.4:1),tt.flap(Pt,120,.5,Gt,0)}tt.done()})}function gi(kt,At,Ct,te,Kt){s.value=At,Kt&&L.copy(Kt.position);const oe=QM(te.month??5,te.day??20),Ft=(te.night||0)<.5&&(Ct?.sunDir?Ct.sunDir.y>-.05:!0);rt(kt),O(kt),W(kt),et(kt),k(kt,Ft),ni(kt,At,Kt,oe,Ft)}return{group:o,update:gi}}function Tu(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const To=Math.PI*2,Gr=[{name:"butome",h:1.2,w:.7,grow:[130,290],bloom:[160,230]},{name:"salicaire",h:1.2,w:.6,grow:[120,300],bloom:[185,245]},{name:"reine-des-prés",h:1.3,w:.7,grow:[110,300],bloom:[170,230]},{name:"laîche",h:1,w:.9,grow:[0,366],bloom:[120,170],dry:!0},{name:"tulipe sauvage",h:.4,w:.22,grow:[70,150],bloom:[95,125]},{name:"renoncule",h:.55,w:.35,grow:[80,260],bloom:[125,190],meadow:!0},{name:"marguerite",h:.5,w:.3,grow:[60,300],bloom:[125,200],meadow:!0},{name:"trèfle",h:.25,w:.25,grow:[90,280],bloom:[140,220],meadow:!0},{name:"cardamine",h:.35,w:.22,grow:[70,160],bloom:[95,135],meadow:!0},{name:"lychnis",h:.55,w:.3,grow:[100,220],bloom:[135,185],meadow:!0}],Fo=Gr.length;function e5(){const e=128*Fo,i=256*2,o=()=>{const _=document.createElement("canvas");return _.width=e,_.height=i,[_,_.getContext("2d")]},[s,r]=o(),[a,c]=o();r.fillStyle="#4a5a2a",r.fillRect(0,0,e,i),c.fillStyle="#000",c.fillRect(0,0,e,i);const l=_=>{_(r,!1),_(c,!0)},h=_=>_?"#fff":null,f=(_,S,w)=>l((A,E)=>{A.strokeStyle=h(E)||w,A.lineWidth=S,A.lineCap="round",A.beginPath(),_.forEach(([x,b],T)=>T?A.lineTo(x,b):A.moveTo(x,b)),A.stroke()}),u=(_,S,w,A,E,x,b=0)=>l((T,C)=>{const z=(_+w)/2+b,D=(S+A)/2,L=-(A-S),P=w-_,R=Math.hypot(L,P)||1;T.fillStyle=h(C)||x,T.beginPath(),T.moveTo(_-L/R*E,S-P/R*E),T.quadraticCurveTo(z-L/R*E*.8,D-P/R*E*.8,w,A),T.quadraticCurveTo(z+L/R*E*.8,D+P/R*E*.8,_+L/R*E,S+P/R*E),T.fill()}),p=(_,S,w,A)=>l((E,x)=>{E.fillStyle=h(x)||A,E.beginPath(),E.arc(_,S,w,0,To),E.fill()}),m=(_,S,w,A,E,x)=>{l((b,T)=>{b.fillStyle=h(T)||E,b.beginPath();for(let C=0;C<A*2;C++){const z=C/(A*2)*To,D=C%2?w*.45:w;b.lineTo(_+Math.cos(z)*D,S+Math.sin(z)*D)}b.fill()}),x&&p(_,S,w*.3,x)},v=["#3f5a22","#4d6a2a","#5a7430","#36501e","#62803a"];for(let _=0;_<Fo;_++)for(let S=0;S<2;S++){const w=Tu(_*17+S*5+3),A=_*128,E=S*256,x=S===0,b=A+128/2,T=E+256-2,C=()=>v[Math.floor(w()*v.length)],z=Gr[_].name;if(z==="butome"){for(let D=0;D<11;D++){const L=(w()-.5)*.5;u(b+(w()-.5)*16,T,b+Math.sin(L)*120,T-150-w()*70,2.2,C(),(w()-.5)*20)}if(x)for(let D=0;D<3;D++){const L=b+(w()-.5)*50,P=E+18+w()*25;f([[b+(w()-.5)*6,T],[L,P]],2,"#4a6a2a");for(let R=0;R<14;R++){const I=-Math.PI/2+(w()-.5)*2.6,F=10+w()*14,V=L+Math.cos(I)*F,j=P+Math.sin(I)*F*.8;f([[L,P],[V,j]],1,"#5a7a3a"),m(V,j,4.5,3,w()<.5?"#e7a6bf":"#d88aa8","#8a2a4a")}}}else if(z==="salicaire"||z==="reine-des-prés"){const D=4+Math.floor(w()*3);for(let L=0;L<D;L++){const P=b+(w()-.5)*30,R=E+15+w()*40,I=P+(w()-.5)*30;f([[P,T],[I,R]],2.2,z==="salicaire"?"#5a4a2a":"#6a3a2a");for(let F=T-20;F>R+50;F-=14){const V=(T-F)/(T-R),j=P+(I-P)*V;u(j,F,j-22-w()*8,F-8-w()*10,3.5,C(),3),u(j,F,j+22+w()*8,F-8-w()*10,3.5,C(),-3)}if(x&&z==="salicaire")for(let F=R;F<R+70;F+=3){const V=(T-F)/(T-R),j=P+(I-P)*V,Q=3+5*(F-R)/70;p(j+(w()-.5)*Q*2,F,2.4+w(),w()<.5?"#a02c86":"#b8489c")}if(x&&z==="reine-des-prés")for(let F=0;F<5;F++){const V=I+(w()-.5)*34,j=R+4+w()*22;f([[I,R+30],[V,j]],1.2,"#5a4a2a");for(let Q=0;Q<26;Q++){const rt=w()*To,dt=Math.sqrt(w())*9;p(V+Math.cos(rt)*dt*1.3,j+Math.sin(rt)*dt*.6,1.2+w()*1.1,w()<.6?"#efe6c2":w()<.7?"#e2d6a6":"#f6f0da")}}}}else if(z==="laîche"){for(let D=0;D<34;D++){const L=(w()-.5)*1.6,P=140+w()*100,R=w()<.15;u(b+(w()-.5)*20,T,b+Math.sin(L)*P*.7,T-Math.cos(L)*P,2,R?"#8a7a4a":w()<.5?"#4f6a3a":"#5d7a44",L*40)}if(x)for(let D=0;D<6;D++){const L=b+(w()-.5)*40,P=E+20+w()*40;f([[b,T],[L,P]],1.5,"#5a6a3a");for(let R=0;R<3;R++)u(L,P+R*14,L+(w()-.5)*6,P+R*14-12,2.6,"#3a2a1a")}}else if(z==="tulipe sauvage"){for(let D=0;D<3;D++)u(b+(w()-.5)*10,T,b+(w()-.5)*70,T-90-w()*50,4,"#6a8a6a",(w()-.5)*16);if(x){const D=b+(w()-.5)*20,L=E+40;f([[b,T],[D+8,L-6],[D+14,L+6]],2,"#6a8a5a");for(let P=0;P<6;P++){const R=Math.PI/2+(P-2.5)*.35;u(D+14,L+4,D+14+Math.cos(R)*26,L+4+Math.sin(R)*30,5,P%2?"#f2d21e":"#e8c414")}}}else{for(let L=0;L<9;L++){const P=(w()-.5)*2.2;u(b,T,b+Math.sin(P)*40,T-12-w()*30,4,C(),P*10)}const D=x?3+Math.floor(w()*4):0;for(let L=0;L<D;L++){const P=b+(w()-.5)*70,R=E+20+w()*60;if(f([[b+(w()-.5)*8,T],[P,R]],1.6,"#4a6a2a"),z==="renoncule")p(P,R,8,"#f5d200"),p(P,R,3,"#d8a800");else if(z==="marguerite"){for(let I=0;I<16;I++){const F=I/16*To;u(P,R,P+Math.cos(F)*13,R+Math.sin(F)*9,2.2,"#f8f8f2")}p(P,R,4,"#e8b800")}else if(z==="trèfle")for(let I=0;I<24;I++)p(P+(w()-.5)*11,R+(w()-.5)*11,2.2,w()<.5?"#c85a8a":"#d880a8");else if(z==="cardamine")for(let I=0;I<6;I++)m(P+(w()-.5)*14,R+(w()-.5)*10,5,4,"#e2d0ee","#c0a0d0");else if(z==="lychnis")for(let I=0;I<3;I++)m(P+(w()-.5)*12,R+(w()-.5)*10,7,5,"#e0709e","#a03060")}}}const d=s.getContext("2d").getImageData(0,0,e,i).data,g=a.getContext("2d").getImageData(0,0,e,i).data,y=new Uint8Array(e*i*4);for(let _=0;_<y.length;_+=4)y[_]=d[_],y[_+1]=d[_+1],y[_+2]=d[_+2],y[_+3]=g[_];const M=new Gn(y,e,i,fn);return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=Kn,M.magFilter=je,M.anisotropy=4,M.needsUpdate=!0,M}const n5=`
  attribute vec4 iPos;    // x, y, z, rotation
  attribute vec4 iData;   // espèce, hauteur, largeur, graine
  uniform float grow[${Fo}], bloom[${Fo}], time, wind, maxDist;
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
`,i5=`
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
    vec2 uv = vec2((vType + clamp(vUv.x, .01, .99)) / ${Fo}., (row + 1. - clamp(vUv.y, .005, .995)) * .5);
    vec4 A = texture2D(map, uv);
    vec2 g = fwidth(uv * vec2(${128*Fo}., 512.));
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
`;function o5(){const n=[],t=[],e=[],i=[];for(const[s,r,a,c]of[[1,0,0,1],[0,1,1,0]]){const l=n.length/3;for(const[h,f]of[[0,0],[1,0],[1,1],[0,1]])n.push((h-.5)*s,f,(h-.5)*r),t.push(a,0,c),e.push(h,f);i.push(l,l+1,l+2,l,l+2,l+3)}const o=new Io;return o.setAttribute("position",new qt(n,3)),o.setAttribute("normal",new qt(t,3)),o.setAttribute("uv",new qt(e,2)),o.setIndex(i),o}async function s5(n,{low:t,shoreAt:e,orthoColor:i}={}){const o=new pe;o.name="flore";const s=Tu(1992),r=n.meta.lake,a=(q,U)=>n.heightAt(q,U),c=(q,U)=>a(q,U)<-.15,l=n.meta.pois||{},h=l["base de voile"]||[-678.7,-289.2],f=l["le marais"]||[-391,-585],u=(q,U)=>Math.hypot(q-h[0],U-h[1])<150;let p=[];try{p=await(await fetch(n.url("trees.json"))).json()}catch{}const m=new Map,v=20;for(const q of p){const U=Math.floor(q[0]/v)+","+Math.floor(q[1]/v);(m.get(U)||m.set(U,[]).get(U)).push(q)}const d=(q,U,O)=>{const W=Math.floor(q/v),B=Math.floor(U/v);for(let K=W-1;K<=W+1;K++)for(let et=B-1;et<=B+1;et++)for(const N of m.get(K+","+et)||[])if(Math.hypot(N[0]-q,N[1]-U)<O+N[3])return!0;return!1},g=[],y=(q,U,O,W=1)=>{const B=Gr[q],K=Math.max(a(U,O),q===0?0:-10);g.push([U,q===0?Math.max(K,-.6):K,O,s()*To,q,B.h*W*(.75+.5*s()),B.w*W*(.8+.4*s()),s()])};function M(q,U,O){for(let W=0;W<q.length-1;W++){const[B,K]=q[W],[et,N]=q[W+1],$=Math.hypot(et-B,N-K);if(!$)continue;const st=-(N-K)/$,it=(et-B)/$;for(let ot=0;ot<$;ot+=U)O(B+(et-B)*ot/$,K+(N-K)*ot/$,st,it)}}const _=[r.outline,...r.islands||[]].map(q=>[...q,q[0]]),S=[];for(const q of _)M(q,6,(U,O,W,B)=>{for(const K of[1,-1]){const et=1+s()*2,N=U+W*et*K,$=O+B*et*K,st=a(N,$);st<-.1&&st>-.6&&S.push([N,$])}});for(let q=0;q<(t?8:16)&&S.length;q++){const[U,O]=S[Math.floor(s()*S.length)];for(let W=0;W<8+s()*8;W++)y(0,U+(s()-.5)*2.5,O+(s()-.5)*2.5)}const w=(q,U)=>{if(c(q,U)||u(q,U))return;const O=a(q,U);if(O<.05||O>2.5)return;const W=10+Math.floor(s()*12),B=s(),K=B<.45?2:B<.75?1:3;for(let et=0;et<W;et++){const N=s()*To,$=Math.sqrt(s())*2.2,st=q+Math.cos(N)*$*1.4,it=U+Math.sin(N)*$;if(c(st,it))continue;const ot=s();y(ot<.7?K:ot<.85?2:ot<.95?1:3,st,it,1-$*.08)}};for(const q of _)M(q,3,(U,O,W,B)=>{if(!(s()>.45))for(const K of[1,-1]){const et=1.5+s()*3.5,N=U+W*et*K,$=O+B*et*K;!c(N,$)&&d(N,$,10)&&w(N,$)}});const A=([q,U])=>q>-1200&&q<1300&&U>-900&&U<900,E=(n.meta.rivers||[]).filter(q=>q.name&&q.name.includes("Durgeon")&&q.line.some(A)).map(q=>q.line);for(const q of E)M(q,4,(U,O,W,B)=>{if(!(s()>.5))for(const K of[1,-1])w(U+W*(2+s()*4)*K,O+B*(2+s()*4)*K)});for(let q=0;q<(t?250:600);q++){const U=s()*To,O=Math.sqrt(s())*320,W=f[0]+Math.cos(U)*O,B=f[1]+Math.sin(U)*O,K=a(W,B);K>.05&&K<1.2&&!c(W,B)&&!u(W,B)&&y(3,W,B)}const x=[];for(const q of E)M(q,10,(U,O,W,B)=>{A([U,O])&&x.push([U,O,W,B])});for(let q=0;q<5&&x.length;q++){const[U,O,W,B]=x[Math.floor((q+.5)/5*x.length)],K=U+W*7,et=O+B*7;for(let N=0;N<(t?80:220);N++){const $=K+(s()+s()+s()-1.5)*8,st=et+(s()+s()+s()-1.5)*8;!c($,st)&&a($,st)>.1&&y(4,$,st)}}const b=e5(),T={...ms.clone(Zt.fog),map:{value:b},grow:{value:new Array(Fo).fill(1)},bloom:{value:new Array(Fo).fill(0)},time:{value:0},wind:{value:.5},maxDist:{value:400},dry:{value:0},sunDir:{value:new Y(0,1,0)},sunColor:{value:new Vt(1,1,1)},skyLight:{value:new Vt(.4,.45,.55)}},C=new Ke({uniforms:T,vertexShader:n5,fragmentShader:i5,fog:!0,side:Pe});function z(q){const U=o5(),O=new Qn(new Float32Array(q*4),4),W=new Qn(new Float32Array(q*4),4);U.setAttribute("iPos",O),U.setAttribute("iData",W),U.instanceCount=0,U.boundingSphere=new mi(new Y,1e6);const B=new Tt(U,C);return B.frustumCulled=!1,o.add(B),{g:U,iPos:O,iData:W,fill(K){K.forEach((et,N)=>{O.setXYZW(N,et[0],et[1],et[2],et[3]),W.setXYZW(N,et[4],et[5],et[6],et[7])}),U.instanceCount=K.length,O.needsUpdate=W.needsUpdate=!0}}}z(g.length).fill(g);const L=t?2500:7e3,P=5,R=70,I=z(L),F=new Vt,V=new Y(1e9,0,0);function j(q){if(q.position.distanceTo(V)<10)return;V.copy(q.position);const U=[],O=Math.floor((q.position.x-R)/P),W=Math.floor((q.position.x+R)/P),B=Math.floor((q.position.z-R)/P),K=Math.floor((q.position.z+R)/P);for(let et=O;et<=W&&U.length<L;et++)for(let N=B;N<=K&&U.length<L;N++){const $=Tu(et*73856093^N*19349663),st=(et+.5)*P,it=(N+.5)*P;if(Math.hypot(st-q.position.x,it-q.position.z)>R||u(st,it)||c(st,it))continue;const ot=a(st,it);if(ot<.2||ot>10||e&&e(st,it)<10||i&&(i(st,it,F),F.g-Math.max(F.r,F.b)<.005)||d(st,it,2))continue;const at=5+Math.floor($()*5),gt=Math.floor($()*$()*14);for(let bt=0;bt<gt;bt++){const Lt=$()<.65?at:5+Math.floor($()*5),Rt=st+($()-.5)*P,G=it+($()-.5)*P,k=Gr[Lt];U.push([Rt,a(Rt,G),G,$()*To,Lt,k.h*(.7+.5*$()),k.w*(.8+.4*$()),$()])}}I.fill(U)}const Q=(q,U)=>Math.round((Date.UTC(2001,q,U)-Date.UTC(2001,0,1))/864e5),rt=(q,U,O)=>Math.min(1,Math.max(0,(O-q)/(U-q))),dt=new Ku;function xt(q,U,O){O&&j(O);const W=Q(U.month??5,U.day??20);Gr.forEach((B,K)=>{let et=B.grow[0]===0?1:Math.min(rt(B.grow[0],B.grow[0]+25,W),1-rt(B.grow[1]-10,B.grow[1]+10,W));B.meadow&&W>178&&(et*=W<200?.08:.3),T.grow.value[K]=et,T.bloom.value[K]=Math.min(rt(B.bloom[0],B.bloom[0]+12,W),1-rt(B.bloom[1]-12,B.bloom[1],W))*.85}),T.dry.value=W>300||W<90?1:rt(260,300,W),T.time.value=dt.getElapsedTime(),U.windSpeed!=null&&(T.wind.value=Math.min(2,U.windSpeed/5)),q&&(T.sunDir.value.copy(q.sunDir),T.sunColor.value.copy(q.sunColor),T.skyLight.value.copy(q.skyLight))}return{group:o,update:xt,count:g.length}}const oa=1974049,sn=1514016,Cu=3488066,yo=2372161,Si=12173510,v0=15329756,r5=4672333,Zn=fe.lerp,ao=Math.PI,Ml=(n,t)=>{for(let e=1;e<n.length;e++)if(t<=n[e][0]){const[i,o]=n[e-1],[s,r]=n[e];return Zn(o,r,(t-i)/(s-i))}return n[n.length-1][1]};function a5(n,t,e,i,o,s=!1){const r=e*i,a=ae(t,o,r),c=s?8750992:12567750,l=(u,p,m=0)=>ae(t+Math.cos(u)*o*p,o+Math.sin(u)*o*p,r-e*m),h=(u,p,m,v,d)=>n.cylinder([t,o,r-e*(u+m)],[t,o,r-e*u],o*p,v,d,32);h(.025,1,.168,oa,"rubber"),h(.017,.84,.026,sn,"rubber"),h(.011,.699,.023,c,"chrome"),h(.008,.633,.015,r5,"trim"),h(.006,.495,.014,8685446,"chrome"),h(.003,.396,.012,3355448,"trim"),h(-.012,.22,.038,c,"chrome");const f=new Oo(.906*o,.094*o,7,36);n.add(f,oa,"rubber",a.clone().add(ae(0,0,-e*.039)).toArray());for(let u=0;u<(s?8:5);u++){const p=2*ao*u/(s?8:5);for(const m of[-.09,.09])n.cylinder(l(p,.19,-.008),l(p+m,.655),.015,c,"chrome",5);n.cylinder(l(p,.147,-.01),l(p,.147,-.014),.008,sn,"trim",6)}h(-.019,.091,.012,4671568,"chrome")}function x0(n,t,e,i,o,s){n.cylinder([t,e,i*o],[t+.035,e+.072,(i+.144)*o],.023,sn,"trim"),n.box([t+.02,e+.1,(i+.166)*o],[.147,.119,.242],s,"body",.052),n.box([t-.051,e+.099,(i+.17)*o],[.012,.083,.194],9214369,"glass",.006),n.box([t+.084,e+.084,(i+.18)*o],[.019,.015,.19],15395551,"lens")}function M0(n,t,e,i,o,s,r,a){const[c,l]=t,h=m=>Math.min(...o.map(v=>Math.abs(m-v))),f=m=>{const v=h(m);return v<s+.048?s+Math.sqrt((s+.048)**2-v*v):.226},u=m=>Ml(i,m),p=(m,v)=>{const d=(v-.226)/Math.max(.25,u(m)-.226);return Ml(e,m)+.022*Math.sin(2.28*d+.15)+.023*Math.exp(-((h(m)/(1.31*s))**4))-.018*Math.exp(-(((d-.79)*19)**2))};n.box([(c+l)/2,.324,0],[l-c-.12,.224,1.44],oa,"rubber",.083);for(const m of[-1,1]){n.grid((v,d)=>{const g=Zn(c,l,v),y=Zn(f(g),u(g),d);return ae(g,y,p(g,y)*m)},108,12,[0,0,m],r,"body"),n.line(i.map(([v,d])=>[v,d,p(v,d)*m]),.01,r,"body"),n.box([(o[0]+o[1])/2,.239,m*(a-.03)],[o[1]-o[0]-.68,.083,.06],Cu,"trim",.02);for(const v of o){a5(n,v,m,a,s,s>.343);const d=[];for(let g=0;g<=18;g++){const y=ao*g/18,M=v+(s+.044)*Math.cos(y),_=s+(s+.044)*Math.sin(y);d.push([M,_,(p(M,_)+.006)*m])}n.line(d,.016,r,"body"),n.cylinder([v,s,(a-.18)*m],[v,s,(a-.028)*m],s+.045,sn,"rubber",24)}}for(const m of t){const v=m===c?-1:1;n.grid((d,g)=>{const y=Zn(.23,u(m),g);return ae(m+v*.085*4*d*(1-d),y,p(m,y)*(2*d-1))},16,10,[v,0,0],r,"body"),n.box([m,.291,0],[.26,.158,2*Ml(e,m)+.04],Cu,"trim",.071),n.box([m+v*.091,.487,0],[.018,.123,.493],15263961,"trim");for(const d of[-.239,.239])n.box([m+v*.102,.487,d],[.011,.125,.032],2311046,"trim")}return{top:u,side:p}}function yl(n,t=4.28){const e=$e(),i=t*.5,o=M=>M*i,s=t>4.24,r=-i*.966,a=i*.956,c=.961,l=.317,h=s?-.837:-.952,f=[[r,.711],[o(-.89),.812],[o(-.62),.868],[0,.852],[o(.64),.849],[o(.88),.769],[a,.686]],u=[[r,.844],[o(-.9),.941],[o(-.72),1.004],[o(-.49),.985],[o(.2),.943],[o(.514),.917],[o(.62),.889],[o(.88),.778],[a,.693]],{top:p,side:m}=M0(e,[r,a],f,u,[o(-.632),o(.606)],l,n,.884);function v(M,_,S){e.grid((w,A)=>{const E=Zn(o(M),o(_),w);return ae(E,p(E)+4*A*(1-A)*S,(2*A-1)*m(E,p(E)))},18,14,[0,1,0],n,"body")}v(.486,.956,.053),v(-.966,h+.024,.06);const d=o(s?-.505:-.742),g=o(.119),y=(M,_)=>ae(Zn(d,g,M),1.415+.033*Math.sin(ao*M)+.054*(1-_*_),_*(.621+.023*(1-M)));e.grid((M,_)=>y(M,2*_-1),18,14,[0,1,0],n,"body");for(const M of[-1,1]){const _=o(M<0?h:.506),S=(w,A)=>{const E=2*w-1,x=ae(_+M*.071*(1-E*E),p(_)+.049*(1-E*E),E*m(_,p(_))),b=y(M===1?1:0,E);return x.lerp(b,A).add(ae(M*.051*Math.sin(ao*A),.019*Math.sin(ao*A),0))};e.grid(S,16,8,[M,.4,0],yo,"glass");for(const w of[0,1])e.line(Array.from({length:11},(A,E)=>S(E/10,w)),.017,sn,"trim");for(const w of[0,1])e.line(Array.from({length:7},(A,E)=>S(w,E/6)),.048,n,"body",8)}for(const M of[-1,1]){const _=(w,A)=>{const E=Zn(o(h),o(.506),w);return ae(E,p(E),M*m(E,p(E))).lerp(y(w,M),A).add(ae((2*w-1)*.056,.017,M*.037).multiplyScalar(Math.sin(ao*A)))};e.grid(_,26,10,[0,.5,M],yo,"glass");const S=(w,A,E,x)=>e.grid((b,T)=>{const C=_(Zn(w,A,b),T);return C.z+=M*.009,C},3,8,[0,0,M],x,E);S(0,.134,"body",n),S(.134,.153,"trim",sn),S(.449,.515,"trim",sn),S(.934,.999,"trim",sn);for(const w of[0,1]){const A=Array.from({length:22},(E,x)=>_(x/21,w));e.line(A,w?.046:.015,w?n:Si,w?"body":"chrome",6)}for(const[w,A]of[[.142,-.483],[.478,-.188],[.939,.414]]){const E=_(w,0);e.line([E,...[.92,.56,.05].map(x=>{const b=Zn(o(A),E.x,x),T=Zn(.268,E.y,x);return ae(b,T,(m(b,T)+.002)*M)})],.0042,2433832,"rubber")}for(const w of[o(-.433),o(-.097)]){const A=p(w)-.073;e.box([w,A,(m(w,A)+.01)*M],[.162,.032,.039],n,"body",.014)}x0(e,o(.335),c-.034,.798,M,n),e.line([[o(.53),.97,.59*M],[o(.733),.907,.6*M],[o(.884),.807,.544*M]],.004,sn,"rubber");for(const w of[-1,1]){const A=w>0?a:r,E=M*.644,x=w>0?.663:.779,b=M*w*.47;e.box([A-w*.036,x,E],[.163,.126,.438],w>0?11583172:11804450,"lens",.048,[0,b,0]),e.box([A+w*.04,x-.019,E],[.019,.026,.356],w>0?v0:14963265,"lens",.009,[0,b,0])}e.cylinder([a+.029,.407,M*.553],[a+.065,.407,M*.553],.052,Si,"lens")}for(let M=0;M<5;M++)e.box([a+.082,.563+M*.031,0],[.031,.025,.767-M*.038],sn,"trim");return e.box([a+.102,.679,0],[.006,.016,.735],Si,"chrome"),e.box([a+.11,.628,0],[.019,.091,.09],Si,"chrome",.009),e.box([r-.084,.702,0],[.018,.014,1.07],Si,"chrome"),e.cylinder([r-.091,.244,-.436],[r+.12,.244,-.436],.048,Si,"chrome"),e.box([d+.143,1.495,0],[.139,.043,.066],sn,"trim",.02),e.cylinder([d+.15,1.51,0],[d-.083,1.669,0],.006,sn,"trim"),e.finish("voiture")}function uc(n,t=v0,e=4608617){const i=$e(),o=n==="atelier",s=n==="capucine",r=o?.966:1.137,a=o?2.337:s?2.988:2.808,c=o?-2.29:s?-3.58:-3.23,l=o?2.29:3.19,h=l-1.955,f=h+.15,u=f-c,p=(f+c)/2,m=o?.32:.353,v=c+(o?.8:1.59);M0(i,[c,l],[[c,r-.04],[c+.166,r-.012],[h,r-.012],[h+.22,.954],[l-.24,.952],[l,.805]],[[c,1.04],[h,1.04],[l-.76,1.13],[l,.986]],[v,l-.716],m,t,r-.011),i.box([p,(a+1.005)/2,0],[u,a-1.005,2*r],t,"body",.111),i.box([p,(a+.863)/2,0],[u-.026,a-.863,2*r-.029],t,"body",.058);const d=(y,M)=>{const _=2*y-1;return ae(l-.568-.694*M+.066*(1-_*_),1.095+1.042*M+.048*(1-_*_),_*(.93-.084*M))};i.grid(d,18,8,[1,1,0],yo,"glass"),i.grid((y,M)=>ae(l-y*.596,.98+.149*y+.038*Math.sin(ao*M),(.838+.115*y)*(M*2-1)),10,10,[0,1,0],t,"body"),i.box([h+.366,2.218,0],[.846,.176,1.847],t,"body",.083);for(const y of[-1,1]){const M=d((y+1)/2,0),_=d((y+1)/2,1);i.cylinder(M,_,.055,t,"body"),i.line([[h,1.095,y*.964],[h+.18,1.095,y*.957],M,_,[h+.126,2.15,y*.845],[h,1.095,y*.964]],.023,sn,"trim"),i.grid((S,w)=>ae(Zn(h+.098,l-.573-.69*w,S),Zn(1.051,2.15,w),y*(.949-.096*w)),5,6,[0,0,y],yo,"glass"),i.line([[h+.18,.363,y*.987],[h+.18,1.07,y*.966],[h+.236,2.11,y*.851]],.014,Cu,"trim"),i.box([h+.345,.942,.988*y],[.159,.042,.04],sn,"trim",.013),x0(i,l-.95,1.188,.976,y,sn),i.box([l-.023,.881,y*.724],[.207,.186,.399],13489370,"lens",.054,[0,y*.51,0]),i.box([l-.019,.501,y*.716],[.165,.213,.308],3685437,"trim",.041,[0,y*.28,0]),i.cylinder([l+.023,.487,y*.7],[l+.097,.487,y*.7],.064,Si,"lens")}for(let y=0;y<5;y++)i.box([l+.087,.62+.062*y,0],[.045,.055,1.18-.056*y],y===3?Si:sn,y===3?"chrome":"trim");i.box([l+.121,.79,0],[.023,.133,.138],9212826,"chrome",.011);for(const y of[-1,1])i.line([[l-.544,1.174,y*.643],[l-.529,1.177,y*.439],[l-.532,1.213,y*.111]],.013,sn,"trim");if(s){i.box([h+.662,2.621,0],[1.55,.717,2.218],t,"body",.246);for(const y of[-1,1])i.box([h+.724,2.629,y*1.11],[.618,.26,.019],yo,"glass",.009)}else if(!o){i.grid((y,M)=>ae(h+.038+y*.863,a-.584*y**1.8-.064*(1-Math.sin(ao*M)),(2*M-1)*(r-.052-.17*y)),16,18,[0,1,0],t,"body");for(const y of[-1,1])i.grid((M,_)=>ae(h+.038+M*.863,Zn(2.161,a-.584*M**1.8-.064,_),y*(r-.052-.17*M)),16,4,[0,0,y],t,"body")}function g(y,M,_,S,w){i.box([y,M,_*(r+.014)],[S,w,.065],2434858,"trim",.029),i.box([y,M,_*(r+.047)],[S-.075,w-.077,.035],yo,"glass",.017),i.box([y,M+w*.38,_*(r+.069)],[S-.108,.017,.007],7041649,"trim"),i.box([y-.119,M,_*(r+.069)],[.016,w-.087,.009],sn,"trim")}for(const y of[-1,1]){if(i.box([p,a-.115,y*r],[u-.063,.056,.06],11382438,"chrome",.019),i.box([p,a-.166,y*(r+.002)],[u-.17,.018,.036],sn,"trim"),i.box([p,1.016,y*(r+.006)],[u-.109,.021,.036],7764091,"trim"),i.box([c+.089,a-.303,y*(r+.021)],[.093,.037,.021],11677982,"lens"),o){i.box([p,1.671,y*r],[u-.396,.897,.018],14738144,"body",.009),i.box([p,1.003,y*(r+.036)],[u-.19,.095,.044],3290427,"rubber",.014);for(const[M,_]of[[0,2703211],[1,10695743]])i.grid((S,w)=>ae(p-1.3+2.63*S,1.341+.15*S+.041*(w+M*1.72)+.043*Math.sin(6*S),y*(r+.021)),16,2,[0,0,y],_,"trim")}else{g(c+1.027,1.897,y,1.272,.586),g(h-.677,1.834,y,.969,.632);const M=c+2.35;i.box([M,1.401,y*(r+.018)],[.693,1.952,.041],8224376,"trim",.021),i.box([M,1.411,y*(r+.043)],[.637,1.907,.026],t,"body",.012),i.box([M,1.861,y*(r+.069)],[.375,.535,.035],yo,"glass",.015),i.box([M+.21,1.277,y*(r+.083)],[.058,.157,.037],sn,"trim",.015),i.box([M,.356,y*(r+.061)],[.711,.06,.252],8750206,"chrome"),i.box([c+.573,.741,y*(r+.011)],[.807,.435,.047],9803662,"trim",.017),i.box([c+.573,.741,y*(r+.038)],[.77,.395,.013],t,"body"),i.box([c+.784,.87,y*(r+.054)],[.083,.022,.021],oa,"trim");for(let _=0;_<7;_++)i.box([h-.533,1.085+_*.04,y*(r+.026)],[.495,.013,.024],7632502,"trim");for(let _=0;_<3;_++)i.grid((S,w)=>ae(Zn(c+.081,h-.343,S),1.141+.061*_+.041*w+.249*S*S-.055*Math.sin(S*2*ao),y*(r+.071)),30,2,[0,0,y],_===1?8160905:e,"body");for(const _ of[c+.2,M+.296,h-.235])i.box([_,.59,y*(r+.036)],[.096,.036,.019],15897141,"lens")}i.box([c-.031,.892,y*(r-.129)],[.091,.63,.156],10297884,"lens",.042),i.box([c-.081,.962,y*(r-.129)],[.009,.111,.135],14867406,"lens"),i.box([c-.083,1.16,y*(r-.129)],[.007,.064,.125],14119971,"lens")}if(i.box([c-.036,a-.14,0],[.061,.049,.65],11083294,"lens",.019),o){i.box([c-.031,1.37,0],[.064,1.665,.017],4276292,"trim");for(const y of[-1,1]){i.box([c-.03,1.729,y*.432],[.07,.819,.791],12830407,"trim",.037),i.box([c-.065,1.729,y*.432],[.035,.787,.759],t,"body",.017);for(const[M,_]of[[0,2507635],[1,11481914]])i.grid((S,w)=>ae(c-.087,1.45+.34*S+.076*Math.sin(S*3.7)+.058*w+.14*M,y*(.092+.597*S)),14,2,[-1,0,0],_,"trim")}i.box([c-.069,1.19,.243],[.056,.059,.239],sn,"trim",.019)}else{i.box([c-.037,1.982,0],[.074,.503,1.143],4802632,"trim",.036),i.box([c-.074,1.982,0],[.043,.448,1.074],yo,"glass",.021),i.cylinder([c-.07,1.126,.21],[c-.294,1.126,.21],.334,oa,"rubber",40),i.cylinder([c-.295,1.126,.21],[c-.311,1.126,.21],.327,4474443,"trim",40),i.cylinder([c-.311,1.126,.21],[c-.317,1.126,.21],.169,8159872,"chrome",32);for(const y of[-.979,-.614])i.line([[c-.041,.813,y],[c-.167,.837,y],[c-.164,a,y],[c+.257,a+.197,y],[c+.626,a+.041,y]],.023,Si,"chrome",7);for(let y=0;y<8;y++)i.cylinder([c-.167,1+y*.261,-.98],[c-.167,1+y*.261,-.614],.019,Si,"chrome");i.box([c+.887,a+.123,.117],[.887,.239,.66],14737870,"body",.069);for(let y=0;y<9;y++)i.box([c+.548+.08*y,a+.119,.448],[.042,.118,.007],6054751,"trim");i.box([.02,a+.062,.01],[.616,.124,.612],6646116,"glass",.042);for(const y of[-.922,.922]){i.cylinder([c+.48,a+.142,y],[h-.628,a+.142,y],.031,Si,"chrome");for(const M of[c+.53,p,h-.66])i.cylinder([M,a-.02,y],[M,a+.142,y],.023,Si,"chrome")}i.cylinder([h-.4,a,.556],[h-.6,a+.497,.514],.006,sn,"trim")}return i.finish(n)}const Ln=n=>new Vt(n),c5=Ln(11315358),l5=Ln(7959665),u5=Ln(13222841),h5=Ln(15723744),Rr=-780,Os=-302,Ko=fe.lerp,Jo=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function f5(n,t,e,i){const{roadHeight:o,roadEdge:s,signMesh:r,placeSign:a,cylAxis:c}=i,l=Ri(916);function h(A,E){const x=A+Rr-s(E+Os),b=e.groundAt(A+Rr,E+Os)+.067,T=o(E+Os)+.06;return Ko(T,b,fe.smoothstep(x,.24,3.8))}const f=([A,E],x=0)=>new Y(A+Rr,h(A,E)+x,E+Os),u=(A,E,x)=>[Ko(A[0],E[0],x),Ko(A[1],E[1],x)];function p(A,E,x=0,b=1){const T=Math.max(1,Math.ceil(Math.max(...A.map(([z,D])=>Jo(z,D)))/.72));let C;for(let z=1;z<A.length;z++){const[D,L]=A[z-1],[P,R]=A[z],I=Math.max(1,Math.ceil(Math.max(Jo(D,P),Jo(L,R))/.6));for(let F=z===1?0:1;F<=I;F++){const V=u(D,P,F/I),j=u(L,R,F/I),Q=[];for(let rt=0;rt<=T;rt++)Q.push(f(u(V,j,rt/T),x)),C&&rt&&n.quad(C[rt-1],C[rt],Q[rt],Q[rt-1],E,b);C=Q}}}function m(A,E,x,b=h5,T=.021){const C=x*.5/Jo(A,E),z=(E[1]-A[1])*C,D=(A[0]-E[0])*C;p([A,E].map(([L,P])=>[[L+z,P+D],[L-z,P-D]]),b,T,10)}function v(A,E=.072,x=.143){const b=A.map(([C,z],D)=>{const L=A[Math.max(0,D-1)],P=A[Math.min(A.length-1,D+1)],R=Jo(L,P),I=new Y((L[1]-P[1])/R,0,(P[0]-L[0])/R);return[[-x/2,-.21],[-x/2,E-.023],[.02-x/2,E],[x/2-.02,E],[x/2,E-.023],[x/2,-.21]].map(([F,V])=>f([C,z],V).addScaledVector(I,F))});let T;for(let C=1;C<b.length;C++){const z=Math.ceil(Jo(A[C-1],A[C])/.96);for(let D=C===1?0:1;D<=z;D++){const L=u(A[C-1],A[C],D/z),P=h(...L),R=b[C-1].map((I,F)=>{const V=I.clone().lerp(b[C][F],D/z);return V.y+=P-Ko(h(...A[C-1]),h(...A[C]),D/z),V});if(T){const I=c5.clone().multiplyScalar(.77+l()*.29);for(let F=1;F<R.length;F++)n.quad(T[F-1],T[F],R[F],R[F-1],I,7)}T=R}}}const d=(A,E=0)=>[s(A+Os)-Rr+E,A],g=[[d(44.1,-.38),d(54.9,-.38)],[[39.8,45.68],[37.02,52.74]],[[42.48,46.32],[39.38,53.42]],[[45.17,47.26],[42.08,54.59]],[[47.67,48.65],[44.66,56.04]],[[49.83,50.43],[46.37,58.17]],[[51.31,52.71],[47.34,60.09]],[[52.43,55.55],[47.61,62.12]],[[52.95,58.28],[47.08,64.78]],[[52.82,61.1],[46.06,67.1]],[[52.06,64.22],[44.84,69.78]],[[49.69,69.28],[42.45,74.9]],[[46.93,74.72],[39.88,80.34]],[[44.04,80.6],[37.18,86.2]],[[41.1,86.56],[34.34,92.01]],[[37.98,92.48],[30.8,97.32]],[[34.67,97.71],[27.49,100.02]],[[31.59,101.95],[25.58,100.04]],[d(110.91,-.25),d(99.21,-.25)]];p(g,l5),v(g.slice(1,11).map(A=>A[0])),v(g.slice(1,-1).map(A=>A[1]),.086),v(g.slice(14,-1).map(A=>A[0])),p([[[38.49,53.34],[41.78,54.27]],[[36.67,60.21],[39.81,60.9]],[[33.83,72.05],[36.32,72.7]],[[31.02,83.5],[33.05,84.34]],[[29.22,92.65],[31.03,93.29]]],Ln(7499112),.055);for(let A=0;A<6;A++)m([41.05-.26*A,46.93+1.14*A],[43.04-.26*A,47.42+1.14*A],.49);for(let A=0;A<9;A++)m([30.95-.19*A,93.97+1.05*A],[32.94-.19*A,94.38+1.05*A],.48);const y=Array.from({length:6},(A,E)=>[[52.64-E*2.087,64.25+E*4.238],[60.69-E*2.01,61.36+E*4.201]]);p(y,Ln(8222581),.004);for(const[A,E]of y)m(A,E,.097);m(y[0][0],y[5][0],.094),v(y.map(A=>A[1]),.051,.15);for(const A of[0,2]){const[E,x]=y[A].map((I,F)=>u(I,y[A+1][F],.5)),b=u(E,x,A===0?.512:.493),T=Math.atan2(x[1]-E[1],x[0]-E[0])+(A===0?.012:Math.PI-.036),C=Math.cos(T),z=Math.sin(T),D=A===0?uc("profilé"):uc("capucine",15724e3,9193019),L=(I,F)=>h(b[0]+C*I-z*F,b[1]+z*I+C*F),P=(L(2.4,0)-L(-1.8,0))/4.2,R=(L(0,1)-L(0,-1))/2;D.position.set(b[0]+Rr,.014+(L(2.4,0)+L(-1.8,0))/2-.3*P,b[1]+Os),D.rotation.set(-Math.atan(R),-T,Math.atan(P),"YXZ"),D.name="camping-car-"+(A+1),t.add(D)}p([[[47.46,30.42],[53.83,30.05]],[[44.28,34],[55.2,33.56]],[[43.08,40.31],[65.1,40.07]],[[41.8,46.23],[73.47,45.84]],[[46.87,48.04],[76.1,48.48]],[[50.24,50.87],[68.5,50.65]],[[52.16,54.47],[65.49,55.39]],[[53.17,57.96],[58.67,57.73]],[[52.86,61.72],[53.31,61.48]]],Ln(12170152),-.014,14),p([[[54.48,13.21],[61.14,16.56]],[[53.96,21.87],[57.82,23.89]],[[50.45,26.67],[54.62,28.93]],[[46.51,30.88],[53.97,31.89]],[[44.43,34.2],[55.34,34.02]]],Ln(12170152),-.006,14);const M=[[[63.7,55.72],[66.96,55.31]],[[62.47,59.7],[65.44,60.16]],[[60.94,63.26],[63.95,64.42]],[[58.77,67.73],[61.67,69.01]],[[55.13,75.21],[58.07,76.46]],[[51.85,82.04],[54.58,83.15]],[[47.89,90.68],[50.75,91.46]],[[45.35,98.31],[48.17,99.2]],[[43.68,105.6],[46.49,106.24]],[[42.32,113.21],[45.16,113.73]],[[41.03,122.55],[43.89,122.84]],[[39.67,133.76],[42.57,134.11]],[[38.46,144.06],[41.24,144.33]],[[37.22,153.15],[40.06,153.47]],[[36.58,162.05],[39.23,162.46]]];p(M,u5,.008,14),v(M.map(A=>A[1]),.018,.092);function _(A,E,x,b,T,C,z,D){const L=f([A,E],C);n.cyl(L.x,L.y-C-.07,L.z,.037,.035,C+T*.37,Ln(8684930),0,8);const[P,R]=[Math.sin(x),Math.cos(x)];n.box(L.x,L.y-T/2,L.z,b,T,.058,-x,Ln(8224894),7);const I=r(z,{w:b,h:T,...D});t.add(a(I,L.x+P*.036,L.y,L.z+R*.036,P,R))}_(42.85,87.64,-.6,1.12,.72,1.73,["P","CAMPING-CARS"],{bg:"#24518a",border:"#f5f2e7",fg:"#faf9f2",sizes:[.4,.172]}),_(55.48,59.67,-1.12,.58,.82,1.82,["","5 places"],{bg:"#f5f2e7",fg:"#47463e",sizes:[.1,.13],picto(A,E,x){A.lineWidth=.061*E,A.strokeStyle="#aa392d",A.beginPath(),A.arc(E*.5,x*.31,.31*E,0,Math.PI*2),A.stroke(),A.fillStyle="#414847",A.fillRect(.31*E,.278*x,.39*E,.108*x),A.fillRect(.328*E,.24*x,.17*E,.05*x)}});for(const[A,E]of[[45.2,46.48],[48.2,47.23],[50.4,48.76],[52.15,50.81],[53.11,53.09],[53.78,55.79],[54.02,58.81]]){const x=f([A,E]);n.dome(x.x,x.y-.03,x.z,.27,Ln(10196359))}const S=[6517818,7960639,5398826,5266489,5005877,7438417,9805906],w=[[[42.1,55.8,.56],[44.23,60.1,2.77],[43.46,65.2,2.87],[40.12,71.9,2.71],[36.32,81.29,1.56],[32.49,90.18,.39]],[[29.12,94.1,.68],[27.9,98.72,.24]],[[40.58,43.92,.67],[41.91,36.16,1.56],[44.05,30.77,1.96],[49.1,24.68,2.59],[53.94,17.7,.58]]];for(const A of w)for(let E=1;E<A.length;E++){const x=A[E-1],b=A[E],T=Math.ceil(Jo(x,b)*3);for(let C=0;C<T;C++){const z=(C+l())/T,D=Ko(x[2],b[2],z),L=Ko(x[0],b[0],z)+(l()*2-1)*D*.86,P=Ko(x[1],b[1],z),R=f([L,P],.005),I=Ln(S[Math.floor(l()*S.length)]);if(C%4===0){const F=.42+Math.min(D,1.21)*l()*.46,V=.31+.4*l();n.blob(R.x,R.y+.32*V,R.z,F,V,F*1.14,I,l)}else{const F=.36+l()**2*.79;n.tuft(R.x,R.y-.12,R.z,F,.677,I,l,104),C%3===0&&n.tuft(R.x,R.y-.09,R.z,F*1.19,.56,Ln(11245915),l,37)}}}for(const[A,E,x]of[[39.05,54.44,1.6],[35.3,78.54,1.46],[32.52,88.27,1.14]]){const b=f([A,E],-.14);n.cyl(b.x,b.y,b.z,.105,.069,2.57,Ln(5455921),4,10);for(let T=0;T<13;T++){const C=T*2.4,z=x*(.25+.41*l()),D=b.clone().add(new Y(Math.cos(C)*z,2.2+1.43*l(),Math.sin(C)*z));c(n,b.clone().add(new Y(0,1.42,0)),D,.043,Ln(5522230),4,6),n.blob(D.x,D.y,D.z,x*(.5+.24*l()),x*(.55+.28*l()),x*.62,Ln(4218405).multiplyScalar(.76+.41*l()),l)}}}const _l="#f5f3e8",bl="#163b85",$f="#cb283c";function d5(n){const t=document.createElement("canvas");t.width=512,t.height=384;const e=t.getContext("2d");e.fillStyle=_l,e.fillRect(0,0,512,384),n==="france"?(e.fillStyle=bl,e.fillRect(0,0,171,384),e.fillStyle=$f,e.fillRect(341,0,171,384)):(e.fillStyle=n==="rouge"?$f:n==="bleu"?bl:_l,e.fillRect(0,0,512,384),e.fillStyle=n==="blanc"?bl:_l,e.beginPath(),e.moveTo(256,65),e.lineTo(256,247),e.lineTo(144,247),e.closePath(),e.fill(),e.beginPath(),e.moveTo(268,94),e.lineTo(348,247),e.lineTo(268,247),e.closePath(),e.fill(),e.lineWidth=7,e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(109,269),e.bezierCurveTo(231,231,283,308,383,264),e.stroke()),e.fillStyle="rgba(236,232,218,.87)",e.fillRect(0,0,8,384),e.strokeStyle="rgba(62,49,41,.31)",e.lineWidth=2,e.setLineDash([4,3]),e.strokeRect(6,5,500,374);const i=new uo(t);return i.colorSpace=en,i.anisotropy=4,new $t({map:i,side:Pe,roughness:.89})}function p5(n){const t=new Map,e=[],i=30,o=12;function s(l,h,f,u,p,m="france",v=0,d=!1){t.has(m)||t.set(m,d5(m));const g=new ei(u,p,i,o);g.attributes.position.setUsage(Fi),g.attributes.normal.setUsage(Fi),g.boundingSphere=new mi(new Y(0,-p*.5,0),u+p);const y=new Tt(g,t.get(m));y.name="pavillon-"+m,y.position.set(l,h,f),n.add(y),e.push({geometry:g,length:u,height:p,tilt:v,pointed:d,seed:l*2.35+f*.78})}let r,a=0;function c(l,h,f){const u=f.windSpeed??0,p=((f.windFrom??225)+180)*Math.PI/180;r===void 0&&(r=p),r+=Math.atan2(Math.sin(p-r),Math.cos(p-r))*(1-Math.exp(-h*3.1)),a+=Math.min(14,1.66+u*2.94)*h;for(const m of e){const{geometry:v,length:d,height:g,tilt:y,pointed:M,seed:_}=m,S=u*(.86+.15*Math.sin(l*1.6+_)+.08*Math.sin(l*3.5+_)),w=S/(S+1.24),A=Math.sin(l*1.27+_)*.14,E=r+A*.58,x=v.attributes.position;for(let b=0;b<=o;b++){const T=b/o;let C=-y*g*T,z=-g*T,D=0;const L=d/i*(M?.08+.92*T:1);x.setXYZ(b*(i+1),C,z,D);for(let P=1;P<=i;P++){const R=P/i,I=R*8.46-a+T*.74+_,F=Math.sin(I)+.42*Math.sin(I*1.84-T*1.72+l*.27),V=E+(.36+.24*R)*F+.13*Math.cos(4.3*T+I*2),j=(1-w)*(1.12+.44*R)+A*.32+(.05+w*.25)*Math.sin(I+2.35+T*.56)*R,Q=L*Math.cos(j);C+=Math.sin(V)*Q,z-=Math.sin(j)*L,D-=Math.cos(V)*Q,x.setXYZ(b*(i+1)+P,C,z,D)}}x.needsUpdate=!0,v.computeVertexNormals()}}return c(0,0,{}),{add:s,update:c}}const on=(n,t,e)=>new Y(n,t,e),En=n=>new Vt(n),qn=En(12171437),Sn=En(6646122),m5=En(3753041),Oi=En(15855845),Pr=En(13159370),g5=En(4218405),Va=En(2963774),Pn=En(8419183);function v5(n,t,e,i){const{cylAxis:o,signMesh:s,placeSign:r,rnd:a,flags:c}=i,l=(U,O)=>e.heightAt(U,O),h=(U,O,W=.036,B=Sn)=>o(n,U,O,W,B,0,7,!1),f=(U,O,W,B,K,et,N="#714782")=>{const $=s(U,{w:O,h:W,bg:N,fg:"#fcfcf5"});t.add(r($,B.x,B.y,B.z,K,et))};function u(U,O,W,B,K,et=1){const N=new di(U.map(([ot,at])=>on(ot,0,at)),!1,"centripetal"),$=Math.ceil(N.getLength()/.64),st=Math.ceil((W-O)/1.45);let it;for(let ot=0;ot<=$;ot++){const at=N.getPointAt(ot/$),gt=N.getTangentAt(ot/$),bt=[];for(let Lt=0;Lt<=st;Lt++){const Rt=O+(W-O)*Lt/st,G=at.x-gt.z*Rt,k=at.z+gt.x*Rt;bt.push(on(G,l(G,k)+B,k)),ot&&Lt&&n.quad(it[Lt-1],it[Lt],bt[Lt],bt[Lt-1],K,et)}if(ot&&et===1)for(const Lt of[0,st]){const Rt=on(0,-.18,0);n.quad(it[Lt],bt[Lt],bt[Lt].clone().add(Rt),it[Lt].clone().add(Rt),Pn,7)}it=bt}}const p=[[-742.6,-289.7],[-732,-290.2],[-724,-291.5],[-717,-296.6],[-713,-303],[-707,-315],[-714,-330],[-719,-341],[-724,-352]];u(p,-4.4,4.2,.09,Pn),u([[-766.8,-316.1],[-763,-311.8],[-761.4,-303.4]],-8.67,4.62,.077,Pn),u([[-762,-311],[-755.1,-311],[-752.8,-309.8]],-3.54,2.38,.112,Pn),u([[-742.6,-290],[-739,-290.1],[-733,-290.2]],-5.7,5.8,.101,Pn),u([[-708,-329],[-702,-324.5],[-694,-318]],-7.5,6.1,.111,Pn),u(p.slice(1,6),-4.58,-4.37,.154,qn,7),u(p.slice(1,6),-3.13,-3.04,.113,Oi,10),u(p.slice(0,2),-.05,.05,.121,Oi,10),u([[-740,-290],[-739.9,-294.45]],-.19,.19,.159,Oi,10),u([[-718.8,-294],[-712.6,-301],[-701,-317.2]],-1.6,10.8,.108,Pn),u([[-725,-291],[-717.1,-290.6],[-709,-286.3]],-3.6,3,.134,Pn),u([[-706,-334.6],[-697,-334.4],[-690.72,-330.1]],-3.23,2.86,.11,Pn),u([[-708,-313],[-697,-327],[-694,-333]],-5.3,6,.121,Pn),u([[-699,-323],[-686,-317]],-4.5,4.4,.155,Pn),u([[-732,-285.77],[-726,-285.124],[-720,-284],[-716,-287]],-1.812,2.824,.131,Pn),u([[-724.85,-285.9],[-723.1,-284.83],[-722.45,-283.7],[-722.67,-282.4],[-723.93,-280.6]],-1.34,.073,.163,Pn),u([[-724.85,-285.9],[-723.1,-284.83],[-722.45,-283.7],[-722.67,-282.4],[-723.93,-280.6]],.057,.267,.217,qn,7),u([[-720,-287.3],[-725,-282],[-728,-269],[-730,-260]],-3,3,.118,Pn),u([[-730,-284.02],[-724,-280.86],[-721,-277.67]],-2.67,1.63,.085,Pn),u([[-723.93,-280.6],[-726.6,-274.2],[-729,-266]],.057,.267,.217,qn,7),u([[-732,-285.9],[-727.73,-285.92],[-724.85,-285.9]],.044,.247,.202,qn,7),u([[-725.62,-292.74],[-720,-294.2],[-714.56,-296.6]],-1.28,1.48,.126,Pn);for(let U=0;U<5;U++){const O=-293.21+U*1.26;u([[-726,O],[-724.25,O-.34]],-.3,.3,.139,Oi,10)}const m=(U,O,W,B,K=.06)=>u([[U,O],[W,B]],-K/2,K/2,.174,Oi,10);for(const U of[-727.7,-726.84]){const O=Array.from({length:17},(W,B)=>[U+.257*Math.cos(B*Math.PI/8),-293.12+.257*Math.sin(B*Math.PI/8)]);u(O,-.039,.039,.135,Oi,10)}m(-727.7,-293.12,-727.41,-293.6),m(-727.41,-293.6,-726.98,-293.57),m(-727.7,-293.12,-727.25,-293.12),m(-727.25,-293.12,-726.98,-293.57),m(-726.84,-293.12,-727.02,-293.73),m(-727.41,-293.6,-727.25,-293.12);for(let U=0;U<5;U++)m(-713.5+1.6*U,-295.7-2.09*U,-709.2+1.6*U,-292.4-2.09*U,.105);const v=(U,O)=>[-709+U*.793+O*.61,-330+U*.61-O*.793],d=(U,O)=>m(...U,...O,.115);for(const U of[0,2.55,5.1,7.65,10.95,14.25])d(v(U,0),v(U,5));d(v(0,5),v(14.25,5));for(const U of[9.3,12.6]){const O=Array.from({length:17},(et,N)=>v(U+.49*Math.cos(N*.326+.84),2.6+.49*Math.sin(N*.326+.84)));u(O,-.067,.067,.179,Oi,10),d(v(U-.24,3.55),v(U-.08,2.62)),d(v(U-.13,2.62),v(U+.58,2.62)),d(v(U+.58,2.62),v(U+.83,2.16));const[W,B]=v(U-.24,3.71),K=l(W,B)+.181;for(let et=0;et<16;et++){const N=$=>on(W+.16*Math.cos($),K,B+.16*Math.sin($));n.tri(on(W,K,B),N(et*.3927),N((et+1)*.3927),Oi,10,[0,0],[1,0],[0,1])}for(let et=0;et<3;et++)d(v(U-1.5+et,0),v(U-1+et,0))}function g(U,O,W,B,K,et=1){const N=Math.hypot(W-U,B-O),$=(W-U)/N,st=(B-O)/N,it=et*st,ot=-et*$,at=(Rt,G,k=.18)=>on(U+$*Rt+k*it,K+G,O+st*Rt+k*ot),gt=(Rt,G,k,lt,H,J=0,Z=.18)=>{n.quad(at(Rt,k,Z),at(G,k,Z),at(G,lt,Z),at(Rt,lt,Z),H,J)};function bt(Rt,G,k,lt,H,J=m5){gt(Rt-.07,G+.07,k-.075,lt+.075,Sn,0,.2),gt(Rt,G,k,lt,J,6,.224);for(let Z=0;Z<=H;Z++){const ct=Rt+(G-Rt)*Z/H;gt(ct-.033,ct+.033,k,lt,Pr,0,.244)}h(at(Rt,k,.26),at(G,k,.26),.052,Pr),h(at(Rt,lt,.26),at(G,lt,.26),.067,Sn)}function Lt(Rt,G,k=!1){gt(Rt-.14,G+.14,-.25,3.33,Sn,0,.18),gt(Rt,G,-.16,3.23,k?Oi:Va,k?12:11,.21);const lt=Math.ceil((G-Rt)/.86);for(let H=0;H<=lt;H++){const J=Rt+(G-Rt)*H/lt;gt(J-.054,J+.054,-.18,3.28,k?qn:Sn,0,.232)}if(k)for(const H of[1.01,2.06,3.2])gt(Rt,G,H,H+.061,qn,0,.245);else bt(Rt,G,2.49,3.09,lt)}return{p:at,panel:gt,window:bt,door:Lt,L:N,nx:it,nz:ot}}const y=Math.min(...[[-699.5,-283.4],[-680.2,-315.3],[-690.2,-323],[-706.3,-288.6]].map(U=>l(...U))),M=g(-689.6,-317,-702.2,-300.8,y,-1);M.window(1.3,3.7,1.98,2.57,2),M.panel(4.4,5.75,-.1,2.74,qn,11);for(const U of[6.8,10.5,14.2])M.window(U,U+2.8,1.98,2.53,3);M.door(15.8,20.46,!0);for(const[U,O]of[[14.34,"#268797"],[13.39,"#5274a2"]])f(["VOILE","École du lac"],.83,1.98,M.p(U,1.62,.31),M.nx,M.nz,O);const _=M.p(17.93,4.12,-1.7);n.box(_.x,_.y,_.z,5.7,.64,4.02,Math.atan2(16.2,-12.6),Pr,11),n.box(_.x,_.y+.64,_.z,5.8,.08,4.14,Math.atan2(16.2,-12.6),Sn);const S=g(-706.3,-288.6,-698.9,-298.2,y);S.window(.82,6.35,2.11,2.77,5),S.door(7.5,11,!0);const w=g(-699.5,-283.4,-706.3,-288.6,y);f(["Base de Voile","Lac de Vaivre"],4.45,1.18,w.p(4.65,3.35,.24),w.nx,w.nz),w.window(3,8.15,2.08,2.62,4),w.panel(.81,2,-.12,2.65,qn,11);const A=g(-702.2,-300.8,-698.9,-298.2,y,-1);f(["Tous à l’eau !"],2.95,.96,A.p(2.1,3.24,.21),A.nx,A.nz,"#518cb1");for(let U=0;U<3;U++){const O=M.p(12+U*1.16,3.8,-1.92);h(O,O.clone().add(on(.19,1.18,0)),.053,qn)}const E=M.p(4,4.1,-3);n.box(E.x,E.y,E.z,.87,1.25,.97,.65,Pr,3),n.box(E.x,E.y+1.25,E.z,1.21,.1,1.25,.65,Sn);for(const U of[-.25,.25])n.cyl(E.x+U,E.y+1.33,E.z,.13,.14,.29,Sn);const x=M.p(1.38,4,-4.75),b=x.clone().add(on(0,4.14,0));h(x,b,.032,qn),h(b.clone().add(on(-.31,-.08,-.14)),b.clone().add(on(.31,-.08,.14)),.046,Sn);for(const U of[-1,1])h(b.clone().add(on(0,-.55,0)),x.clone().add(on(0,0,U*1.41)),.008,Sn);function T(U,O,W){for(let K=0;K<U.length;K++){const et=U[K],N=U[(K+1)%U.length],$=g(...et,...N,O);$.panel(0,$.L,-.94,W,Pr,11,0),$.panel(0,$.L,W,W+.09,Sn,0,0)}const B=U.map(K=>new Nt(...K));for(const K of Jn.triangulateShape(B,[])){const[et,N,$]=K.map(st=>on(U[st][0],O+W,U[st][1]));n.tri(et,N,$,Sn,7,[0,0],[1,0],[0,1])}}const C=new Set;for(const U of e.buildings){const[O,W]=U.r[0];if(!(O===-684.1&&W===-324.5||O===-681.7&&W===-354.1||O===-699.4&&W===-351.1))continue;C.add(U);const B=U.r.slice(0,-1);if(T(B,1.21,U.h),O===-681.7)g(-691.9,-340.9,-698.7,-346,1.21).door(.63,7.84);else if(O===-684.1){const K=g(-686.4,-341.8,-676.6,-334.3,1.21,-1);K.door(.54,5.3),K.door(6.6,11.8);const et=g(-676.6,-334.3,-684.1,-324.5,1.21,-1);et.window(.75,6.5,2.23,2.89,6),et.panel(.62,6.7,.1,2.12,En(8805195),8),f(["Merci à tous"],2.2,.75,et.p(3.21,1.42,.23),et.nx,et.nz,"#46525e")}}function z(U,O,W,B){const K=l(U,O)+.14,et=Math.cos(W),N=Math.sin(W),$=(st,it,ot)=>on(U+st*et-ot*N,K+it,O+st*N+ot*et);for(const st of[-1.4,1.4])for(const it of[-.71,.71])h($(st,-.12,it),$(st,2.86,it),.038,qn);for(let st=0;st<B;st++){const it=.19+st*.66;for(const ot of[-1.4,1.4])h($(ot,it,-.72),$(ot,it,.72),.04,qn);for(const ot of[-1,1])for(let at=0;at<16;at++){const gt=Rt=>{const G=Rt*4.06-2.03,k=ot*(.04+.56*Math.pow(Math.sin(Math.PI*Rt),.55)),lt=.12*(2*Rt-1)**2;return[$(G,it+lt,k),$(G,it+.17+lt,k*.96),$(G,it+.32+lt,k*.61),$(G,it+.38+lt,0)]},bt=gt(at/16),Lt=gt((at+1)/16);for(let Rt=0;Rt<3;Rt++)n.quad(bt[Rt],Lt[Rt],Lt[Rt+1],bt[Rt+1],Rt===0&&st%3===1?En(9215924):Oi);h(bt[0],Lt[0],.021,Sn)}}}z(-709.9,-292,.65+Math.PI/2,4),z(-705.4,-288.9,.61,4),z(-709.5,-280.4,.66,3);function D(U,O,W,B,K,et=!1){const N=g(U,O,W,B,0),$=(ot,at)=>{const gt=N.p(ot,at,0);return gt.y+=l(gt.x,gt.z)+.14,gt},st=Math.ceil(N.L/(et?.166:2.05)),it=et?En(14998971):Sn;for(let ot=0;ot<=st;ot++){const at=ot===0||ot===st;h($(N.L*ot/st,-.02),$(N.L*ot/st,K+(at?.17:0)),at?.077:et?.027:.04,it)}for(const ot of[.09,K])h($(0,ot),$(N.L,ot),et?.06:.025,it);if(!et)for(let ot=0;ot<N.L;ot+=.135)h($(ot,.095),$(ot,K),.0076,Sn)}D(-712.8,-289.4,-714.4,-282.8,1.5,!0),D(-714.4,-282.8,-712.5,-274.1,1.52),D(-712.8,-289.4,-707.6,-295.8,1.5);const L=s([],{w:.47,h:.47,bg:"transparent",picto(U,O,W){U.fillStyle="#255592",U.strokeStyle="#c42821",U.lineWidth=O*.091,U.beginPath(),U.arc(O*.5,W*.5,O*.439,0,Math.PI*2),U.fill(),U.stroke();for(const B of[-.29,.29])U.beginPath(),U.moveTo(O*(.5-B),W*.21),U.lineTo(O*(.5+B),W*.79),U.stroke()}}),P=l(-695.9,-325.85);h(on(-695.9,P,-325.85),on(-695.9,P+1.343,-325.85),.026,qn),t.add(r(L,-695.93,P+1.14,-325.84,-.91,.413));for(let U=0;U<15;U++){const O=-696.3+2.4*a(),W=-320.03+.86*a();n.blob(O,l(O,W)+1.22,W,.538,1.228+.24*a(),.513,En(5530924),a)}function R(U,O,W,B){const K=l(U,O),et=B?0:.19;h(on(U,K,O),on(U+et*W,K+W,O),.052,Sn),c.add(U+et*W,K+W-.05,O,B?2.16:1.04,B?1.46:2.76,B?"france":"blanc",et,!B)}R(-710.8,-293.4,6.2,!1),R(-693.8,-326.4,8.15,!0);const I=[[-729.46,-295.44],[-736,-296],[-740.4,-298.6],[-741.3,-306.5],[-742.6,-312.5],[-744.7,-317.1],[-747.56,-321.4],[-751.8,-325.6],[-753.68,-329.2],[-754.72,-334.43]];for(let U=1;U<I.length;U++){const O=g(...I[U-1],...I[U],0),W=Math.ceil(O.L/2.35),B=(K,et)=>{const N=O.p(K,et,0);return N.y+=l(N.x,N.z),N};for(let K=0;K<W;K++){const et=K*O.L/W,N=(K+1)*O.L/W;n.quad(B(et,-.08),B(N,-.08),B(N,1.76),B(et,1.76),En(6911356),11),h(B(et,0),B(et,1.84),.066,Va);for(const $ of[.15,1.13,1.75])h(B(et,$),B(N,$),.031,Va)}}const F=-740.912,V=-300.27,j=l(F,V);h(on(F,j,V),on(F,j+3.1,V),.045,qn);const Q=s([],{w:2.16,h:.49,bg:"#194494",picto(U,O,W){U.fillStyle="#eee";for(let B=0;B<4;B++){const K=B*O/4;U.beginPath(),U.moveTo(K,W*.5);for(const[et,N]of[[.5,0],[1,0],[.5,.5],[1,1],[.5,1]])U.lineTo(K+et*O/4,N*W);U.fill()}}});t.add(r(Q,F,j+1.04,V+.12,-.23,1));const rt=s([],{w:.66,h:.697,bg:"#edf0ed",picto(U,O,W){U.fillStyle=U.strokeStyle="#282d32",U.lineWidth=.039*O,U.strokeRect(4,4,O-8,W-8),U.font="bold "+Math.round(O*.12)+"px Arial",U.textAlign="center",U.fillText("FIN DE ZONE",.5*O,.166*W),U.beginPath(),U.arc(O*.5,W*.547,.255*O,0,Math.PI*2),U.stroke(),U.font="bold "+Math.round(O*.266)+"px Arial",U.fillText("30",.5*O,.633*W);for(const B of[0,.054,.108])U.lineWidth=.018*O,U.beginPath(),U.moveTo(.014*O,W*(1-B)),U.lineTo(O*(.828-B),.197*W),U.stroke()}});t.add(r(rt,F,j+1.79,V+.11,-.23,1));const dt=s(["STOP"],{w:.689,h:.689,bg:"transparent",sizes:[.319],picto(U,O,W){U.beginPath();for(let B=0;B<8;B++){const K=B*Math.PI/4+Math.PI/8;U.lineTo(O*(.5+.493*Math.sin(K)),W*(.5+.493*Math.cos(K)))}U.closePath(),U.fillStyle="#be2c30",U.fill(),U.strokeStyle="#f8f6ea",U.lineWidth=.036*O,U.stroke()}});t.add(r(dt,F+.059,j+2.56,V+.092,.542,.843));const xt=[[-737.14,-294.93,7.59],[-755.78,-318.53,7.51],[-765.5,-335,7.8]];let q;for(const[U,O,W]of xt){const B=l(U,O);n.cyl(U,B-.05,O,.14,.088,W,Sn,7,9);const K=on(U,B+W-.2,O);if(q)for(const et of[0,.28]){const N=$=>q.clone().lerp(K,$).add(on(0,-et-2.7*$*(1-$),et));for(let $=0;$<20;$++)h(N($/20),N(($+1)/20),.013,Va)}q=K}for(let U=0;U<37;U++){const O=U/36,W=-739.43+O*13.8,B=-283.04-.62*Math.cos(O*2.7)+.75*(a()-.5),K=l(W,B);n.blob(W,K+.535,B,.65+.44*a(),.82+.45*a(),.82,En(5399339).multiplyScalar(.62+.67*a()),a);for(let et of[-1,1])n.tuft(W,K+.06,B+et*.8,.79+.52*a(),.45,En(7831625),a,86)}for(let U=0;U<38;U++){const O=U/38,W=-739+6*O+(a()-.5)*2,B=-282+15*O;n.blob(W,l(W,B)+.42,B,.66+.74*a(),.38+.63*a(),1.1,En(U%4?6583083:5071148),a)}for(let U=0;U<18;U++){const O=-741.27+U*.189,W=-315+U,B=U>5&&U<10,K=B?1.73:1.17+.28*a();n.blob(O,l(O,W)+K,W,1.49,K,1.54,En(B?6890042:3755305),a)}for(const[U,O,W,B]of[[-694,-326,2.25,1.5],[-686,-320,1.2,2.1],[-720,-283.6,2.1,1.35],[-715,-280,2.3,1.6],[-688,-322.6,1.4,2.6],[-692,-332,1.7,1.25],[-704,-337,2.4,1.5],[-706,-336,1.75,1.5]])for(let K=0;K<12;K++){const et=2.4*K,N=U+Math.sin(et)*W*a(),$=O+Math.cos(et)*W*a();n.blob(N,l(N,$)+B*.39,$,.47+a()*.6,B*(.23+.46*a()),.76,g5.clone().multiplyScalar(.64+.93*a()),a)}return C}function x5(n){let t=n*117;const e=()=>(t=t*16807%2147483647)/2147483647,i=[],o=[],s=[],r=(c,l,h)=>{i.push(c.x,c.y,c.z),o.push(l.x,l.y,l.z),s.push(h*(.87+.28*e()),h,h*(.61+.62*e()))};for(let c=0;c<n;c++){const l=2.399963*c,h=(c+.5)/n*1.52-.52,f=Math.sqrt(1-h*h),u=new Y(f*Math.cos(l),h,f*Math.sin(l)),p=new Y(-Math.sin(l),0,Math.cos(l)),m=new Y().crossVectors(u,p),v=1+.041*Math.sin(l*7+h*13)+.043*Math.sin(l*11-h*8)+.12*e(),d=u.clone().multiplyScalar(v-.16),g=(.74+.62*e())*(.63+.52*h);for(let y=0;y<7;y++){const M=y*2.4+l,_=p.clone().multiplyScalar(Math.cos(M)).addScaledVector(m,Math.sin(M)),S=new Y().crossVectors(_,u),w=d.clone().addScaledVector(u,y*.026),A=w.clone().addScaledVector(_,.077).addScaledVector(u,.049),E=A.clone().addScaledVector(_,.068).addScaledVector(u,.017);E.y-=e()*.052;const x=A.clone().addScaledVector(S,.036),b=A.clone().addScaledVector(S,-.036),T=u.clone().addScaledVector(_,-.32).addScaledVector(S,e()-.5);T.y+=.36,T.normalize();const C=g*(.7+.16*y);r(w,T,C*.44),r(x,T,C),r(E,T,C*1.15),r(w,T,C*.44),r(E,T,C*1.15),r(b,T,C*.93)}}const a=new we;for(const[c,l]of Object.entries({position:i,normal:o,color:s}))a.setAttribute(c,new qt(l,3));return a}function M5(n,t,e){const i=x5(e?125:390),o=new $t({vertexColors:!0,side:Pe,roughness:.8});o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      // Les limbes sont translucides et gardent la normale du houppier.
      normal *= faceDirection;
    `)};const s=new Map;for(const a of t){const c=Math.floor(a.x/16)+":"+Math.floor(a.z/16);s.has(c)||s.set(c,[]),s.get(c).push(a)}const r=new ln;for(const a of s.values()){const c=new Gi(i,o,a.length);a.forEach(({x:l,y:h,z:f,rx:u,ry:p,rz:m,color:v},d)=>{r.position.set(l,h,f),r.rotation.y=Math.sin(l+f)*.4,r.scale.set(u,p,m),r.updateMatrix(),c.setMatrixAt(d,r.matrix),c.setColorAt(d,v.clone().multiplyScalar(1.48))}),c.name="repousses",n.add(c)}}let zi;function y5(){if(zi)return zi;const n=1024,t=new Uint8Array(n*n*4);let e=1344;const i=()=>(e=e*16807%2147483647)/2147483647,o=document.createElement("canvas");o.width=o.height=n;const s=o.getContext("2d");function r(c,l,h,f,u){s.beginPath(),s.moveTo(c,l);const p=[];for(let m=0;m<f;m++)h+=(i()-.5)*.49,c+=Math.cos(h)*5+(i()-.5)*4,l+=Math.sin(h)*5+(i()-.5)*4,s.lineTo(c,l),u>.6&&i()<.043&&p.push([c,l,h+(i()>.5?.96:-.96)]);s.lineWidth=u,s.stroke();for(const m of p)r(...m,f*.32,u*.52)}for(let c=0;c<5;c++)r(200+i()*624,200+i()*624,i()*6.28,38+i()*70,.5+i()*.94);const a=s.getImageData(0,0,n,n).data;for(let c=0;c<n;c++)for(let l=0;l<n;l++){const h=4*(l+n*c),f=Math.min(1,l*.02,c*.02,(n-l)*.02,(n-c)*.02);t[h]=255*(.6*i()+.4*i()),t[h+1]=a[h+3]*f,t[h+2]=255*Math.pow(i(),11),t[h+3]=255}return zi=new Gn(t,n,n),zi.wrapS=zi.wrapT=An,zi.magFilter=je,zi.minFilter=Kn,zi.generateMipmaps=!0,zi.anisotropy=4,zi.needsUpdate=!0,zi}const _5=`
  uniform sampler2D gritMap;
  vec3 aggregate(vec2 p) {
    vec3 a = texture2D(gritMap,p*.25).rgb;
    vec3 b = texture2D(gritMap,mat2(.8,.6,-.6,.8)*p*.096).rgb;
    float grit = .34 + a.r * .81 + b.r*.39 + .55*a.b + .21*b.b;
    return vec3(grit*(1.-.49*b.g-.35*a.g)) + (b.b-.1)*vec3(.09,.04,-.03);
  }
`;class b5{constructor(){this.shrubs=[],this.pos=[],this.nrm=[],this.col=[],this.pat=[],this.uv=[]}tri(t,e,i,o,s,r,a,c,l){const h=new Y().subVectors(e,t),f=new Y().subVectors(i,t),u=h.cross(f).normalize();[[t,r],[e,a],[i,c]].forEach(([p,m],v)=>{const d=l?l[v]:u;this.pos.push(p.x,p.y,p.z),this.nrm.push(d.x,d.y,d.z),this.col.push(o.r,o.g,o.b),this.pat.push(s),this.uv.push(m[0],m[1])})}quad(t,e,i,o,s,r=0,a){if(!a){const c=t.distanceTo(e),l=t.distanceTo(o);a=[[0,0],[c,0],[c,l],[0,l]]}this.tri(t,e,i,s,r,a[0],a[1],a[2]),this.tri(t,i,o,s,r,a[0],a[2],a[3])}box(t,e,i,o,s,r,a,c,l=0,h=!0){const f=Math.cos(a),u=Math.sin(a),p=(g,y,M)=>new Y(t+g*f-M*u,e+y,i+g*u+M*f),m=o/2,v=r/2,d=[p(-m,0,-v),p(m,0,-v),p(m,0,v),p(-m,0,v),p(-m,s,-v),p(m,s,-v),p(m,s,v),p(-m,s,v)];this.quad(d[0],d[1],d[5],d[4],c,l),this.quad(d[1],d[2],d[6],d[5],c,l),this.quad(d[2],d[3],d[7],d[6],c,l),this.quad(d[3],d[0],d[4],d[7],c,l),h&&this.quad(d[4],d[5],d[6],d[7],c,l)}blob(t,e,i,o,s,r,a,c,l=9,h=1){l===9&&(this.shrubs.push({x:t,y:e,z:i,rx:o,ry:s,rz:r,color:a}),o*=.91,s*=.91,r*=.91);const f=S5(h),u=[],p=[],m=new Map;for(let v=0;v<f.count;v++){const d=`${f.getX(v).toFixed(3)},${f.getY(v).toFixed(3)},${f.getZ(v).toFixed(3)}`;m.has(d)||m.set(d,.9+.2*c());const g=m.get(d),y=Math.max(f.getY(v),-.35);u.push(new Y(t+f.getX(v)*o*g,e+y*s*g,i+f.getZ(v)*r*g)),p.push(new Y(f.getX(v)/o,Math.max(y,0)/s+.15/s,f.getZ(v)/r).normalize())}for(let v=0;v<u.length;v+=3){const d=.9+.2*c(),g=a.clone().multiplyScalar(d*(.7+.35*Math.max(0,(u[v].y-e)/s)));this.tri(u[v],u[v+1],u[v+2],g,l,[u[v].x,u[v].y+u[v].z],[u[v+1].x,u[v+1].y+u[v+1].z],[u[v+2].x,u[v+2].y+u[v+2].z],[p[v],p[v+1],p[v+2]])}}tuft(t,e,i,o,s,r,a,c=26){for(let l=0;l<c;l++){const h=a()*Math.PI*2,f=.25+.6*a(),u=o*(.6+.5*a()),p=.008+.008*a(),m=Math.cos(h),v=Math.sin(h),d=ve(t+m*s*a()*.4-v*p,e,i+v*s*a()*.4+m*p),g=ve(d.x+v*2*p,e,d.z-m*2*p),y=ve(t+m*u*f*.5,e+u*.7,i+v*u*f*.5),M=ve(t+m*u*f,e+u*(.95-.3*f),i+v*u*f),_=r.clone().multiplyScalar(.75+.5*a()),S=ve(m*.3,1,v*.3).normalize(),w=ve(y.x-v*.75*p,y.y,y.z+m*.75*p),A=ve(y.x+v*.75*p,y.y,y.z-m*.75*p);this.tri(d,g,A,_.clone().multiplyScalar(.7),0,[0,0],[1,0],[1,1],[S,S,S]),this.tri(d,A,w,_.clone().multiplyScalar(.85),0,[0,0],[1,1],[0,1],[S,S,S]),this.tri(w,A,M,_,0,[0,1],[1,1],[0,2],[S,S,S])}}cyl(t,e,i,o,s,r,a,c=0,l=8){for(let h=0;h<l;h++){const f=h/l*Math.PI*2,u=(h+1)/l*Math.PI*2,p=(m,v,d)=>new Y(t+Math.cos(m)*v,d,i+Math.sin(m)*v);this.quad(p(f,o,e),p(u,o,e),p(u,s,e+r),p(f,s,e+r),a,c,[[f*o,0],[u*o,0],[u*o,r],[f*o,r]])}}dome(t,e,i,o,s,r=7){for(let l=0;l<10;l++)for(let h=0;h<4;h++){const f=l/10*Math.PI*2,u=(l+1)/10*Math.PI*2,p=h/4*Math.PI/2,m=(h+1)/4*Math.PI/2,v=(d,g)=>new Y(t+Math.cos(d)*Math.cos(g)*o,e+Math.sin(g)*o,i+Math.sin(d)*Math.cos(g)*o);this.quad(v(f,p),v(u,p),v(u,m),v(f,m),s,r,[[f*4,p*4],[u*4,p*4],[u*4,m*4],[f*4,m*4]])}}geometry(){const t=new we;return t.setAttribute("position",new qt(this.pos,3)),t.setAttribute("normal",new qt(this.nrm,3)),t.setAttribute("color",new qt(this.col,3)),t.setAttribute("pat",new qt(this.pat,1)),t.setAttribute("puv",new qt(this.uv,2)),t.computeBoundingSphere(),t}}const w5=[],S5=n=>w5[n]??=new sa(1,n).getAttribute("position"),Bt=(n,t,e)=>new Vt().setRGB(n,t,e,en),ve=(n,t,e)=>new Y(n,t,e);function Ao(n,t,e,i,o,s=0,r=12,a=!0){const c=new Y().subVectors(e,t).normalize(),l=Math.abs(c.y)<.9?ve(0,1,0):ve(1,0,0),h=new Y().crossVectors(c,l).normalize(),f=new Y().crossVectors(c,h),u=(p,m)=>p.clone().addScaledVector(h,Math.cos(m)*i).addScaledVector(f,Math.sin(m)*i);for(let p=0;p<r;p++){const m=p/r*Math.PI*2,v=(p+1)/r*Math.PI*2;n.quad(u(t,m),u(t,v),u(e,v),u(e,m),o,s),a&&(n.tri(t,u(t,v),u(t,m),o,s,[0,0],[1,0],[0,1]),n.tri(e,u(e,m),u(e,v),o,s,[0,0],[1,0],[0,1]))}}function Ur(n,{w:t,h:e,bg:i="#5b2a86",fg:o="#ffffff",border:s=null,sizes:r=null,weight:a="700",align:c="center",picto:l=null}){const f=document.createElement("canvas");f.width=Math.round(256*t),f.height=Math.round(256*e);const u=f.getContext("2d");u.fillStyle=i,u.fillRect(0,0,f.width,f.height),s&&(u.strokeStyle=s,u.lineWidth=f.height*.06,u.strokeRect(u.lineWidth/2,u.lineWidth/2,f.width-u.lineWidth,f.height-u.lineWidth)),l&&l(u,f.width,f.height),u.fillStyle=o,u.textAlign=c,u.textBaseline="middle",n.forEach((v,d)=>{const g=(r?r[d]:.6/n.length)*f.height;u.font=`${a} ${g}px "Helvetica Neue", Arial, sans-serif`;const y=f.height*(d+.5)/n.length;u.fillText(v,c==="center"?f.width/2:f.height*.12,y,f.width*.92)});const p=new uo(f);return p.colorSpace=en,p.anisotropy=4,new Tt(new ei(t,e),new $t({map:p,alphaTest:.4,roughness:.6}))}function Fr(n,t,e,i,o,s){return n.position.set(t,e,i),n.rotation.y=Math.atan2(o,s),n}function E5(n){return n.onBeforeCompile=t=>{t.uniforms.gritMap={value:y5()},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float pat;
attribute vec2 puv;
varying float vPat;
varying vec2 vPuv;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPat = pat; vPuv = puv; vWp = (modelMatrix * vec4(position, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
${_5}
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
  } else if (pt == 14.) {
    // Béton désactivé du parvis et du chemin blanc.
    vec2 p=vWp.xz;
    float dust=sfbm(p*.67)+sfbm(p*3.27)*.34;
    diffuseColor.rgb *= mix(vec3(1.),aggregate(p),.58)*(.73+.34*dust);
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
  roughnessFactor = clamp(roughnessFactor + roughAdd, .08, 1.);`)},n}function Zf(n,t,e,i){const{cx:o,cz:s,ang:r,L:a,W:c}=e,l=Math.cos(r),h=Math.sin(r),f=(L,P,R)=>ve(o+L*l-R*h,P,s+L*h+R*l);let u=1/0,p=-1/0;for(const[L,P]of[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]]){const R=f(L,0,P),I=t.heightAt(R.x,R.z);u=Math.min(u,I),p=Math.max(p,I)}const m=u-.4,v=p+.25,d=v+e.eave,g=Math.tan(e.pitch)*c/2,y=d+g,M=e.wall,_=Bt(.55,.54,.5),S=Bt(.93,.93,.9),w=[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]];for(let L=0;L<4;L++){const[P,R]=w[L],[I,F]=w[(L+1)%4],V=Math.hypot(I-P,F-R);n.quad(f(P,m,R),f(I,m,F),f(I,v,F),f(P,v,R),_,7,[[0,0],[V,0],[V,v-m],[0,v-m]]),n.quad(f(P,v,R),f(I,v,F),f(I,d,F),f(P,d,R),M,3,[[0,0],[V,0],[V,d-v],[0,d-v]])}for(const L of[-1,1]){const P=f(L*a/2,d,-c/2),R=f(L*a/2,d,c/2),I=f(L*a/2,y,0);n.tri(P,R,I,M,3,[0,e.eave],[c,e.eave],[c/2,e.eave+g])}const A=.45,E=.35,x=.18,b=Math.hypot(c/2+A,(c/2+A)*Math.tan(e.pitch));for(const L of[-1,1]){const P=d-A*Math.tan(e.pitch),R=f(-a/2-E,P,L*(c/2+A)),I=f(a/2+E,P,L*(c/2+A)),F=f(a/2+E,y,0),V=f(-a/2-E,y,0),j=ve(0,x,0),Q=[R,I,F,V].map(rt=>rt.clone().add(j));n.quad(Q[0],Q[1],Q[2],Q[3],e.roof,e.slate?13:2,[[0,b],[a+2*E,b],[a+2*E,0],[0,0]]),n.quad(R,I,F,V,Bt(.42,.38,.33),4),n.quad(R,I,Q[1],Q[0],S,0);for(const rt of[0,1]){const dt=rt?I:R,xt=rt?F:V;n.quad(dt,xt,xt.clone().add(j).add(ve(0,.05,0)),dt.clone().add(j).add(ve(0,.05,0)),S,0)}}for(const L of[-1,1]){const P=L*(c/2+A),R=d-A*Math.tan(e.pitch),I=Bt(.61,.64,.65);Ao(n,f(-a/2-E,R,P),f(a/2+E,R,P),.084,I,0,9);const F=a/2-.14,V=L*(c/2+.09);Ao(n,f(F,R,P),f(F,R-.4,V),.057,I,0,8),Ao(n,f(F,R-.4,V),f(F,m,V),.057,I,0,8);for(let j=0;j<6;j++){const Q=j/6,rt=f(a/2+.13,y-Q*(y-R)-.13,P*Q);n.box(rt.x,rt.y,rt.z,.48,.15,.11,r,Bt(.47,.37,.28),4)}}n.box(...[f(0,y+x-.02,0)].map(L=>[L.x,L.y,L.z])[0],a+2*E,.14,.26,r,e.roof.clone().multiplyScalar(.8),0);const T=(L,P,R,I,F,V)=>{const j=[[0,-1],[0,1],[-1,0],[1,0]][L],Q=(q,U,O)=>L<2?f(q,U,j[1]*(c/2+O)):f(j[0]*(a/2+O),U,q),rt=Bt(.1,.12,.14);n.quad(Q(P-I/2,R,.02),Q(P+I/2,R,.02),Q(P+I/2,R+F,.02),Q(P-I/2,R+F,.02),rt,6,[[0,0],[I,0],[I,F],[0,F]]);const dt=.07;n.quad(Q(P-I/2-dt,R-dt,.05),Q(P+I/2+dt,R-dt,.05),Q(P+I/2+dt,R,.05),Q(P-I/2-dt,R,.05),S),n.quad(Q(P-I/2-dt,R+F,.05),Q(P+I/2+dt,R+F,.05),Q(P+I/2+dt,R+F+dt,.05),Q(P-I/2-dt,R+F+dt,.05),S),n.quad(Q(P-I/2-dt,R,.05),Q(P-I/2,R,.05),Q(P-I/2,R+F,.05),Q(P-I/2-dt,R+F,.05),S),n.quad(Q(P+I/2,R,.05),Q(P+I/2+dt,R,.05),Q(P+I/2+dt,R+F,.05),Q(P+I/2,R+F,.05),S),F>1&&n.quad(Q(P-I/2,R+F/2-.03,.04),Q(P+I/2,R+F/2-.03,.04),Q(P+I/2,R+F/2+.03,.04),Q(P-I/2,R+F/2+.03,.04),S);const xt=Q(P,R-dt-.06,.08);if(n.box(xt.x,xt.y,xt.z,I+.3,.06,.16,r+(L<2?0:Math.PI/2),Bt(.8,.78,.74),7),V>0){const q=F*V;n.quad(Q(P-I/2,R+F-q,.06),Q(P+I/2,R+F-q,.06),Q(P+I/2,R+F,.06),Q(P-I/2,R+F,.06),Bt(.96,.965,.955),12,[[0,0],[I,0],[I,q],[0,q]]);const U=Q(P,R+F-.045,.096);n.box(U.x,U.y,U.z,I+.02,.08,.105,r+(L<2?0:Math.PI/2),Bt(.74,.75,.73),7)}},C=1.05,z=1.25,D=e.storeys;for(const L of[0,1,2,3]){if(L===3&&e.blue){for(const I of[-1,1])T(L,I*c*.215,v+.86,.98,1.39,.38),T(L,I*c*.215,v+3.46,.98,1.52,I===1?.83:.91);T(L,0,d+.09,.94,1.48,.89);continue}if(L===3&&e.solar){for(const I of[-1,1]){const F=I*1.94;T(3,F,v+1,1.29,1.36,0);for(const V of[-1,1]){const j=f(a/2+.065,v+1,F+V*.97);n.box(j.x,j.y,j.z,.085,1.39,.56,r,S,12)}}continue}const P=L<2?a:c,R=Math.max(1,Math.floor((P-1.6)/(L<2?3.2:3.4)));for(let I=0;I<D;I++){const F=v+.95+I*2.75;for(let V=0;V<R;V++){const j=-P/2+P*(V+.5)/R;I===0&&V===(e.doorAt??-1)&&L===e.doorFace||T(L,j,F,C,z,e.shut??(i()<.4?1:i()*.6))}}L>=2&&(D===2||e.attic)&&T(L,0,d+.45,.8,.9,e.shut??.7)}if(e.doorFace!=null){const L=e.doorFace<2?a:c,P=Math.max(1,Math.floor((L-1.6)/(e.doorFace<2?3.2:3.4))),R=-L/2+L*((e.doorAt??0)+.5)/P,I=[[0,-1],[0,1],[-1,0],[1,0]][e.doorFace],F=(V,j,Q)=>e.doorFace<2?f(V,j,I[1]*(c/2+Q)):f(I[0]*(a/2+Q),j,V);n.quad(F(R-.5,v,.03),F(R+.5,v,.03),F(R+.5,v+2.15,.03),F(R-.5,v+2.15,.03),e.door??Bt(.36,.24,.16),4,[[0,0],[1,0],[1,2.15],[0,2.15]])}for(const[L,P]of e.chimneys??[[a*.3,c*.12]]){const R=f(L,0,P),I=d+(c/2-Math.abs(P))*Math.tan(e.pitch)-.3,F=e.blue?I+1.53:y+.75;n.box(R.x,I,R.z,.42,F-I,.42,r,Bt(.72,.43,.31),8);for(const V of[0,.24])n.box(R.x,F+V,R.z,.56,.061,.56,r,Bt(.3,.31,.3),7);n.cyl(R.x,F,R.z,.12,.12,.24,Bt(.24,.23,.19),0,8)}if(e.solar){const{side:L,u0:P,u1:R,rows:I}=e.solar,F=Math.tan(e.pitch),V=c/2-.6,j=V-I*1.7*Math.cos(e.pitch),Q=(rt,dt)=>f(rt,d+(c/2-dt)*F+.32,L*dt);n.quad(Q(P,V),Q(R,V),Q(R,j),Q(P,j),Bt(.05,.06,.08),5,[[0,0],[R-P,0],[R-P,I*1.7],[0,I*1.7]])}if(e.skylights)for(const[L,P]of[[-2.27,3.54],[.055,1.57],[3.77,2.4]]){const R=(F,V,j)=>f(F,d+x+(c/2-V)*Math.tan(e.pitch)+j,V),I=(F,V,j,Q,rt)=>n.quad(R(L-F,P-V,j),R(L+F,P-V,j),R(L+F,P+V,j),R(L-F,P+V,j),Q,rt);I(.651,.58,.051,Bt(.368,.371,.36),7),I(.567,.487,.068,Bt(.2,.32,.334),6)}if(e.dish){const L=f(e.dish[0],0,e.dish[1]),P=d+(c/2-Math.abs(e.dish[1]))*Math.tan(e.pitch)+.7;n.cyl(L.x,P-.6,L.z,.025,.025,.7,Bt(.6,.6,.6),0,5),n.blob(L.x,P+.1,L.z,.32,.32,.06,Bt(.85,.85,.83),()=>.5,0,1)}return{eave:d,ridge:y,floor:v}}function A5(n,t,e){let i=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[c,l]=e[s];a>t!=l>t&&n<(c-r)*(t-a)/(l-a)+r&&(i=!i)}return i}function T5(n,t,e,i,o){let s=1/0,r=0,a=0;for(const[x,b]of i)s=Math.min(s,e.heightAt(x,b)),r+=x/i.length,a+=b/i.length;const c=s-.3,l=s+3.7,h=l+.5,f=Bt(.86,.855,.82),u=Bt(.62,.62,.6),p=i.map(([x,b])=>{const T=r-x,C=a-b,z=Math.hypot(T,C)||1;return[T/z*.12,C/z*.12]}),m=[];for(let x=0;x<i.length;x++){const b=(x+1)%i.length,[T,C]=i[x],[z,D]=i[b],L=Math.hypot(z-T,D-C);let P=(D-C)/L,R=-(z-T)/L;A5((T+z)/2+P*.3,(C+D)/2+R*.3,i)&&(P=-P,R=-R),m.push({x1:T,z1:C,x2:z,z2:D,L,nx:P,nz:R,i:x,j:b});const I=ve(T,c,C),F=ve(z,c,D),V=ve(z+p[b][0],l,D+p[b][1]),j=ve(T+p[x][0],l,C+p[x][1]);n.quad(I,F,V,j,f,11,[[0,0],[L,0],[L,l-c],[0,l-c]]);const Q=V.clone().setY(h),rt=j.clone().setY(h);n.quad(j,V,Q,rt,f.clone().multiplyScalar(.97),3,[[0,0],[L,0],[L,.5],[0,.5]]),n.quad(rt,Q,Q.clone().add(ve(-P*.25,.04,-R*.25)),rt.clone().add(ve(-P*.25,.04,-R*.25)),u,7),n.quad(I,F,ve(z+p[b][0]*.1,c+.55,D+p[b][1]*.1),ve(T+p[x][0]*.1,c+.55,C+p[x][1]*.1),Bt(.6,.6,.58),7)}const v=i.map(([x,b])=>new Nt(x,b));for(const x of Jn.triangulateShape(v,[])){const[b,T,C]=x.map(z=>ve(i[z][0]+p[z][0],h-.35,i[z][1]+p[z][1]));n.tri(b,C,T,Bt(.33,.33,.32),7,[b.x,b.z],[C.x,C.z],[T.x,T.z])}const d=121*Math.PI/180,g=Math.sin(31*Math.PI/180),y=-Math.cos(31*Math.PI/180),M=m.filter(x=>x.L>1.5&&x.nx*Math.sin(d)-x.nz*Math.cos(d)>Math.cos(45*Math.PI/180)),_=(x,b)=>x*g+b*y;let S=1/0,w=-1/0;for(const[x,b]of i)S=Math.min(S,_(x,b)),w=Math.max(w,_(x,b));const A=(x,b,T=.04)=>{const C=S+x*(w-S);let z=null;for(const F of M){const V=_(F.x1,F.z1),j=_(F.x2,F.z2),Q=(C-V)/(j-V),rt=Math.max(0,Math.min(1,Q)),dt=Math.abs(Q-rt)*F.L;(!z||dt<z.miss)&&(z={e:F,t:rt,miss:dt})}const{e:D,t:L}=z,P=(b-(c+.3))/(l-c-.3),R=D.x1+(D.x2-D.x1)*L-D.nx*.12*Math.max(0,P)+D.nx*T,I=D.z1+(D.z2-D.z1)*L-D.nz*.12*Math.max(0,P)+D.nz*T;return{p:ve(R,s+b,I),e:D}},E=(x,b,T,C,z,D,L=.05)=>{const P=A(x,T,L),R=A(b,T,L),I=A(b,C,L),F=A(x,C,L),V=P.p.distanceTo(R.p);n.quad(P.p,R.p,I.p,F.p,z,D,[[0,0],[V,0],[V,C-T],[0,C-T]])};E(.375,.53,.3,3.3,Bt(.5,.34,.2),4);for(let x=0;x<12;x++)E(.375,.53,.3+x*.25,.32+x*.25,Bt(.28,.18,.1),0,.06);E(.53,.63,0,2.6,Bt(.55,.56,.57),0,.05),E(.537,.623,.05,2.5,Bt(.1,.12,.14),6,.06),E(.578,.585,.05,2.5,Bt(.55,.56,.57),0,.07);for(const x of[.7,.755,.81]){const b=A(x,1.75,.06),T=b.e,C=(T.x2-T.x1)/T.L,z=(T.z2-T.z1)/T.L,D=(L,P)=>ve(b.p.x+C*Math.cos(L)*P,b.p.y+Math.sin(L)*P,b.p.z+z*Math.cos(L)*P);for(let L=0;L<20;L++){const P=L/20*Math.PI*2,R=(L+1)/20*Math.PI*2;n.quad(D(P,.3),D(R,.3),D(R,.38),D(P,.38),Bt(.7,.71,.72),0),n.tri(b.p,D(P,.3),D(R,.3),Bt(.12,.15,.18),6,[.3,.3],[.3+.3*Math.cos(P),.3+.3*Math.sin(P)],[.3+.3*Math.cos(R),.3+.3*Math.sin(R)])}}for(const[x,b]of[[.14,2.6],[.745,3]]){const T=A(x,3.05,.08),C=Ur(["Base de Voile"],{w:b,h:b*.2,bg:"#5c2a83",fg:"#ffffff",sizes:[.62]});t.add(Fr(C,T.p.x,T.p.y,T.p.z,T.e.nx,T.e.nz))}{const x=A(.95,0,2.2),b=e.heightAt(x.p.x,x.p.z);n.cyl(x.p.x,b,x.p.z,.055,.035,9,Bt(.86,.86,.86),0,8),o.add(x.p.x,b+8.95,x.p.z,1.89,1.26)}}function C5(n,t,e){let i=1/0,o=0,s=0;for(const[p,m]of e)i=Math.min(i,t.heightAt(p,m)),o+=p/e.length,s+=m/e.length;const r=y0(e),a=i-.2,c=2.7,l=Bt(.5,.37,.24);n.box(r.cx,a,r.cz,r.L,c+.2,r.W,r.ang,l,4,!1);const h=Math.cos(r.ang),f=Math.sin(r.ang);for(const p of[-1,1])for(let m=-r.L/2+.15;m<r.L/2;m+=.15)n.box(r.cx+h*m-f*p*(r.W/2+.01),a+.1,r.cz+f*m+h*p*(r.W/2+.01),.025,c,.02,r.ang,Bt(.22,.15,.09),0);const u=Math.sin(r.ang)>0?1:-1;return n.box(r.cx-f*u*(r.W/2+.03),a+1.1,r.cz+h*u*(r.W/2+.03),1.4,.9,.03,r.ang,Bt(.08,.09,.1),6),n.box(r.cx,a+c+.2,r.cz,r.L+.7,.22,r.W+.7,r.ang,Bt(.25,.25,.25),7),{cx:o,cz:s,g0:i}}function y0(n){let t=null;for(let e=0;e<n.length;e++){const[i,o]=n[e],[s,r]=n[(e+1)%n.length],a=Math.atan2(r-o,s-i),c=Math.cos(a),l=Math.sin(a);let h=1/0,f=-1/0,u=1/0,p=-1/0;for(const[v,d]of n){const g=v*c+d*l,y=-v*l+d*c;h=Math.min(h,g),f=Math.max(f,g),u=Math.min(u,y),p=Math.max(p,y)}const m=(f-h)*(p-u);if(!t||m<t.area){const v=(h+f)/2,d=(u+p)/2;t={area:m,cx:v*c-d*l,cz:v*l+d*c,ang:a,L:f-h,W:p-u}}}return t.W>t.L&&([t.L,t.W]=[t.W,t.L],t.ang+=Math.PI/2),Math.cos(t.ang)<0&&(t.ang+=Math.PI),t}const R5=[[-762.5,-352],[-761.5,-338],[-757.5,-328.5],[-751.8,-320],[-747.3,-310],[-745.8,-302],[-743.32,-295],[-742.39,-289],[-742.75,-280],[-744.07,-275.54],[-746.06,-266],[-748.25,-256],[-750.8,-242.49],[-753.92,-227],[-755.59,-215],[-757.44,-200],[-759.75,-181],[-762.21,-155]],qe=3.47;function P5(n,{low:t}={}){const e=new pe;e.name="avenue";let i=4242;const o=()=>(i=i*16807%2147483647)/2147483647,s=new b5,r=p5(e),a=(H,J)=>n.heightAt(H,J),c=new di(R5.map(([H,J])=>ve(H,0,J)),!1,"centripetal"),l=c.getLength(),h=Math.ceil(l/.5),f=[];for(let H=0;H<=h;H++){const J=H/h,Z=c.getPointAt(J),ct=c.getTangentAt(J);f.push({s:J*l,x:Z.x,z:Z.z,nx:ct.z,nz:-ct.x})}const u=H=>{let J=0;for(let Z=0;Z<f.length;Z++)Math.abs(f[Z].z-H)<Math.abs(f[J].z-H)&&(J=Z);return J},p=(H,J)=>[f[H].x+f[H].nx*J,f[H].z+f[H].nz*J],m=f.map((H,J)=>{let Z=0;for(const ct of[-qe,0,qe])Z+=a(...p(J,ct));return Z/3});for(let H=0;H<3;H++)for(let J=1;J<f.length-1;J++)m[J]=(m[J-1]+2*m[J]+m[J+1])/4;for(let H=0;H<=h;H++)for(let J=-qe;J<=qe;J+=.5)m[H]=Math.max(m[H],a(...p(H,J))-.022);const v=(H,J,Z,ct,ht,Mt,mt)=>{const ft=typeof Z=="function"?Z:()=>Z,pt=typeof ct=="function"?ct:()=>ct,Dt=typeof ht=="function"?ht:()=>ht;for(let zt=H;zt<J;zt++){const It=p(zt,ft(zt)),Yt=p(zt,pt(zt)),nt=p(zt+1,pt(zt+1)),Ot=p(zt+1,ft(zt+1));s.quad(ve(It[0],Dt(zt,ft(zt)),It[1]),ve(Yt[0],Dt(zt,pt(zt)),Yt[1]),ve(nt[0],Dt(zt+1,pt(zt+1)),nt[1]),ve(Ot[0],Dt(zt+1,ft(zt+1)),Ot[1]),Mt,mt,[[It[0],It[1]],[Yt[0],Yt[1]],[nt[0],nt[1]],[Ot[0],Ot[1]]])}},d=Bt(.51,.49,.47),g=Bt(.41,.385,.36),y=Bt(.62,.61,.58),M=Bt(.92,.92,.88),_=Bt(.95,.78,.1),S=f.length-1;v(0,S,-qe,qe,(H,J)=>m[H]+.06,d,1);const w=u(-300);for(let H=0;H<S;H++){const J=f[H].s;(H<w||J%8<3)&&v(H,H+1,-.065,.065,Z=>m[Z]+.075,M,10)}v(u(-295.6),u(-285),qe-.412,qe-.063,H=>m[H]+.124,M,10);const A=(H,J,Z)=>{const ct=u(H),ht=ct-2,Mt=ct+3;for(let mt=J+.25;mt+.5<=Z;mt+=1)v(ht,Mt,mt,mt+.5,ft=>m[ft]+.078,M,10)};A(-242.45,-qe,qe),A(-216.47,-qe,qe);{const H=u(-238.94),J=u(-223.4),Z=8;for(let ct=H;ct<J;ct++){const ht=(ct-H)%Z,Mt=Math.floor((ct-H)/Z)%2,mt=ht/Z,ft=(ht+1)/Z,pt=Mt?1.6+1.9*mt:3.5-1.9*mt,Dt=Mt?1.6+1.9*ft:3.5-1.9*ft;v(ct,ct+1,zt=>(zt===ct?pt:Dt)-.08,zt=>(zt===ct?pt:Dt)+.08,zt=>m[zt]+.078,_,10)}v(H,J,qe-.45,qe-.33,ct=>m[ct]+.078,_,10)}const E=u(-295.6),x=u(-284.8),b=[[0,E],[x,u(-257.87)],[u(-247.95),u(-202.6)],[u(-191.54),S]];for(const H of[-1,1]){const J=H*qe,Z=H*(qe+.16);for(const[ct,ht]of H>0?b:[[0,S]])v(ct,ht,J,Z,Mt=>m[Mt]+.2,y,7);for(let ct=0;ct<S;ct++){if(H>0&&!b.some(([mt,ft])=>ct>=mt&&ct<ft))continue;const ht=p(ct,J),Mt=p(ct+1,J);s.quad(ve(ht[0],m[ct]+.06,ht[1]),ve(Mt[0],m[ct+1]+.06,Mt[1]),ve(Mt[0],m[ct+1]+.2,Mt[1]),ve(ht[0],m[ct]+.2,ht[1]),y,7)}v(0,S,H*(qe-.3),H*qe,ct=>m[ct]+.065,Bt(.5,.49,.46),7)}const T=Bt(.45,.431,.41);v(u(-312.2),u(-298.8),-qe-3.1,-qe-.155,H=>m[H]+.191,T,1);const C=H=>H>-251?-764.8+(H+251)*.012:-757.2+(H+251)*.02,z=u(-279),D=u(-200),L=H=>(C(f[H].z)-f[H].x)/Math.max(.5,f[H].nx);v(z,D,H=>L(H),-3.6300000000000003,H=>m[H]+.2,g,1),v(0,z,-5.470000000000001,-3.6300000000000003,H=>m[H]+.2,Bt(.42,.41,.4),1),v(D,S,-5.470000000000001,-3.6300000000000003,H=>m[H]+.2,Bt(.42,.41,.4),1);for(const[H,J]of[[0,E],[x,u(-260.5)],[u(-190),S]])v(H,J,qe+.16,qe+1.79,Z=>m[Z]+.19,Bt(.44,.43,.41),1);const P=f.map((H,J)=>{const[Z,ct]=p(J,qe);return{x:Z,z:ct,y:m[J]}}),R=(H,J)=>{let Z=u(H);for(;Z>0&&P[Z].z>H;)Z--;for(;Z<S-1&&P[Z+1].z<H;)Z++;const ct=P[Z],ht=P[Math.min(Z+1,S)];return fe.lerp(ct[J],ht[J],(H-ct.z)/(ht.z-ct.z||1))};f5(s,e,n,{signMesh:Ur,placeSign:Fr,cylAxis:Ao,roadHeight:H=>R(H,"y"),roadEdge:H=>R(H,"x")});const I=Bt(.6,.58,.55);for(const H of[-249.5,-253.5,-266,-270,-275.5,-240,-236]){const J=u(H),[Z,ct]=p(J,-4.220000000000001);s.dome(Z,m[J]+.2,ct,.27,I.clone().multiplyScalar(.9+.2*o()))}const F=(H,J,Z)=>{const ct=Math.max(a(H,J),m[u(J)]+.19),ht=(mt,ft,pt)=>ve(H+mt*Math.cos(Z)-pt*Math.sin(Z),ct+ft,J+mt*Math.sin(Z)+pt*Math.cos(Z)),Mt=(mt,ft,pt,Dt,zt,It,Yt)=>{const nt=ht(mt,ft,pt);s.box(nt.x,nt.y,nt.z,Dt,zt,It,Z,Yt,4)};Mt(0,.1,0,1.1,.58,1.1,Bt(.16,.12,.08));for(const mt of[-1,1]){for(const ft of[-.55,.55])Mt(mt*.55,-.03,ft,.075,.76,.075,Bt(.36,.25,.16));for(let ft=0;ft<7;ft++){const pt=Bt(.535,.37,.255).multiplyScalar(.77+.24*Math.cos(17*ft+H));Mt(mt*.55,.08+ft*.091,0,.038,.086,1.05,pt),Mt(0,.08+ft*.091,mt*.55,1.05,.086,.038,pt)}Mt(mt*.57,.715,0,.11,.047,1.24,Bt(.45,.32,.21)),Mt(0,.715,mt*.57,1.04,.047,.11,Bt(.45,.32,.21))}for(let mt=0;mt<12;mt++){const ft=mt*2.4,pt=.42*Math.sqrt(mt/12),Dt=ht(pt*Math.cos(ft),.82+.2*Math.cos(3*ft),pt*Math.sin(ft));s.blob(Dt.x,Dt.y,Dt.z,.18,.29,.15,mt%5?Bt(.32,.42,.18):Bt(.34,.115,.175),o,9,1)}s.blob(H,ct+.72,J,.34,.32,.34,Bt(.16,.27,.08),o,9,2);for(let mt=0;mt<6;mt++){const ft=mt/6*6.28+o(),pt=.32+.08*o();s.tuft(H+Math.cos(ft)*pt,ct+.72,J+Math.sin(ft)*pt,.45+.25*o(),.18,mt%2?Bt(.5,.48,.3):Bt(.36,.45,.25),o,70)}};F(-760.43,-242.29,-.25),F(-755.86,-255.61,-.11),F(-741.3,-284,0);const V=[],j=Bt(.24,.28,.27),Q=(H,J,Z)=>{const ct=a(H,J)+.15,ht=8.5;s.cyl(H,ct,J,.11,.07,ht,j,0,8),s.cyl(H,ct,J,.14,.14,.5,j,0,8);const Mt=H+Z[0]*1.3,mt=J+Z[1]*1.3,ft=ve(H,ct+ht-.05,J),pt=ve(H+Z[0]*.6,ct+ht+.2,J+Z[1]*.6),Dt=ve(Mt,ct+ht+.25,mt);for(const[zt,It]of[[ft,pt],[pt,Dt]]){const Yt=zt.clone().add(It).multiplyScalar(.5),nt=zt.distanceTo(It);s.box(Yt.x,Yt.y-.04,Yt.z,nt,.08,.08,Math.atan2(It.z-zt.z,It.x-zt.x),j,0)}s.box(Mt,ct+ht+.12,mt,.65,.16,.3,Math.atan2(Z[1],Z[0]),j,0),V.push(ve(Mt,ct+ht+.08,mt))};for(const H of[-251.25,-276.8,-220,-205]){const J=u(H),[Z,ct]=p(J,-4.07);Q(Z,ct,[f[J].nx,f[J].nz])}for(const H of[-275]){const J=u(H),[Z,ct]=p(J,qe+1.2);Q(Z,ct,[-f[J].nx,-f[J].nz])}{const H=u(-235.41),[J,Z]=p(H,qe+.55),ct=m[H]+.2;s.cyl(J,ct,Z,.045,.045,2.6,_,0,6),s.box(J,ct+2.05,Z,.06,.55,.45,Math.atan2(f[H].nz,f[H].nx),Bt(.95,.85,.2),0),s.box(J,ct+1.55,Z,.07,.4,.3,Math.atan2(f[H].nz,f[H].nx),Bt(.9,.9,.88),0);const ht=(mt,ft,pt)=>{mt.fillStyle="#1d2a3a";const Dt=ft*.56,zt=pt*.3,It=(ft-Dt)/2,Yt=pt*.08;mt.fillRect(It,Yt,Dt,zt),mt.fillStyle="#f2d43a";for(let nt=0;nt<3;nt++)mt.fillRect(It+Dt*(.08+nt*.3),Yt+zt*.15,Dt*.24,zt*.4);mt.fillStyle="#1d2a3a";for(const nt of[.22,.78])mt.beginPath(),mt.arc(It+Dt*nt,Yt+zt,zt*.16,0,7),mt.fill()},Mt=(mt,ft,pt)=>{mt.fillStyle="#9aa0a4";for(let Dt=0;Dt<9;Dt++)mt.fillRect(ft*.1,pt*(.22+Dt*.075),ft*(.5+.3*(Dt*7%5)/5),pt*.025)};for(const mt of[1,-1]){const ft=f[H].nx*mt,pt=f[H].nz*mt;e.add(Fr(Ur(["","BUS","Arrêt"],{w:.43,h:.53,bg:"#f2d43a",fg:"#1d2a3a",sizes:[.2,.2,.15],picto:ht}),J+ft*.032,ct+2.05+.275,Z+pt*.032,ft,pt)),e.add(Fr(Ur(["Horaires","","","","",""],{w:.28,h:.38,bg:"#f4f4f1",fg:"#2a2f33",sizes:[.1,.01,.01,.01,.01,.01],picto:Mt}),J+ft*.037,ct+1.55+.2,Z+pt*.037,ft,pt))}}{const H=u(-235.41),[J,Z]=p(H,-qe-.465),ct=m[H]+.185;s.box(J,ct,Z,.194,2.573,.206,-.12,_),s.box(J,ct+2.275,Z,.229,.32,.384,-.12,y,7),s.box(J,ct+.823,Z,.214,.55,.324,-.12,Bt(.86,.875,.87),3)}function rt(H,J,Z,ct,ht=!1){const Mt=ht?a(J,Z)+.108:Math.max(a(J,Z),m[u(Z)])+.1;H.position.set(J,Mt,Z),H.rotation.y=-ct,e.add(H)}rt(uc("atelier"),-694.97,-331.94,-.805,!0),rt(yl(4146510,4.35),-702.6,-317.7,-.86,!0),rt(yl(4607317),-759.32,-307.43,-.234,!0);const dt=new Set(["-775,-312","-728,-307","-729,-315","-753,-327","-749,-332","-741,-326","-748,-347"]),xt=(H,J,Z,ct,ht,Mt,mt,ft,pt,Dt={})=>Zf(s,n,{cx:H,cz:J,ang:Z,L:ct,W:ht,eave:Mt,pitch:mt,wall:new Vt(ft),roof:new Vt(pt),storeys:1,doorFace:1,doorAt:0,chimneys:[],shut:.17,...Dt},o);xt(-731.1,-311.9,-.146,14.4,9.23,3.06,.617,15920867,5328720,{doorFace:3,slate:!0}),xt(-724.1,-317.8,1.42,11.9,7.77,3.21,.565,15263199,5722712,{slate:!0}),xt(-746.8,-331.5,.118,13.87,10.48,2.96,.513,15328985,4473673,{slate:!0}),xt(-746.3,-345.4,-1.45,12.76,8.52,3.35,.61,15064532,6838354);const q=xt(-770.8,-311.35,-1.431,13.1,10.75,3.18,.715,15129800,9006686,{chimneys:[[-3.96,-1.14]],skylights:!0}),U=a(-765,-305.63);s.box(-766.58,U-.34,-305.63,6.51,3.64,6.203,.145,Bt(.94,.94,.92),3),s.box(-766.58,U+3.3,-305.63,6.59,.096,6.28,.145,Bt(.78,.76,.73),7);for(let H=0;H<14;H++){const J=-306.93+.26*H;s.box(-763.3-.146*(J+305.63),U-.12,J,.13,2.69,.251,.145,Bt(.28,.306,.315).multiplyScalar(.77+.21*o()),11)}s.box(-763.14,U+2.68,-305.925,.22,.11,3.93,.145,Bt(.76,.74,.71),7);const O=(H,J)=>{const Z=-765.3-.141*(H+311.35),ct=q.floor-.16;s.box(Z,ct,H,.107,2.484,J,.14,Bt(.24,.25,.238),6),s.box(Z+.103,ct+2.45,H,.167,.17,J+.316,.14,Bt(.654,.556,.399),7);for(const ht of[-1,1])s.box(Z-.14*ht*J/2,ct,H+ht*J/2,.161,2.47,.098,.14,Bt(.671,.615,.54),7)};O(-310.3,1.42),O(-313.65,1.27),O(-315.72,.96);const W=(H,J,Z=.67)=>{const[ct,ht]=H,[Mt,mt]=J,ft=Math.hypot(Mt-ct,mt-ht),pt=Math.atan2(mt-ht,Mt-ct),Dt=Math.ceil(ft);for(let zt=0;zt<Dt;zt++){const It=(zt+.5)/Dt,Yt=ct+It*(Mt-ct),nt=ht+It*(mt-ht),Ot=a(Yt,nt)-.115;s.box(Yt,Ot,nt,ft/Dt+.005,Z+.125,.177,pt,Bt(.9,.89,.86),3),s.box(Yt,Ot+Z+.125,nt,ft/Dt+.011,.063,.217,pt,Bt(.66,.62,.56),7)}};W([-767,-299],[-757.52,-298.27]),W([-756.1,-298.15],[-751.68,-298.76]),W([-751.68,-298.76],[-752.92,-308.8]);const B=a(-756.61,-298.22);for(const H of[-298.3,-298.16])s.box(-756.83,B+.49,H,1.41,.054,.04,-.08,Bt(.36,.23,.17),4);s.box(-756.8,B,-298.15,1.47,.48,.045,-.08,Bt(.34,.24,.198),4);for(let H=0;H<=12;H++)s.cyl(-757.52+H*.12,B+.46,-298.091-H*.01,.017,.017,.78,Bt(.31,.203,.152),4,6);s.box(-756.8,B+1.231,-298.15,1.47,.055,.067,-.08,Bt(.32,.23,.14),4);for(const H of[-757.63,-756.01])s.box(H,B-.19,-298.17,.256,1.61,.269,-.08,Bt(.906,.888,.845),3);rt(uc("atelier",12006449),-761.72,-305.55,1.64,!0),rt(yl(10922926,3.67),-762.24,-314.9,-1.28,!0);const K=new Set,et=new Set,N={"-786,-248":{blue:!0,storeys:2,eave:5.58,pitch:.545,wall:Bt(.918,.963,.995),roof:Bt(.58,.34,.23),doorFace:0,doorAt:0,chimneys:[[1.3,-2.35],[-3.1,-2.6]],attic:!0},"-776,-265":{storeys:1,eave:3,pitch:.58,wall:Bt(.95,.94,.9),roof:Bt(.66,.375,.25),doorFace:1,doorAt:1,chimneys:[[1.2,-.9]],solar:{side:1,u0:-4.54,u1:-.7,rows:2},dish:[4.2,-.44],attic:!1},"-774,-296":{storeys:1,eave:3.1,pitch:.7,wall:Bt(.93,.9,.82),roof:Bt(.59,.34,.235),doorFace:1,doorAt:0,chimneys:[[-2,.8]]}};for(let H=0;H<n.buildings.length;H++){const J=n.buildings[H];let Z=J.r;Z.length>3&&Z[0][0]===Z.at(-1)[0]&&Z[0][1]===Z.at(-1)[1]&&(Z=Z.slice(0,-1));let ct=0,ht=0;for(const[Dt,zt]of Z)ct+=Dt,ht+=zt;if(ct/=Z.length,ht/=Z.length,dt.has([Math.round(ct),Math.round(ht)].join(","))){K.add(H),et.add(J);continue}if(!(ct>-836&&ct<-758&&ht>-350&&ht<-195)||J.u!=="Résidentiel"||Z.length>9)continue;const Mt=y0(Z);if(Mt.L*Mt.W>260||Mt.W<6)continue;const mt=`${Math.round(ct)},${Math.round(ht)}`,ft=N[mt];ft&&ft.doorFace==="avenue"&&(ft.doorFace=Math.cos(Mt.ang)>0?3:2);const pt=ft||{storeys:J.h>6.2?2:1,eave:J.h>6.2?5.4:3,pitch:.62+.12*o(),attic:J.h>5,wall:Bt(.9,.87,.8).multiplyScalar(.92+.1*o()),roof:Bt(.551,.349,.26).multiplyScalar(.75+.35*o()),doorFace:o()<.5?0:1,doorAt:0,chimneys:[[Mt.L*(o()-.5)*.5,Mt.W*.1]]};Zf(s,n,{...Mt,...pt},o),K.add(H),et.add(J)}for(let H=0;H<n.buildings.length;H++){const J=n.buildings[H];let Z=J.r;Z.length>3&&Z[0][0]===Z.at(-1)[0]&&Z[0][1]===Z.at(-1)[1]&&(Z=Z.slice(0,-1));let ct=0,ht=0;for(const[Mt,mt]of Z)ct+=Mt/Z.length,ht+=mt/Z.length;if(Math.hypot(ct+694.2,ht+304.2)<3&&J.u==="Commercial et services")T5(s,e,n,Z,r),K.add(H),et.add(J);else if(Math.hypot(ct+727.9,ht+259.4)<2&&J.h<3){C5(s,n,Z),K.add(H),et.add(J);for(const[Mt,mt,ft]of[[-731.8,-261.6,"bleu"],[-730.38,-258.27,"blanc"],[-729.14,-255.29,"rouge"]]){const pt=n.groundAt(Mt,mt);s.cyl(Mt,pt,mt,.052,.03,6.6,Bt(.84,.84,.83),0,10),s.cyl(Mt,pt+6.6,mt,.055,.05,.058,Bt(.69,.66,.55)),r.add(Mt,pt+6.54,mt,1.56,1.11,ft)}}}const $=(H,J)=>a(H,J),st=(H,J=[])=>{const Z=Bt(.92,.92,.89),ct=Bt(.38,.28,.22);for(let ht=0;ht<H.length-1;ht++){const[Mt,mt]=H[ht],[ft,pt]=H[ht+1],Dt=Math.hypot(ft-Mt,pt-mt),zt=Math.atan2(pt-mt,ft-Mt),It=Math.max(1,Math.round(Dt/1));for(let Yt=0;Yt<It;Yt++){const nt=Yt/It,Ot=(Yt+1)/It,jt=(nt+Ot)/2,St=Mt+(ft-Mt)*jt,Et=mt+(pt-mt)*jt;if(J.some(([Qt,le,ee])=>Math.hypot(Qt-St,le-Et)<ee/2))continue;const yt=Math.max($(St,Et),m[u(Et)]+.2)-.15;s.box(St,yt-.14,Et,Dt/It+.001,.76,.22,zt,Z,3),s.box(St,yt+.62,Et,Dt/It+.02,.05,.26,zt,Bt(.85,.85,.82),7);const Ht=Math.round(Dt/It/.201);for(let Qt=0;Qt<Ht;Qt++){const le=nt+(Ot-nt)*(Qt+.5)/Ht;s.box(Mt+(ft-Mt)*le,yt+.67,mt+(pt-mt)*le,.075,.72+.03*o(),.022,zt,ct.clone().multiplyScalar(.85+.3*o()),4,!0)}s.box(St,yt+.82,Et,Dt/It,.07,.03,zt,ct,4),s.box(St,yt+1.22,Et,Dt/It,.07,.03,zt,ct,4)}}for(const[ht,Mt,mt,ft]of J){const pt=Math.cos(ft),Dt=Math.sin(ft),zt=Math.max($(ht,Mt),m[u(Mt)]+.2)-.15;for(const It of[-1,1]){const Yt=ht+pt*It*(mt/2+.2),nt=Mt+Dt*It*(mt/2+.2);s.box(Yt,zt,nt,.4,1.55,.4,ft,Bt(.94,.94,.91),3),s.box(Yt,zt+1.55,nt,.48,.08,.48,ft,Bt(.86,.86,.83),7)}if(mt<1.6){for(let It=0;It<11;It++){const Yt=(It-5)*mt/11;s.box(ht+pt*Yt,zt+.21,Mt+Dt*Yt,.074,1.18,.052,ft,Bt(.57,.4,.27),4)}for(const It of[.28,1.25])s.box(ht+Dt*.031,zt+It,Mt-pt*.031,mt,.075,.045,ft,ct,4);s.box(ht-Dt*.065+pt*.39,zt+.98,Mt+pt*.065+Dt*.39,.16,.03,.046,ft,Bt(.18,.18,.16))}}};st([[-764.7,-251],[-764.4,-226.5],[-766.5,-224.8],[-778,-224.5]],[[-764.66,-248.9,1.1,Math.PI/2]]);{const H=m[u(-248.9)]+.25,J=a(-771.36,-248.9)+.084,Z=ht=>ve(-764.94-ht*.41,H+(J-H)*ht/15,-248.9),ct=Bt(.29,.309,.285);for(let ht=0;ht<16;ht++){const Mt=Z(ht);s.box(Mt.x,Mt.y-.241,Mt.z,.409,.241,1.18,0,Bt(.637,.62,.56).multiplyScalar(.8+.24*o()),7)}for(const ht of[-1,1]){const Mt=(mt,ft)=>Z(mt).add(ve(0,ft,ht*.603));for(let mt=0;mt<=15;mt+=3)Ao(s,Mt(mt,-.04),Mt(mt,.777),.0165,ct,0,6);for(const mt of[.365,.784])Ao(s,Mt(0,mt),Mt(15,mt),.018,ct,0,7)}for(const[ht,Mt,mt,ft]of[[-768.8,-247.48,.67,.95],[-769.6,-244.7,.45,.47],[-771.33,-241.72,.69,.79],[-773.24,-240.16,1.21,1.45]])s.blob(ht,a(ht,Mt)+ft*.4,Mt,mt,ft*.68,mt*.93,Bt(.257,.337,.15),o)}st([[-764.7,-251],[-761,-251.3],[-761,-258]],[]),s.box(-761,a(-761,-258)-.14,-258,.43,1.62,.43,0,Bt(.96,.96,.93),3),s.box(-761,a(-761,-258)+1.48,-258,.53,.075,.53,0,Bt(.9,.89,.86),7);for(const[H,J,Z,ct]of[[-761,-258,-757.4,-258],[-757.4,-258,-757.4,-270],[-757.3,-275,-754.3,-297]]){const ht=Math.round(Math.hypot(Z-H,ct-J)/1.2),Mt=Math.atan2(ct-J,Z-H);for(let mt=0;mt<ht;mt++){const ft=(mt+.5)/ht,pt=H+(Z-H)*ft,Dt=J+(ct-J)*ft,zt=a(pt,Dt)-.1;s.box(pt,zt,Dt,Math.hypot(Z-H,ct-J)/ht+.01,.55,.25,Mt,Bt(.92,.92,.89),3)}for(const mt of[0,.45,1]){const ft=H+(Z-H)*mt,pt=J+(ct-J)*mt,Dt=a(ft,pt)-.1;s.box(ft,Dt,pt,.45,1.1,.45,Mt,Bt(.9,.89,.85),3),s.box(ft,Dt+1.1,pt,.55,.12,.55,Mt,Bt(.55,.3,.2),8)}}for(const[H,J,Z]of[[-764.45,-249.65,Math.PI/2]]){const ct=a(H,J)+.95;s.box(H,ct,J,.38,.34,.16,Z,Bt(.28,.3,.31),0),s.box(H,ct+.34,J,.4,.04,.2,Z,Bt(.22,.24,.25),0),s.box(H+.1,ct+.2,J-.085,.15,.02,.01,Z,Bt(.9,.9,.88),0)}const it=(H,J,Z,ct)=>{for(let ht=0;ht<H.length-1;ht++){const[Mt,mt]=H[ht],[ft,pt]=H[ht+1],Dt=Math.hypot(ft-Mt,pt-mt),zt=Math.max(1,Math.round(Dt/.9));for(let It=0;It<zt;It++){const Yt=(It+.2+.6*o())/zt,nt=Mt+(ft-Mt)*Yt,Ot=mt+(pt-mt)*Yt,jt=a(nt,Ot)-.1,St=ct.clone().multiplyScalar(.85+.3*o()),Et=J*(.75+.35*o()),yt=Z*(.8+.5*o());s.blob(nt,jt+Et*.5,Ot,yt,Et*.55,yt,St,o,9,2),o()<.5&&s.blob(nt+(o()-.5)*.5,jt+Et*.9,Ot+(o()-.5)*.5,yt*.55,Et*.3,yt*.55,St.clone().multiplyScalar(1.12),o,9,1)}}},ot=Bt(.24,.3,.11),at=Bt(.28,.4,.115);it([[-740.27,-313],[-741.45,-319.7]],1.54,1.266,Bt(.32,.43,.22)),it([[-745.3,-323.3],[-747.68,-323.2]],1.86,1.45,Bt(.343,.439,.161)),it([[-753.2,-328.45],[-753.7,-333.2]],1.59,1.33,Bt(.515,.56,.243)),it([[-765.45,-319.34],[-760.67,-320.4]],1.41,1.05,Bt(.451,.56,.165)),it([[-778.5,-253.2],[-766,-252.6]],2.75,.9,ot),it([[-765.5,-250.6],[-765.6,-249.85]],1.38,.7,at),it([[-767.8,-251.9],[-766.8,-253.35]],1.54,.8,at),it([[-785,-240.5],[-800,-241.8]],1.6,1.3,at),it([[-770,-254],[-766,-255]],1.72,1.25,at),it([[-778,-229],[-789,-230]],1.77,1.2,at),it([[-765.4,-233],[-765.6,-228]],1.2,.8,at),it([[-763,-254],[-763,-257.45]],1.61,1.36,at),it([[-768,-258.5],[-768,-253.8]],1.2,.7,at);for(const[H,J,Z,ct]of[[-770,-245.5,1.1,1.1],[-768.5,-232,1.3,1.4],[-772.5,-236,.9,1],[-760.5,-270,1.4,1.2],[-762,-275.5,1,1]])s.blob(H,a(H,J)-.1,J,Z,ct,Z,Bt(.2,.33,.1).multiplyScalar(.85+.3*o()),o,9,1);{const Z=a(-775.4,-245.64);s.cyl(-775.4,Z-.1,-245.64,.07,.06,1.2,Bt(.3,.25,.2),4,6);for(let ct=0;ct<11;ct++){const ht=2.4*ct,Mt=Math.sqrt(ct/11)*1.47,mt=-775.4+Math.sin(ht)*Mt,ft=-245.64+Math.cos(ht)*Mt;Ao(s,ve(-775.4,Z+1,-245.64),ve(mt,Z+2.1,ft),.04,Bt(.34,.26,.18),4,6),s.blob(mt,Z+2.54-Mt*.18,ft,.89,.83,.92,Bt(.32,.435,.115),o,9,2)}}const gt=v5(s,e,n,{cylAxis:Ao,signMesh:Ur,placeSign:Fr,rnd:o,flags:r});for(const H of gt)et.add(H);M5(e,s.shrubs,t);const bt=E5(new $t({vertexColors:!0,roughness:.9,metalness:0,side:Pe})),Lt=new Tt(s.geometry(),bt);Lt.customDepthMaterial=new kd({depthPacking:gd,side:Pe}),Lt.customDepthMaterial.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute float pat;`).replace("#include <project_vertex>",`#include <project_vertex>
if(pat==1. || pat==10. || pat==14.) gl_Position=vec4(2.,2.,2.,1.);`)},Lt.name="avenue-maisons",e.add(Lt);const Rt=new vc({color:new Vt(1,.78,.45),toneMapped:!1}),G=new Gi(new Re(.5,.04,.2),Rt,V.length);V.forEach((H,J)=>G.setMatrixAt(J,new Ee().makeTranslation(H.x,H.y,H.z))),e.add(G);const k=[[-739,-244],[-744,-225]].map(([H,J])=>{const Z=new V1(16770203,0,29,2);return Z.position.set(H,a(H,J)+7.9,J),e.add(Z),Z});function lt(H,J={},Z=0,ct=0){r.update(Z,ct,J);const ht=J.night||0;for(const Mt of k)Mt.visible=ht>.01,Mt.intensity=66*ht;Rt.color.setRGB(.25+3.5*ht,.24+2.6*ht,.22+1.4*ht)}return{group:e,update:lt,replaced:K,skip:H=>et.has(H),lamps:V,triangles:s.pos.length/9}}function L5(n){const t=n?440:1640,e=new Float32Array(3*t),i=new Float32Array(3*t),o=new Float32Array(t),s=new Float32Array(t),r=new we;r.setAttribute("position",new rn(e,3).setUsage(Fi)),r.setAttribute("drop",new rn(o,1).setUsage(Fi));const a=new Ke({transparent:!0,depthWrite:!1,uniforms:{lens:{value:1},light:{value:new Vt}},vertexShader:`
      attribute float drop;
      varying float mistAlpha;
      uniform float lens;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        float d=lens*drop/max(.1,gl_Position.w);
        gl_PointSize=clamp(d,1.,19.);
        mistAlpha=.68*min(1.,d)*smoothstep(0.,.04,position.y);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      uniform vec3 light;
      varying float mistAlpha;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        vec2 v=gl_PointCoord*2.-1.;
        float r=dot(v,v);
        if(r>1.) discard;
        gl_FragColor=vec4(light,mistAlpha*(1.-r)*(1.-r));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),c=new Td(r,a);c.frustumCulled=!1,c.renderOrder=4,c.name="Embruns";const l=Ri(24579);let h=0,f=0,u="";function p(m,v,d,g,y){u!==v?.id&&(h=f=0,u=v?.id);let M=0;for(let _=0;_<h;_++){const S=_*3,w=e[S+1]+i[S+1]*m-4.905*m*m;if(w<0)continue;const A=M++*3,E=Math.exp(-m*s[_]);e[A]=e[S]+i[S]*m,e[A+1]=w,e[A+2]=e[S+2]+i[S+2]*m,i[A]=i[S]*E,i[A+1]=i[S+1]-9.81*m,i[A+2]=i[S+2]*E,s[A/3]=s[_],o[A/3]=o[_]}if(h=M,v){const _=Math.sin(v.heading*Oe),S=-Math.cos(v.heading*Oe),w=v.id==="kayak",A=v.type==="moteur",E=v.id==="dart",x=Math.abs(v.u),b=v.bladeWet||0,T=fe.smoothstep(x,1.05,4.7),C=A?.33*Math.abs(v.throttle)+T*(.39+.031*x):w?.135*b:.32*T;f+=(n?891:3672)*C*m;const z=Math.floor(f);f-=z;for(let D=0;D<z&&h<t;D++){const L=l()<.5?1:-1,P=A&&l()<.38,R=m*l(),I=l(),F=w?v.bladeX:P?-v.length*.51:v.length*(.394-.227*(v.planing||0))-.782*I,V=w?v.bladeZ:P?.219*L*l():L*(E?1.179:v.beam*(.302+.139*I)),j=P?-l()*.7:v.u*(.33+.36*l()),Q=(w?v.bladeSide:L)*(.25+.76*l()+x*l()*(P?.058:.171)),rt=(.32+.67*l()**1.9)*(P?2.45:w?1.19:1.021+x*.181),dt=_*j-S*Q,xt=S*j+_*Q,q=h*3;e[q]=v.x+_*(F-v.u*R)-S*V+dt*R,e[q+1]=.004+.065*l()+rt*R-4.905*R*R,e[q+2]=v.z+S*(F-v.u*R)+_*V+xt*R,i[q]=dt,i[q+1]=rt-9.81*R,i[q+2]=xt,s[h]=.984+2.56*l(),o[h++]=(.009+.065*l()**2)*(w?.56:1)*(n?1.641:1)}}if(c.visible=h>0,!!h){for(const _ of Object.values(r.attributes))_.clearUpdateRanges(),_.addUpdateRange(0,h*_.itemSize),_.needsUpdate=!0;r.setDrawRange(0,h),a.uniforms.light.value.copy(d.sunColor).multiplyScalar(Math.max(.2,d.sunDir.y)).add(d.skyLight),a.uniforms.lens.value=y*.5*g.projectionMatrix.elements[5]}}return{drops:c,update:p}}class Sc extends Tt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new $n;const i=this,o=e.color!==void 0?new Vt(e.color):new Vt(8355711),s=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Sc.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Mo,f=new Y,u=new Y,p=new Y,m=new Ee,v=new Y(0,0,-1),d=new me,g=new Y,y=new Y,M=new me,_=new Ee,S=this.camera,w=new Ai(s,r,{samples:l,type:Hn}),A=new Ke({name:c.name!==void 0?c.name:"unspecified",uniforms:ms.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=w.texture,A.uniforms.color.value=o,A.uniforms.textureMatrix.value=_,this.material=A,this.onBeforeRender=function(E,x,b){if(u.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(b.matrixWorld),m.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),g.subVectors(u,p),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(u),m.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(p),y.subVectors(u,v),y.reflect(f).negate(),y.add(u),S.position.copy(g),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(f),S.lookAt(y),S.far=b.far,S.updateMatrixWorld(),S.projectionMatrix.copy(b.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(S.matrixWorldInverse),d.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=S.projectionMatrix;M.x=(Math.sign(d.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(d.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14],d.multiplyScalar(2/d.dot(M)),C.elements[2]=d.x,C.elements[6]=d.y,C.elements[10]=d.z+1-a,C.elements[14]=d.w,i.visible=!1;const z=E.getRenderTarget(),D=E.xr.enabled,L=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(w),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(x,S),E.xr.enabled=D,E.shadowMap.autoUpdate=L,E.setRenderTarget(z);const P=b.viewport;P!==void 0&&E.state.viewport(P),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}}Sc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Kf=new WeakMap;function Jf(n,t,e,i){const o=new Ai(t,e,i),s=n?.domElement;if(!s?.addEventListener)return o;let r=Kf.get(s);return r||(r=new Set,Kf.set(s,r),s.addEventListener("webglcontextlost",()=>{for(const a of r)a.dispose()})),r.add(o),o}const jn=(n,t,e)=>Math.max(t,Math.min(n,e));function un(n,t,e){const i=jn((e-n)/(t-n),0,1);return i*i*(3-2*i)}function fs(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const D5=fs(35881),Ha=Float32Array.from({length:65536},()=>D5()*2-1);function eo(n,t){let e=Math.floor(n),i=Math.floor(t);n-=e,t-=i,n=n*n*(3-2*n),t=t*t*(3-2*t);const o=e&255,s=e+1&255,r=(i&255)<<8,a=(i+1&255)<<8;return(Ha[o+r]*(1-n)+Ha[s+r]*n)*(1-t)+(Ha[o+a]*(1-n)+Ha[s+a]*n)*t}const bn=[26.4,5.82],gs=[{length:bn[0],peak:4.6,heading:.48,spread:3.9,rms:.081},{length:bn[1],peak:.96,heading:.26,spread:2.25,rms:.051}],ui=2*Math.PI,Ru=.45,ds=n=>Math.sqrt(9.81*n+74e-6*n**3),Ni=(n,t)=>n<t/2?n:n-t,_0=ui/gs[0].peak,z5=ds(_0),I5=gs.map(({spread:n})=>{const t=Math.PI/1024;let e=0;for(let i=0;i<512;i++)e+=Math.cos((i+.5)*t)**n;return e*t/Math.sqrt(ui)});function U5(n,t,e){const{spread:i}=gs[e];let o=Math.max(0,n)**i;const s=un(1.15,2.75,t/_0);if(s>0){const r=z5/ds(t),a=Math.min(Math.PI/4,2*Math.exp(-2.12*r)),c=.43-.145/3*(4*r*r-r**8),l=Math.acos(Math.min(1,Math.max(-1,n))),h=(l-a)/c,f=(l+a)/c,u=(l+a-ui)/c,p=(Math.exp(-.5*h*h)+Math.exp(-.5*f*f)+Math.exp(-.5*u*u))*I5[e]/c;o+=s*(p-o)}return .012+.96*o+.08*Math.max(0,-n)**(i*.53)}function hc(n,t=!1){const e=new Float32Array(4*n*n),i=fs(3847103),o=t?-1:1;return gs.forEach(({length:s,peak:r,heading:a,rms:c},l)=>{const h=s/n,f=ui/s,u=ui/r;let p=0;for(let v=0;v<n;v++)for(let d=0;d<n;d++){const g=Ni(d,n),y=Ni(v,n),M=Math.hypot(g,y);if(!M||M>=n*Ru)continue;const _=f*M,S=o*(Math.cos(a)*y+Math.sin(a)*g)/M,w=U5(S,_,l),A=1-un(.24,Ru,M/n),E=w*A*A*Math.exp(-1.28*(u/_)**2)/_**4,x=Math.sqrt(-2*Math.log(Math.max(1e-7,i()))*E),b=ui*i(),T=4*(d+v*n)+2*l;e[T]=x*Math.cos(b),e[T+1]=x*Math.sin(b);const C=Math.sin(ui*g/n)/h,z=Math.sin(ui*y/n)/h;p+=.5*x*x*(C*C+z*z)}const m=c/Math.sqrt(p);for(let v=l*2;v<e.length;v+=4)e[v]*=m,e[v+1]*=m}),e}function b0(n,t,e,i){let o=0,s=0,r=0;const a=Float64Array.from({length:e},(c,l)=>Math.sin(ui*Ni(l,e)/e)**2);for(let c=0;c<e;c++)for(let l=0;l<e;l++){const h=4*(l+c*e)+2*i,f=a[l]+a[c];o+=f*(n[h]*n[h]+n[h+1]*n[h+1]),s+=f*(n[h]*t[h]+n[h+1]*t[h+1]),r+=f*(t[h]*t[h]+t[h+1]*t[h+1])}return s/Math.sqrt(o*r)}const Co=(n,t)=>1/Math.sqrt(1-2*n*(1-n)*(1-t));function fc(n,t){const e=Array.from({length:t*t},(g,y)=>y*4).sort((g,y)=>n[y]**2+n[y+1]**2-n[g]**2-n[g+1]**2).slice(0,896),i=new Map;for(const g of e){const y=Ni(g/4%t,t),M=Ni(Math.floor(g/4/t),t),_=M<0||M===0&&y<0?-1:1,S=_*y,w=_*M,A=w*(t+1)+S;let E=i.get(A);E||(E={x:S,z:w,r:S*S+w*w,a:0,b:0,c:0,d:0},i.set(A,E)),E.a+=n[g],E.b+=n[g+1],E.c+=_*n[g+1],E.d-=_*n[g]}const o=[...i.values()].sort((g,y)=>g.r-y.r),s=[],r=new Float64Array(o.length*4),a=new Float64Array(o.length*2),c=new Uint16Array(a.length),l=Math.max(...o.map(({x:g,z:y})=>Math.max(Math.abs(g),Math.abs(y))));for(const[g,{x:y,z:M,a:_,b:S,c:w,d:A,r:E}]of o.entries())E!==s.at(-1)?.r&&s.push({r:E,omega:ds(Math.sqrt(E)*ui/bn[0])}),s.at(-1).end=2*g+2,r[4*g]=_,r[4*g+1]=S,r[4*g+2]=w,r[4*g+3]=A,c[2*g]=2*(y+l),c[2*g+1]=2*(M+l);const h=new Float64Array(4*l+2),f=new Float64Array(h.length),u=new Float64Array(l+1),p=new Float64Array(h.length);for(let g=1;g<=l;g++){const y=Math.PI*g/t,M=Math.sin(2*y)*t/bn[0];u[g]=(Math.sin(y)/y)**2,p[2*(l+g)]=M,p[2*(l-g)]=-M}function m(g,y,M){const _=ui*(y/bn[0]-.5/t),S=Math.cos(_),w=Math.sin(_),A=2*l;let E=1,x=0;g[A]=1;for(let b=2;b<=A;b+=2){const T=E*S-x*w;x=E*w+x*S,E=T;const C=M?u[b>>1]:1;g[A+b]=g[A-b]=E*C,g[A+b+1]=x*C,g[A-b+1]=-x*C}}function v(g,y){if(!y)return;const M=Math.PI*y/bn[0],_=2*Math.cos(M),S=2*l;let w=0,A=Math.sin(M);for(let E=1;E<=l;E++){const x=(A/(E*M))**2,b=E*2;g[S+b]*=x,g[S-b]*=x,g[S+b+1]*=x,g[S-b+1]*=x;const T=_*A-w;w=A,A=T}}let d=NaN;return(g,y,M,_,S)=>{if(d!==M){d=M;let A=0;for(const E of s){const x=Math.cos(E.omega*M),b=Math.sin(E.omega*M);for(;A<E.end;A+=2)a[A]=r[2*A]*x+r[2*A+1]*b,a[A+1]=r[2*A+2]*x+r[2*A+3]*b}}m(h,g,_),m(f,y,_);let w=0;if(_){S&&(v(h,S[0]),v(f,S[1]));let A=0,E=0;for(let x=0;x<a.length;x+=2){const b=c[x],T=c[x+1],C=h[b],z=h[b+1],D=f[T],L=f[T+1],P=C*D-z*L,R=C*L+z*D;w+=a[x]*P-a[x+1]*R;const I=-a[x]*R-a[x+1]*P;A+=I*p[b],E+=I*p[T]}return _[0]=A,_[1]=E,w}for(let A=0;A<a.length;A+=2){const E=c[A],x=c[A+1],b=h[E],T=h[E+1],C=f[x],z=f[x+1];w+=a[A]*(b*C-T*z)-a[A+1]*(b*z+T*C)}return w}}function F5(n,t){const e=t?64:128,i=hc(e),o=hc(e,!0),s=gs.map((D,L)=>b0(i,o,e,L)),r=fc(i,e),a=fc(o,e),c=new Gn(i,e,e,fn,hi),l=new Gn(o,e,e,fn,hi);c.needsUpdate=l.needsUpdate=!0;const h=(D=hi)=>Jf(n,e,e,{depthBuffer:!1,type:D,format:gc,minFilter:In,magFilter:In,wrapS:An,wrapT:An}),f=h(Hn),u=h(),p=h();f.texture.magFilter=je,f.texture.minFilter=je;const m=Jf(n,e,e,{depthBuffer:!1,type:Hn,wrapS:An,wrapT:An,minFilter:Kn,generateMipmaps:!0});m.texture.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const v=new Vu,d=new ei(2,2),g={seed:{value:c},lake:{value:l},blend:{value:new Y(0,1,1)},clock:{value:0},inputMap:{value:null},vertical:{value:!1},lengthPair:{value:new Nt(...bn)},subsize:{value:2}};function y(D){const L=new Ke({uniforms:g,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`const int n=${e};
        const float tau=6.283185307179586;
        uniform highp sampler2D seed, inputMap;
        uniform float clock;
        uniform vec2 lengthPair;
        uniform int subsize;
        uniform bool vertical;
        ${D}`}),P=new Tt(d,L);return P.frustumCulled=!1,P}const M=y(`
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
      if(dot(modes,modes)>=${(e*Ru)**2}){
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
    }`),_=y(`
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
    }`),S=y(`
    vec2 h(ivec2 q){return texelFetch(inputMap,(q+ivec2(n))%n,0).rg;}
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy),d=ivec2(1,0);
      vec2 dx=h(p-d)-h(p+d);
      vec2 dz=h(p-d.yx)-h(p+d.yx);
      vec2 k=1.1*float(n)/lengthPair;
      gl_FragColor=.5+vec4(dx.x,dz.x,dx.y,dz.y)*k.xxyy;
    }`),w=(D,L)=>{n.setRenderTarget(L),n.render(D,v)};let A=-1,E=0,x=!1;function b(D,L=0){if(!x&&L===E&&D-A<.006&&D>=A)return;x=!1,A=D,E=L;const P=n.getRenderTarget();g.clock.value=D,g.seed.value=L===1?l:c,g.blend.value.set(L===1?0:L,Co(L,s[0]),Co(L,s[1])),w(M,u);let R=u;for(let I=0;I<2;I++){g.vertical.value=I!==0;for(let F=e===128?2:4;F<=e;F*=4){g.subsize.value=F,g.inputMap.value=R.texture;const V=F===e&&I===1?f:R===u?p:u;w(_,V),R=V}}g.inputMap.value=f.texture,w(S,m),n.setRenderTarget(P)}function T(){const D=n.getRenderTarget(),L=n.getContext(),P=new Float32Array(e*e*4);n.setRenderTarget(f),L.readPixels(0,0,e,e,L.RGBA,L.FLOAT,P),n.setRenderTarget(D);const R=[],I=[];for(let Q=0;Q<2;Q++){let rt=0,dt=0;for(let xt=Q;xt<P.length;xt+=4)dt+=P[xt]**2;I.push(Math.sqrt(dt)/e);for(const[xt,q]of[[0,0],[13,7],[e-5,e-1],[28,32],[26,5]]){let U=0;for(let O=0;O<e;O++)for(let W=0;W<e;W++){const B=Ni(W,e),K=Ni(O,e),et=ui*Math.hypot(B,K)/bn[Q],N=ui*(B*xt+K*q)/e-ds(et)*A,$=4*(W+O*e)+2*Q,st=(1-E)*i[$]+E*o[$],it=(1-E)*i[$+1]+E*o[$+1];U+=st*Math.cos(N)-it*Math.sin(N)}U*=Co(E,s[Q]),rt=Math.max(rt,Math.abs(U-P[4*(xt+q*e)+Q]))}R.push(rt)}let F=0,V=0,j=0;for(let Q=0;Q<e;Q+=5)for(let rt=0;rt<e;rt+=5){const dt=(rt+.5)*bn[0]/e,xt=(Q+.5)*bn[0]/e,q=z(dt,xt)-P[4*(rt+Q*e)];F+=q*q,V++,j=Math.max(j,Math.abs(q))}return{errors:R,rms:I,size:e,buoyancy:{rmse:Math.sqrt(F/V),max:j},glError:L.getError()}}const C=[0,0];function z(D,L,P=0,R=A,I=E,F,V){const j=Math.max(0,R+P);if(I===0)return r(D,L,j,F,V);if(I===1)return a(D,L,j,F,V);const Q=r(D,L,j,F,V),rt=a(D,L,j,F&&C,V),dt=Co(I,s[0]);if(F)for(let xt=0;xt<2;xt++)F[xt]=dt*((1-I)*F[xt]+I*C[xt]);return dt*((1-I)*Q+I*rt)}return{texture:m.texture,height:f.texture,update:b,inspect:T,heightAt:z,invalidate(){x=!0}}}const he=64,ss=he*he,ro=he-1,dc=2*Math.PI,Ga=n=>(n&3)<<4|n&12|n>>4&3;function N5(){const n=new Float64Array(he/4*6);for(let t=0;t<he/4;t++)for(let e=1;e<=3;e++){const i=dc*t*e/he,o=6*t+2*(e-1);n[o]=Math.cos(i),n[o+1]=Math.sin(i)}return n}const Xn=N5();function Qf(n,t,e){for(let i=0;i<he;i++){const o=i*e,s=o+he*t;for(let r=1;r<he;r*=4){const a=r*t,c=Xn.length/r;for(let l=o;l<s;l+=4*a)for(let h=0,f=l;h<Xn.length;h+=c,f+=t){const u=f+a,p=u+a,m=p+a,v=n[u]*Xn[h]-n[u+1]*Xn[h+1],d=n[u]*Xn[h+1]+n[u+1]*Xn[h],g=n[p]*Xn[h+2]-n[p+1]*Xn[h+3],y=n[p]*Xn[h+3]+n[p+1]*Xn[h+2],M=n[m]*Xn[h+4]-n[m+1]*Xn[h+5],_=n[m]*Xn[h+5]+n[m+1]*Xn[h+4],S=n[f]+g,w=n[f+1]+y,A=n[f]-g,E=n[f+1]-y,x=v+M,b=d+_,T=v-M,C=d-_;n[f]=S+x,n[f+1]=w+b,n[p]=S-x,n[p+1]=w-b,n[u]=A-C,n[u+1]=E+T,n[m]=A+C,n[m+1]=E-T}}}}function k5(n,t,e){const i=[];for(let l=0;l<he;l++)for(let h=0;h<he;h++){const f=h+l*he;if((-h&ro)+(-l&ro)*he<=f||!(n[4*f]||n[4*f+1]))continue;const p=Ni(h,he)**2+Ni(l,he)**2;(i[p]??=[]).push(f)}const o=[],s=[],r=[];for(let l=1;l<i.length;l++){if(!i[l])continue;for(const f of i[l]){const u=f&ro,p=Math.floor(f/he);s.push(2*(Ga(u)+he*Ga(p)),2*(Ga(-u)+he*Ga(-p)));const m=4*f,v=4*((-u&ro)+he*(-p&ro));for(const d of[n,t])for(let g=0;g<4;g+=2){const y=m+g,M=v+g;r.push(.5*(d[y]+d[M]),.5*(d[y+1]+d[M+1]),.5*(d[y+1]-d[M+1]),.5*(d[M]-d[y]))}}const h=dc*Math.sqrt(l);o.push({end:s.length,long:ds(h/bn[0]),short:ds(h/bn[1])})}const a=new Uint16Array(s),c=new Float64Array(r);return function(h,f,u){h.fill(0);const p=Co(u,e[0]),m=Co(u,e[1]);let v=0,d=0;for(let g=0;g<o.length;g++){const{end:y,long:M,short:_}=o[g],S=Math.cos(f*M)*p,w=Math.sin(f*M)*p,A=Math.cos(f*_)*m,E=Math.sin(f*_)*m;for(;v<y;d+=16){const x=a[v++],b=a[v++],T=S*c[d]+w*c[d+1],C=S*c[d+2]+w*c[d+3],z=A*c[d+4]+E*c[d+5],D=A*c[d+6]+E*c[d+7],L=T+u*(S*c[d+8]+w*c[d+9]-T),P=C+u*(S*c[d+10]+w*c[d+11]-C),R=z+u*(A*c[d+12]+E*c[d+13]-z),I=D+u*(A*c[d+14]+E*c[d+15]-D);h[x]=L-I,h[x+1]=P+R,h[b]=L+I,h[b+1]=R-P}}}}function td(n,t){const e=t===No?1:4,i=new Gn(new Uint16Array(n*n*e),n,n,t,Hn);return i.wrapS=i.wrapT=An,i.minFilter=i.magFilter=je,i}function ed(n){if(typeof Float16Array<"u"){const t=new Float16Array(n.buffer);return e=>t.set(e)}return t=>{for(let e=0;e<t.length;e++)n[e]=mr.toHalfFloat(t[e])}}function O5(n,t){const e=new Uint16Array(2*ss),i=ed(e),o=typeof Float16Array>"u"?null:new Float16Array(e.buffer),s=new Float32Array(4*ss),r=[];for(let l=he;l>=1;l>>=1){const h=l===he?t.image.data:new Uint16Array(l*l*4);t.mipmaps.push({width:l,height:l,data:h}),r.push({width:l,values:l===he?s:new Float32Array(h.length),write:ed(h)})}t.minFilter=Kn;const a=1.1*he/bn[0],c=1.1*he/bn[1];return l=>{if(i(l),o)l.set(o);else for(let f=0;f<l.length;f++)l[f]=mr.fromHalfFloat(e[f]);const h=n.image.data;for(let f=0;f<ss;f++){const u=f&ro,p=f*2,m=u===0?p+2*ro:p-2,v=u===ro?p-2*ro:p+2,d=p-2*he&2*ss-1,g=p+2*he&2*ss-1;h[f]=e[p],s[2*p]=.5+a*(l[m]-l[v]),s[2*p+1]=.5+a*(l[d]-l[g]),s[2*p+2]=.5+c*(l[m+1]-l[v+1]),s[2*p+3]=.5+c*(l[d+1]-l[g+1])}r[0].write(s);for(let f=1;f<r.length;f++){const u=r[f-1].values,{width:p,values:m,write:v}=r[f],d=8*p;let g=0;for(let y=0;y<p;y++)for(let M=0;M<p;M++){const _=2*y*d+8*M;for(let S=_;S<_+4;S++)m[g++]=.25*(u[S]+u[S+4]+u[S+d]+u[S+d+4])}v(m)}n.needsUpdate=t.needsUpdate=!0}}function B5(n){const t=hc(he),e=hc(he,!0),i=bn.map((g,y)=>b0(t,e,he,y)),o=k5(t,e,i),s=fc(t,he),r=fc(e,he),a=new Float64Array(ss*2),c=td(he,No),l=td(he,fn);l.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const h=O5(c,l);let f=-1,u=0,p=!0;function m(g,y=0){!p&&y===u&&g-f<.006&&g>=f||(p=!1,f=g,u=y,o(a,g,y),Qf(a,2,2*he),Qf(a,2*he,2),h(a))}function v(g,y,M=0,_=f,S=u){const w=Math.max(0,_+M);return S===0?s(g,y,w):S===1?r(g,y,w):((1-S)*s(g,y,w)+S*r(g,y,w))*Co(S,i[0])}function d(){const g=[0,0],y=[0,0];for(let w=0;w<2;w++){for(let A=w;A<a.length;A+=2)y[w]+=a[A]*a[A];y[w]=Math.sqrt(y[w]/ss);for(const[A,E]of[[0,0],[13,7],[he-5,he-1],[28,32],[26,5]]){let x=0;for(let T=0;T<he;T++)for(let C=0;C<he;C++){const z=Ni(C,he),D=Ni(T,he),L=dc*Math.hypot(z,D)/bn[w],P=dc*(z*A+D*E)/he-ds(L)*f,R=4*(C+he*T)+2*w,I=(1-u)*t[R]+u*e[R],F=(1-u)*t[R+1]+u*e[R+1];x+=I*Math.cos(P)-F*Math.sin(P)}const b=x*Co(u,i[w])-a[2*(A+E*he)+w];g[w]=Math.max(g[w],Math.abs(b))}}let M=0,_=0,S=0;for(let w=0;w<he;w+=5)for(let A=0;A<he;A+=5){const E=v((A+.5)*bn[0]/he,(w+.5)*bn[0]/he)-a[2*(A+w*he)];M+=E*E,_++,S=Math.max(S,Math.abs(E))}return{errors:g,rms:y,size:he,buoyancy:{rmse:Math.sqrt(M/_),max:S},glError:n.getContext?.().getError(),portable:!0}}return{texture:l,height:c,update:m,heightAt:v,inspect:d,invalidate(){p=!0}}}function V5(n,t,e){return n.setRenderTarget?n.extensions.has("EXT_color_buffer_float")&&(!t||!0)?F5(n,t):B5(n):{texture:null,update(){}}}const Ws=fe.clamp,nd=fe.lerp,Wa=n=>Ws(Math.round(n),0,255);function H5(n=!1){const t=n?144:256,e=n?.204:.14,i=1/e,o=t*e,s=t*t,r=1/45,a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s),h=new Float32Array(s),f=new Uint8Array(s*4),u=new Gn(f,t,t);u.minFilter=u.magFilter=je,u.generateMipmaps=!1,u.needsUpdate=!0;const p=new me(0,0,1/o,0);let m=!1,v=0,d=0,g=0,y,M=0,_=0,S=0,w=0,A=0,E=0;for(let P=0;P<t;P++)for(let R=0;R<t;R++){const I=Math.min(R,P,t-1-R,t-1-P)*e;h[R+P*t]=.991*(1-.38*Math.max(0,1-I/2.6)**2)}function x(P,R,I){const F=I*t+R;F>=0?P.copyWithin(0,F):P.copyWithin(-F,0,s+F),I>0&&P.fill(0,(t-I)*t),I<0&&P.fill(0,0,-I*t);const V=R>0?t-R:0,j=R>0?t:-R;if(R)for(let Q=0;Q<s;Q+=t)P.fill(0,Q+V,Q+j)}function b(P,R,I){const F=Math.round(P*i)-t/2,V=Math.round(R*i)-t/2,j=F-M,Q=V-_;I||Math.abs(j)>t/2||Math.abs(Q)>t/2?(a.fill(0),c.fill(0),l.fill(0)):(j||Q)&&(x(a,j,Q),x(c,j,Q),x(l,j,Q)),M=F,_=V,p.set((F-.5)*e,(V-.5)*e,1/o,1)}function T(P,R,I,F,V,j){const Q=Math.max(1.47,I*i),rt=Math.max(1,Math.floor(P-Q)),dt=Math.min(t-2,Math.ceil(P+Q)),xt=Math.max(1,Math.floor(R-Q)),q=Math.min(t-2,Math.ceil(R+Q)),U=1/(Q*Q);for(let O=xt;O<=q;O++)for(let W=rt;W<=dt;W++){const B=1-((P-W)**2+(R-O)**2)*U;if(B<=0)continue;const K=B*B,et=O*t+W;a[et]+=(F-a[et])*K*.51,c[et]=c[et]*(1-.29*K)+V*K,l[et]=Math.max(l[et],j*(K*.67+B*.33))}}function C(P,R,I,F){const V=P.heading*Oe,j=Math.sin(V),Q=-Math.cos(V),rt=(ot,at,gt,bt,Lt,Rt)=>T(I+(j*ot-Q*at)*i,F+(Q*ot+j*at)*i,gt,bt,Lt,Rt),dt=P.length,xt=P.beam,q=P.id==="kayak",U=P.id==="dart",O=P.type==="moteur",B=Ws(Math.abs(R)*.385,0,1)*(q?.43:U?.69:1)+.71*Ws((Math.abs(R)-2.85)/9.6,0,1),K=R<0?-1:1,et=P.planing||0,N=dt*K*(.385-.276*et),$=-dt*K*.452,st=.625+.235*Math.sin(S*17)+.14*Math.sin(S*39),it=q?.224:U?.296:.326+xt*.074;if(B>.001)for(let ot=0;ot<(U?2:1);ot++){const at=U?(ot?1:-1)*1.063:0;rt(N,at,it*1.41,.054*B,.00265*B,.44*B),rt(N-.69*K,at,it*1.625,-.034*B,-.0027*B,.16*B);for(const gt of[-1,1]){const bt=U?.137:Math.min(xt*.41,.83),Lt=B*(1+Ws(P.heel*gt*1.97,-.6,.6));rt(N-.38*K,at+gt*bt,it,.036*Lt,.002*Lt,(.5+.45*et)*Lt),rt($,at+gt*(bt+.088),it*.93,-.023*Lt,-.0017*Lt,.534*Lt),rt($-.191*K,at+gt*(bt+.19),it*1.39,.032*Lt,.0027*Lt,.32*Lt*st)}}if(q&&P.bladeWet>.005){const ot=P.bladeWet,at=P.bladeSide;rt(P.bladeX,P.bladeZ,.306,-.016*ot,-.0093*ot,.653*ot),rt(P.bladeX-.23,at*1.13,.37,.025*ot,.0042*ot,.336*ot)}if(O||P.id==="pedales"){const ot=Math.abs(P.throttle),at=O?.89:.472,gt=O?.527:-.08;for(let bt=0;bt<4;bt++){const Lt=Math.sin(18*S+bt)*.104+bt*(.094*P.rudder+.038*Math.cos(S*16)),Rt=ot*(1-bt*.128);rt(-dt*.447-gt-bt*.225*K,Lt,.436+.091*bt,Rt*.058*Math.sin(bt+S*22),.012*Rt*Math.sin(S*39+bt*.68),at*Rt*(1.07+.45*st))}}}function z(P){const R=Ws(.967+.262*Math.abs(P),.967,3.8)*r*i,I=R*R;for(let F=1;F<t-1;F++){const V=(F+1)*t-1;for(let j=F*t+1;j<V;j++)c[j]=(c[j]+I*(a[j-1]+a[j+1]+a[j-t]+a[j+t]-4*a[j]))*h[j]}for(let F=t+1;F<s-t-1;F++)a[F]=(a[F]+c[F])*(.45+.55*h[F]),l[F]>.003||l[F-1]+l[F+1]+l[F-t]+l[F+t]>.023?l[F]=(.783*l[F]+.051*(l[F-1]+l[F+1]+l[F-t]+l[F+t]))*h[F]:l[F]=0}function D(){const P=59.5*i/.54;for(let R=t+1;R<s-t-1;R++){const I=R*4;f[I]=Wa(128+(a[R+1]-a[R-1])*P),f[I+1]=Wa(128+(a[R+t]-a[R-t])*P),f[I+2]=Wa(255*l[R]),f[I+3]=Wa(128+a[R]*749)}u.needsUpdate=!0}function L(P,R){if(!R&&!m)return;const I=R&&(!m||R.id!==y||Math.hypot(R.x-v,R.z-d)>4.4);if(I&&(m=!0,w=0,v=A=R.x,d=E=R.z,S=0),R){const V=R.heading*Oe,j=Ws(R.u*1.8,-4,o*.216);A=fe.damp(A,R.x-Math.sin(V)*j,6,P),E=fe.damp(E,R.z+Math.cos(V)*j,6,P),b(A,E,I),g=S}else if(S-g>5.85){m=!1,p.w=0;return}w+=P;const F=Math.min(6,Math.floor(w/r));if(!(!F&&!I)){for(let V=1;V<=F;V++)S+=r,w-=r,z(R?.u||0),R&&C(R,R.u,nd(v,R.x,V/F)*i-M,nd(d,R.z,V/F)*i-_);R&&(v=R.x,d=R.z),y=R?.id,D()}}return{map:u,rect:p,update:L}}const qa=9.81,G5=gs[0].heading;function W5(n,t){const e=Math.max(.5,n),i=qa*t/(e*e),s=1/(3.5*(qa/e)*Math.pow(i,-.33)),r=qa*s*s/(2*Math.PI),a=.0016*e*e/qa*Math.sqrt(i);return{Tp:s,Lp:r,Hs:a}}function id(n,t){const i=Jn.isClockWise(n)?-1:1;return n.map((o,s)=>{const r=n[(s+n.length-1)%n.length],a=n[(s+1)%n.length],c=new Nt(a.x-r.x,a.y-r.y).normalize();return new Nt(o.x+i*c.y*t,o.y-i*c.x*t)})}function q5(n){const t=new Uint16Array(n.w*n.h);for(let i=0;i<t.length;i++)t[i]=mr.toHalfFloat(Math.max(-2,Math.min(4,-n.y[i])));const e=new Gn(t,n.w,n.h,No,Hn);return e.minFilter=e.magFilter=je,e.flipY=!1,e.needsUpdate=!0,e}const X5=`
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
`,j5=`
  uniform sampler2D tDiffuse, windMap, bedMap, shipMap, shadeMap;
  uniform vec4 shipRect;
  uniform vec4 hull[8], lengthBeam[8];
  uniform int hullCount;
  uniform mat4 shadeMatrix;
  uniform float shadeScale;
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
  #include <packing>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>

  float depthAt(vec2 p) { return texture2D(bedMap, (p - bedRect.xy) / bedRect.zw).r; }

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  // Sans sinus à très grand argument, pour préserver les microbulles à 1 km.
  float salt(vec2 p){
    vec3 n=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  // Le miroir garde ses propres ombres. Sur le lac on masque uniquement
  // le soleil direct, pas le reflet du ciel au-dessus d'une zone d'ombre.
  float sunlight(vec3 p){
    if(shadeScale<=0.)return 1.;
    vec3 uv=(shadeMatrix*vec4(p,1.)).xyz;
    vec2 d=abs(uv.xy-.5);
    float edge=max(d.x,d.y);
    if(edge>.497)return 1.;
    vec2 offset=vec2(.884,.353)*shadeScale;
    float sum=0.;
    for(int k=0;k<4;k++){
      float z=unpackRGBAToDepth(texture2D(shadeMap,uv.xy+offset));
      sum+=smoothstep(-.00029,.00014,z-uv.z+.000195);
      offset=vec2(-offset.y,offset.x);
    }
    return mix(.25*sum,1.,smoothstep(.425,.497,edge));
  }

  // Ombre de contact sous les bordés et liseré de tension de surface.
  float vesselShade(vec2 p,inout vec2 slope){
    float shade=0.;
    for(int i=0;i<8;i++){
      if(i>=hullCount)break;
      vec2 off=p-hull[i].xy;
      if(dot(off,off)>14.)continue;
      vec4 lb=lengthBeam[i];
      vec2 f=hull[i].zw, right=vec2(-f.y,f.x);
      float x=dot(off,f), z=dot(off,right);
      float d=abs(z)-lb.z;
      // lb.z est la distance de chaque flotteur à l'axe du catamaran.
      float u=(x-.024*lb.x)/lb.x;
      float radius=lb.y*(1.-.53*pow(max(u,0.),2.)-.13*max(-u,0.));
      vec2 q=vec2(abs(x)-lb.x,abs(d)-max(.09,radius));
      float dist=length(max(q,0.))+min(0.,max(q.x,q.y));
      float edge=exp(-max(0.,dist)*4.37);
      shade=max(shade,.66*edge);
      slope+=right*sign(z*d)*edge*lb.w*.035;
    }
    return shade;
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
    float contact=0.;
    if(dist<95.&&hullCount>0)contact=vesselShade(p,slope);
    float foam=0., crest=0., wakePower=0.;
    vec2 field=(p-shipRect.xy)*shipRect.z;
    vec2 extent=abs(field-.5);
    float radius=max(extent.x,extent.y);
    if(shipRect.w>.5 && radius<.489){
      float fade=1.-smoothstep(.356,.489,radius);
      vec4 value=texture2D(shipMap,field);
      vec2 change=(value.rg-128./255.)*1.157*fade;
      crest=(value.a-128./255.)*fade;
      wakePower=min(1.,length(change)*8.+abs(crest)*1.3);
      vec2 broken=p+change*.41+vec2(s1)*.34+sin(p.yx*6.+time*1.1)*.027;
      float cells=vnoise(broken*3.1+vec2(time*.31,0.));
      float spray=salt(floor(127.*broken));
      float fleck=salt(floor(38.*broken+time*.31));
      float froth=value.b*fade;
      vec2 chop=(s0*1.27+s1+s2*1.76+s3*1.86);
      slope+=change+chop*(.62*froth+.147*wakePower);
      float bubbles=froth*(.23+.72*cells+.36*fleck+.41*spray)+max(crest,0.)*.16;
      foam=clamp((.32+.61*spray)*bubbles*smoothstep(.086,.95,bubbles+.21*fleck),0.,1.);
    }
    // ---- Bord de l'eau, d'après Sierra Water (Rehan, MIT ; runup.js shoreWaves, water.js swashLine, optics.js) ----
    // Profondeur exacte sous ce point : la carte du fond plus le même bruit que le maillage fin de la grève (terrain.js),
    // pente du fond, direction de la terre et distance horizontale à la ligne d'eau.
    float yBed = -depthAt(p);
    yBed += (.037*sin(6.*p.x+4.*p.y)+.028*cos(11.*p.x-8.*p.y)+.02*sin(3.*p.x+2.*p.y))*(1.-smoothstep(.025,.095,abs(yBed)));
    float h0 = max(0., -yBed);
    vec2 gd = vec2(depthAt(p+vec2(1.,0.))-depthAt(p-vec2(1.,0.)), depthAt(p+vec2(0.,1.))-depthAt(p-vec2(0.,1.)))*.5;
    float pitch = max(.02, length(gd));
    vec2 inward = -gd/pitch, along2 = vec2(-inward.y, inward.x);
    float dShore = h0/pitch;
    // Vaguelettes de bord (swash) : trois trains dont la longueur d'onde raccourcit vers la rive, plus forts sur la rive
    // au vent ; elles montent et redescendent sur les 2,5 derniers mètres. Toujours un peu présentes, même par calme.
    vec3 lap = vec3(0.);
    if (dShore < 2.55 && dist < 160.) {
      float sc = inversesqrt(1.+pitch*pitch), d = dShore*sc;
      // (axe fixe : l'axe local de la rive, tiré d'une carte du fond à 2 m, faisait des tourbillons en empreinte digitale)
      float al = dot(p, vec2(.8,.6));
      float incident = dot(-inward, windDir);
      float strengthS = .49+.51*smoothstep(-.69,.46,incident);
      float u = clamp((d-.55)/2.,0.,1.), env = 1.-u*u*(3.-2.*u);
      float inv = 1./(1.+.87*d), phase = d*(1.71+1.62*inv), k = 1.71+1.62*inv*inv;
      float first = 3.57*time+.43*al+1.3*vnoise(p*.21), second = 4.73*time-.69*al;
      vec3 a = vec3(first+phase, second+1.39*phase, first-phase-.51);
      vec3 amp = vec3(.026,.013,.0052)*strengthS;
      float hh = dot(amp, sin(a));
      vec3 gg = amp*cos(a)*env;
      float crossSlope = k*dot(gg, vec3(1.,1.39,-1.)) - 6.*u*(1.-u)*hh/2.;
      vec2 grad = inward*crossSlope + along2*dot(gg, vec3(.43,-.69,.43));
      lap = vec3(grad*.6*smoothstep(48.,14.,dist), hh*env) * (.35+.65*clamp(strength*2.2+calm*.5,0.,1.));
    }
    slope += lap.xy;
    // La vaguelette qui recule découvre la grève ; celle qui monte noie le bord : profondeur effective.
    float hEff = h0 + lap.z;
    float lightMask=dist<155.?sunlight(vWorld):1.;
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
    // (+12 cm au large comme avant, mais nul au bord : plus de ligne d'eau opaque à 40 % contre la terre)
    float depth = max(0., hEff) + .12*smoothstep(.0,.35,hEff);
    float cosT = sqrt(1. - (1. - cosV * cosV) / 1.777);
    float Tr = exp(-kd * (depth + depth / cosT));
    // Lumière qui entre dans l'eau : soleil direct et tout le ciel (sous un ciel couvert, le ciel entier éclaire).
    vec3 light = sunColor * max(0., sunDir.y) * (.135+.865*lightMask) + skyLight * 1.25;
    vec3 body = bodyColor * light * (1. - .51*mist);
    // Diffusion en eau libre. La profondeur teinte le vert et absorbe le rouge.
    float blue=smoothstep(.15,1.43,depth)*smoothstep(.5,.8,bodyColor.b*8.);
    body*=mix(vec3(1.),vec3(.385,.694,.749),blue*(1.-mist));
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
    float varLight=clamp(dot(forward,slope)*3.9-ridges*5.9+crest*.69,-.38,.47);
    F=mix(F,max(F,.053+.09*wakePower),smoothstep(.225,.52,cosV));
    vec3 colorOut = (F*reflected+(1.-F)*body) * (1.+varLight) + glint*(1.-dusk)*lightMask;
    colorOut *= (1.-clamp(shadowWake,-.25,.78))*(1.-contact);
    colorOut=mix(colorOut,light*vec3(.397,.464,.504),foam*.94);
    // Ombre de contact (ménisque) et frange d'écume sur la crête des vaguelettes, dans moins de 14 cm d'eau.
    float contactShade = .3*(1.-smoothstep(.01,.14,hEff));
    colorOut *= 1. - contactShade*vec3(.98,.88,.75);
    float edgeF = 1.-smoothstep(.016,.144,hEff);
    float flecks = smoothstep(.49,.8, vnoise(p*6.3+vec2(time*.21,0.)) + .62*s3.x + .39*s2.y);
    float lapFoam = smoothstep(.002,.03,lap.z)*edgeF*(.12+.71*flecks)*smoothstep(.002,.019,hEff);
    vec3 bubbles = vec3(.69,.78,.75)*(skyLight*1.1+sunColor*max(0.,sunDir.y)*.35*lightMask)*(.68+.58*vnoise(p*11.));
    colorOut = mix(colorOut, bubbles, lapFoam);
    // Le reflet s'efface dans l'eau très mince (Sierra optics.js) et l'eau devient transparente à la ligne de contact.
    F *= .43+.57*smoothstep(.0,.13,hEff/max(cosT,.05));
    float alpha = (F + (1. - F) * (1. - Tr)) * smoothstep(.0,.022,hEff);
    alpha = max(alpha, lapFoam);
    // Le fond (rendu par le terrain) apparaît à travers l'eau peu profonde.
    gl_FragColor = vec4(colorOut / max(alpha, 1e-3), clamp(alpha, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Y5(n,t,{low:e,sun:i}){const{lake:o}=n.meta,s=([x,b])=>new Nt(x,-b),r=new or(id(o.outline.map(s),1.5));for(const x of o.islands)r.holes.push(new hu(id(x.map(s),-1)));const a=new xc(r),c={name:"Lac de Vesoul-Vaivre",uniforms:ms.merge([Zt.fog,{shipMap:{value:null},shipRect:{value:new me},shadeMap:{value:null},shadeMatrix:{value:new Ee},shadeScale:{value:0},hull:{value:Array.from({length:8},()=>new me)},lengthBeam:{value:Array.from({length:8},()=>new me)},hullCount:{value:0},wakeCount:{value:0},dusk:{value:0},mist:{value:0},whiteSky:{value:0},swimmers:{value:Array.from({length:8},()=>new me)},strokes:{value:Array.from({length:8},()=>new me)},color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},windMap:{value:null},bedMap:{value:null},bedRect:{value:new me},time:{value:0},waveScale:{value:1},windForce:{value:.5},gustiness:{value:.6},kd:{value:2},glintScale:{value:1},ripple:{value:.3},roughness2:{value:.02},projScale:{value:1},windDir:{value:new Nt(1,0)},windRot:{value:new Nt(1,0)},sunDir:{value:new Y(0,1,0)},sunColor:{value:new Vt(3,3,3)},skyLight:{value:new Vt(.5,.6,.8)},bodyColor:{value:new Vt},sandColor:{value:new Vt},mudColor:{value:new Vt}}]),vertexShader:X5,fragmentShader:j5},l=new Nt;t.getDrawingBufferSize(l);const h=e?.4:.75,f=new Sc(a,{textureWidth:Math.round(l.x*h),textureHeight:Math.round(l.y*h),clipBias:.002,shader:c,multisample:e?0:4});f.rotation.x=-Math.PI/2,f.name="lac";const u=f.material,p=H5(e);u.uniforms.shipMap.value=p.map,u.uniforms.shipRect.value=p.rect,i&&(u.uniforms.shadeMatrix.value=i.shadow.matrix),u.fog=!0,u.transparent=!0,u.uniforms.color.value=new Vt(1,1,1);const m=q5(n.levels.lake),v=n.levels.lake;u.uniforms.bedMap.value=m,u.uniforms.bedRect.value.set(v.x0,v.z0,v.x1-v.x0,v.z1-v.z0);const d=V5(t,e);u.uniforms.windMap.value=d.texture;const g={U:4,from:225,gustiness:.6,secchi:.8,clock:0,scale:1,force:.5,dir:new Nt,rot:new Nt};function y(x,b,T=1100){g.U=x,g.from=b;const C=(b+180)*Math.PI/180;g.dir.set(Math.sin(C),-Math.cos(C));const D=Math.atan2(g.dir.x,g.dir.y)-G5;g.rot.set(Math.cos(D),Math.sin(D));const L=W5(x,T);g.sea=L,g.scale=fe.clamp(L.Lp/gs[0].peak,.18,1.6),g.force=Math.pow(fe.clamp((x-.2)/9,0,1.2),.9),u.uniforms.roughness2.value=5e-5+.5*(.003+.00512*x)*Math.min(1,x/2)**2,u.uniforms.ripple.value=fe.clamp(.06+.45*x,.06,1)}function M(x){g.secchi=x,u.uniforms.kd.value=1.7/x,1-fe.smoothstep(x,.3,1.2);const b=1-fe.smoothstep(x,.25,.5);u.uniforms.bodyColor.value.setRGB(.072+.006*b,.082+.016*b,.09-.03*b)}y(4,225),M(.8);function _(x,b){const{rot:T,scale:C,force:z}=g,D=(T.x*x-T.y*b)/C,L=(T.y*x+T.x*b)/C;return d.heightAt?d.heightAt(D,L,0,g.clock)*C*z*.8:0}const S=new Y;function w(x,b,T,C,z,D){const L=u.uniforms,P=L.wakeCount.value,R=(x-S.x)**2+(b-S.z)**2;if(R>90**2)return;let I=P;if(P===8){I=0;for(let F=1;F<P;F++)L.strokes.value[F].w>L.strokes.value[I].w&&(I=F);if(L.strokes.value[I].w<=R)return}else L.wakeCount.value++;L.swimmers.value[I].set(x,b,Math.cos(T),Math.sin(T)),L.strokes.value[I].set(C,z,D,R)}function A(x,b,T,C,z){const D=z?.current;p.update(x,D?z.state:null);const L=u.uniforms;L.shadeMap.value=i?.shadow.map?.texture??null,L.shadeScale.value=i?.castShadow&&L.shadeMap.value?1/i.shadow.mapSize.x:0;let P=0;for(const I of z?.entries||[]){const F=I.boat.state,V=F.heading*Math.PI/180;if(Math.hypot(F.x-C.position.x,F.z-C.position.z)>89)continue;L.hull.value[P].set(F.x,F.z,Math.sin(V),-Math.cos(V));const j=F.id==="dart";L.lengthBeam.value[P++].set(.473*F.length,j?.127:F.beam*.393,j?1.09:0,1)}L.hullCount.value=P,u.uniforms.wakeCount.value=0,S.copy(C.position),C&&(u.uniforms.projScale.value=.5/Math.tan(C.fov*Math.PI/360)),g.clock+=x/Math.sqrt(g.scale),d.update(g.clock,0);const R=u.uniforms;R.time.value=b,R.mist.value=T.mist||0,R.whiteSky.value=T.whiteSky||0,R.waveScale.value=g.scale,R.windForce.value=g.force,R.gustiness.value=g.gustiness,R.windDir.value.copy(g.dir),R.windRot.value.copy(g.rot),R.sunDir.value.copy(T.sunDir),R.sunColor.value.copy(T.sunColor),R.skyLight.value.copy(T.skyLight)}function E(x,b){f.getRenderTarget().setSize(Math.round(x*h),Math.round(b*h))}return{mesh:f,update:A,wake:w,setWind:y,setSecchi:M,heightAt:_,resize:E,state:g}}const $5=525,Z5=.9635,K5=.137,J5=.148/$5,Q5=`
  vec2 base=horizontal*.148+wind+vec2(${Z5},${K5})+
    (cameraPosition.xz-cameraPosition.y*horizontal)*${J5};
`,od=.2157;function ty(n){const t=n?96:192,e=n?14:24,i=6360,o=i+od,s=i+86,r=new Float32Array(t*e*6),a=new Float32Array(t*e*3);let c=0,l=0;for(let S=0;S<t;S++){const w=(S/(t-1))**2,A=Math.sqrt(s**2-o**2+(o*w)**2)-o*w;let E=0,x=0,b=0;for(let T=0;T<e;T++){const C=A*(T/e)**2,z=A*((T+1)/e)**2,D=.5*(C+z),L=Math.sqrt(o*o+D*D+2*D*o*w)-i,P=Math.exp(-L/8),R=Math.exp(-(L-od)/1.35),I=Math.max(0,1-Math.abs(L-25)/15)/15,F=(z-C)*P,V=(z-C)*R,j=(z-C)*I;r[c++]=E+.5*F,r[c++]=x+.5*V,r[c++]=b+.5*j,r[c++]=F,r[c++]=V,r[c++]=D/i,a[l++]=8*P,a[l++]=1.35*R,a[l++]=L<25?1-.5*Math.max(0,(L-10)/15)**2:.5*Math.max(0,(40-L)/15)**2,E+=F,x+=V,b+=j}}const h=new Uint16Array(t*8),f=new Gn(h,t,2,fn,Hn);f.minFilter=f.magFilter=je;const u=[.005802,.013558,.0331],p=[.012,.031,.0014],m=mr.toHalfFloat,v=new Y;let d,g,y,M;function _(S,w,A,E){if(d===S&&g===w&&y===A&&M===E)return;d=S,g=w,y=A,M=E;const x=Math.max(.008,S*(1-.56*w)),b=.009+.009*E+.027*A+.015*w,T=16.8*(1-.23*A);for(let C=0;C<3;C++){let z=0,D=0;const L=u[C],P=b*(1.08-.08*C),R=p[C],I=6.31*L+1.35*P+R;v.setComponent(C,Math.exp(-I/Math.sqrt(x*x+.0013)));for(let F=0;F<t;F++){let V=0,j=0;for(let Q=0;Q<e;Q++){const rt=r[z]*L+r[z+1]*P+r[z+2]*R,dt=x+r[z+5]*.45,xt=(a[D]*L+a[D+1]*P+a[D+2]*R)/Math.sqrt(dt*dt+.0013),q=Math.exp(-rt-xt);V+=r[z+3]*q,j+=r[z+4]*q,z+=6,D+=3}h[4*F+C]=m(T*L*V),h[4*(t+F)+C]=m(T*P*.92*j)}}f.needsUpdate=!0}return{update:_,lookup:f,direct:v}}function ey(n){const t=fs(320839),e=Float32Array.from({length:256*256},()=>t()-.5),i=new Uint8Array(n*n*4);function o(c,l,h,f){c*=h,l*=h;const u=Math.floor(c),p=Math.floor(l),m=h-1,v=(u&m)+f,d=(u+1&m)+f,g=(p&m)<<8,y=(p+1&m)<<8;return c-=u,l-=p,c=c*c*(3-2*c),l=l*l*(3-2*l),(e[v+g]*(1-c)+e[d+g]*c)*(1-l)+(e[v+y]*(1-c)+e[d+y]*c)*l}function s(c,l,h){c*=h,l*=h;const f=Math.floor(c),u=Math.floor(l),p=h-1;let m=2;for(let v=u-1;v<=u+1;v++)for(let d=f-1;d<=f+1;d++){const g=(d&p)+((v&p)<<8),y=d+.5+.92*e[g]-c,M=v+.5+.92*e[g+128]-l;m=Math.min(m,y*y+M*M)}return .43-Math.sqrt(m)}const r=c=>Math.max(0,Math.min(255,Math.round(255*(.5+c))));for(let c=0;c<n;c++)for(let l=0;l<n;l++){const h=4*(l+n*c),f=l/n,u=c/n,p=f+.046*o(f,u,4,2)+.012*o(f,u,16,44),m=u+.046*o(f,u,4,15)+.012*o(f,u,16,98),v=o(p,m,4,22),d=o(p,m,8,58),g=o(p,m,32,64),y=o(p,m,64,128),M=s(p,m,16),_=s(p,m,32),S=.62*o(p,m,16,21)+.44*g+.34*y+.19*o(p,m,128,0);i[h]=r(.44*v+.37*d+.31*M+.18*_+.12*S),i[h+1]=r(S),i[h+2]=r(.56*o(p,m,8,42)+.38*o(p,m,16,0)+.28*g+.22*y),i[h+3]=r(.86*_+.37*y+.28*S)}const a=new Gn(i,n,n);return a.wrapS=a.wrapT=An,a.minFilter=Kn,a.magFilter=je,a.generateMipmaps=!0,a.needsUpdate=!0,a}const ny=`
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
    ${Q5}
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
`;function iy(n,t=!1){const e=ty(t),i={lightDir:{value:n},clock:{value:0},gain:{value:1},desat:{value:0},night:{value:0},moonDir:{value:new Y(0,1,0)},moonColor:{value:new Vt(0,0,0)},cirrusAmount:{value:1},puff:{value:1},cover:{value:0},cloudScale:{value:1},warm:{value:0},storm:{value:0},haze:{value:1},weather:{value:ey(t?256:512)},scattering:{value:e.lookup},solar:{value:e.direct}},o=new Ke({name:"Sierra atmosphere",uniforms:i,side:wn,depthWrite:!1,vertexShader:`
      varying vec3 rd;
      void main() {
        rd=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w*.999999;
      }
    `,fragmentShader:ny}),s=new Tt(new Ti(1100,24,16),o);return s.frustumCulled=!1,s.renderOrder=90,s.onBeforeRender=()=>e.update(i.lightDir.value.y,i.warm.value,i.storm.value,i.haze.value),s}function oy(n){let t=127;const e=new Float32Array(n**3);for(let s=4,r=.51;s<=n;s*=2,r*=.54){const a=Float32Array.from({length:s**3},()=>(t=t*16807%2147483647)/2147483647-.5),c=Float32Array.from({length:n},(h,f)=>{const u=f*s/n%1;return u*u*(3-2*u)});let l=0;for(let h=0;h<n;h++)for(let f=0;f<n;f++){const u=Math.floor(h*s/n),p=Math.floor(f*s/n),m=(u*s+p)*s,v=(u*s+(p+1)%s)*s,d=((u+1)%s*s+p)*s,g=((u+1)%s*s+(p+1)%s)*s,y=c[f],M=c[h];for(let _=0;_<n;_++){const S=Math.floor(_*s/n),w=(S+1)%s,A=c[_],E=(1-A)*a[m+S]+A*a[m+w],x=(1-A)*a[v+S]+A*a[v+w],b=(1-A)*a[d+S]+A*a[d+w],T=(1-A)*a[g+S]+A*a[g+w];e[l++]+=r*((1-M)*(E+(x-E)*y)+M*(b+(T-b)*y))}}}const i=new Uint8Array(e.length);for(let s=0;s<i.length;s++)i[s]=Math.max(0,Math.min(255,128+e[s]*351));const o=new _d(i,n,n,n);return o.format=No,o.wrapS=o.wrapT=o.wrapR=An,o.minFilter=o.magFilter=je,o.needsUpdate=!0,o}const sy=`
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
`;function ry(n,t,e){const i=e?1536:4096,o=new Ai(i,i/4,{depthBuffer:!1,wrapS:An}),s={cloudNoise:{value:oy(e?64:128)},light:{value:new Y},cloud:{value:new me}},r=new Tt(new ei(2,2),new Ke({uniforms:s,defines:{STEPS:e?24:60},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:sy}));r.frustumCulled=!1;const a=new Mc(-1,1,1,-1,0,1),c=t.material.uniforms;Object.assign(c,{mist:{value:0},cloudLut:{value:o.texture},cloudOffset:{value:new Nt},cloudLook:{value:new me}});let l=null;function h(f,u,p,m){const v=f.stratus??0,d=s.cloud.value,g=c.lightDir.value;if(l!==f||s.light.value.distanceToSquared(g)>1e-4){l=f,s.light.value.copy(g);const y=f.threshold??(f.cumulus?.642-.128*f.cumCover:.653);d.set(y,1.05/(f.cumSize??1),.83*(f.cumTall??1),v),c.cloudLook.value.set(v,f.brightness??1.19,f.neutral??.5,f.stratusTexture??1);const M=n.getRenderTarget();n.setRenderTarget(o),n.render(r,a),n.setRenderTarget(M)}u&&c.cloudOffset.value.set(u.position.x-m.x*p,u.position.z-m.y*p).multiplyScalar(1/1150)}return{update:h}}ge.fog_fragment=ge.fog_fragment.replace("fogDensity * fogDensity * vFogDepth * vFogDepth","(fogDensity > .001 ? .019 * fogDensity * vFogDepth + 6.25 * pow(max(0., .294 * fogDensity * vFogDepth), 4.65) : .67 * fogDensity * vFogDepth)");const ay=[.2,.9,2.5,4.4,6.7,9.3,12.3],cy=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],ls={beau:{label:"Grand beau",storm:0,haze:.7,visibility:45,clouds:0,cover:-.17,cirrus:.35,puff:.75,threshold:.77,desat:.19},cumulus:{label:"Beau, cumulus",storm:.08,haze:.25,visibility:35,clouds:.4,cirrus:.1,puff:1,cover:-.13,gain:.78,cumulus:1,cumCover:.78,cumSize:1.16,threshold:.621,brightness:1.32,desat:.2},epars:{label:"Cumulus épars",storm:0,haze:.3,visibility:40,clouds:.2,cirrus:.1,puff:1,cover:-.16,gain:.8,cumulus:1,cumCover:.5,cumSize:.82,threshold:.673,brightness:1.49,desat:.18},bourgeonnant:{label:"Gros cumulus",storm:.2,haze:.6,visibility:30,clouds:.5,cirrus:.2,puff:1,cover:-.05,gain:.7,cumulus:1,cumCover:.85,cumSize:1.35,cumTall:1.5,cumGrey:.25,desat:.3,threshold:.515,brightness:1.19},voile:{label:"Voilé",storm:.12,haze:1.3,visibility:22,clouds:.25,stratus:.61,threshold:.435,brightness:1.08,cumSize:.87,cumTall:.36,stratusTexture:1,stratusBright:1.15,stratusDark:.35},couvert:{label:"Couvert",storm:.3,haze:1.2,visibility:12,clouds:.2,stratus:1,brightness:1.6,neutral:1,threshold:.45,stratusTexture:.15,stratusBright:1.05,stratusDark:.15},nuageux:{label:"Nuageux",storm:.38,haze:1.1,visibility:18,clouds:.6,stratus:.44,threshold:.454,brightness:.91,stratusTexture:1,stratusBright:.9,stratusDark:.45,cumulus:1,cumCover:1,cumSize:1.7,cumTall:.8,cumGrey:.6},sombre:{label:"Gris sombre",storm:.5,haze:1.1,visibility:16,clouds:.5,stratus:1,brightness:.61,threshold:.41,cumSize:1.56,stratusTexture:1,stratusBright:.72,stratusDark:.95},brume:{label:"Brume",storm:.3,haze:2,visibility:3,clouds:.2,stratus:1,threshold:.4,brightness:.92,neutral:.14,stratusTexture:.05,stratusBright:1,stratusDark:.1,stratusBase:300},orage:{label:"Orageux",storm:.85,haze:1.2,visibility:9,clouds:1,threshold:.395,brightness:.46,stratus:.72}};function ly(n,t,e){const i=new Y(0,1,0),o=iy(i,e);o.name="ciel",n.add(o);const s=ry(t,o,e),r=new Nt,a=new G1(16777215,3),c=new O1(10467544,4868666,1);n.add(a,a.target,c);const l=e?1024:3072;a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-58,right:58,top:58,bottom:-58,near:460,far:825}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-23e-5,a.shadow.normalBias=0,n.fog=new Hu(12110040,0);const h={year:2026,month:5,day:20,hours:17,sky:"beau",solar:null},f={sunDir:new Y(0,1,0),sunColor:new Vt,skyLight:new Vt,horizon:new Vt},u=o.material.uniforms;function p(){const y=f0(h.year,h.month,h.day,h.hours);h.solar=y;const M=y.direction;i.set(M.x,Math.max(-.02,M.y),M.z).normalize();const _=ls[h.sky],S=y.elevation,w=1-fe.smoothstep(S,3,22);u.warm.value=w,u.storm.value=_.storm,u.haze.value=_.haze,u.gain.value=_.gain??.8,u.desat.value=_.desat??.35,u.cirrusAmount.value=_.cirrus??1,u.puff.value=_.puff??1,u.cover.value=_.cover??0,u.cloudScale.value=_.scale??1;const A=_.stratus||0,E=f.horizon.setRGB(.66,.79,.91).lerp(new Vt(1,.62,.38),w*.8*(1-A)).lerp(new Vt(.355,.435,.495),_.storm).lerp(new Vt(.66,.74,.84),A*.85),x=fe.smoothstep(S,-3,6);E.multiplyScalar(.15+.85*x);const b=1-fe.smoothstep(S,-9,-2);h.night=b;const T=IM(h.year,h.month,h.day,h.hours);h.moon=T;const C=T.direction,z=fe.smoothstep(T.elevation,-1,3),D=new Vt(1,.5,.2).lerp(new Vt(.92,.94,1),fe.smoothstep(T.elevation,6,38)).multiplyScalar(T.phase*z);u.mist.value=h.sky==="brume"?1:0,f.mist=u.mist.value,f.whiteSky=_.neutral??0,u.night.value=b,u.moonDir.value.set(C.x,C.y,C.z),u.moonColor.value.copy(D),f.mist&&E.setRGB(.431,.519,.627),E.lerp(new Vt(.042,.043,.033),b),n.fog.color.copy(E).multiplyScalar(.95),n.fog.density=3.912/(_.visibility*1e3);const L=u.solar.value,P=(1-.8*_.storm)*(1-.88*A*A);f.sunColor.setRGB(L.x,L.y,L.z).multiplyScalar(3.52*P*fe.smoothstep(S,-1,4));const R=1-A*A*(1-.6*(_.stratusTexture??0));h.sunGlint=Math.pow(Math.max(0,R),1.5)*(1-.8*_.storm),a.color.copy(f.sunColor).multiplyScalar(1/3.2),a.intensity=3.2,f.sunDir.copy(i),b>0&&(f.sunColor.lerp(D.clone().multiplyScalar(.05),b),b>.5&&T.elevation>-1&&f.sunDir.set(C.x,Math.max(.02,C.y),C.z).normalize(),a.color.copy(f.sunColor).multiplyScalar(1/3.2));{const V=m?m.position:new Y,j=m?m.getWorldDirection(new Y):new Y(0,0,-1);j.y=0,j.lengthSq()>1e-6&&j.normalize();const Q=116/l,rt=Math.round((V.x+j.x*23)/Q)*Q,dt=Math.round((V.z+j.z*23)/Q)*Q;a.target.position.set(rt,Math.max(0,V.y-30),dt),a.position.copy(a.target.position).addScaledVector(f.sunDir,650),a.target.updateMatrixWorld()}const I=b<.5&&P>.25&&S>1.5;a.castShadow!==I&&(a.castShadow=I),f.skyLight.setRGB(.32,.42,.6).lerp(new Vt(.42,.42,.44),_.storm).lerp(new Vt(.49,.53,.58),A).multiplyScalar((.25+.75*x)*(1+.3*_.storm+.5*A)),f.skyLight.multiplyScalar(1-.97*b).add(new Vt(.006,.0045,.003).multiplyScalar(b)),c.color.copy(f.skyLight).multiplyScalar(1.6),c.groundColor.setRGB(.25,.24,.17).multiplyScalar((.2+.8*x)*(1-.86*b)),c.intensity=1.55+.52*A;const F=(h.windFrom??225)*Math.PI/180;r.set(-Math.sin(F),Math.cos(F)).multiplyScalar(1.3*(h.windSpeed??1)),m&&s.update(_,m,v,r)}let m=null,v=0;function d(y){Object.assign(h,y),p()}function g(y,M,_){m=_||m,v=M,u.clock.value=M,p()}return p(),{sky:o,sun:a,hemi:c,env:f,state:h,set:d,update:g}}const Ci=2*Math.PI;function gn(n,t,e,i=n.sampleRate,o=!1){const s=n.createBuffer(1,Math.round(i*t),i),r=s.getChannelData(0);e(r,i);let a=0,c=0;for(let h=0;h<r.length;h++)a+=r[h]*r[h],c=Math.max(c,Math.abs(r[h]));const l=o?1/Math.max(1e-4,c):Math.sqrt(r.length/Math.max(a,1e-6));for(let h=0;h<r.length;h++)r[h]*=l;return s}function ki(n,t,e,i,o,s,r=!1){const a=Ci*i/t,c=Math.exp(-1/(o*t)),l=2*Math.cos(a);let h=-Math.sin(a),f=0;const u=Math.min(Math.ceil(5*o*t),r?n.length:n.length-e);for(let p=0;p<u;p++){const m=e+p;n[m>=n.length?m-n.length:m]+=s*f;const v=l*f-h;h=f,f=v,s*=c}}function uy(n,t,e){const i=e==="drops",o=e==="lap",s=i?.41:o?.79:.48;return gn(n,s,(r,a)=>{if(!i){let l=0,h=0;const f=o?.081:.008;for(let u=0;u<r.length;u++){const p=u/a,m=Math.min(1,p/f)*(1-p/s)**4;l+=(t()*2-1-l)*(o?.29:.48),h+=(l-h)*.04,r[u]=m*(.88*l+2.7*h)}ki(r,a,Math.floor(a*f),132+101*t(),.018,.27)}const c=i?11:o?74:52;for(let l=0;l<c;l++){const h=t()**2,f=Math.floor(h*a*s*.76),u=(i?970:370)*4.7**t(),p=(.16+.62*t())*(1-.67*h);ki(r,a,f,u,.0012+t()*.0034,p*(i?.88:.6))}for(let l=0;l<.003*a;l++)r[l]*=l/(.003*a),r[r.length-1-l]*=l/(.003*a)},Math.min(n.sampleRate,24e3),!0)}function hy(n,t){return gn(n,5.71,(e,i)=>{for(let o=0;o<4180;o++){const s=Math.floor(t()*e.length),r=850+3900*t(),a=.12+t()**4,c=Math.ceil(i*(.0013+t()*.007));let l=0;for(let h=0;h<c;h++)l+=(t()*2-1-l)*.62,e[(s+h)%e.length]+=a*l*(1-h/c)**2;o%3===0&&ki(e,i,s,r,.0024,a*.29,!0)}},Math.min(n.sampleRate,24e3))}function Lr(n,t,e,i,o=0){return gn(n,4.15,(s,r)=>{const a=1-Math.exp(-Ci*e/r),c=1-Math.exp(-Ci*i/r);let l=0,h=0;for(let f=0;f<s.length;f++)s[f]=t()*2-1;for(let f=-Math.floor(r*.07);f<s.length;f++){const u=s[f<0?f+s.length:f]+o*(h-l);l+=(u-l)*a,h+=(u-h)*c,f>=0&&(s[f]=h-l)}},Math.min(n.sampleRate,24e3))}function fy(n,t){return gn(n,5.21,(e,i)=>{const o=new Float32Array(Math.ceil(e.length/8));for(let v=0;v<820;v++){const d=Math.floor(t()*e.length),g=.65*Math.pow(15,t()),y=(65e-5+84e-5*t())*Math.sqrt(g),M=t()**2.5;ki(e,i,d,3260/g,y,.36*M,!0),o[d>>3]+=M*g}const s=Math.round(i*.21),r=Math.exp(-1/(i*.021)),a=1-Math.exp(-Ci*65/i),c=1-Math.exp(-Ci*300/i);let l=fs(81933),h=0,f=0,u=0,p=0,m=0;for(let v=-s;v<e.length;v++){v===e.length-s&&(l=fs(81933));const d=v<0?v+e.length:v;h*=r,d&7||(h+=o[d>>3]),f+=(h-f)*.019,u+=(l()*2-1-u)*c,p+=(u-p)*a,m+=(u-p-m)*.092,v>=0&&(e[v]+=m*f)}},Math.min(n.sampleRate,22050))}function dy(n,t){const e=2*n.sampleRate,i=n.createBuffer(1,e,n.sampleRate),o=i.getChannelData(0);let s=0,r=0,a=0,c=0;const l=Math.PI*2;for(let h=0;h<e;h++){const f=h/e,u=l*(f*64+.011*Math.sin(f*l*7)+.018*Math.cos(f*l*3)),p=2*u+.036*Math.cos(u)-.062*Math.sin(.5*u),m=(.5+.5*Math.cos(p))**5,v=2*t()-1;s+=.032*(v-s),r+=.18*(v-r),a+=.43*(v-a);const d=(r-s)*(.21+.74*m)+(a-r)*(.045+.245*m),g=.178*Math.sin(u)+.21*Math.sin(p)+.074*Math.sin(3*u+.37)+.067*Math.sin(4*u-1.6),y=.038*Math.sin(7*u+.34*Math.sin(2*u))+.024*Math.cos(8.5*u),M=Math.min(1,f*100,(1-f)*100);o[h]=.74*Math.tanh((g+y+d*M+m*.3+s*1.41*M)*1.41),c+=o[h]/e}for(let h=0;h<e;h++)o[h]-=c;return i}const pc=2*Math.PI;function py(n,t,e,i,o,s){const r=Math.floor(e*t),a=Math.min(t*.35,3260/i),c=Math.min(3.25/a,(65e-5+48e-5*s())*Math.sqrt(i)),l=Math.min(n.length,r+Math.ceil(c*5*t)),h=Math.exp(-1/(c*t)),f=.031+.084*s(),u=pc*a/t;let p=1,m=0,v=0;const d=1-Math.exp(-1/(t*23e-5));for(let g=r;g<l;g++)m+=u*(1+f*(1-p)),n[g]+=o*Math.sin(m)*p*v,v+=(1-v)*d,p*=h}function my(n,t,e,i,o,s,r,a){for(let c=0;c<a;c++){const l=e()**1.36,h=s*(.81-.28*l)*Math.exp(2.42*e()),f=r*(1-.6*l)*(.24+.76*e()**2);py(n,t,i+l*o,h,f,e)}}function gy(n,t,e,i,o,s,r,a){const c=Math.round(e*t),l=c+Math.round(i*t),h=l+Math.round(o*t),f=Math.min(h,n[0].length);for(let u=c;u<f;u++){const p=u<l?(u-c)/(l-c):(h-u)/(h-l),m=p*p*(3-2*p);n[0][u]+=s*m,n[1][u]+=r*m,n[2][u]+=a*m}}function vy(n,t,e,i){const o=y=>1-Math.exp(-pc*y/e),s=o(51),r=o(330),a=o(1290),c=o(6100),l=o(27);let h=0,f=0,u=0,p=0,m=0,v=0,d=0,g=0;for(let y=0;y<n.length;y++){const M=i()*2-1;p+=(M-p)*s,m+=(M-m)*r,v+=(M-v)*a,d+=(M-d)*c,g+=(i()*2-1-g)*l;const _=1+Math.min(.77,Math.max(-.72,8*g));h+=(m-p-h)*r,f+=(v-m-f)*a,u+=(d-v-u)*c,n[y]+=_*(.49*h*t[0][y]+.38*f*t[1][y]+.44*u*t[2][y])}}function xy(n,t,e){const i=Math.min(n.sampleRate,32e3),o=e==="catch"?.255+.071*t():e==="pull"?.324+.062*t():.452+.108*t(),s=n.createBuffer(1,Math.ceil(i*o),i),r=s.getChannelData(0),a=Array.from({length:3},()=>new Float32Array(r.length)),c=(...y)=>gy(a,i,...y),l=(...y)=>my(r,i,t,...y),h=.81+.42*t();if(e==="catch"){const y=.012+.019*t(),M=.74+.43*t();c(0,y,.099,.52,.48,.151),c(y,.035*M,.169,.72*h,.44*M,.095),c(.041,.073*M,.13,.34,.285,.056),l(.008,.114*h,.82,.192,71),l(y+.028*M,.141,1.27*h,.217,103),l(.109+t()*.043,.131,1.18*h,.154,68)}else if(e==="pull"){c(0,.115,o-.115,1.22,.47,.061);for(let y=0;y<5;y++){const M=.007+(.64*y+t()*.43)*o/4;c(M,.016+t()*.025,.082,.36+t()*.38,.194,.016),l(M+.006,.077,1.32*h,.102+t()*.072,26)}}else{c(0,.045,.214,.44,.54,.146),l(.013,.142,.83,.219,97);const y=.033+.07*t();c(y,.041,.151,.32,.23,.097),l(y,.165,1.28,.195,53);for(let M=0;M<12;M++){const _=(M+t())/12,S=.104+(o-.139)*_,w=(.38+.62*t())*(1-.61*_);c(S,.002,.014+.018*t(),.257*w,.192*w,.103*w),l(S,.028,.82+.54*t(),.149*w,10)}}vy(r,a,i,t);const f=1-Math.exp(-pc*(e==="pull"?83:125)/i);let u=0,p=1e-8,m=0,v=0;const d=1-Math.exp(-pc*(e==="pull"?2150:6350)/i);for(let y=0;y<r.length;y++){m+=(r[y]-m)*d,v+=(m-v)*d,u+=(v-u)*f;const M=Math.min(1,y/(.0016*i),(r.length-1-y)/(.016*i));r[y]=(v-u)*M*M*(3-2*M),p=Math.max(p,Math.abs(r[y]))}const g=.75/p;for(let y=0;y<r.length;y++)r[y]*=g;return s}function My(n,t=Math.random){const e=i=>Array.from({length:6},()=>xy(n,t,i));return{catch:e("catch"),pull:e("pull"),release:e("release")}}const pi=n=>Math.min(n.sampleRate,32e3),Do=n=>Math.sin(Math.PI*n)**2;function dn(n,t,e,i,o,s,r=[1],a=null){const c=Math.floor(e*t),l=Math.floor(i*t);let h=0;for(let f=0;f<l&&c+f<n.length;f++){const u=f/l,p=o(u);h+=Ci*p/t;let m=0;for(let v=0;v<r.length&&!((v+1)*p>t*.45);v++)m+=r[v]*Math.sin((v+1)*h);n[c+f]+=s(u)*m*(a?a(f/t):1)}}const Ei=(n,t)=>e=>n*Math.pow(t/n,e),Js=(n,t=1.5)=>e=>Math.min(1,e/n)*(1-e)**t;function yy(n,t){const e=t()<.3;return gn(n,e?.3:.42,(i,o)=>{if(e){for(const a of[0,.13])dn(i,o,.01+a,.05,Ei(1550,1250),Js(.08,1.2),[1,.5,.25]);return}const s=880+180*t(),r=45+20*t();dn(i,o,.01,.2,a=>s*(1+.12*Math.sin(Math.PI*a)-.05*a),Js(.05,.6),[1,.8,.6,.45,.3,.2],a=>.3+.7*Math.abs(Math.sin(Math.PI*r*a))**3),dn(i,o,.25,.1,Ei(s*1.05,s*.85),Js(.1,1.5),[1,.6,.3])},pi(n),!0)}function _y(n,t){const e=3+Math.floor(t()*4),i=.26+.06*t(),o=230+40*t(),s=a=>Math.exp(-(((a-1100)/380)**2))+.6*Math.exp(-(((a-2400)/520)**2))+.08,r=Array.from({length:18},(a,c)=>s((c+1)*o)/Math.sqrt(c+1));return gn(n,e*i+.25,(a,c)=>{for(let l=0;l<e;l++){const h=1-.55*l/e,f=.16+.05*t()-.015*l;dn(a,c,.01+l*i,f,u=>o*(1+.08*Math.min(1,u/.2)-.14*Math.max(0,u-.2))*(1-.03*l),u=>h*Math.min(1,u/.06)*(1-u)**.8,r,u=>1+.25*Math.sin(Ci*31*u))}},pi(n),!0)}function by(n,t){if(t()<.3){const o=12+Math.floor(t()*9),s=11+3*t();return gn(n,o/s+.1,(r,a)=>{for(let c=0;c<o;c++){const l=Math.floor((c/s+.004*t())*a),h=Math.sin(Math.PI*(c+.5)/o)**.7;ki(r,a,l,1700+500*t(),.006,h),ki(r,a,l,620+80*t(),.011,.6*h)}},pi(n),!0)}const e=.42+.2*t(),i=280+60*t();return gn(n,e+.05,(o,s)=>{const r=Math.floor(e*s);let a=0,c=0,l=0;for(let h=0;h<r;h++){const f=h/r;c+=(t()*2-1-c)*.002;const u=i*(1+.1*Math.sin(Math.PI*f)-.12*f)*(1+1.6*c);a+=Ci*u/s;let p=0;for(let v=1;v<=14&&v*u<s*.45;v++){const d=v*u;p+=Math.sin(v*a)*(Math.exp(-(((d-900)/420)**2))+.7*Math.exp(-(((d-2e3)/600)**2))+.1)/Math.sqrt(v)}l+=(t()*2-1-l)*.5;const m=Math.min(1,f/.07)*(1-f)**.7;o[h]=m*(p*(.65+.35*Math.sin(a/2))+.5*l*(.5+.5*Math.sin(a)))}},pi(n),!0)}function wy(n,t){return gn(n,2.4,(e,i)=>{let o=.02;const s=4+Math.floor(t()*3),r=3+Math.floor(t()*3);for(let a=0;a<s;a++,o+=.115){const c=6e3-1100*a/s;dn(e,i,o,.06,Ei(c,c*.78),Do,[1,.12])}for(let a=0;a<r;a++,o+=.075){const c=4300-500*a/r;dn(e,i,o,.05,Ei(c,c*.85),Do,[1,.1])}dn(e,i,o+.02,.2,Ei(5600,2500),a=>Math.min(1,a/.1)*(1-a)**.5,[1,.15]),dn(e,i,o+.24,.09,a=>2800+800*Math.sin(Math.PI*a),Do,[1,.1])},pi(n),!0)}function Sy(n,t){return gn(n,2.6,(e,i)=>{let o=.02;const s=14+Math.floor(t()*7);for(let c=0;c<s;c++){const l=.03+.04*t(),h=2500+3500*t();dn(e,i,o,l,Ei(h,h*(.7+.7*t())),f=>.35*Do(f),[1,.1]),o+=l+.01+.02*t()}const r=[2400,3e3,2700,3400,2900,3200],a=4+Math.floor(t()*3);for(let c=0;c<a;c++,o+=.16){const l=r[(c+Math.floor(t()*3))%r.length];dn(e,i,o,.12,h=>l*(1+.06*h)*(1+.03*Math.sin(Ci*3*h)),Do,[1,.08])}},pi(n),!0)}function Ey(n,t){return gn(n,2.4,(e,i)=>{let o=.02;const s=3+Math.floor(t()*3);for(let a=0;a<s;a++){const c=.2+.15*t(),l=1700+1e3*t(),h=1700+1e3*t();dn(e,i,o,c,f=>(l+(h-l)*f)*(1+.1*Math.sin(Math.PI*f))*(1+.015*Math.sin(Ci*6*f)),f=>Math.min(1,f/.15)*(1-f)**.6,[1,.15,.05]),o+=c+.04+.05*t()}const r=4+Math.floor(t()*5);for(let a=0;a<r;a++,o+=.045){const c=5e3+2500*t();dn(e,i,o,.03,Ei(c,c*.8),l=>.3*Do(l),[1])}},pi(n),!0)}function Ay(n,t){return gn(n,2.6,(e,i)=>{let o=.02;const s=[0,1,2].sort(()=>t()-.5).slice(0,2);for(const r of s){if(r===0)for(let a=0;a<4+Math.floor(t()*3);a++,o+=.11)ki(e,i,Math.floor(o*i),2200+200*t(),.004,.7),dn(e,i,o+.004,.03,Ei(1500,1200),Js(.1,2),[1,.3]);else if(r===1){const a=5+Math.floor(t()*4),c=1400+300*t();for(let l=0;l<a;l++,o+=.19)dn(e,i,o,.12,Ei(c,c*.93),h=>(.2+.8*l/a)*Do(h),[1,.05])}else{const a=3300+500*t(),c=a*.8;for(let l=0;l<10;l++,o+=.04)dn(e,i,o,.03,l%2?Ei(c,c*.9):Ei(a,a*.9),Do,[1,.1])}o+=.12}},pi(n),!0)}function Ty(n,t){const e=.5+.4*t(),i=2100+500*t(),o=45+20*t();return gn(n,e+.03,(s,r)=>{dn(s,r,.01,e,a=>i*(1-.1*a),a=>Math.min(1,a/.08)*(1-a)**.6,[.3,1,.8,.45],a=>.35+.65*(Math.sin(Ci*o*a)>0?1:.2))},pi(n),!0)}function Cy(n,t){if(t()<.35){const s=3+Math.floor(t()*2),r=600+120*t();return gn(n,s*.5,(a,c)=>{for(let l=0;l<s;l++)dn(a,c,.01+l*.5,.11,Ei(r,r*.92),Js(.15,1),[1,.35,.1],h=>.6+.4*Math.sin(Ci*38*h))},pi(n),!0)}const e=.7+.7*t(),i=20+15*t(),o=1100+500*t();return gn(n,e+.05,(s,r)=>{let a=.01;for(;a<e;){const c=a/e,l=Math.sin(Math.PI*c)**.7;dn(s,r,a,.01,()=>o,Js(.2,2),[1,.6,.4].map(h=>h*l)),ki(s,r,Math.floor(a*r),420,.004,.5*l),a+=1/(i*(1+.3*c))}},pi(n),!0)}function Ry(n,t){const e=4400+400*t(),i=.3+.15*t();return gn(n,4.3,(o,s)=>{for(let r=.05;r<4.2;r+=i*(.92+.16*t())){const a=3+(t()<.5?1:0);for(let c=0;c<a;c++)dn(o,s,r+c*.033,.018,()=>e,l=>Math.sin(Math.PI*l)**.5,[1,.05])}},pi(n))}function Py(n,t){const e=900+500*t();return gn(n,.9,(i,o)=>{const s=[1,2.756,5.404,8.933],r=[1,.6,.35,.2],a=[.32,.17,.085,.045];for(let l=0;l<4;l++)e*s[l]<o*.45&&ki(i,o,0,e*s[l],a[l]*(.8+.4*t()),r[l]);ki(i,o,0,3800+800*t(),9e-4,.5);let c=0;for(let l=0;l<.012*o;l++)c+=(t()*2-1-c)*.2,i[l]+=.6*c*(1-l/(.012*o))},pi(n),!0)}function Ly(n,t){return gn(n,3.3,(e,i)=>{for(let o=.01;o<3.2;o+=.07+.14*t()){const s=Math.floor(o*i),r=Math.floor((.025+.045*t())*i),a=.4+.6*t();let c=0;for(let l=0;l<r&&s+l<e.length;l++)c+=(t()*2-1-c)*.28,e[s+l]+=a*c*(1-l/r)**2;ki(e,i,s,140+80*t(),.02,.5*a)}},Math.min(n.sampleRate,24e3))}function Dy(n,t){return gn(n,4.2,(e,i)=>{for(let o=0;o<7e3;o++){const s=Math.floor(t()*e.length),r=Math.ceil(i*(.002+.006*t())),a=.1+t()**3;let c=0,l=0;for(let h=0;h<r;h++)c+=(t()*2-1-c)*.9,l+=(c-l)*.25,e[(s+h)%e.length]+=a*(c-l)*(1-h/r)**2}},Math.min(n.sampleRate,24e3))}const zy=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],Qo={x:-662,z:-322,r:13},wi=(n,t,e)=>un(t-.4,t+.4,n)*(1-un(e-.4,e+.4,n)),Wr=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),Iy=[{id:"gallinule",make:yy,habitat:"reeds",every:16,level:.07,act:n=>(.7+.3*wi(n.m,2.5,7))*(.8-.2*n.night)},{id:"colvert",make:_y,habitat:"water",every:22,level:.06,act:n=>1-.6*n.night},{id:"heron",make:by,habitat:"island",every:26,level:.06,ref:20,act:n=>(.45+.55*wi(n.m,1.5,6))*(.3+.6*(n.dawn+n.dusk)+.3*n.night)},{id:"pinson",make:wy,habitat:"trees",every:9,level:.055,perch:!0,act:n=>wi(n.m,1.6,6.5)*n.day*(.6+.6*n.dawn)},{id:"fauvette",make:Sy,habitat:"trees",every:11,level:.055,perch:!0,act:n=>wi(n.m,3.2,7)*n.day*(.6+.6*n.dawn)},{id:"merle",make:Ey,habitat:"trees",every:13,level:.055,perch:!0,act:n=>wi(n.m,2,6.8)*(.25*n.day+.9*(n.dawn+n.dusk))},{id:"rossignol",make:Ay,habitat:"shrubs",every:6,level:.05,perch:!0,act:n=>wi(n.m,3.5,5.8)*(.25*n.day+n.night)},{id:"martinet",make:Ty,habitat:"sky",every:7,level:.03,group:[3,6],act:n=>wi(n.m,4,7.2)*(Wr(n.h,20.3,1.5)+.35*Wr(n.h,8,1.5))*(1-n.night)},{id:"grenouille",make:Cy,habitat:"reeds",every:4,level:.03,act:n=>wi(n.m,2.2,7)*(n.night+.5*n.dusk+.15*n.day*wi(n.m,4.5,7))}];function Uy(n){const t=n.meta.lake,e=t.islands||[],i=[t.outline,...e],o=[];for(const p of i)for(let m=0;m<p.length;m++){const[v,d]=p[m],[g,y]=p[(m+1)%p.length],M=Math.max(1,Math.round(Math.hypot(g-v,y-d)/4));for(let _=0;_<M;_++)o.push(v+(g-v)*_/M,d+(y-d)*_/M)}const s=(p,m,v)=>{let d=!1;for(let g=0,y=v.length-1;g<v.length;y=g++){const[M,_]=v[g],[S,w]=v[y];_>m!=w>m&&p<(S-M)*(m-_)/(w-_)+M&&(d=!d)}return d},r=e[0]?e[0].reduce((p,[m,v])=>[p[0]+m/e[0].length,p[1]+v/e[0].length],[0,0]):null,a=(p,m)=>{let v=0;for(const d of zy)v+=d.w*Math.exp(-((p-d.x)**2+(m-d.z)**2)/(2*d.r*d.r));return v},c=25,l=new Map;let h=!1;function f(p){for(const[m,v,d,,g]of p){const y=Math.floor(m/c)+","+Math.floor(v/c);l.has(y)||l.set(y,[]),l.get(y).push([m,v,d,g===1])}h=!0}function u(p,m,v,d){const g=Math.floor((p-v)/c),y=Math.floor((p+v)/c),M=Math.floor((m-v)/c),_=Math.floor((m+v)/c);for(let S=g;S<=y;S++)for(let w=M;w<=_;w++){const A=l.get(S+","+w);if(A)for(const E of A){const x=Math.hypot(E[0]-p,E[1]-m);x<v&&d(E,x)}}}return{island:r,addTrees:f,get treesReady(){return h},onWater:(p,m)=>s(p,m,t.outline)&&!e.some(v=>s(p,m,v)),reeds:a,shore(p,m){let v=1/0,d=0,g=0;for(let y=0;y<o.length;y+=2){const M=(o[y]-p)**2+(o[y+1]-m)**2;M<v&&(v=M,d=o[y],g=o[y+1])}return{d:Math.sqrt(v),x:d,z:g}},pickShore(p,m,v,d,g=()=>1){let y=0,M=null,_=null;for(let S=0;S<o.length;S+=2){const w=Math.hypot(o[S]-p,o[S+1]-m);if(w>v)continue;const A=g(o[S],o[S+1])/(1+w/40);A<=0||(y+=A,d()*y<A&&(M=o[S],_=o[S+1]))}return M===null?null:[M,_]},canopy(p,m){let v=0,d=0;return u(p,m,60,(g,y)=>{const M=Math.min(1,g[2]/15)/(1+(y/14)**2);v+=M,g[3]&&(d+=M)}),{all:Math.min(1.5,v/3),poplar:Math.min(1.5,d/2)}},pickTree(p,m,v,d){let g=0,y=null;return u(p,m,v,(M,_)=>{const S=1/(1+_/30);g+=S,d()*g<S&&(y=M)}),y}}}function Fy(n,t={}){const e=t.solo?new Set(t.solo):null,i=fs(496239),o=Uy(n);let s,r,a,c=!1,l=!0,h=-1,f,u=0,p=0,m=0,v=0,d=0,g=-1,y=0;const M={},_={},S=Iy.map(U=>({...U,next:0,pos:null,until:0})),w={shore:{d:1e3,x:0,z:0},onWater:!1,reeds:0,canopy:{all:0,poplar:0}},A={};t.trees?o.addTrees(t.trees):n.url&&fetch(n.url("trees.json")).then(U=>U.json()).then(o.addTrees).catch(()=>{});function E(U,O,W=.13){U.setTargetAtTime(O,s.currentTime,W)}function x(){r=s.createGain(),a=s.createGain(),a.gain.value=0;const U=s.createWaveShaper(),O=new Float32Array(4097);for(let B=0;B<O.length;B++){const K=(B-2048)/2048,et=Math.abs(K)-.26;O[B]=et<=0?K:Math.sign(K)*(.26+.147*Math.tanh(et/.147))}U.curve=O;const W=s.createGain();W.gain.value=2.2,r.connect(a),a.connect(W).connect(U).connect(s.destination);for(const B of[-1,1]){const K=s.createDelay(.5),et=s.createBiquadFilter(),N=s.createGain(),$=s.createStereoPanner();K.delayTime.value=B<0?.19:.31,et.type="lowpass",et.frequency.value=B<0?2050:1510,et.Q.value=-3,N.gain.value=B<0?.05:.035,$.pan.value=.66*B,r.connect(K).connect(et).connect(N).connect($).connect(a)}}function b(U,O,W){return{group:U,buffer:O,cutoff:W,rate:.88+.22*i(),startOffset:i()*O.duration,phase:i()*6.283,silent:!0}}function T(U){const O=s.createBufferSource(),W=s.createGain(),B=s.createStereoPanner(),K=s.createBiquadFilter();K.type="lowpass",K.Q.value=-2.8,K.frequency.value=U.cutoff,O.buffer=U.buffer,O.loop=!0,O.playbackRate.value=U.rate,W.gain.value=0,O.connect(K).connect(W).connect(B).connect(r),O.onended=()=>{O.disconnect(),K.disconnect(),W.disconnect(),B.disconnect()},O.start(0,U.startOffset),Object.assign(U,{source:O,gain:W,filter:K,pan:B})}function C(U,O,W,B=U.cutoff,K=U.rate,et=.11){e&&!e.has(U.group)&&(O=0),Number.isFinite(O)||(O=0),A[U.group]=Math.max(A[U.group]||0,O);const N=O<1e-5;if(N&&U.silent){U.source&&s.currentTime>U.rest&&(U.source.stop(),U.source=U.gain=U.pan=U.filter=null);return}if(U.source||T(U),E(U.gain.gain,N?0:O,et),N)U.rest=s.currentTime+Math.max(1.5,9*et);else{E(U.pan.pan,jn(W,-.96,.96),Math.min(.075,et)),E(U.filter.frequency,jn(B,120,s.sampleRate*.48),et);const $=s.currentTime;K*=1+.027*eo(.67*$,31*U.phase)+.014*eo(1.79*$,91*U.phase),E(U.source.playbackRate,K,U.silent?.009:et)}U.silent=N}let z=null;function D(U,O,W){const B=z.position,K=z.matrixWorld.elements,et=U-B.x,N=O-B.y,$=W-B.z,st=Math.hypot(et,N,$),it=(et*K[0]+N*K[1]+$*K[2])/(st+.35),ot=Math.max(0,(et*K[8]+N*K[9]+$*K[10])/(st+1));return{distance:st,pan:it,rear:ot}}function L(U,O,W,B,K,et,N={}){if(e&&!e.has(U))return;const{distance:$,pan:st,rear:it}=D(W,B,K),ot=et/Math.hypot(1,$/(N.ref??12));if(!(ot>3e-4))return;const at=s.createBufferSource(),gt=s.createGain(),bt=s.createStereoPanner(),Lt=s.createBiquadFilter();at.buffer=O,at.playbackRate.value=(N.rate??1)*(N.exact?1:.94+.12*i()),Lt.type="lowpass",Lt.frequency.value=jn(2e4*(1-.35*it)/(1+$/120),900,s.sampleRate*.48),gt.gain.value=ot;const Rt=s.currentTime+Math.min(.6,$/343)+(N.delay||0);bt.pan.value=jn(st*.9,-.96,.96),N.panTo!==void 0&&bt.pan.linearRampToValueAtTime(jn(N.panTo,-.96,.96),Rt+O.duration),at.connect(Lt).connect(gt).connect(bt).connect(r),at.onended=()=>{at.disconnect(),Lt.disconnect(),gt.disconnect(),bt.disconnect()},at.start(Rt),A[U]=Math.max(A[U]||0,ot)}const P=U=>U[Math.floor(i()*U.length)];function R(){const U=window.AudioContext||window.webkitAudioContext;if(!t.context&&!U)return!1;s=t.context||new U,x();const O=Lr(s,i,108,1140),W=Lr(s,i,900,3300,.75),B=fy(s,i),K=Lr(s,i,270,750),et=Lr(s,i,900,3800),N=Lr(s,i,30,260),$=hy(s,i),st=Dy(s,i);for(const at of["drops","lap","splash"])M[at]=Array.from({length:4},()=>uy(s,i,at));const it=My(s,i);M.paddle=it,M.slap=[...it.catch,...it.pull],M.halyard=Array.from({length:5},()=>Py(s,i));for(const at of[-1,1])_["rive"+at]=b("rive",O,1400),_["feuilles"+at]=b("feuilles",K,2e3),_["peupliers"+at]=b("peupliers",et,4200),_["roseaux"+at]=b("roseaux",st,6500),_["pluie"+at]=b("pluie",$,8800),_["etrave"+at]=b("etrave",W,4e3),_["grillons"+at]=b("grillons",Ry(s,i),9e3);_.vent=b("vent",N,700),_.bulles=b("bulles",B,4100),_.voile=b("voile",Ly(s,i),2600),_.engine=b("moteur",dy(s,fs(214372)),930),_.propeller=b("hélice",O,1200);const ot=s.currentTime;for(const at of S)at.next=ot+1+6*i();return!0}function I(U){M[U.id]||(M[U.id]=[]);const O=M[U.id];return O.length<(t.low?2:4)&&O.push(U.make(s,i)),P(O)}function F(U,O){if(U.habitat==="island"&&o.island&&i()<.75)return[o.island[0]+(i()-.5)*30,6+8*i(),o.island[1]+(i()-.5)*30];if(U.habitat==="reeds"||U.habitat==="island"){const et=o.pickShore(O.x,O.z,260,i,(N,$)=>.05+o.reeds(N,$));return et&&[et[0]+(i()-.5)*6,.5,et[1]+(i()-.5)*6]}if(U.habitat==="water"){const et=o.pickShore(O.x,O.z,260,i);return et&&[et[0]+(i()-.5)*14,.2,et[1]+(i()-.5)*14]}if(U.habitat==="trees"){const et=o.pickTree(O.x,O.z,140,i);return et&&[et[0],et[2]*(.6+.3*i()),et[1]]}if(U.habitat==="shrubs"){const et=o.pickShore(O.x,O.z,200,i,(N,$)=>.3+o.reeds(N,$));return et&&[et[0]+(i()-.5)*20,1.5,et[1]+(i()-.5)*20]}const B=i()*6.283,K=20+60*i();return[O.x+Math.cos(B)*K,O.y+15+30*i(),O.z+Math.sin(B)*K]}function V(U,O,W){for(const B of S){if(U<B.next)continue;const K=jn(B.act(O),0,1.5)*O.quiet;if(K<.03){B.next=U+4+4*i();continue}B.next=U+B.every*(.35+1.3*i())/Math.max(.25,K),(!B.perch||!B.pos||U>B.until)&&(B.pos=F(B,W),B.until=U+30+60*i());const et=B.pos;if(et)if(B.group){const N=B.group[0]+Math.floor(i()*(B.group[1]-B.group[0]+1)),$=i()<.5?-1:1;for(let st=0;st<N;st++)L(B.id,I(B),et[0]+(i()-.5)*20,et[1],et[2]+(i()-.5)*20,B.level*(.5+.5*i()),{delay:st*(.12+.25*i()),panTo:$*(.4+.5*i())})}else L(B.id,I(B),et[0],et[1],et[2],B.level*(.6+.4*i()),{ref:B.ref}),(B.id==="colvert"||B.id==="gallinule"||B.id==="grenouille")&&i()<.35&&L(B.id,I(B),et[0]+15*(i()-.5),et[1],et[2]+15*(i()-.5),B.level*.5,{delay:.4+i()})}}function j(U){const O=U?.type==="moteur",W=U?.id==="kayak";if(O||(C(_.engine,0,0),C(_.propeller,0,0)),W||(y=0),!O&&!W)return;const B=U.heading*Math.PI/180,K=Math.sin(B),et=-Math.cos(B);if(O){const N=U.id==="zodiac",$=D(U.x-K*U.length*.48,U.y+.24,U.z-et*U.length*.48),st=Math.abs(U.throttle),it=jn(Math.abs(U.u)/(N?12.4:5.39),0,1),ot=st*.58+it*.42,at=(N?886:1080)+(N?4610:3710)*ot,gt=1/Math.hypot(1,$.distance/11),bt=(N?.049:.044)+st*.047+it*.021;C(_.engine,bt*gt,$.pan,430+1470*ot,at/1920,.129),C(_.propeller,(.004+st*.043)*gt,$.pan,617+1094*ot,1+.32*it,.08)}if(W){const N=U.bladeWet>.07?U.bladeSide:0;if(N!==y){const $=(st,it,ot,at=0)=>L("pagaie",P(M.paddle[st]),U.x+K*U.bladeX-et*it,U.y,U.z+et*U.bladeX+K*it,ot*(.49+.51*U.stroke),{ref:9,delay:at});y&&$("release",y,.086),N&&($("catch",U.bladeZ,.124),$("pull",U.bladeZ,.113,.057)),y=N}}}function Q(U,O,W,B,K,et){const N=Math.abs(O.u||0),$=(O.heading||0)*Math.PI/180,st=Math.sin($),it=-Math.cos($),ot=D(O.x+st*2.2,(O.y||0)+.2,O.z+it*2.2),at=un(.2,3.2,N),gt=O.heel||0;for(const G of[-1,1]){const k=1+.6*G*Math.sign(gt)*un(.05,.35,Math.abs(gt));C(_["etrave"+G],.024*at*(.7+4*B)*k,ot.pan+.45*G,1200+1100*N,.85+.08*N)}C(_.bulles,.012*un(.3,2.5,N),ot.pan*.5,3e3+600*N);const bt=jn(O.luff||0,0,1),Lt=O.aws??W,Rt=D(O.x,(O.y||0)+3,O.z);if(C(_.voile,.03*bt*un(1,6,Lt)*et,Rt.pan,1400+260*Lt,.8+.06*Lt,.06),U>=d&&B>.01){const G=i()<.5?-1:1,k=O.x-st*(.5-i())*3+it*G*.9,lt=O.z-it*(.5-i())*3-st*G*.9;L("clapot",P(M.slap),k,O.y||0,lt,(.04+.12*i())*un(.01,.15,B)*(.6+.4*at),{ref:3,rate:.8+.3*i()}),d=U+K*(.4+.9*i())/(1+.4*N)}}function rt(U,O,W,B,K,et){if(!c||!O)return;z=O;const N=s.currentTime;if(N-h<.027)return;h=N;const $=O.position;j(et);const st=K?.U??3,it=K?.sea?.Hs??.05,ot=K?.sea?.Tp??1.2,at=K?.gustiness??.6,gt=ls[B?.sky]||{},bt=jn(gt.storm??0,0,1),Lt=un(.6,.85,bt);N-g>.25&&(g=N,w.shore=o.shore($.x,$.z),w.onWater=o.onWater($.x,$.z),w.reeds=Math.min(1.2,o.reeds($.x,$.z)+.15*un(30,5,w.shore.d)*o.reeds(w.shore.x,w.shore.z)),w.canopy=o.canopy($.x,$.z));const Rt=(B?.month??5)+((B?.day??15)-1)/31,G=B?.hours??12,k=jn(B?.night??0,0,1),lt={m:Rt,h:G,night:k,day:1-k,dawn:Wr(G,6,1.6)*(1-.5*k),dusk:Wr(G,20.5,1.4),quiet:(1-.85*Lt)*(1-.6*un(8,14,st))},H=Math.max(.3,1+at*(.45*eo(N*.23,7.1)+.25*eo(N*.71,13.3)));if(N>=u){u=N+.064;const J=wi(Rt,3.2,10.6),Z=wi(Rt,9.3,11),ct=Math.max(0,$.y),ht=jn(.25+9*it,.25,2),Mt=D(w.shore.x,0,w.shore.z),mt=w.onWater?Math.max(w.shore.d,2):w.shore.d,ft=1/Math.hypot(1,mt/9)/Math.hypot(1,ct/6);for(const Dt of[-1,1]){const zt=.93+.17*eo(N*.61,Dt*19)+.075*eo(N*2.23,Dt*55);C(_["rive"+Dt],.016*ht*ft*zt,Mt.pan*.7+.3*Dt,(700+700*ht)*(1-.4*Mt.rear),.9)}const pt=(w.onWater?1:.55)*(1+ct/30);C(_.vent,.012*un(1.5,12,st)**1.3*H*pt,.3*eo(N*.1,3),300+40*st,1);for(const Dt of[-1,1]){const zt=(.74+.32*Math.sin(N*.42+Dt)+.16*Math.sin(N*1.25+Dt*3))*(1+bt*1.68),It=(.12+.88*un(.5,9,st))*H;C(_["feuilles"+Dt],.02*w.canopy.all*(.15+.85*J)*(1-.4*Z)*It*zt,.7*Dt,2e3+1400*Z,1,.155);const Yt=.65+.35*eo(N*7.3,Dt*41);C(_["peupliers"+Dt],.014*w.canopy.poplar*J*un(.3,4,st)*H*Yt,.8*Dt,4200,1,.05);const nt=.7+.3*eo(N*4.1,Dt*23);C(_["roseaux"+Dt],.016*w.reeds*(.08+.92*un(.5,9,st))*H*nt,.75*Dt,5200+1500*(1-J),1,.07);const Ot=wi(Rt,4.5,8.5)*(.25*(1-k)+.9*Math.max(k,Wr(G,21.5,1.5)))*(1-Lt)*(1-.7*un(6,12,st));C(_["grillons"+Dt],.004*Ot*(w.onWater?un(80,10,w.shore.d):1),.8*Dt,9e3,1,.4),C(_["pluie"+Dt],.02*Lt*H,Dt*.76)}if(et)Q(N,et,st,it,ot,H);else for(const Dt of["etrave-1","etrave1","bulles","voile"])C(_[Dt],0,0);V(N,lt,$)}if(N>=p){const J=Math.abs($.y),Z=jn(.25+9*it,.25,2),ct=(.021+.035*jn(st/4,0,2.5)+.014*bt)/Math.hypot(1,J/4),ht=i()*6.283,Mt=3+8*i(),mt=w.shore.x+Math.cos(ht)*Mt,ft=w.shore.z+Math.sin(ht)*Mt,pt=Z>1.2&&i()<.3?"splash":i()<.3?"drops":"lap";L("clapotis",P(M[pt]),mt,0,ft,1.3*ct*Math.min(1,Z),{ref:6,rate:.72+.28*i()}),p=N+(.31+.77*i())/(.6+.5*Z)}if(Lt>.05&&N>=m&&(L("pluie",P(M.drops),$.x+(i()-.5)*8,0,$.z+(i()-.5)*8,Lt*(.014+.043*i()),{ref:3}),m=N+(.056+i()*.43)/Lt),N>=v){const J=Math.hypot($.x-Qo.x,$.z-Qo.z),Z=4.5*un(1.2,8,st)*H;if(J<300&&Z>.05){const ct=i()*6.283,ht=Qo.r*Math.sqrt(i());L("drisses",P(M.halyard),Qo.x+Math.cos(ct)*ht,4+3*i(),Qo.z+Math.sin(ct)*ht,.05*(.3+.7*i()),{ref:10,rate:.97+.06*i()}),i()<.35&&L("drisses",P(M.halyard),Qo.x,5,Qo.z,.02,{ref:10,delay:.12+.1*i()}),v=N-Math.log(1-i()*.98)/Z}else v=N+.5}}function dt(U){return l=!!U,U&&!s&&!R()||(c=!!U,!s)?!1:(clearTimeout(f),U?(s.resume&&s.resume().catch(()=>{}),h=-1,u=0):t.context||(f=setTimeout(()=>{!c&&s.state==="running"&&s.suspend().catch(()=>{})},600)),E(a.gain,U?.86:0,U?.9:.055),q.onchange&&q.onchange(c),c)}function xt(){return s?c&&s.state!=="running"&&s.resume().catch(()=>{}):dt(l),c}typeof document<"u"&&!t.context&&document.addEventListener("visibilitychange",()=>{!s||!c||(document.hidden?s.suspend().catch(()=>{}):s.resume().catch(()=>{}))});const q={start:xt,update:rt,setEnabled:dt,onchange:null,toggle(){return dt(!c)},get enabled(){return c},get context(){return s},debug:{levels:A,geo:w,places:o,calls:S}};return q}const yn=new URLSearchParams(location.search),Mn=yn.has("low")||!yn.has("high")&&matchMedia("(max-width: 700px), (pointer: coarse)").matches,re=n=>document.getElementById(n),no=(n,t)=>{re("progress").style.width=`${Math.round(n*100)}%`,re("status").textContent=t};async function Ny(){const n=re("scene"),t=new Cx({canvas:n,antialias:!Mn,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});function e(){const q=Mn?17e5:39e5;t.setPixelRatio(Math.min(devicePixelRatio,Mn?1.5:2,Math.sqrt(q/(innerWidth*innerHeight)))),t.setSize(innerWidth,innerHeight,!1)}e(),t.info.autoReset=!1,t.toneMapping=cd,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=rd;const i=new Zp,o=new $n(55,innerWidth/innerHeight,.3,6e4);no(.05,"Chargement des données IGN");const s=await Yx(no),r=new k1,a=r.manager,c=Math.min(8,t.capabilities.getMaxAnisotropy());no(.3,"Le relief et les rives");const l=i3(s,{low:Mn,loader:r,anisotropy:c});i.add(l.group),no(.4,"Couleurs de l'orthophoto");const[h,f]=await Promise.all([gf(s.url("lake_ortho_small.jpg"),s.levels.lake),gf(s.url("near_ortho_small.jpg"),s.levels.near)]),u=s.levels.lake,p=(q,U,O)=>(q>u.x0&&q<u.x1&&U>u.z0&&U<u.z1?h:f)(q,U,O);no(.45,"Les maisons de Vaivre-et-Montoille");const m=P5(s,{low:Mn});i.add(await o3(s,f,{skip:m.skip})),i.add(m.group),no(.52,"Les arbres, à leur hauteur mesurée par le LiDAR");const v=await v3(s,{low:Mn,orthoColor:p});i.add(v.group),no(.6,"Le ciel de Haute-Saône");const d=ly(i,t,Mn);no(.7,"L'eau du lac");const g=Y5(s,t,{low:Mn,sun:d.sun}),y=L5(Mn);i.add(g.mesh,y.drops);const M=K3(s,g);i.add(M.group);const _=eM(s,{low:Mn,shoreAt:l.shoreAt,orthoColor:p,covers:[m.group]});i.add(_.mesh);const S=X3(s,g),w=oM(s,g,{low:Mn});i.add(w.group),re("crew").checked=S.showCrew=yn.has("barreur"),re("crew").onchange=()=>{S.showCrew=re("crew").checked,re("crew").blur()};const A=DM(s,g,{low:Mn,shoreAt:l.shoreAt,orthoColor:p});i.add(A.group);const E=await t5(s,g,{low:Mn,shoreAt:l.shoreAt});i.add(E.group);const x=await s5(s,{low:Mn,shoreAt:l.shoreAt,orthoColor:p});i.add(x.group);const b=await kM(s,{low:Mn});i.add(b.group),i.add(S.group);const T=q=>q.isMesh&&(q.material?.isMeshStandardMaterial||q.material?.isMeshLambertMaterial||q.material?.isMeshPhongMaterial);for(const q of[m.group,i.getObjectByName("batiments"),A.group,S.group])q?.traverse(U=>{T(U)&&U.name!=="ombre-contact"&&(U.castShadow=!0,U.receiveShadow=!0)});l.group.traverse(q=>{q.isMesh&&q.name!=="terrain-far"&&(q.receiveShadow=!0)}),await new Promise(q=>{if(!a.isLoading)return q();a.onLoad=q,setTimeout(q,2e4)}),no(.9,"Premiers reflets");const C=j3(s),z=Y3(o,n,s,g,S),D=Fy(s,{low:Mn});addEventListener("pointerdown",()=>D.start()),addEventListener("keydown",q=>{q.key.toLowerCase()==="m"&&!q.repeat?D.toggle():D.start()});const L=C.find(q=>q.id===yn.get("view"))||C[0],P={value:1};ky({views:C,controls:z,weather:d,water:g,first:L,renderer:t,baseExposure:P,audio:D}),z.go(L),re("view").value=L.id;const R=dM({views:C,controls:z,boat:S,weather:d,canvas:n,camera:o}),I=gM({controls:z,boat:S,instruments:R}),F=lM({data:s,boat:S,controls:z,instruments:R,water:g,camera:o,weather:d,params:yn});i.add(F.group);const V=Ix(i,Mn),j=qx(t,o,Mn||yn.has("direct")),Q=new Ku;let rt=0,dt=0;function xt(){t.info.reset();const q=Math.min(F.paused?0:.1,Q.getDelta());rt+=q,I.update(q),w.update(q,o),z.update(q),d.update(q,rt,o),V(d.env),g.update(q,rt,d.env,o,S),y.update(q,S.current?S.state:null,d.env,o,n.height),M.update(q,rt,d.state.night||0,d.env.mist),v.update(d.env,d.state,o),A.update(q,rt,d.env,d.state,o),E.update(q,rt,d.env,d.state,o),x.update(d.env,d.state,o),b.update(d.state.night||0),m.update(d.env,d.state,rt,q),g.mesh.material.uniforms.dusk.value=d.state.night||0,g.mesh.material.uniforms.glintScale.value=(1-.997*(d.state.night||0))*(d.state.sunGlint??1),t.toneMappingExposure=P.value*(1+2*(d.state.night||0)),_.update(o,-o.rotation.y,rt,d.env,g,d.state),D.update(q,o,d.env,d.state,g.state,z.state.mode==="bateau"?S.state:null),o.updateMatrixWorld(),F.update(q,rt),(dt+=q)>.075&&(dt=0,R.refresh()),j.render(i)}t.setAnimationLoop(xt),addEventListener("resize",()=>{o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),e();const q=new Nt;t.getDrawingBufferSize(q),g.resize(q.x,q.y),j.resize(q.x,q.y)}),re("loading").classList.add("done"),re("panel").hidden=!1,matchMedia("(pointer: coarse)").matches&&(re("pad").hidden=!1),window.lac={voisins:w,simple:I,chart:F,instruments:R,scene:i,camera:o,renderer:t,data:s,weather:d,water:g,controls:z,boat:S,audio:D,ready:!0}}function ky({views:n,controls:t,weather:e,water:i,first:o,renderer:s,baseExposure:r,audio:a}){const c=re("view");for(const[m,v]of[["Navigation",d=>["depart","passerelle"].includes(d.id)||d.mode==="bateau"],["Autour du lac",d=>!["depart","passerelle"].includes(d.id)&&d.mode!=="bateau"]]){const d=document.createElement("optgroup");d.label=m;for(const g of n.filter(v))d.append(new Option(g.label,g.id));c.append(d)}const l=m=>{r.value=m.ambiance?.exposure??1};c.onchange=()=>{const m=n.find(v=>v.id===c.value);t.go(m),l(m),c.blur(),m.ambiance&&(f(m.ambiance),p())},l(o);for(const[m,v]of Object.entries(ls))re("sky").add(new Option(v.label,m));for(const[m,v]of cy)re("windFrom").add(new Option(m,v));re("windFrom").value="225";const h=re("secchi").value;function f(m){for(const[v,d]of Object.entries({date:"date",hour:"h",sky:"sky",wind:"wind",windFrom:"from"}))m[d]!=null&&(re(v).value=m[d]);re("secchi").value=m.secchi??h}f(o.ambiance||{}),yn.get("date")&&(re("date").value=yn.get("date")),yn.get("h")&&(re("hour").value=yn.get("h")),yn.get("sky")in ls&&(re("sky").value=yn.get("sky")),yn.get("wind")&&(re("wind").value=yn.get("wind")),yn.get("from")&&(re("windFrom").value=yn.get("from")),yn.get("secchi")&&(re("secchi").value=yn.get("secchi"));const u=m=>`${Math.floor(m)} h ${String(Math.round(m%1*60)%60).padStart(2,"0")}`;function p(){const[m,v,d]=re("date").value.split("-").map(Number),{sunrise:g,sunset:y}=zM(m,v-1,d),M=re("hour");M.min=0,M.max=23.99;const _=Math.min(+M.max,Math.max(+M.min,+M.value));re("hourText").textContent=u(_),e.set({year:m,month:v-1,day:d,hours:_,sky:re("sky").value});const S=e.state.solar;re("sunText").textContent=`Soleil : ${S.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${S.azimuth.toFixed(0)}°. Lever ${u(g)}, coucher ${u(y)}.`;const w=+re("wind").value,A=ay[w];i.setWind(A,+re("windFrom").value),e.state.windSpeed=A,e.state.windFrom=+re("windFrom").value,i.state.gustiness=w>=2?.65:.3,re("windText").textContent=`force ${w} (${Math.round(A*3.6)} km/h), vagues ~${Math.round(i.state.sea.Hs*100)} cm`;const E=+re("secchi").value;i.setSecchi(E),re("secchiText").textContent=`${E.toFixed(2).replace(".",",")} m`}for(const m of["date","hour","sky","wind","windFrom","secchi"])re(m).addEventListener("input",p);p(),re("fold").onclick=()=>{const m=re("panel").classList.toggle("folded");re("fold").setAttribute("aria-expanded",String(!m)),re("fold").blur()},Oy(p,a)}const Dr=[{nom:"Printemps",mois:[3,4,5],date:"-04-25"},{nom:"Été",mois:[6,7,8],date:"-06-20"},{nom:"Automne",mois:[9,10,11],date:"-10-18"},{nom:"Hiver",mois:[12,1,2],date:"-01-20"}],wl=[{nom:"Matin",h:8},{nom:"Midi",h:13},{nom:"Soir",h:19.5},{nom:"Nuit",h:23}];function Oy(n,t){re("haut").hidden=!1;let e;const i=a=>{const c=re("toast");c.textContent=a,c.classList.add("vu"),clearTimeout(e),e=setTimeout(()=>c.classList.remove("vu"),1600)},o=()=>{const a=+re("date").value.split("-")[1],c=+re("hour").value;re("bSaison").dataset.nom=(Dr.find(l=>l.mois.includes(a))||Dr[0]).nom,re("bMeteo").dataset.nom=ls[re("sky").value]?.label||"Météo",re("bHeure").dataset.nom=[...wl].reverse().find(l=>c>=l.h-.3)?.nom||(c<6?"Nuit":"Matin")};for(const a of["date","hour","sky","view"])re(a).addEventListener(a==="view"?"change":"input",()=>setTimeout(o));o();const s=(a,c)=>{re(a).value=c,n(),o()};re("bSaison").onclick=()=>{const[a,c]=re("date").value.split("-").map(Number),l=Dr.findIndex(f=>f.mois.includes(c)),h=Dr[(l+1)%Dr.length];s("date",a+h.date),i(h.nom)},re("bMeteo").onclick=()=>{const a=Object.keys(ls),c=a[(a.indexOf(re("sky").value)+1)%a.length];s("sky",c),i(ls[c].label)},re("bHeure").onclick=()=>{const a=+re("hour").value,c=wl.find(l=>l.h>a+.25)||wl[0];s("hour",c.h),i(c.nom)};const r=a=>{re("bSon").classList.toggle("coupe",!a),re("sound")&&(re("sound").checked=a)};if(t){re("bSon").onclick=c=>{c.stopPropagation(),t.start?.(),r(t.toggle()),i(t.enabled?"Sons du lac":"Silence")};const a=t.onchange;t.onchange=c=>{a?.(c),r(c)}}else re("bSon").hidden=!0}Ny().catch(n=>{console.error(n),re("status").textContent=`Erreur : ${n.message}`});
