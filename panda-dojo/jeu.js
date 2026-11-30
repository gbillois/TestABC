(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ic="171",$g={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pm=0,Tu=1,Im=2,Zg=3,jg=0,qu=1,Yu=2,gi=3,Ai=0,en=1,Ut=2,xi=0,gs=1,_s=2,Eu=3,Cu=4,Lm=5,fs=100,Dm=101,Um=102,Fm=103,Nm=104,Om=200,km=201,Bm=202,zm=203,Ol=204,kl=205,Vm=206,Hm=207,Gm=208,Wm=209,Xm=210,qm=211,Ym=212,$m=213,Km=214,Bl=0,zl=1,Vl=2,cr=3,Hl=4,Gl=5,Wl=6,Xl=7,va=0,Zm=1,jm=2,_i=0,$u=1,Ku=2,Zu=3,Lc=4,Jm=5,Dc=6,ju=7,Ru="attached",Qm="detached",Uc=300,$i=301,ys=302,ta=303,na=304,co=306,jt=1e3,Jt=1001,to=1002,Vt=1003,Fc=1004,Jg=1004,Js=1005,Qg=1005,tt=1006,Jr=1007,ev=1007,ln=1008,tv=1008,$n=1009,Ju=1010,Qu=1011,no=1012,Nc=1013,Ki=1014,cn=1015,Pn=1016,Oc=1017,kc=1018,hr=1020,ed=35902,td=1021,nd=1022,Qt=1023,id=1024,sd=1025,sr=1026,ur=1027,xa=1028,_a=1029,rd=1030,Bc=1031,nv=1032,zc=1033,Xo=33776,qo=33777,Yo=33778,$o=33779,ql=35840,Yl=35841,$l=35842,Kl=35843,Zl=36196,jl=37492,Jl=37496,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,Ko=36492,fc=36494,pc=36495,od=36283,mc=36284,gc=36285,vc=36286,e0=2200,t0=2201,n0=2202,io=2300,so=2301,Il=2302,Qs=2400,er=2401,ia=2402,Vc=2500,ad=2501,i0=0,ld=1,xc=2,s0=3200,cd=3201,iv=3202,sv=3203,ws=0,r0=1,Vi="",Tt="srgb",dn="srgb-linear",sa="linear",gt="srgb",rv=0,$s=7680,ov=7681,av=7682,lv=7683,cv=34055,hv=34056,uv=5386,dv=512,fv=513,pv=514,mv=515,gv=516,vv=517,xv=518,Pu=519,o0=512,a0=513,l0=514,hd=515,c0=516,h0=517,u0=518,d0=519,ra=35044,qi=35048,_v=35040,yv=35045,Mv=35049,bv=35041,wv=35046,Sv=35050,Av=35042,Tv="100",_c="300 es",vi=2e3,oa=2001;class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pf=1234567;const rr=Math.PI/180,ro=180/Math.PI;function kn(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[o&255]+sn[o>>8&255]+sn[o>>16&255]+sn[o>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function We(o,e,t){return Math.max(e,Math.min(t,o))}function ud(o,e){return(o%e+e)%e}function Ev(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function Cv(o,e,t){return o!==e?(t-o)/(e-o):0}function Zo(o,e,t){return(1-t)*o+t*e}function Rv(o,e,t,n){return Zo(o,e,1-Math.exp(-t*n))}function Pv(o,e=1){return e-Math.abs(ud(o,e*2)-e)}function Iv(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Lv(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Dv(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Uv(o,e){return o+Math.random()*(e-o)}function Fv(o){return o*(.5-Math.random())}function Nv(o){o!==void 0&&(pf=o);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ov(o){return o*rr}function kv(o){return o*ro}function Bv(o){return(o&o-1)===0&&o!==0}function zv(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Vv(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Hv(o,e,t,n,i){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":o.set(a*h,l*u,l*d,a*c);break;case"YZY":o.set(l*d,a*h,l*u,a*c);break;case"ZXZ":o.set(l*u,l*d,a*h,a*c);break;case"XZX":o.set(a*h,l*p,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*p,a*c);break;case"ZYZ":o.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function qe(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:rr,RAD2DEG:ro,generateUUID:kn,clamp:We,euclideanModulo:ud,mapLinear:Ev,inverseLerp:Cv,lerp:Zo,damp:Rv,pingpong:Pv,smoothstep:Iv,smootherstep:Lv,randInt:Dv,randFloat:Uv,randFloatSpread:Fv,seededRandom:Nv,degToRad:Ov,radToDeg:kv,isPowerOfTwo:Bv,ceilPowerOfTwo:zv,floorPowerOfTwo:Vv,setQuaternionFromProperEuler:Hv,normalize:qe,denormalize:yn};class X{constructor(e=0,t=0){X.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,i,s,r,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,l,c)}set(e,t,n,i,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],_=i[4],x=i[7],A=i[2],M=i[5],T=i[8];return s[0]=r*v+a*y+l*A,s[3]=r*g+a*_+l*M,s[6]=r*m+a*x+l*T,s[1]=c*v+h*y+u*A,s[4]=c*g+h*_+u*M,s[7]=c*m+h*x+u*T,s[2]=d*v+f*y+p*A,s[5]=d*g+f*_+p*M,s[8]=d*m+f*x+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*r)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gh=new Xe;function f0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}const Gv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Xr(o,e){return new Gv[o](e)}function aa(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function p0(){const o=aa("canvas");return o.style.display="block",o}const mf={};function Hr(o){o in mf||(mf[o]=!0,console.warn(o))}function Wv(o,e,t){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Xv(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qv(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yv(){const o={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===gt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===gt&&(i.r=Qr(i.r),i.g=Qr(i.g),i.b=Qr(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[dn]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:gf,fromXYZ:vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:gf,fromXYZ:vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),o}const je=Yv();function Yi(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Qr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let wr;class m0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wr===void 0&&(wr=aa("canvas")),wr.width=e.width,wr.height=e.height;const n=wr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Yi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $v=0;class tr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(vh(i[r].image)):s.push(vh(i[r]))}else s=vh(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function vh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?m0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kv=0;class St extends Ti{constructor(e=St.DEFAULT_IMAGE,t=St.DEFAULT_MAPPING,n=Jt,i=Jt,s=tt,r=ln,a=Qt,l=$n,c=St.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=kn(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case Jt:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case Jt:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Uc;St.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,t=0,n=0,i=1){Ze.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,x=(f+1)/2,A=(m+1)/2,M=(h+d)/4,T=(u+v)/4,S=(p+g)/4;return _>x&&_>A?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=M/n,s=T/n):x>A?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=S/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=T/s,i=S/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class g0 extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new St(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new tr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mt extends g0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gr extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zv extends Mt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new gr(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class dd extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class v0 extends Mt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new dd(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class ct{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],p=s[r+2],v=s[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const A=Math.sqrt(_),M=Math.atan2(A,m*y);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A}const x=a*y;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+v*x,g===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xh=new E,xf=new ct;class un{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ei):ei.fromBufferAttribute(s,r),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ua.subVectors(this.max,Mo),Sr.subVectors(e.a,Mo),Ar.subVectors(e.b,Mo),Tr.subVectors(e.c,Mo),Qi.subVectors(Ar,Sr),es.subVectors(Tr,Ar),Rs.subVectors(Sr,Tr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Rs.z,Rs.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Rs.z,0,-Rs.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Rs.y,Rs.x,0];return!_h(t,Sr,Ar,Tr,Ua)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,Sr,Ar,Tr,Ua))?!1:(Fa.crossVectors(Qi,es),t=[Fa.x,Fa.y,Fa.z],_h(t,Sr,Ar,Tr,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ci=[new E,new E,new E,new E,new E,new E,new E,new E],ei=new E,Da=new un,Sr=new E,Ar=new E,Tr=new E,Qi=new E,es=new E,Rs=new E,Mo=new E,Ua=new E,Fa=new E,Ps=new E;function _h(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Ps.fromArray(o,s);const a=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jv=new un,bo=new E,yh=new E;class tn{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);const t=bo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(yh)),this.expandByPoint(bo.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new E,Mh=new E,Na=new E,ts=new E,bh=new E,Oa=new E,wh=new E;class ho{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mh.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Mh);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Na),a=ts.dot(this.direction),l=-ts.dot(Na),c=ts.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-a,d=r*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Mh).addScaledVector(Na,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,i,s){bh.subVectors(t,e),Oa.subVectors(n,e),wh.crossVectors(bh,Oa);let r=this.direction.dot(wh),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ts.subVectors(this.origin,e);const l=a*this.direction.dot(Oa.crossVectors(ts,Oa));if(l<0)return null;const c=a*this.direction.dot(bh.cross(ts));if(c<0||l+c>r)return null;const h=-a*ts.dot(wh);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(e,t,n,i,s,r,a,l,c,h,u,d,f,p,v,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,l,c,h,u,d,f,p,v,g)}set(e,t,n,i,s,r,a,l,c,h,u,d,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),r=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=r*h,f=r*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-r*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*h,t[9]=v-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){const d=r*l,f=r*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jv,e,Qv)}lookAt(e,t,n){const i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ns.crossVectors(n,Un),ns.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ns.crossVectors(n,Un)),ns.normalize(),ka.crossVectors(Un,ns),i[0]=ns.x,i[4]=ka.x,i[8]=Un.x,i[1]=ns.y,i[5]=ka.y,i[9]=Un.y,i[2]=ns.z,i[6]=ka.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],A=n[15],M=i[0],T=i[4],S=i[8],w=i[12],b=i[1],R=i[5],D=i[9],U=i[13],F=i[2],V=i[6],B=i[10],J=i[14],W=i[3],ie=i[7],fe=i[11],ye=i[15];return s[0]=r*M+a*b+l*F+c*W,s[4]=r*T+a*R+l*V+c*ie,s[8]=r*S+a*D+l*B+c*fe,s[12]=r*w+a*U+l*J+c*ye,s[1]=h*M+u*b+d*F+f*W,s[5]=h*T+u*R+d*V+f*ie,s[9]=h*S+u*D+d*B+f*fe,s[13]=h*w+u*U+d*J+f*ye,s[2]=p*M+v*b+g*F+m*W,s[6]=p*T+v*R+g*V+m*ie,s[10]=p*S+v*D+g*B+m*fe,s[14]=p*w+v*U+g*J+m*ye,s[3]=y*M+_*b+x*F+A*W,s[7]=y*T+_*R+x*V+A*ie,s[11]=y*S+_*D+x*B+A*fe,s[15]=y*w+_*U+x*J+A*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+g*(+t*c*u-t*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=u*g*c-v*d*c+v*l*f-a*g*f-u*l*m+a*d*m,_=p*d*c-h*g*c-p*l*f+r*g*f+h*l*m-r*d*m,x=h*v*c-p*u*c+p*a*f-r*v*f-h*a*m+r*u*m,A=p*u*l-h*v*l-p*a*d+r*v*d+h*a*g-r*u*g,M=t*y+n*_+i*x+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(v*d*s-u*g*s-v*i*f+n*g*f+u*i*m-n*d*m)*T,e[2]=(a*g*s-v*l*s+v*i*c-n*g*c-a*i*m+n*l*m)*T,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=_*T,e[5]=(h*g*s-p*d*s+p*i*f-t*g*f-h*i*m+t*d*m)*T,e[6]=(p*l*s-r*g*s-p*i*c+t*g*c+r*i*m-t*l*m)*T,e[7]=(r*d*s-h*l*s+h*i*c-t*d*c-r*i*f+t*l*f)*T,e[8]=x*T,e[9]=(p*u*s-h*v*s-p*n*f+t*v*f+h*n*m-t*u*m)*T,e[10]=(r*v*s-p*a*s+p*n*c-t*v*c-r*n*m+t*a*m)*T,e[11]=(h*a*s-r*u*s-h*n*c+t*u*c+r*n*f-t*a*f)*T,e[12]=A*T,e[13]=(h*v*i-p*u*i+p*n*d-t*v*d-h*n*g+t*u*g)*T,e[14]=(p*a*i-r*v*i-p*n*l+t*v*l+r*n*g-t*a*g)*T,e[15]=(r*u*i-h*a*i+h*n*l-t*u*l-r*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,p=s*u,v=r*h,g=r*u,m=a*u,y=l*c,_=l*h,x=l*u,A=n.x,M=n.y,T=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+x)*A,i[2]=(p-_)*A,i[3]=0,i[4]=(f-x)*M,i[5]=(1-(d+m))*M,i[6]=(g+y)*M,i[7]=0,i[8]=(p+_)*T,i[9]=(g-y)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Er.set(i[0],i[1],i[2]).length();const r=Er.set(i[4],i[5],i[6]).length(),a=Er.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ti.copy(this);const c=1/s,h=1/r,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=vi){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(a===vi)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===oa)f=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=vi){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-s),d=(t+e)*c,f=(n+i)*h;let p,v;if(a===vi)p=(r+s)*u,v=-2*u;else if(a===oa)p=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Er=new E,ti=new _e,Jv=new E(0,0,0),Qv=new E(1,1,1),ns=new E,ka=new E,Un=new E,_f=new _e,yf=new ct;class In{constructor(e=0,t=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Hc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ex=0;const Mf=new E,Cr=new ct,Pi=new _e,Ba=new E,wo=new E,tx=new E,nx=new ct,bf=new E(1,0,0),wf=new E(0,1,0),Sf=new E(0,0,1),Af={type:"added"},ix={type:"removed"},Rr={type:"childadded",child:null},Sh={type:"childremoved",child:null};class it extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=it.DEFAULT_UP.clone();const e=new E,t=new In,n=new ct,i=new E(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Xe}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=it.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(wo,Ba,this.up):Pi.lookAt(Ba,wo,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ix),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}it.DEFAULT_UP=new E(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new E,Ii=new E,Ah=new E,Li=new E,Pr=new E,Ir=new E,Tf=new E,Th=new E,Eh=new E,Ch=new E,Rh=new Ze,Ph=new Ze,Ih=new Ze;class Rn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ni.subVectors(e,t),i.cross(ni);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ni.subVectors(i,t),Ii.subVectors(n,t),Ah.subVectors(e,t);const r=ni.dot(ni),a=ni.dot(Ii),l=ni.dot(Ah),c=Ii.dot(Ii),h=Ii.dot(Ah),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(r*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,i,s,r,a,l){return this.getBarycoord(e,t,n,i,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(r,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return Rh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,n),Ih.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Rh,s.x),r.addScaledVector(Ph,s.y),r.addScaledVector(Ih,s.z),r}static isFrontFacing(e,t,n,i){return ni.subVectors(n,t),Ii.subVectors(e,t),ni.cross(Ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ni.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,a;Pr.subVectors(i,n),Ir.subVectors(s,n),Th.subVectors(e,n);const l=Pr.dot(Th),c=Ir.dot(Th);if(l<=0&&c<=0)return t.copy(n);Eh.subVectors(e,i);const h=Pr.dot(Eh),u=Ir.dot(Eh);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Pr,r);Ch.subVectors(e,s);const f=Pr.dot(Ch),p=Ir.dot(Ch);if(p>=0&&f<=p)return t.copy(s);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ir,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Tf.subVectors(s,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Tf,a);const m=1/(g+v+d);return r=v*m,a=d*m,t.copy(n).addScaledVector(Pr,r).addScaledVector(Ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const x0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},za={h:0,s:0,l:0};function Lh(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Q{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=ud(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Lh(r,s,e+1/3),this.g=Lh(r,s,e),this.b=Lh(r,s,e-1/3)}return je.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=x0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return je.fromWorkingColorSpace(rn.copy(this),e),Math.round(We(rn.r*255,0,255))*65536+Math.round(We(rn.g*255,0,255))*256+Math.round(We(rn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(rn.copy(this),t);const n=rn.r,i=rn.g,s=rn.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Tt){je.fromWorkingColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,i=rn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(za);const n=Zo(is.h,za.h,t),i=Zo(is.s,za.s,t),s=Zo(is.l,za.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Q;Q.NAMES=x0;let sx=0;class zt extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=gs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=kl,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hn extends zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hi=rx();function rx(){const o=new ArrayBuffer(4),e=new Float32Array(o),t=new Uint32Array(o),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:a}}function En(o){Math.abs(o)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),o=We(o,-65504,65504),Hi.floatView[0]=o;const e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function Go(o){const e=o>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(o&1023)]+Hi.exponentTable[e],Hi.floatView[0]}const ox={toHalfFloat:En,fromHalfFloat:Go},Nt=new E,Va=new X;class Qe{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ra&&(e.usage=this.usage),e}}class ax extends Qe{constructor(e,t,n){super(new Int8Array(e),t,n)}}class lx extends Qe{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class cx extends Qe{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class hx extends Qe{constructor(e,t,n){super(new Int16Array(e),t,n)}}class fd extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ux extends Qe{constructor(e,t,n){super(new Int32Array(e),t,n)}}class pd extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dx extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Go(this.array[e*this.itemSize]);return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize]=En(t),this}getY(e){let t=Go(this.array[e*this.itemSize+1]);return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+1]=En(t),this}getZ(e){let t=Go(this.array[e*this.itemSize+2]);return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+2]=En(t),this}getW(e){let t=Go(this.array[e*this.itemSize+3]);return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+3]=En(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array)),this.array[e+0]=En(t),this.array[e+1]=En(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.array[e+0]=En(t),this.array[e+1]=En(n),this.array[e+2]=En(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[e+0]=En(t),this.array[e+1]=En(n),this.array[e+2]=En(i),this.array[e+3]=En(s),this}}class ue extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}}let fx=0;const Vn=new _e,Dh=new it,Lr=new E,Fn=new un,So=new un,Wt=new E;class Ue extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(f0(e)?pd:fd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Fn.min,So.min),Fn.expandByPoint(Wt),Wt.addVectors(Fn.max,So.max),Fn.expandByPoint(Wt)):(Fn.expandByPoint(So.min),Fn.expandByPoint(So.max))}Fn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(e,c),Wt.add(Lr)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new E,l[S]=new E;const c=new E,h=new E,u=new E,d=new X,f=new X,p=new X,v=new E,g=new E;function m(S,w,b){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,S),f.fromBufferAttribute(s,w),p.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),a[S].add(v),a[w].add(v),a[b].add(v),l[S].add(g),l[w].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let S=0,w=y.length;S<w;++S){const b=y[S],R=b.start,D=b.count;for(let U=R,F=R+D;U<F;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new E,x=new E,A=new E,M=new E;function T(S){A.fromBufferAttribute(i,S),M.copy(A);const w=a[S];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(M,w);const R=x.dot(l[S])<0?-1:1;r.setXYZW(S,_.x,_.y,_.z,R)}for(let S=0,w=y.length;S<w;++S){const b=y[S],R=b.start,D=b.count;for(let U=R,F=R+D;U<F;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,s=new E,r=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ue,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ef=new _e,Is=new ho,Ha=new tn,Cf=new E,Ga=new E,Wa=new E,Xa=new E,Uh=new E,qa=new E,Rf=new E,Ya=new E;class Te extends it{constructor(e=new Ue,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){qa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Uh.fromBufferAttribute(u,e),r?qa.addScaledVector(Uh,h):qa.addScaledVector(Uh.sub(t),h))}t.add(qa)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Is.copy(e.ray).recast(e.near),!(Ha.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ha,Cf)===null||Is.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Ef.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,A=_;x<A;x+=3){const M=a.getX(x),T=a.getX(x+1),S=a.getX(x+2);i=$a(this,m,e,n,c,h,u,M,T,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);i=$a(this,r,e,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,A=_;x<A;x+=3){const M=x,T=x+1,S=x+2;i=$a(this,m,e,n,c,h,u,M,T,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=g,_=g+1,x=g+2;i=$a(this,r,e,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function px(o,e,t,n,i,s,r,a){let l;if(e.side===en?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,e.side===Ai,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:o}}function $a(o,e,t,n,i,s,r,a,l,c){o.getVertexPosition(a,Ga),o.getVertexPosition(l,Wa),o.getVertexPosition(c,Xa);const h=px(o,e,t,n,Ga,Wa,Xa,Rf);if(h){const u=new E;Rn.getBarycoord(Rf,Ga,Wa,Xa,u),i&&(h.uv=Rn.getInterpolatedAttribute(i,a,l,c,u,new X)),s&&(h.uv1=Rn.getInterpolatedAttribute(s,a,l,c,u,new X)),r&&(h.normal=Rn.getInterpolatedAttribute(r,a,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new E,materialIndex:0};Rn.getNormal(Ga,Wa,Xa,d.normal),h.face=d,h.barycoord=u}return h}class qt extends Ue{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function p(v,g,m,y,_,x,A,M,T,S,w){const b=x/T,R=A/S,D=x/2,U=A/2,F=M/2,V=T+1,B=S+1;let J=0,W=0;const ie=new E;for(let fe=0;fe<B;fe++){const ye=fe*R-U;for(let Ve=0;Ve<V;Ve++){const ft=Ve*b-D;ie[v]=ft*y,ie[g]=ye*_,ie[m]=F,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[g]=0,ie[m]=M>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ve/T),u.push(1-fe/S),J+=1}}for(let fe=0;fe<S;fe++)for(let ye=0;ye<T;ye++){const Ve=d+ye+V*fe,ft=d+ye+V*(fe+1),K=d+(ye+1)+V*(fe+1),oe=d+(ye+1)+V*fe;l.push(Ve,ft,oe),l.push(ft,K,oe),W+=6}a.addGroup(f,W,w),f+=W,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function xn(o){const e={};for(let t=0;t<o.length;t++){const n=oo(o[t]);for(const i in n)e[i]=n[i]}return e}function mx(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function _0(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Kn={clone:oo,merge:xn};var gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nt extends zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=mx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gc extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new E,Pf=new X,If=new X;class Bt extends Gc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,If),t.subVectors(If,Pf)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Dr=-90,Ur=1;class y0 extends it{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Bt(Dr,Ur,e,t);i.layers=this.layers,this.add(i);const s=new Bt(Dr,Ur,e,t);s.layers=this.layers,this.add(s);const r=new Bt(Dr,Ur,e,t);r.layers=this.layers,this.add(r);const a=new Bt(Dr,Ur,e,t);a.layers=this.layers,this.add(a);const l=new Bt(Dr,Ur,e,t);l.layers=this.layers,this.add(l);const c=new Bt(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ya extends St{constructor(e,t,n,i,s,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class M0 extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ya(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qt(5,5,5),s=new nt({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:xi});s.uniforms.tEquirect.value=t;const r=new Te(i,s),a=t.minFilter;return t.minFilter===ln&&(t.minFilter=tt),new y0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Ma{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(e),this.density=t}clone(){return new Ma(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Q(e),this.near=t,this.far=n}clone(){return new Wc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uo extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ba{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ra,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new E;class Ms{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ms(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class md extends zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fr;const Ao=new E,Nr=new E,Or=new E,kr=new X,To=new X,b0=new _e,Ka=new E,Eo=new E,Za=new E,Lf=new X,Fh=new X,Df=new X;class w0 extends it{constructor(e=new md){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Ue;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ba(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Ms(n,3,0,!1)),Fr.setAttribute("uv",new Ms(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new X(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),b0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Or.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;ja(Ka.set(-.5,-.5,0),Or,r,Nr,i,s),ja(Eo.set(.5,-.5,0),Or,r,Nr,i,s),ja(Za.set(.5,.5,0),Or,r,Nr,i,s),Lf.set(0,0),Fh.set(1,0),Df.set(1,1);let a=e.ray.intersectTriangle(Ka,Eo,Za,!1,Ao);if(a===null&&(ja(Eo.set(-.5,.5,0),Or,r,Nr,i,s),Fh.set(0,1),a=e.ray.intersectTriangle(Ka,Za,Eo,!1,Ao),a===null))return;const l=e.ray.origin.distanceTo(Ao);l<e.near||l>e.far||t.push({distance:l,point:Ao.clone(),uv:Rn.getInterpolation(Ao,Ka,Eo,Za,Lf,Fh,Df,new X),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ja(o,e,t,n,i,s){kr.subVectors(o,t).addScalar(.5).multiply(n),i!==void 0?(To.x=s*kr.x-i*kr.y,To.y=i*kr.x+s*kr.y):To.copy(kr),o.copy(e),o.x+=To.x,o.y+=To.y,o.applyMatrix4(b0)}const Ja=new E,Uf=new E;class S0 extends it{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ja.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(Ja);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Ja.setFromMatrixPosition(e.matrixWorld),Uf.setFromMatrixPosition(this.matrixWorld);const n=Ja.distanceTo(Uf)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let r=t[i].distance;if(t[i].object.visible&&(r-=r*t[i].hysteresis),n>=r)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,s=n.length;i<s;i++){const r=n[i];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}}const Ff=new E,Nf=new Ze,Of=new Ze,xx=new E,kf=new _e,Qa=new E,Nh=new tn,Bf=new _e,Oh=new ho;class gd extends Te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nh.copy(this.boundingSphere),Nh.applyMatrix4(i),e.ray.intersectsSphere(Nh)!==!1&&(Bf.copy(i).invert(),Oh.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Nf.fromBufferAttribute(i.attributes.skinIndex,e),Of.fromBufferAttribute(i.attributes.skinWeight,e),Ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=Of.getComponent(s);if(r!==0){const a=Nf.getComponent(s);kf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xx.copy(Ff).applyMatrix4(kf),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Xc extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yn extends St{constructor(e=null,t=1,n=1,i,s,r,a,l,c=Vt,h=Vt,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zf=new _e,_x=new _e;class wa{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new _e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:_x;zf.multiplyMatrices(a,t[s]),zf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new wa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Yn(t,e,e,Qt,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Xc),this.bones.push(r),this.boneInverses.push(new _e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class li extends Qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Br=new _e,Vf=new _e,el=[],Hf=new un,yx=new _e,Co=new Te,Ro=new tn;class Wi extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Hf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Hf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Ro.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Br),Vf.multiplyMatrices(n,Br),Co.matrixWorld=Vf,Co.raycast(e,el);for(let r=0,a=el.length;r<a;r++){const l=el[r];l.instanceId=s,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(i*this.count),i,this.count,xa,cn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const kh=new E,Mx=new E,bx=new Xe;class zi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=kh.subVectors(n,t).cross(Mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(kh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bx.getNormalMatrix(e),i=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new tn,tl=new E;class Sa{constructor(e=new zi,t=new zi,n=new zi,i=new zi,s=new zi,r=new zi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi){const n=this.planes,i=e.elements,s=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,g-f,x-m).normalize(),n[1].setComponents(l+s,d+c,g+f,x+m).normalize(),n[2].setComponents(l+r,d+h,g+p,x+y).normalize(),n[3].setComponents(l-r,d-h,g-p,x-y).normalize(),n[4].setComponents(l-a,d-u,g-v,x-_).normalize(),t===vi)n[5].setComponents(l+a,d+u,g+v,x+_).normalize();else if(t===oa)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(tl.x=i.normal.x>0?e.max.x:e.min.x,tl.y=i.normal.y>0?e.max.y:e.min.y,tl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bh(o,e){return o-e}function wx(o,e){return o.z-e.z}function Sx(o,e){return e.z-o.z}class Ax{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){const s=this.pool,r=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});const a=s[this.index];r.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const An=new _e,Tx=new Q(1,1,1),zh=new Sa,nl=new un,Ds=new tn,Po=new E,Gf=new E,Ex=new E,Vh=new Ax,on=new Te,il=[];function Cx(o,e,t=0){const n=e.itemSize;if(o.isInterleavedBufferAttribute||o.array.constructor!==e.array.constructor){const i=o.count;for(let s=0;s<i;s++)for(let r=0;r<n;r++)e.setComponent(s+t,r,o.getComponent(s,r))}else e.array.set(o.array,t*n);e.needsUpdate=!0}function Us(o,e){if(o.constructor!==e.constructor){const t=Math.min(o.length,e.length);for(let n=0;n<t;n++)e[n]=o[n]}else{const t=Math.min(o.length,e.length);e.set(new o.constructor(o.buffer,0,t))}}class A0 extends Te{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new Ue,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new Yn(t,e,e,Qt,cn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new Yn(t,e,e,_a,Ki);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new Yn(t,e,e,Qt,cn);n.colorSpace=je.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in e.attributes){const r=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=r,h=new a.constructor(n*l),u=new Qe(h,l,c);t.setAttribute(s,u)}if(e.getIndex()!==null){const s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Qe(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingBoxAt(s,nl).applyMatrix4(An),e.union(nl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingSphereAt(s,Ds).applyMatrix4(An),e.union(Ds)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Bh),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const s=this._matricesTexture;An.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;const r=this._colorsTexture;return r&&(Tx.toArray(r.image.data,i*4),r.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const r=e.getIndex();if(r!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?r.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Bh),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),r=t.getIndex(),a=this._geometryInfo[e];if(i&&r.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const u=t.getAttribute(h),d=n.getAttribute(h);Cx(u,d,l);const f=u.itemSize;for(let p=u.count,v=c;p<v;p++){const g=l+p;for(let m=0;m<f;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){const h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<r.count;d++)s.setX(h+d,l+r.getX(d));for(let d=r.count,f=u;d<f;d++)s.setX(h+d,l);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const n=this._geometryInfo,i=n.map((r,a)=>a).sort((r,a)=>n[r].vertexStart-n[a].vertexStart),s=this.geometry;for(let r=0,a=n.length;r<a;r++){const l=i[r],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){const{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=s.index,p=f.array,v=e-u;for(let g=h;g<h+d;g++)p[g]=p[g]+v;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){const{vertexStart:h,reservedVertexCount:u}=c,d=s.attributes;for(const f in d){const p=d[f],{array:v,itemSize:g}=p;v.copyWithin(e*g,h*g,(h+u)*g),p.addUpdateRange(e*g,u*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){const s=new un,r=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;r&&(h=r.getX(h)),s.expandByPoint(Po.fromBufferAttribute(a,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){const s=new tn;this.getBoundingBoxAt(e,nl),nl.getCenter(s.center);const r=n.index,a=n.attributes.position;let l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;r&&(u=r.getX(u)),Po.fromBufferAttribute(a,u),l=Math.max(l,s.center.distanceToSquared(Po))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Bh);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const i=new Int32Array(e),s=new Int32Array(e);Us(this._multiDrawCounts,i),Us(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;const r=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;r.dispose(),this._initIndirectTexture(),Us(r.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Us(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Us(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ue,this._initializeGeometry(s));const r=this.geometry;s.index&&Us(s.index.array,r.index.array);for(const a in s.attributes)Us(s.attributes[a].array,r.attributes[a].array)}raycast(e,t){const n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,r=this.geometry;on.material=this.material,on.geometry.index=r.index,on.geometry.attributes=r.attributes,on.geometry.boundingBox===null&&(on.geometry.boundingBox=new un),on.geometry.boundingSphere===null&&(on.geometry.boundingSphere=new tn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const c=n[a].geometryIndex,h=i[c];on.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,on.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,on.geometry.boundingBox),this.getBoundingSphereAt(c,on.geometry.boundingSphere),on.raycast(e,il);for(let u=0,d=il.length;u<d;u++){const f=il[u];f.object=this,f.batchId=a,t.push(f)}il.length=0}on.material=null,on.geometry.index=null,on.geometry.attributes={},on.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=i.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;d&&(An.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),zh.setFromProjectionMatrix(An,e.coordinateSystem));let v=0;if(this.sortObjects){An.copy(this.matrixWorld).invert(),Po.setFromMatrixPosition(n.matrixWorld).applyMatrix4(An),Gf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(An);for(let y=0,_=l.length;y<_;y++)if(l[y].visible&&l[y].active){const x=l[y].geometryIndex;this.getMatrixAt(y,An),this.getBoundingSphereAt(x,Ds).applyMatrix4(An);let A=!1;if(d&&(A=!zh.intersectsSphere(Ds)),!A){const M=u[x],T=Ex.subVectors(Ds.center,Po).dot(Gf);Vh.push(M.start,M.count,T,y)}}const g=Vh.list,m=this.customSort;m===null?g.sort(s.transparent?Sx:wx):m.call(this,g,n);for(let y=0,_=g.length;y<_;y++){const x=g[y];c[v]=x.start*a,h[v]=x.count,p[v]=x.index,v++}Vh.reset()}else for(let g=0,m=l.length;g<m;g++)if(l[g].visible&&l[g].active){const y=l[g].geometryIndex;let _=!1;if(d&&(this.getMatrixAt(g,An),this.getBoundingSphereAt(y,Ds).applyMatrix4(An),_=!zh.intersectsSphere(Ds)),!_){const x=u[y];c[v]=x.start*a,h[v]=x.count,p[v]=g,v++}}f.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,r){this.onBeforeRender(e,null,i,s,r)}}class fn extends zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yc=new E,Mc=new E,Wf=new _e,Io=new ho,sl=new tn,Hh=new E,Xf=new E;class Zi extends it{constructor(e=new Ue,t=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)yc.fromBufferAttribute(t,i-1),Mc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yc.distanceTo(Mc);e.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(i),sl.radius+=s,e.ray.intersectsSphere(sl)===!1)return;Wf.copy(i).invert(),Io.copy(e.ray).applyMatrix4(Wf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=c){const m=h.getX(v),y=h.getX(v+1),_=rl(this,e,Io,l,m,y);_&&t.push(_)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(f),m=rl(this,e,Io,l,v,g);m&&t.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=c){const m=rl(this,e,Io,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=rl(this,e,Io,l,p-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rl(o,e,t,n,i,s){const r=o.geometry.attributes.position;if(yc.fromBufferAttribute(r,i),Mc.fromBufferAttribute(r,s),t.distanceSqToSegment(yc,Mc,Hh,Xf)>n)return;Hh.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Hh);if(!(l<e.near||l>e.far))return{distance:l,point:Xf.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const qf=new E,Yf=new E;class hi extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)qf.fromBufferAttribute(t,i),Yf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qf.distanceTo(Yf);e.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vd extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class qc extends zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $f=new _e,Iu=new ho,ol=new tn,al=new E;class Yc extends it{constructor(e=new Ue,t=new qc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(i),ol.radius+=s,e.ray.intersectsSphere(ol)===!1)return;$f.copy(i).invert(),Iu.copy(e.ray).applyMatrix4($f);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,v=f;p<v;p++){const g=c.getX(p);al.fromBufferAttribute(u,g),Kf(al,g,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,v=f;p<v;p++)al.fromBufferAttribute(u,p),Kf(al,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Kf(o,e,t,n,i,s,r){const a=Iu.distanceSqToPoint(o);if(a<t){const l=new E;Iu.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Yt extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Rx extends St{constructor(e,t,n,i,s,r,a,l,c){super(e,t,n,i,s,r,a,l,c),this.isVideoTexture=!0,this.minFilter=r!==void 0?r:tt,this.magFilter=s!==void 0?s:tt,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Px extends St{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Vt,this.minFilter=Vt,this.generateMipmaps=!1,this.needsUpdate=!0}}class $c extends St{constructor(e,t,n,i,s,r,a,l,c,h,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Ix extends $c{constructor(e,t,n,i,s,r){super(e,t,n,s,r),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Jt,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lx extends $c{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,$i),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class T0 extends St{constructor(e,t,n,i,s,r,a,l,c){super(e,t,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kc extends St{constructor(e,t,n,i,s,r,a,l,c,h=sr){if(h!==sr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=Ki),n===void 0&&h===ur&&(n=hr),super(null,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=t||(r.isVector2?new X:new E);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new E,i=[],s=[],r=[],a=new E,l=new _e;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new E)}s[0]=new E,r[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(We(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(We(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Zc extends ui{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new X){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class E0 extends Zc{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function xd(){let o=0,e=0,t=0,n=0;function i(s,r,a,l){o=s,e=a,t=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+e*s+t*r+n*a}}}const ll=new E,Gh=new xd,Wh=new xd,Xh=new xd;class jc extends ui{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){const n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ll.subVectors(i[0],i[1]).add(i[0]),c=ll);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ll.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ll),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Gh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Wh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Xh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Gh.calc(l),Wh.calc(l),Xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zf(o,e,t,n,i){const s=(n-e)*.5,r=(i-t)*.5,a=o*o,l=o*a;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*a+s*o+t}function Dx(o,e){const t=1-o;return t*t*e}function Ux(o,e){return 2*(1-o)*o*e}function Fx(o,e){return o*o*e}function jo(o,e,t,n){return Dx(o,e)+Ux(o,t)+Fx(o,n)}function Nx(o,e){const t=1-o;return t*t*t*e}function Ox(o,e){const t=1-o;return 3*t*t*o*e}function kx(o,e){return 3*(1-o)*o*o*e}function Bx(o,e){return o*o*o*e}function Jo(o,e,t,n,i){return Nx(o,e)+Ox(o,t)+kx(o,n)+Bx(o,i)}class _d extends ui{constructor(e=new X,t=new X,n=new X,i=new X){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new X){const n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Jo(e,i.x,s.x,r.x,a.x),Jo(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class C0 extends ui{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){const n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Jo(e,i.x,s.x,r.x,a.x),Jo(e,i.y,s.y,r.y,a.y),Jo(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yd extends ui{constructor(e=new X,t=new X){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new X){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class R0 extends ui{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Md extends ui{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(jo(e,i.x,s.x,r.x),jo(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends ui{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(jo(e,i.x,s.x,r.x),jo(e,i.y,s.y,r.y),jo(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wd extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new X){const n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Zf(a,l.x,c.x,h.x,u.x),Zf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new X().fromArray(i))}return this}}var bc=Object.freeze({__proto__:null,ArcCurve:E0,CatmullRomCurve3:jc,CubicBezierCurve:_d,CubicBezierCurve3:C0,EllipseCurve:Zc,LineCurve:yd,LineCurve3:R0,QuadraticBezierCurve:Md,QuadraticBezierCurve3:bd,SplineCurve:wd});class P0 extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new bc[i.type]().fromJSON(i))}return this}}class la extends P0{constructor(e){super(),this.type="Path",this.currentPoint=new X,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yd(this.currentPoint.clone(),new X(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Md(this.currentPoint.clone(),new X(e,t),new X(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){const a=new _d(this.currentPoint.clone(),new X(e,t),new X(n,i),new X(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,r,a,l),this}absellipse(e,t,n,i,s,r,a,l){const c=new Zc(e,t,n,i,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Aa extends Ue{constructor(e=[new X(0,-.5),new X(.5,0),new X(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=We(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/t,u=new E,d=new X,f=new E,p=new E,v=new E;let g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=t;y++){const _=n+y*h*i,x=Math.sin(_),A=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*A,r.push(u.x,u.y,u.z),d.x=y/t,d.y=M/(e.length-1),a.push(d.x,d.y);const T=l[3*M+0]*x,S=l[3*M+1],w=l[3*M+0]*A;c.push(T,S,w)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,A=x,M=x+e.length,T=x+e.length+1,S=x+1;s.push(A,M,S),s.push(T,S,M)}this.setIndex(s),this.setAttribute("position",new ue(r,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.points,e.segments,e.phiStart,e.phiLength)}}class Jc extends Aa{constructor(e=1,t=1,n=4,i=8){const s=new la;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Jc(e.radius,e.length,e.capSegments,e.radialSegments)}}class bs extends Ue{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new E,h=new X;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wt extends Ue{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;y(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function y(){const x=new E,A=new E;let M=0;const T=(t-e)/n;for(let S=0;S<=s;S++){const w=[],b=S/s,R=b*(t-e)+e;for(let D=0;D<=i;D++){const U=D/i,F=U*l+a,V=Math.sin(F),B=Math.cos(F);A.x=R*V,A.y=-b*n+g,A.z=R*B,u.push(A.x,A.y,A.z),x.set(V,T,B).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-b),w.push(p++)}v.push(w)}for(let S=0;S<i;S++)for(let w=0;w<s;w++){const b=v[w][S],R=v[w+1][S],D=v[w+1][S+1],U=v[w][S+1];(e>0||w!==0)&&(h.push(b,R,U),M+=3),(t>0||w!==s-1)&&(h.push(R,D,U),M+=3)}c.addGroup(m,M,0),m+=M}function _(x){const A=p,M=new X,T=new E;let S=0;const w=x===!0?e:t,b=x===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;const R=p;for(let D=0;D<=i;D++){const F=D/i*l+a,V=Math.cos(F),B=Math.sin(F);T.x=w*B,T.y=g*b,T.z=w*V,u.push(T.x,T.y,T.z),d.push(0,b,0),M.x=V*.5+.5,M.y=B*.5*b+.5,f.push(M.x,M.y),p++}for(let D=0;D<i;D++){const U=A+D,F=R+D;x===!0?h.push(F,F+1,U):h.push(F+1,F,U),S+=3}c.addGroup(m,S,x===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ss extends wt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Ss(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class As extends Ue{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new E,x=new E,A=new E;for(let M=0;M<t.length;M+=3)f(t[M+0],_),f(t[M+1],x),f(t[M+2],A),l(_,x,A,y)}function l(y,_,x,A){const M=A+1,T=[];for(let S=0;S<=M;S++){T[S]=[];const w=y.clone().lerp(x,S/M),b=_.clone().lerp(x,S/M),R=M-S;for(let D=0;D<=R;D++)D===0&&S===M?T[S][D]=w:T[S][D]=w.clone().lerp(b,D/R)}for(let S=0;S<M;S++)for(let w=0;w<2*(M-S)-1;w++){const b=Math.floor(w/2);w%2===0?(d(T[S][b+1]),d(T[S+1][b]),d(T[S][b])):(d(T[S][b+1]),d(T[S+1][b+1]),d(T[S+1][b]))}}function c(y){const _=new E;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){const y=new E;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const x=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;r.push(x,1-A)}p(),u()}function u(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],A=r[y+4],M=Math.max(_,x,A),T=Math.min(_,x,A);M>.9&&T<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function p(){const y=new E,_=new E,x=new E,A=new E,M=new X,T=new X,S=new X;for(let w=0,b=0;w<s.length;w+=9,b+=6){y.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),M.set(r[b+0],r[b+1]),T.set(r[b+2],r[b+3]),S.set(r[b+4],r[b+5]),A.copy(y).add(_).add(x).divideScalar(3);const R=g(A);v(M,b+0,y,R),v(T,b+2,_,R),v(S,b+4,x,R)}}function v(y,_,x,A){A<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.vertices,e.indices,e.radius,e.details)}}class Qc extends As{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qc(e.radius,e.detail)}}const cl=new E,hl=new E,qh=new E,ul=new Rn;class I0 extends Ue{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),s=Math.cos(rr*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){r?(c[0]=r.getX(p),c[1]=r.getX(p+1),c[2]=r.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:v,b:g,c:m}=ul;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ul.getNormal(qh),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const _=(y+1)%3,x=u[y],A=u[_],M=ul[h[y]],T=ul[h[_]],S=`${x}_${A}`,w=`${A}_${x}`;w in d&&d[w]?(qh.dot(d[w].normal)<=s&&(f.push(M.x,M.y,M.z),f.push(T.x,T.y,T.z)),d[w]=null):S in d||(d[S]={index0:c[y],index1:c[_],normal:qh.clone()})}}for(const p in d)if(d[p]){const{index0:v,index1:g}=d[p];cl.fromBufferAttribute(a,v),hl.fromBufferAttribute(a,g),f.push(cl.x,cl.y,cl.z),f.push(hl.x,hl.y,hl.z)}this.setAttribute("position",new ue(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class or extends la{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new la().fromJSON(i))}return this}}const zx={triangulate:function(o,e,t=2){const n=e&&e.length,i=n?e[0]*t:o.length;let s=L0(o,0,i,t,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c,h,u,d,f;if(n&&(s=Xx(o,e,s,t)),o.length>80*t){a=c=o[0],l=h=o[1];for(let p=t;p<i;p+=t)u=o[p],d=o[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ca(s,r,t,a,l,f,0),r}};function L0(o,e,t,n,i){let s,r;if(i===n_(o,e,t,n)>0)for(s=e;s<t;s+=n)r=jf(s,o[s],o[s+1],r);else for(s=t-n;s>=e;s-=n)r=jf(s,o[s],o[s+1],r);return r&&eh(r,r.next)&&(ua(r),r=r.next),r}function dr(o,e){if(!o)return o;e||(e=o);let t=o,n;do if(n=!1,!t.steiner&&(eh(t,t.next)||Et(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ca(o,e,t,n,i,s,r){if(!o)return;!r&&s&&Zx(o,n,i,s);let a=o,l,c;for(;o.prev!==o.next;){if(l=o.prev,c=o.next,s?Hx(o,n,i,s):Vx(o)){e.push(l.i/t|0),e.push(o.i/t|0),e.push(c.i/t|0),ua(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=Gx(dr(o),e,t),ca(o,e,t,n,i,s,2)):r===2&&Wx(o,e,t,n,i,s):ca(dr(o),e,t,n,i,s,1);break}}}function Vx(o){const e=o.prev,t=o,n=o.next;if(Et(e,t,n)>=0)return!1;const i=e.x,s=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=i<s?i<r?i:r:s<r?s:r,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>r?i:r:s>r?s:r,f=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&qr(i,a,s,l,r,c,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hx(o,e,t,n){const i=o.prev,s=o,r=o.next;if(Et(i,s,r)>=0)return!1;const a=i.x,l=s.x,c=r.x,h=i.y,u=s.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,m=Lu(f,p,e,t,n),y=Lu(v,g,e,t,n);let _=o.prevZ,x=o.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&qr(a,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&qr(a,h,l,u,c,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&qr(a,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&qr(a,h,l,u,c,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Gx(o,e,t){let n=o;do{const i=n.prev,s=n.next.next;!eh(i,s)&&D0(i,n,n.next,s)&&ha(i,s)&&ha(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ua(n),ua(n.next),n=o=s),n=n.next}while(n!==o);return dr(n)}function Wx(o,e,t,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Qx(r,a)){let l=U0(r,a);r=dr(r,r.next),l=dr(l,l.next),ca(r,e,t,n,i,s,0),ca(l,e,t,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function Xx(o,e,t,n){const i=[];let s,r,a,l,c;for(s=0,r=e.length;s<r;s++)a=e[s]*n,l=s<r-1?e[s+1]*n:o.length,c=L0(o,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Jx(c));for(i.sort(qx),s=0;s<i.length;s++)t=Yx(i[s],t);return t}function qx(o,e){return o.x-e.x}function Yx(o,e){const t=$x(o,e);if(!t)return e;const n=U0(t,o);return dr(n,n.next),dr(t,t.next)}function $x(o,e){let t=e,n=-1/0,i;const s=o.x,r=o.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&qr(r<c?s:n,r,l,c,r<c?n:s,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(s-t.x),ha(t,o)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Kx(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Kx(o,e){return Et(o.prev,o,e.prev)<0&&Et(e.next,o,o.next)<0}function Zx(o,e,t,n){let i=o;do i.z===0&&(i.z=Lu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,jx(i)}function jx(o){let e,t,n,i,s,r,a,l,c=1;do{for(t=o,o=null,s=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(r>1);return o}function Lu(o,e,t,n,i){return o=(o-t)*i|0,e=(e-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function Jx(o){let e=o,t=o;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==o);return t}function qr(o,e,t,n,i,s,r,a){return(i-r)*(e-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(i-r)*(n-a)}function Qx(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!e_(o,e)&&(ha(o,e)&&ha(e,o)&&t_(o,e)&&(Et(o.prev,o,e.prev)||Et(o,e.prev,e))||eh(o,e)&&Et(o.prev,o,o.next)>0&&Et(e.prev,e,e.next)>0)}function Et(o,e,t){return(e.y-o.y)*(t.x-e.x)-(e.x-o.x)*(t.y-e.y)}function eh(o,e){return o.x===e.x&&o.y===e.y}function D0(o,e,t,n){const i=fl(Et(o,e,t)),s=fl(Et(o,e,n)),r=fl(Et(t,n,o)),a=fl(Et(t,n,e));return!!(i!==s&&r!==a||i===0&&dl(o,t,e)||s===0&&dl(o,n,e)||r===0&&dl(t,o,n)||a===0&&dl(t,e,n))}function dl(o,e,t){return e.x<=Math.max(o.x,t.x)&&e.x>=Math.min(o.x,t.x)&&e.y<=Math.max(o.y,t.y)&&e.y>=Math.min(o.y,t.y)}function fl(o){return o>0?1:o<0?-1:0}function e_(o,e){let t=o;do{if(t.i!==o.i&&t.next.i!==o.i&&t.i!==e.i&&t.next.i!==e.i&&D0(t,t.next,o,e))return!0;t=t.next}while(t!==o);return!1}function ha(o,e){return Et(o.prev,o,o.next)<0?Et(o,e,o.next)>=0&&Et(o,o.prev,e)>=0:Et(o,e,o.prev)<0||Et(o,o.next,e)<0}function t_(o,e){let t=o,n=!1;const i=(o.x+e.x)/2,s=(o.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==o);return n}function U0(o,e){const t=new Du(o.i,o.x,o.y),n=new Du(e.i,e.x,e.y),i=o.next,s=e.prev;return o.next=e,e.prev=o,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function jf(o,e,t,n){const i=new Du(o,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ua(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Du(o,e,t){this.i=o,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n_(o,e,t,n){let i=0;for(let s=e,r=t-n;s<t;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class yi{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return yi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Jf(e),Qf(n,e);let r=e.length;t.forEach(Jf);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Qf(n,t[l]);const a=zx.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Jf(o){const e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function Qf(o,e){for(let t=0;t<e.length;t++)o.push(e[t].x),o.push(e[t].y)}class th extends Ue{constructor(e=new or([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new ue(i,3)),this.setAttribute("uv",new ue(s,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:i_;let _,x=!1,A,M,T,S;m&&(_=m.getSpacedPoints(h),x=!0,d=!1,A=m.computeFrenetFrames(h,!1),M=new E,T=new E,S=new E),d||(g=0,f=0,p=0,v=0);const w=a.extractPoints(c);let b=w.shape;const R=w.holes;if(!yi.isClockWise(b)){b=b.reverse();for(let j=0,re=R.length;j<re;j++){const L=R[j];yi.isClockWise(L)&&(R[j]=L.reverse())}}const U=yi.triangulateShape(b,R),F=b;for(let j=0,re=R.length;j<re;j++){const L=R[j];b=b.concat(L)}function V(j,re,L){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(re,L)}const B=b.length,J=U.length;function W(j,re,L){let Pe,te,be;const ae=j.x-re.x,Ne=j.y-re.y,ve=L.x-j.x,I=L.y-j.y,C=ae*ae+Ne*Ne,z=ae*I-Ne*ve;if(Math.abs(z)>Number.EPSILON){const Y=Math.sqrt(C),ee=Math.sqrt(ve*ve+I*I),$=re.x-Ne/Y,Re=re.y+ae/Y,de=L.x-I/ee,Me=L.y+ve/ee,et=((de-$)*I-(Me-Re)*ve)/(ae*I-Ne*ve);Pe=$+ae*et-j.x,te=Re+Ne*et-j.y;const se=Pe*Pe+te*te;if(se<=2)return new X(Pe,te);be=Math.sqrt(se/2)}else{let Y=!1;ae>Number.EPSILON?ve>Number.EPSILON&&(Y=!0):ae<-Number.EPSILON?ve<-Number.EPSILON&&(Y=!0):Math.sign(Ne)===Math.sign(I)&&(Y=!0),Y?(Pe=-Ne,te=ae,be=Math.sqrt(C)):(Pe=ae,te=Ne,be=Math.sqrt(C/2))}return new X(Pe/be,te/be)}const ie=[];for(let j=0,re=F.length,L=re-1,Pe=j+1;j<re;j++,L++,Pe++)L===re&&(L=0),Pe===re&&(Pe=0),ie[j]=W(F[j],F[L],F[Pe]);const fe=[];let ye,Ve=ie.concat();for(let j=0,re=R.length;j<re;j++){const L=R[j];ye=[];for(let Pe=0,te=L.length,be=te-1,ae=Pe+1;Pe<te;Pe++,be++,ae++)be===te&&(be=0),ae===te&&(ae=0),ye[Pe]=W(L[Pe],L[be],L[ae]);fe.push(ye),Ve=Ve.concat(ye)}for(let j=0;j<g;j++){const re=j/g,L=f*Math.cos(re*Math.PI/2),Pe=p*Math.sin(re*Math.PI/2)+v;for(let te=0,be=F.length;te<be;te++){const ae=V(F[te],ie[te],Pe);le(ae.x,ae.y,-L)}for(let te=0,be=R.length;te<be;te++){const ae=R[te];ye=fe[te];for(let Ne=0,ve=ae.length;Ne<ve;Ne++){const I=V(ae[Ne],ye[Ne],Pe);le(I.x,I.y,-L)}}}const ft=p+v;for(let j=0;j<B;j++){const re=d?V(b[j],Ve[j],ft):b[j];x?(T.copy(A.normals[0]).multiplyScalar(re.x),M.copy(A.binormals[0]).multiplyScalar(re.y),S.copy(_[0]).add(T).add(M),le(S.x,S.y,S.z)):le(re.x,re.y,0)}for(let j=1;j<=h;j++)for(let re=0;re<B;re++){const L=d?V(b[re],Ve[re],ft):b[re];x?(T.copy(A.normals[j]).multiplyScalar(L.x),M.copy(A.binormals[j]).multiplyScalar(L.y),S.copy(_[j]).add(T).add(M),le(S.x,S.y,S.z)):le(L.x,L.y,u/h*j)}for(let j=g-1;j>=0;j--){const re=j/g,L=f*Math.cos(re*Math.PI/2),Pe=p*Math.sin(re*Math.PI/2)+v;for(let te=0,be=F.length;te<be;te++){const ae=V(F[te],ie[te],Pe);le(ae.x,ae.y,u+L)}for(let te=0,be=R.length;te<be;te++){const ae=R[te];ye=fe[te];for(let Ne=0,ve=ae.length;Ne<ve;Ne++){const I=V(ae[Ne],ye[Ne],Pe);x?le(I.x,I.y+_[h-1].y,_[h-1].x+L):le(I.x,I.y,u+L)}}}K(),oe();function K(){const j=i.length/3;if(d){let re=0,L=B*re;for(let Pe=0;Pe<J;Pe++){const te=U[Pe];Ie(te[2]+L,te[1]+L,te[0]+L)}re=h+g*2,L=B*re;for(let Pe=0;Pe<J;Pe++){const te=U[Pe];Ie(te[0]+L,te[1]+L,te[2]+L)}}else{for(let re=0;re<J;re++){const L=U[re];Ie(L[2],L[1],L[0])}for(let re=0;re<J;re++){const L=U[re];Ie(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(j,i.length/3-j,0)}function oe(){const j=i.length/3;let re=0;Ce(F,re),re+=F.length;for(let L=0,Pe=R.length;L<Pe;L++){const te=R[L];Ce(te,re),re+=te.length}n.addGroup(j,i.length/3-j,1)}function Ce(j,re){let L=j.length;for(;--L>=0;){const Pe=L;let te=L-1;te<0&&(te=j.length-1);for(let be=0,ae=h+g*2;be<ae;be++){const Ne=B*be,ve=B*(be+1),I=re+Pe+Ne,C=re+te+Ne,z=re+te+ve,Y=re+Pe+ve;He(I,C,z,Y)}}}function le(j,re,L){l.push(j),l.push(re),l.push(L)}function Ie(j,re,L){Oe(j),Oe(re),Oe(L);const Pe=i.length/3,te=y.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);at(te[0]),at(te[1]),at(te[2])}function He(j,re,L,Pe){Oe(j),Oe(re),Oe(Pe),Oe(re),Oe(L),Oe(Pe);const te=i.length/3,be=y.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);at(be[0]),at(be[1]),at(be[3]),at(be[1]),at(be[2]),at(be[3])}function Oe(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function at(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s_(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new bc[i.type]().fromJSON(i)),new th(n,e.options)}}const i_={generateTopUV:function(o,e,t,n,i){const s=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new X(s,r),new X(a,l),new X(c,h)]},generateSideWallUV:function(o,e,t,n,i,s){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new X(r,1-l),new X(c,1-u),new X(d,1-p),new X(v,1-m)]:[new X(a,1-l),new X(h,1-u),new X(f,1-p),new X(g,1-m)]}};function s_(o,e,t){if(t.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];t.shapes.push(s.uuid)}else t.shapes.push(o.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ta extends As{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ta(e.radius,e.detail)}}class Ea extends As{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ea(e.radius,e.detail)}}class vr extends Ue{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const y=m*d-r;for(let _=0;_<c;_++){const x=_*u-s;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const _=y+c*m,x=y+c*(m+1),A=y+1+c*(m+1),M=y+1+c*m;f.push(_,x,M),f.push(x,A,M)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.width,e.height,e.widthSegments,e.heightSegments)}}class fo extends Ue{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new E,p=new X;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=s+g/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const y=m+g,_=y,x=y+n+1,A=y+n+2,M=y+1;a.push(_,x,M),a.push(x,A,M)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class nh extends Ue{constructor(e=new or([new X(0,.5),new X(-.5,-.5),new X(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(i,3)),this.setAttribute("normal",new ue(s,3)),this.setAttribute("uv",new ue(r,2));function c(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const p=d.holes;yi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const y=p[g];yi.isClockWise(y)===!0&&(p[g]=y.reverse())}const v=yi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){const y=f[g];i.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){const y=v[g],_=y[0]+u,x=y[1]+u,A=y[2]+u;n.push(_,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return r_(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const r=t[e.shapes[i]];n.push(r)}return new nh(n,e.curveSegments)}}function r_(o,e){if(e.shapes=[],Array.isArray(o))for(let t=0,n=o.length;t<n;t++){const i=o[t];e.shapes.push(i.uuid)}else e.shapes.push(o.uuid);return e}class Zn extends Ue{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let x=0;m===0&&r===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const M=A/t;u.x=-e*Math.cos(i+M*s)*Math.sin(r+_*a),u.y=e*Math.cos(r+_*a),u.z=e*Math.sin(i+M*s)*Math.sin(r+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(M+x,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const _=h[m][y+1],x=h[m][y],A=h[m+1][y],M=h[m+1][y+1];(m!==0||r>0)&&f.push(_,x,M),(m!==n-1||l<Math.PI)&&f.push(x,A,M)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ih extends As{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ih(e.radius,e.detail)}}class Ca extends Ue{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,y=(i+1)*f+p;r.push(v,g,y),r.push(g,m,y)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class sh extends Ue{constructor(e=1,t=.4,n=64,i=8,s=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:r},n=Math.floor(n),i=Math.floor(i);const a=[],l=[],c=[],h=[],u=new E,d=new E,f=new E,p=new E,v=new E,g=new E,m=new E;for(let _=0;_<=n;++_){const x=_/n*s*Math.PI*2;y(x,s,r,e,f),y(x+.01,s,r,e,p),g.subVectors(p,f),m.addVectors(p,f),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let A=0;A<=i;++A){const M=A/i*Math.PI*2,T=-t*Math.cos(M),S=t*Math.sin(M);u.x=f.x+(T*m.x+S*v.x),u.y=f.y+(T*m.y+S*v.y),u.z=f.z+(T*m.z+S*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(A/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){const A=(i+1)*(_-1)+(x-1),M=(i+1)*_+(x-1),T=(i+1)*_+x,S=(i+1)*(_-1)+x;a.push(A,M,S),a.push(M,T,S)}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2));function y(_,x,A,M,T){const S=Math.cos(_),w=Math.sin(_),b=A/x*_,R=Math.cos(b);T.x=M*(2+R)*.5*S,T.y=M*(2+R)*w*.5,T.z=M*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class rh extends Ue{constructor(e=new bd(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new E,l=new E,c=new X;let h=new E;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function v(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),y(),m()}function g(_){h=e.getPointAt(_/t,h);const x=r.normals[_],A=r.binormals[_];for(let M=0;M<=i;M++){const T=M/i*Math.PI*2,S=Math.sin(T),w=-Math.cos(T);l.x=w*x.x+S*A.x,l.y=w*x.y+S*A.y,l.z=w*x.z+S*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let x=1;x<=i;x++){const A=(i+1)*(_-1)+(x-1),M=(i+1)*_+(x-1),T=(i+1)*_+x,S=(i+1)*(_-1)+x;p.push(A,M,S),p.push(M,T,S)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=i;x++)c.x=_/t,c.y=x/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rh(new bc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class F0 extends Ue{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new E,s=new E;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],d=u.start,f=u.count;for(let p=d,v=d+f;p<v;p+=3)for(let g=0;g<3;g++){const m=a.getX(p+g),y=a.getX(p+(g+1)%3);i.fromBufferAttribute(r,m),s.fromBufferAttribute(r,y),ep(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let c=0;c<3;c++){const h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(r,h),s.fromBufferAttribute(r,u),ep(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function ep(o,e,t){const n=`${o.x},${o.y},${o.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${o.x},${o.y},${o.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var tp=Object.freeze({__proto__:null,BoxGeometry:qt,CapsuleGeometry:Jc,CircleGeometry:bs,ConeGeometry:Ss,CylinderGeometry:wt,DodecahedronGeometry:Qc,EdgesGeometry:I0,ExtrudeGeometry:th,IcosahedronGeometry:Ta,LatheGeometry:Aa,OctahedronGeometry:Ea,PlaneGeometry:vr,PolyhedronGeometry:As,RingGeometry:fo,ShapeGeometry:nh,SphereGeometry:Zn,TetrahedronGeometry:ih,TorusGeometry:Ca,TorusKnotGeometry:sh,TubeGeometry:rh,WireframeGeometry:F0});class N0 extends zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Q(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Sd extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class At extends zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class O0 extends zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Q(16777215),this.specular=new Q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class k0 extends zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Q(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ad extends zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class B0 extends zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oh extends zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Td extends zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class z0 extends zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Q(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}class V0 extends fn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function nr(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function H0(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function G0(o){function e(i,s){return o[i]-o[s]}const t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Uu(o,e,t){const n=o.length,i=new o.constructor(n);for(let s=0,r=0;r!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[r++]=o[a+l]}return i}function Ed(o,e,t,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=o[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=o[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=o[i++];while(s!==void 0)}function o_(o,e,t,n,i=30){const s=o.clone();s.name=e;const r=[];for(let l=0;l<s.tracks.length;++l){const c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*i;if(!(p<t||p>=n)){u.push(c.times[f]);for(let v=0;v<h;++v)d.push(c.values[f*h+v])}}u.length!==0&&(c.times=nr(u,c.times.constructor),c.values=nr(d,c.values.constructor),r.push(c))}s.tracks=r;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s}function a_(o,e=0,t=o,n=30){n<=0&&(n=30);const i=t.tracks.length,s=e/n;for(let r=0;r<i;++r){const a=t.tracks[r],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=o.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const p=a.times.length-1;let v;if(s<=a.times[0]){const m=h,y=u-h;v=a.values.slice(m,y)}else if(s>=a.times[p]){const m=p*u+h,y=m+u-h;v=a.values.slice(m,y)}else{const m=a.createInterpolant(),y=h,_=u-h;m.evaluate(s),v=m.resultBuffer.slice(y,_)}l==="quaternion"&&new ct().fromArray(v).normalize().conjugate().toArray(v);const g=c.times.length;for(let m=0;m<g;++m){const y=m*f+d;if(l==="quaternion")ct.multiplyQuaternionsFlat(c.values,y,v,0,c.values,y);else{const _=f-d*2;for(let x=0;x<_;++x)c.values[y+x]-=v[x]}}}return o.blendMode=ad,o}const l_={convertArray:nr,isTypedArray:H0,getKeyframeOrder:G0,sortedArray:Uu,flattenJSON:Ed,subclip:o_,makeClipAdditive:a_};class po{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class W0 extends po{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qs,endingEnd:Qs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case er:s=e,a=2*t-n;break;case ia:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case er:r=e,l=2*n-t;break;case ia:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*v+.5*p,x=f*g-f*v;for(let A=0;A!==a;++A)s[A]=m*r[h+A]+y*r[c+A]+_*r[l+A]+x*r[u+A];return s}}class Cd extends po{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}}class X0 extends po{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class di{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new X0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new W0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&H0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Il,s=e.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=so;class xr extends di{constructor(e,t,n){super(e,t,n)}}xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=io;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Rd extends di{}Rd.prototype.ValueTypeName="color";class fr extends di{}fr.prototype.ValueTypeName="number";class q0 extends po{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)ct.slerpFlat(s,0,r,c-a,r,c,l);return s}}class pr extends di{InterpolantFactoryMethodLinear(e){return new q0(this.times,this.values,this.getValueSize(),e)}}pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;class _r extends di{constructor(e,t,n){super(e,t,n)}}_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=io;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends di{}mr.prototype.ValueTypeName="vector";class ao{constructor(e="",t=-1,n=[],i=Vc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(h_(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(di.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=G0(l);l=Uu(l,1,h),c=Uu(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new fr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,v){if(f.length!==0){const g=[],m=[];Ed(f,g,m,p),g.length!==0&&v.push(new u(d,g,m))}},i=[],s=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const g=[],m=[];for(let y=0;y!==d[p].morphTargets.length;++y){const _=d[p];g.push(_.time),m.push(_.morphTarget===v?1:0)}i.push(new fr(".morphTargetInfluence["+v+"]",g,m))}l=f.length*r}else{const f=".bones["+t[u].name+"]";n(mr,f+".position",d,"pos",i),n(pr,f+".quaternion",d,"rot",i),n(mr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function c_(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return Rd;case"quaternion":return pr;case"bool":case"boolean":return xr;case"string":return _r}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function h_(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=c_(o.type);if(o.times===void 0){const t=[],n=[];Ed(o.keys,t,n,"value"),o.times=t,o.values=n}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const Xi={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Pd{constructor(e,t,n){const i=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const Y0=new Pd;class wn{constructor(e){this.manager=e!==void 0?e:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}wn.DEFAULT_MATERIAL_NAME="__DEFAULT";const Di={};class u_ extends Error{constructor(e,t){super(e),this.response=t}}class ci extends wn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Xi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:i});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Di[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let M=0,T=h.length;M<T;M++){const S=h[M];S.onProgress&&S.onProgress(A)}m.enqueue(x),y()}},_=>{m.error(_)})}}});return new Response(g)}else throw new u_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Xi.add(e,c);const h=Di[e];delete Di[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Di[e];if(h===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class d_ extends wn{constructor(e){super(e)}load(e,t,n,i){const s=this,r=new ci(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){const t=[];for(let n=0;n<e.length;n++){const i=ao.parse(e[n]);t.push(i)}return t}}class f_ extends wn{constructor(e){super(e)}load(e,t,n,i){const s=this,r=[],a=new $c,l=new ci(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(e[u],function(d){const f=s.parse(d,!0);r[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=tt),a.image=r,a.format=f.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){const d=s.parse(u,!0);if(d.isCubemap){const f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){r[p]={mipmaps:[]};for(let v=0;v<d.mipmapCount;v++)r[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+v]),r[p].format=d.format,r[p].width=d.width,r[p].height=d.height}a.image=r}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=tt),a.format=d.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}}class da extends wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=Xi.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const a=aa("img");function l(){h(),Xi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class p_ extends wn{constructor(e){super(e)}load(e,t,n,i){const s=new ya;s.colorSpace=Tt;const r=new da(this.manager);r.setCrossOrigin(this.crossOrigin),r.setPath(this.path);let a=0;function l(c){r.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}}class m_ extends wn{constructor(e){super(e)}load(e,t,n,i){const s=this,r=new Yn,a=new ci(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:Jt,r.wrapT=c.wrapT!==void 0?c.wrapT:Jt,r.magFilter=c.magFilter!==void 0?c.magFilter:tt,r.minFilter=c.minFilter!==void 0?c.minFilter:tt,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=ln),c.mipmapCount===1&&(r.minFilter=tt),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,i),r}}class $0 extends wn{constructor(e){super(e)}load(e,t,n,i){const s=new St,r=new da(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Ts extends it{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Id extends Ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yh=new _e,np=new E,ip=new E;class Ld{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ip),t.updateMatrixWorld(),Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class g_ extends Ld{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ro*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Dd extends Ts{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new g_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const sp=new _e,Lo=new E,$h=new E;class v_ extends Ld{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new X(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lo),$h.copy(n.position),$h.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($h),n.updateMatrixWorld(),i.makeTranslation(-Lo.x,-Lo.y,-Lo.z),sp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sp)}}class ah extends Ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new v_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yr extends Gc{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class x_ extends Ld{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fa extends Ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new x_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class K0 extends Ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Z0 extends Ts{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class j0{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new E)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,s=e.z,r=this.coefficients;return t.copy(r[0]).multiplyScalar(.282095),t.addScaledVector(r[1],.488603*i),t.addScaledVector(r[2],.488603*s),t.addScaledVector(r[3],.488603*n),t.addScaledVector(r[4],1.092548*(n*i)),t.addScaledVector(r[5],1.092548*(i*s)),t.addScaledVector(r[6],.315392*(3*s*s-1)),t.addScaledVector(r[7],1.092548*(n*s)),t.addScaledVector(r[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,s=e.z,r=this.coefficients;return t.copy(r[0]).multiplyScalar(.886227),t.addScaledVector(r[1],2*.511664*i),t.addScaledVector(r[2],2*.511664*s),t.addScaledVector(r[3],2*.511664*n),t.addScaledVector(r[4],2*.429043*n*i),t.addScaledVector(r[5],2*.429043*i*s),t.addScaledVector(r[6],.743125*s*s-.247708),t.addScaledVector(r[7],2*.429043*n*s),t.addScaledVector(r[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}}class J0 extends Ts{constructor(e=new j0,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}class lh extends wn{constructor(e){super(e),this.textures={}}load(e,t,n,i){const s=this,r=new ci(s.manager);r.setPath(s.path),r.setRequestHeader(s.requestHeader),r.setWithCredentials(s.withCredentials),r.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){const t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}const i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(const s in e.uniforms){const r=e.uniforms[s];switch(i.uniforms[s]={},r.type){case"t":i.uniforms[s].value=n(r.value);break;case"c":i.uniforms[s].value=new Q().setHex(r.value);break;case"v2":i.uniforms[s].value=new X().fromArray(r.value);break;case"v3":i.uniforms[s].value=new E().fromArray(r.value);break;case"v4":i.uniforms[s].value=new Ze().fromArray(r.value);break;case"m3":i.uniforms[s].value=new Xe().fromArray(r.value);break;case"m4":i.uniforms[s].value=new _e().fromArray(r.value);break;default:i.uniforms[s].value=r.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new X().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new X().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return lh.createMaterialFromType(e)}static createMaterialFromType(e){const t={ShadowMaterial:N0,SpriteMaterial:md,RawShaderMaterial:Sd,ShaderMaterial:nt,PointsMaterial:qc,MeshPhysicalMaterial:jn,MeshStandardMaterial:At,MeshPhongMaterial:O0,MeshToonMaterial:k0,MeshNormalMaterial:Ad,MeshLambertMaterial:B0,MeshDepthMaterial:oh,MeshDistanceMaterial:Td,MeshBasicMaterial:hn,MeshMatcapMaterial:z0,LineDashedMaterial:V0,LineBasicMaterial:fn,Material:zt};return new t[e]}}class vs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ra extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Q0 extends wn{constructor(e){super(e)}load(e,t,n,i){const s=this,r=new ci(s.manager);r.setPath(s.path),r.setRequestHeader(s.requestHeader),r.setWithCredentials(s.withCredentials),r.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){const t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];const g=f.interleavedBuffers[p],m=s(f,g.buffer),y=Xr(g.type,m),_=new ba(y,g.stride);return _.uuid=g.uuid,t[p]=_,_}function s(f,p){if(n[p]!==void 0)return n[p];const g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}const r=e.isInstancedBufferGeometry?new Ra:new Ue,a=e.data.index;if(a!==void 0){const f=Xr(a.type,a.array);r.setIndex(new Qe(f,1))}const l=e.data.attributes;for(const f in l){const p=l[f];let v;if(p.isInterleavedBufferAttribute){const g=i(e.data,p.data);v=new Ms(g,p.itemSize,p.offset,p.normalized)}else{const g=Xr(p.type,p.array),m=p.isInstancedBufferAttribute?li:Qe;v=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),r.setAttribute(f,v)}const c=e.data.morphAttributes;if(c)for(const f in c){const p=c[f],v=[];for(let g=0,m=p.length;g<m;g++){const y=p[g];let _;if(y.isInterleavedBufferAttribute){const x=i(e.data,y.data);_=new Ms(x,y.itemSize,y.offset,y.normalized)}else{const x=Xr(y.type,y.array);_=new Qe(x,y.itemSize,y.normalized)}y.name!==void 0&&(_.name=y.name),v.push(_)}r.morphAttributes[f]=v}e.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){const v=u[f];r.addGroup(v.start,v.count,v.materialIndex)}const d=e.data.boundingSphere;if(d!==void 0){const f=new E;d.center!==void 0&&f.fromArray(d.center),r.boundingSphere=new tn(f,d.radius)}return e.name&&(r.name=e.name),e.userData&&(r.userData=e.userData),r}}class __ extends wn{constructor(e){super(e)}load(e,t,n,i){const s=this,r=this.path===""?vs.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;const a=new ci(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(c,t)},n,i)}async loadAsync(e,t){const n=this,i=this.path===""?vs.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;const s=new ci(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);const r=await s.loadAsync(e,t),a=JSON.parse(r),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){const n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),r=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,r),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,s,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(const d in r)if(r[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),r=this.parseTextures(e.textures,s),a=this.parseMaterials(e.materials,r),l=this.parseObject(e.object,i,a,r,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){const t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){const s=new or().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){const n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,r=e.length;s<r;s++){const a=new wa().fromJSON(e[s],i);n[a.uuid]=a}return n}parseGeometries(e,t){const n={};if(e!==void 0){const i=new Q0;for(let s=0,r=e.length;s<r;s++){let a;const l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in tp?a=tp[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){const n={},i={};if(e!==void 0){const s=new lh;s.setTextures(t);for(let r=0,a=e.length;r<a;r++){const l=e[r];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const i=e[n],s=ao.parse(i);t[s.uuid]=s}return t}parseImages(e,t){const n=this,i={};let s;function r(l){return n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return r(h)}else return l.data?{data:Xr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){const l=new Pd(t);s=new da(l),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){const u=e[c],d=u.url;if(Array.isArray(d)){const f=[];for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new Yn(m.data,m.width,m.height)))}i[u.uuid]=new tr(f)}else{const f=a(u.url);i[u.uuid]=new tr(f)}}}return i}async parseImagesAsync(e){const t=this,n={};let i;async function s(r){if(typeof r=="string"){const a=r,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return r.data?{data:Xr(r.type,r.data),width:r.width,height:r.height}:null}if(e!==void 0&&e.length>0){i=new da(this.manager),i.setCrossOrigin(this.crossOrigin);for(let r=0,a=e.length;r<a;r++){const l=e[r],c=l.url;if(Array.isArray(c)){const h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=await s(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Yn(p.data,p.width,p.height)))}n[l.uuid]=new tr(h)}else{const h=await s(l.url);n[l.uuid]=new tr(h)}}}return n}parseTextures(e,t){function n(s,r){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),r[s])}const i={};if(e!==void 0)for(let s=0,r=e.length;s<r;s++){const a=e[s];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);const l=t[a.image],c=l.data;let h;Array.isArray(c)?(h=new ya,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Yn:h=new St,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,y_)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],rp),h.wrapT=n(a.wrap[1],rp)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,op)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,op)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,s){let r;function a(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){const f=[];for(let p=0,v=d.length;p<v;p++){const g=d[p];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(e.type){case"Scene":r=new uo,e.background!==void 0&&(Number.isInteger(e.background)?r.background=new Q(e.background):r.background=c(e.background)),e.environment!==void 0&&(r.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?r.fog=new Wc(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(r.fog=new Ma(e.fog.color,e.fog.density)),e.fog.name!==""&&(r.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(r.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(r.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&r.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(r.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&r.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":r=new Bt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(r.focus=e.focus),e.zoom!==void 0&&(r.zoom=e.zoom),e.filmGauge!==void 0&&(r.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(r.filmOffset=e.filmOffset),e.view!==void 0&&(r.view=Object.assign({},e.view));break;case"OrthographicCamera":r=new yr(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(r.zoom=e.zoom),e.view!==void 0&&(r.view=Object.assign({},e.view));break;case"AmbientLight":r=new K0(e.color,e.intensity);break;case"DirectionalLight":r=new fa(e.color,e.intensity),r.target=e.target||"";break;case"PointLight":r=new ah(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":r=new Z0(e.color,e.intensity,e.width,e.height);break;case"SpotLight":r=new Dd(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),r.target=e.target||"";break;case"HemisphereLight":r=new Id(e.color,e.groundColor,e.intensity);break;case"LightProbe":r=new J0().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),r=new gd(h,u),e.bindMode!==void 0&&(r.bindMode=e.bindMode),e.bindMatrix!==void 0&&r.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(r.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),r=new Te(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);const d=e.count,f=e.instanceMatrix,p=e.instanceColor;r=new Wi(h,u,d),r.instanceMatrix=new li(new Float32Array(f.array),16),p!==void 0&&(r.instanceColor=new li(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),r=new A0(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),r.geometry=h,r.perObjectFrustumCulled=e.perObjectFrustumCulled,r.sortObjects=e.sortObjects,r._drawRanges=e.drawRanges,r._reservedRanges=e.reservedRanges,r._visibility=e.visibility,r._active=e.active,r._bounds=e.bounds.map(v=>{const g=new un;g.min.fromArray(v.boxMin),g.max.fromArray(v.boxMax);const m=new tn;return m.radius=v.sphereRadius,m.center.fromArray(v.sphereCenter),{boxInitialized:v.boxInitialized,box:g,sphereInitialized:v.sphereInitialized,sphere:m}}),r._maxInstanceCount=e.maxInstanceCount,r._maxVertexCount=e.maxVertexCount,r._maxIndexCount=e.maxIndexCount,r._geometryInitialized=e.geometryInitialized,r._geometryCount=e.geometryCount,r._matricesTexture=c(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(r._colorsTexture=c(e.colorsTexture.uuid));break;case"LOD":r=new S0;break;case"Line":r=new Zi(a(e.geometry),l(e.material));break;case"LineLoop":r=new vd(a(e.geometry),l(e.material));break;case"LineSegments":r=new hi(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":r=new Yc(a(e.geometry),l(e.material));break;case"Sprite":r=new w0(l(e.material));break;case"Group":r=new Yt;break;case"Bone":r=new Xc;break;default:r=new it}if(r.uuid=e.uuid,e.name!==void 0&&(r.name=e.name),e.matrix!==void 0?(r.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(r.matrixAutoUpdate=e.matrixAutoUpdate),r.matrixAutoUpdate&&r.matrix.decompose(r.position,r.quaternion,r.scale)):(e.position!==void 0&&r.position.fromArray(e.position),e.rotation!==void 0&&r.rotation.fromArray(e.rotation),e.quaternion!==void 0&&r.quaternion.fromArray(e.quaternion),e.scale!==void 0&&r.scale.fromArray(e.scale)),e.up!==void 0&&r.up.fromArray(e.up),e.castShadow!==void 0&&(r.castShadow=e.castShadow),e.receiveShadow!==void 0&&(r.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(r.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(r.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(r.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(r.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&r.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(r.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(r.visible=e.visible),e.frustumCulled!==void 0&&(r.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(r.renderOrder=e.renderOrder),e.userData!==void 0&&(r.userData=e.userData),e.layers!==void 0&&(r.layers.mask=e.layers),e.children!==void 0){const d=e.children;for(let f=0;f<d.length;f++)r.add(this.parseObject(d[f],t,n,i,s))}if(e.animations!==void 0){const d=e.animations;for(let f=0;f<d.length;f++){const p=d[f];r.animations.push(s[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(r.autoUpdate=e.autoUpdate);const d=e.levels;for(let f=0;f<d.length;f++){const p=d[f],v=r.getObjectByProperty("uuid",p.object);v!==void 0&&r.addLevel(v,p.distance,p.hysteresis)}}return r}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new it}})}}const y_={UVMapping:Uc,CubeReflectionMapping:$i,CubeRefractionMapping:ys,EquirectangularReflectionMapping:ta,EquirectangularRefractionMapping:na,CubeUVReflectionMapping:co},rp={RepeatWrapping:jt,ClampToEdgeWrapping:Jt,MirroredRepeatWrapping:to},op={NearestFilter:Vt,NearestMipmapNearestFilter:Fc,NearestMipmapLinearFilter:Js,LinearFilter:tt,LinearMipmapNearestFilter:Jr,LinearMipmapLinearFilter:ln};class eg extends wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=Xi.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Xi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Xi.add(e,l),s.manager.itemStart(e)}}let pl,Ud=class{static getContext(){return pl===void 0&&(pl=new(window.AudioContext||window.webkitAudioContext)),pl}static setContext(e){pl=e}};class M_ extends wn{constructor(e){super(e)}load(e,t,n,i){const s=this,r=new ci(this.manager);r.setResponseType("arraybuffer"),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,function(l){try{const c=l.slice(0);Ud.getContext().decodeAudioData(c,function(u){t(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),s.manager.itemError(e)}}}const ap=new _e,lp=new _e,Fs=new _e;class b_{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Bt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Bt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Fs.copy(e.projectionMatrix);const i=t.eyeSep/2,s=i*t.near/t.focus,r=t.near*Math.tan(rr*t.fov*.5)/t.zoom;let a,l;lp.elements[12]=-i,ap.elements[12]=i,a=-r*t.aspect+s,l=r*t.aspect+s,Fs.elements[0]=2*t.near/(l-a),Fs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Fs),a=-r*t.aspect-s,l=r*t.aspect-s,Fs.elements[0]=2*t.near/(l-a),Fs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Fs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(lp),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(ap)}}class tg extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Fd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=cp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function cp(){return performance.now()}const Ns=new E,hp=new ct,w_=new E,Os=new E;class S_ extends it{constructor(){super(),this.type="AudioListener",this.context=Ud.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Fd}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Ns,hp,w_),Os.set(0,0,-1).applyQuaternion(hp),t.positionX){const i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ns.x,i),t.positionY.linearRampToValueAtTime(Ns.y,i),t.positionZ.linearRampToValueAtTime(Ns.z,i),t.forwardX.linearRampToValueAtTime(Os.x,i),t.forwardY.linearRampToValueAtTime(Os.y,i),t.forwardZ.linearRampToValueAtTime(Os.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(Ns.x,Ns.y,Ns.z),t.setOrientation(Os.x,Os.y,Os.z,n.x,n.y,n.z)}}class ng extends it{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}}const ks=new E,up=new ct,A_=new E,Bs=new E;class T_ extends ng{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ks,up,A_),Bs.set(0,0,1).applyQuaternion(up);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ks.x,n),t.positionY.linearRampToValueAtTime(ks.y,n),t.positionZ.linearRampToValueAtTime(ks.z,n),t.orientationX.linearRampToValueAtTime(Bs.x,n),t.orientationY.linearRampToValueAtTime(Bs.y,n),t.orientationZ.linearRampToValueAtTime(Bs.z,n)}else t.setPosition(ks.x,ks.y,ks.z),t.setOrientation(Bs.x,Bs.y,Bs.z)}}class E_{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class ig{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;const a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){ct.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const r=this._workIndex*s;ct.multiplyQuaternionsFlat(e,r,e,t,e,n),ct.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){const r=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){const a=t+r;e[a]=e[a]+e[n+r]*i}}}const Nd="\\[\\]\\.:\\/",C_=new RegExp("["+Nd+"]","g"),Od="[^"+Nd+"]",R_="[^"+Nd.replace("\\.","")+"]",P_=/((?:WC+[\/:])*)/.source.replace("WC",Od),I_=/(WCOD+)?/.source.replace("WCOD",R_),L_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),D_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),U_=new RegExp("^"+P_+I_+L_+D_+"$"),F_=["material","materials","bones","map"];class N_{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(C_,"")}static parseTrackName(e){const t=U_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);F_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=N_;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class O_{constructor(){this.isAnimationObjectGroup=!0,this.uuid=kn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,r=s.length;let a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){const d=arguments[h],f=d.uuid;let p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(d);for(let v=0,g=r;v!==g;++v)s[v].push(new ot(d,n[v],i[v]))}else if(p<c){a=e[p];const v=--c,g=e[v];t[g.uuid]=p,e[p]=g,t[f]=v,e[v]=d;for(let m=0,y=r;m!==y;++m){const _=s[m],x=_[v];let A=_[p];_[p]=x,A===void 0&&(A=new ot(d,n[m],i[m])),_[v]=A}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let s=this.nCachedObjects_;for(let r=0,a=arguments.length;r!==a;++r){const l=arguments[r],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){const u=s++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let f=0,p=i;f!==p;++f){const v=n[f],g=v[u],m=v[h];v[h]=g,v[u]=m}}}this.nCachedObjects_=s}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let s=this.nCachedObjects_,r=e.length;for(let a=0,l=arguments.length;a!==l;++a){const c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<s){const d=--s,f=e[d],p=--r,v=e[p];t[f.uuid]=u,e[u]=f,t[v.uuid]=d,e[d]=v,e.pop();for(let g=0,m=i;g!==m;++g){const y=n[g],_=y[d],x=y[p];y[u]=_,y[d]=x,y.pop()}}else{const d=--r,f=e[d];d>0&&(t[f.uuid]=u),e[u]=f,e.pop();for(let p=0,v=i;p!==v;++p){const g=n[p];g[u]=g[d],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){const n=this._bindingsIndicesByPath;let i=n[e];const s=this._bindings;if(i!==void 0)return s[i];const r=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=s.length,n[e]=i,r.push(e),a.push(t),s.push(u);for(let d=h,f=l.length;d!==f;++d){const p=l[d];u[d]=new ot(p,e,t)}return u}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const i=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length-1,l=r[a],c=e[a];t[c]=n,r[n]=l,r.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}}class sg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,r=s.length,a=new Array(r),l={endingStart:Qs,endingEnd:Qs};for(let c=0;c!==r;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=t0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ad:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case Vc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const r=n===n0;if(e===0)return s===-1?i:r&&(s&1)===1?t-i:i;if(n===e0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=er,i.endingEnd=er):(e?i.endingStart=this.zeroSlopeAtStart?er:Qs:i.endingStart=ia,t?i.endingEnd=this.zeroSlopeAtEnd?er:Qs:i.endingEnd=ia)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}const k_=new Float32Array(1);class B_ extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,r=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,r[u]=p;else{if(p=r[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;p=new ig(ot.create(n,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{const a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,r=this._actionsByClip,a=r[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Cd(new Float32Array(2),new Float32Array(2),1,k_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let r=typeof e=="string"?ao.findByName(i,e):e;const a=r!==null?r.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Vc),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new sg(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?ao.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const r=s.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const r in s){const a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class kd{constructor(e){this.value=e}clone(){return new kd(this.value.clone===void 0?this.value:this.value.clone())}}let z_=0;class V_ extends Ti{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:z_++}),this.name="",this.usage=ra,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){const s=Array.isArray(t[n])?t[n]:[t[n]];for(let r=0;r<s.length;r++)this.uniforms.push(s[r].clone())}return this}clone(){return new this.constructor().copy(this)}}class H_ extends ba{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class G_{constructor(e,t,n,i,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const dp=new _e;class W_{constructor(e,t,n=0,i=1/0){this.ray=new ho(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dp),this}intersectObject(e,t=!0,n=[]){return Fu(e,this,n,t),n.sort(fp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Fu(e[i],this,n,t);return n.sort(fp),n}}function fp(o,e){return o.distance-e.distance}function Fu(o,e,t,n){let i=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)Fu(s[r],e,t,!0)}}class X_{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class q_{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}class Bd{constructor(e,t,n,i){Bd.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}const pp=new X;class Y_{constructor(e=new X(1/0,1/0),t=new X(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mp=new E,ml=new E;class $_{constructor(e=new E,t=new E){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){mp.subVectors(e,this.start),ml.subVectors(this.end,this.start);const n=ml.dot(ml);let s=ml.dot(mp)/n;return t&&(s=We(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const gp=new E;class K_ extends it{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new Ue,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let r=0,a=1,l=32;r<l;r++,a++){const c=r/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new ue(i,3));const s=new fn({fog:!1,toneMapped:!1});this.cone=new hi(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),gp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(gp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const rs=new E,gl=new _e,Kh=new _e;class rg extends hi{constructor(e){const t=og(e),n=new Ue,i=[],s=[],r=new Q(0,0,1),a=new Q(0,1,0);for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(r.r,r.g,r.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new ue(i,3)),n.setAttribute("color",new ue(s,3));const l=new fn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Kh.copy(this.root.matrixWorld).invert();for(let s=0,r=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&(gl.multiplyMatrices(Kh,a.matrixWorld),rs.setFromMatrixPosition(gl),i.setXYZ(r,rs.x,rs.y,rs.z),gl.multiplyMatrices(Kh,a.parent.matrixWorld),rs.setFromMatrixPosition(gl),i.setXYZ(r+1,rs.x,rs.y,rs.z),r+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function og(o){const e=[];o.isBone===!0&&e.push(o);for(let t=0;t<o.children.length;t++)e.push.apply(e,og(o.children[t]));return e}class Z_ extends Te{constructor(e,t,n){const i=new Zn(t,4,2),s=new hn({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const j_=new E,vp=new Q,xp=new Q;class J_ extends it{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new Ea(t);i.rotateY(Math.PI*.5),this.material=new hn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const s=i.getAttribute("position"),r=new Float32Array(s.count*3);i.setAttribute("color",new Qe(r,3)),this.add(new Te(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");vp.copy(this.light.color),xp.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){const s=n<i/2?vp:xp;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(j_.setFromMatrixPosition(this.light.matrixWorld).negate())}}class Q_ extends hi{constructor(e=10,t=10,n=4473924,i=8947848){n=new Q(n),i=new Q(i);const s=t/2,r=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=r){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=d===s?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Ue;h.setAttribute("position",new ue(l,3)),h.setAttribute("color",new ue(c,3));const u=new fn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ey extends hi{constructor(e=10,t=16,n=8,i=64,s=4473924,r=8947848){s=new Q(s),r=new Q(r);const a=[],l=[];if(t>1)for(let u=0;u<t;u++){const d=u/t*(Math.PI*2),f=Math.sin(d)*e,p=Math.cos(d)*e;a.push(0,0,0),a.push(f,0,p);const v=u&1?s:r;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){const d=u&1?s:r,f=e-e/n*u;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f;a.push(g,0,m),l.push(d.r,d.g,d.b),v=(p+1)/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f,a.push(g,0,m),l.push(d.r,d.g,d.b)}}const c=new Ue;c.setAttribute("position",new ue(a,3)),c.setAttribute("color",new ue(l,3));const h=new fn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const _p=new E,vl=new E,yp=new E;class ty extends it{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ue;i.setAttribute("position",new ue([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const s=new fn({fog:!1,toneMapped:!1});this.lightPlane=new Zi(i,s),this.add(this.lightPlane),i=new Ue,i.setAttribute("position",new ue([0,0,0,0,0,1],3)),this.targetLine=new Zi(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),_p.setFromMatrixPosition(this.light.matrixWorld),vl.setFromMatrixPosition(this.light.target.matrixWorld),yp.subVectors(vl,_p),this.lightPlane.lookAt(vl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(vl),this.targetLine.scale.z=yp.length()}}const xl=new E,Pt=new Gc;class ny extends hi{constructor(e){const t=new Ue,n=new fn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],r={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,v){l(p),l(v)}function l(p){i.push(0,0,0),s.push(0,0,0),r[p]===void 0&&(r[p]=[]),r[p].push(i.length/3-1)}t.setAttribute("position",new ue(i,3)),t.setAttribute("color",new ue(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=r,this.update();const c=new Q(16755200),h=new Q(16711680),u=new Q(43775),d=new Q(16777215),f=new Q(3355443);this.setColors(c,h,u,d,f)}setColors(e,t,n,i,s){const a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,i=1;Pt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Lt("c",t,e,Pt,0,0,-1),Lt("t",t,e,Pt,0,0,1),Lt("n1",t,e,Pt,-n,-i,-1),Lt("n2",t,e,Pt,n,-i,-1),Lt("n3",t,e,Pt,-n,i,-1),Lt("n4",t,e,Pt,n,i,-1),Lt("f1",t,e,Pt,-n,-i,1),Lt("f2",t,e,Pt,n,-i,1),Lt("f3",t,e,Pt,-n,i,1),Lt("f4",t,e,Pt,n,i,1),Lt("u1",t,e,Pt,n*.7,i*1.1,-1),Lt("u2",t,e,Pt,-n*.7,i*1.1,-1),Lt("u3",t,e,Pt,0,i*2,-1),Lt("cf1",t,e,Pt,-n,0,1),Lt("cf2",t,e,Pt,n,0,1),Lt("cf3",t,e,Pt,0,-i,1),Lt("cf4",t,e,Pt,0,i,1),Lt("cn1",t,e,Pt,-n,0,-1),Lt("cn2",t,e,Pt,n,0,-1),Lt("cn3",t,e,Pt,0,-i,-1),Lt("cn4",t,e,Pt,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function Lt(o,e,t,n,i,s,r){xl.set(i,s,r).unproject(n);const a=e[o];if(a!==void 0){const l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],xl.x,xl.y,xl.z)}}const _l=new un;class iy extends hi{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new Ue;s.setIndex(new Qe(n,1)),s.setAttribute("position",new Qe(i,3)),super(s,new fn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&_l.setFromObject(this.object),_l.isEmpty())return;const t=_l.min,n=_l.max,i=this.geometry.attributes.position,s=i.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class sy extends hi{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Ue;s.setIndex(new Qe(n,1)),s.setAttribute("position",new ue(i,3)),super(s,new fn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class ry extends Zi{constructor(e,t=1,n=16776960){const i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],r=new Ue;r.setAttribute("position",new ue(s,3)),r.computeBoundingSphere(),super(r,new fn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ue;l.setAttribute("position",new ue(a,3)),l.computeBoundingSphere(),this.add(new Te(l,new hn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const Mp=new E;let yl,Zh;class oy extends it{constructor(e=new E(0,0,1),t=new E(0,0,0),n=1,i=16776960,s=n*.2,r=s*.2){super(),this.type="ArrowHelper",yl===void 0&&(yl=new Ue,yl.setAttribute("position",new ue([0,0,0,0,1,0],3)),Zh=new wt(0,.5,1,5,1),Zh.translate(0,-.5,0)),this.position.copy(t),this.line=new Zi(yl,new fn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Te(Zh,new hn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,r)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Mp.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Mp,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class ay extends hi{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ue;i.setAttribute("position",new ue(t,3)),i.setAttribute("color",new ue(n,3));const s=new fn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){const i=new Q,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class ly{constructor(){this.type="ShapePath",this.color=new Q,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new la,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,r){return this.currentPath.bezierCurveTo(e,t,n,i,s,r),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){const y=[];for(let _=0,x=m.length;_<x;_++){const A=m[_],M=new or;M.curves=A.curves,y.push(M)}return y}function n(m,y){const _=y.length;let x=!1;for(let A=_-1,M=0;M<_;A=M++){let T=y[A],S=y[M],w=S.x-T.x,b=S.y-T.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(T=y[M],w=-w,S=y[A],b=-b),m.y<T.y||m.y>S.y)continue;if(m.y===T.y){if(m.x===T.x)return!0}else{const R=b*(m.x-T.x)-w*(m.y-T.y);if(R===0)return!0;if(R<0)continue;x=!x}}else{if(m.y!==T.y)continue;if(S.x<=m.x&&m.x<=T.x||T.x<=m.x&&m.x<=S.x)return!0}}return x}const i=yi.isClockWise,s=this.subPaths;if(s.length===0)return[];let r,a,l;const c=[];if(s.length===1)return a=s[0],l=new or,l.curves=a.curves,c.push(l),c;let h=!i(s[0].getPoints());h=e?!h:h;const u=[],d=[];let f=[],p=0,v;d[p]=void 0,f[p]=[];for(let m=0,y=s.length;m<y;m++)a=s[m],v=a.getPoints(),r=i(v),r=e?!r:r,r?(!h&&d[p]&&p++,d[p]={s:new or,p:v},d[p].s.curves=a.curves,h&&p++,f[p]=[]):f[p].push({h:a,p:v[0]});if(!d[0])return t(s);if(d.length>1){let m=!1,y=0;for(let _=0,x=d.length;_<x;_++)u[_]=[];for(let _=0,x=d.length;_<x;_++){const A=f[_];for(let M=0;M<A.length;M++){const T=A[M];let S=!0;for(let w=0;w<d.length;w++)n(T.p,d[w].p)&&(_!==w&&y++,S?(S=!1,u[w].push(T)):m=!0);S&&u[_].push(T)}}y>0&&m===!1&&(f=u)}let g;for(let m=0,y=d.length;m<y;m++){l=d[m].s,c.push(l),g=f[m];for(let _=0,x=g.length;_<x;_++)l.holes.push(g[_].h)}return c}}class cy extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function hy(o,e){const t=o.image&&o.image.width?o.image.width/o.image.height:1;return t>e?(o.repeat.x=1,o.repeat.y=t/e,o.offset.x=0,o.offset.y=(1-o.repeat.y)/2):(o.repeat.x=e/t,o.repeat.y=1,o.offset.x=(1-o.repeat.x)/2,o.offset.y=0),o}function uy(o,e){const t=o.image&&o.image.width?o.image.width/o.image.height:1;return t>e?(o.repeat.x=e/t,o.repeat.y=1,o.offset.x=(1-o.repeat.x)/2,o.offset.y=0):(o.repeat.x=1,o.repeat.y=t/e,o.offset.x=0,o.offset.y=(1-o.repeat.y)/2),o}function dy(o){return o.repeat.x=1,o.repeat.y=1,o.offset.x=0,o.offset.y=0,o}function Nu(o,e,t,n){const i=fy(n);switch(t){case td:return o*e;case id:return o*e;case sd:return o*e*2;case xa:return o*e/i.components*i.byteLength;case _a:return o*e/i.components*i.byteLength;case rd:return o*e*2/i.components*i.byteLength;case Bc:return o*e*2/i.components*i.byteLength;case nd:return o*e*3/i.components*i.byteLength;case Qt:return o*e*4/i.components*i.byteLength;case zc:return o*e*4/i.components*i.byteLength;case Xo:case qo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Yo:case $o:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Kl:return Math.max(o,16)*Math.max(e,8)/4;case ql:case $l:return Math.max(o,8)*Math.max(e,8)/2;case Zl:case jl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Jl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ko:case fc:case pc:return Math.ceil(o/4)*Math.ceil(e/4)*16;case od:case mc:return Math.ceil(o/4)*Math.ceil(e/4)*8;case gc:case vc:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fy(o){switch(o){case $n:case Ju:return{byteLength:1,components:1};case no:case Qu:case Pn:return{byteLength:2,components:1};case Oc:case kc:return{byteLength:2,components:4};case Ki:case Nc:case cn:return{byteLength:4,components:1};case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}const py={contain:hy,cover:uy,fill:dy,getByteLength:Nu};class my extends Mt{constructor(e=1,t=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ic);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ag(){let o=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=o.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(i),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function gy(o){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(o.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var vy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xy=`#ifdef USE_ALPHAHASH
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
#endif`,_y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,by=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wy=`#ifdef USE_AOMAP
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
#endif`,Sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ay=`#ifdef USE_BATCHING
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
#endif`,Ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Py=`#ifdef USE_IRIDESCENCE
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
#endif`,Iy=`#ifdef USE_BUMPMAP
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zy=`#define PI 3.141592653589793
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
} // validated`,Vy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hy=`vec3 transformedNormal = objectNormal;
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
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",$y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ky=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,Jy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`struct PhysicalMaterial {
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
}`,g1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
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
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,sM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,oM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,wM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,SM=`#define DISTANCE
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
}`,AM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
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
}`,RM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,IM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,UM=`#define MATCAP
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
}`,FM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,OM=`#define NORMAL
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
}`,kM=`#define PHONG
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
}`,BM=`#define PHONG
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
}`,zM=`#define STANDARD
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
}`,VM=`#define STANDARD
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
}`,HM=`#define TOON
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
}`,GM=`#define TOON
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
}`,WM=`uniform float size;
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
}`,XM=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,YM=`uniform vec3 color;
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
}`,$M=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:vy,alphahash_pars_fragment:xy,alphamap_fragment:_y,alphamap_pars_fragment:yy,alphatest_fragment:My,alphatest_pars_fragment:by,aomap_fragment:wy,aomap_pars_fragment:Sy,batching_pars_vertex:Ay,batching_vertex:Ty,begin_vertex:Ey,beginnormal_vertex:Cy,bsdfs:Ry,iridescence_fragment:Py,bumpmap_pars_fragment:Iy,clipping_planes_fragment:Ly,clipping_planes_pars_fragment:Dy,clipping_planes_pars_vertex:Uy,clipping_planes_vertex:Fy,color_fragment:Ny,color_pars_fragment:Oy,color_pars_vertex:ky,color_vertex:By,common:zy,cube_uv_reflection_fragment:Vy,defaultnormal_vertex:Hy,displacementmap_pars_vertex:Gy,displacementmap_vertex:Wy,emissivemap_fragment:Xy,emissivemap_pars_fragment:qy,colorspace_fragment:Yy,colorspace_pars_fragment:$y,envmap_fragment:Ky,envmap_common_pars_fragment:Zy,envmap_pars_fragment:jy,envmap_pars_vertex:Jy,envmap_physical_pars_fragment:c1,envmap_vertex:Qy,fog_vertex:e1,fog_pars_vertex:t1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:a1,lights_pars_begin:l1,lights_toon_fragment:h1,lights_toon_pars_fragment:u1,lights_phong_fragment:d1,lights_phong_pars_fragment:f1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:v1,lights_fragment_end:x1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:b1,map_fragment:w1,map_pars_fragment:S1,map_particle_fragment:A1,map_particle_pars_fragment:T1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:C1,morphinstance_vertex:R1,morphcolor_vertex:P1,morphnormal_vertex:I1,morphtarget_pars_vertex:L1,morphtarget_vertex:D1,normal_fragment_begin:U1,normal_fragment_maps:F1,normal_pars_fragment:N1,normal_pars_vertex:O1,normal_vertex:k1,normalmap_pars_fragment:B1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:G1,opaque_fragment:W1,packing:X1,premultiplied_alpha_fragment:q1,project_vertex:Y1,dithering_fragment:$1,dithering_pars_fragment:K1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:Q1,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:sM,skinnormal_vertex:rM,specularmap_fragment:oM,specularmap_pars_fragment:aM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:hM,transmission_pars_fragment:uM,uv_pars_fragment:dM,uv_pars_vertex:fM,uv_vertex:pM,worldpos_vertex:mM,background_vert:gM,background_frag:vM,backgroundCube_vert:xM,backgroundCube_frag:_M,cube_vert:yM,cube_frag:MM,depth_vert:bM,depth_frag:wM,distanceRGBA_vert:SM,distanceRGBA_frag:AM,equirect_vert:TM,equirect_frag:EM,linedashed_vert:CM,linedashed_frag:RM,meshbasic_vert:PM,meshbasic_frag:IM,meshlambert_vert:LM,meshlambert_frag:DM,meshmatcap_vert:UM,meshmatcap_frag:FM,meshnormal_vert:NM,meshnormal_frag:OM,meshphong_vert:kM,meshphong_frag:BM,meshphysical_vert:zM,meshphysical_frag:VM,meshtoon_vert:HM,meshtoon_frag:GM,points_vert:WM,points_frag:XM,shadow_vert:qM,shadow_frag:YM,sprite_vert:$M,sprite_frag:KM},ce={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},si={basic:{uniforms:xn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:xn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Q(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:xn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:xn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:xn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Q(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:xn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:xn([ce.points,ce.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:xn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:xn([ce.common,ce.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:xn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:xn([ce.sprite,ce.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:xn([ce.common,ce.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:xn([ce.lights,ce.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};si.physical={uniforms:xn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Ml={r:0,b:0,g:0},zs=new In,ZM=new _e;function jM(o,e,t,n,i,s,r){const a=new Q(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const A=p(_);A===null?m(a,l):A&&A.isColor&&(m(A,1),x=!0);const M=o.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(_,x){const A=p(x);A&&(A.isCubeTexture||A.mapping===co)?(h===void 0&&(h=new Te(new qt(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:oo(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zs.copy(x.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(zs)),h.material.toneMapped=je.getTransfer(A.colorSpace)!==gt,(u!==A||d!==A.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=o.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Te(new vr(2,2),new nt({name:"BackgroundMaterial",uniforms:oo(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=je.getTransfer(A.colorSpace)!==gt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=o.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(Ml,_0(o)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g,dispose:y}}function JM(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(b,R,D,U,F){let V=!1;const B=u(U,D,R);s!==B&&(s=B,c(s.object)),V=f(b,U,D,F),V&&p(b,U,D,F),F!==null&&e.update(F,o.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,x(b,R,D,U),F!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return o.createVertexArray()}function c(b){return o.bindVertexArray(b)}function h(b){return o.deleteVertexArray(b)}function u(b,R,D){const U=D.wireframe===!0;let F=n[b.id];F===void 0&&(F={},n[b.id]=F);let V=F[R.id];V===void 0&&(V={},F[R.id]=V);let B=V[U];return B===void 0&&(B=d(l()),V[U]=B),B}function d(b){const R=[],D=[],U=[];for(let F=0;F<t;F++)R[F]=0,D[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,R,D,U){const F=s.attributes,V=R.attributes;let B=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){const fe=F[W];let ye=V[W];if(ye===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),fe===void 0||fe.attribute!==ye||ye&&fe.data!==ye.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function p(b,R,D,U){const F={},V=R.attributes;let B=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){let fe=V[W];fe===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));const ye={};ye.attribute=fe,fe&&fe.data&&(ye.data=fe.data),F[W]=ye,B++}s.attributes=F,s.attributesNum=B,s.index=U}function v(){const b=s.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){const D=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;D[b]=1,U[b]===0&&(o.enableVertexAttribArray(b),U[b]=1),F[b]!==R&&(o.vertexAttribDivisor(b,R),F[b]=R)}function y(){const b=s.newAttributes,R=s.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==b[D]&&(o.disableVertexAttribArray(D),R[D]=0)}function _(b,R,D,U,F,V,B){B===!0?o.vertexAttribIPointer(b,R,D,F,V):o.vertexAttribPointer(b,R,D,U,F,V)}function x(b,R,D,U){v();const F=U.attributes,V=D.getAttributes(),B=R.defaultAttributeValues;for(const J in V){const W=V[J];if(W.location>=0){let ie=F[J];if(ie===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){const fe=ie.normalized,ye=ie.itemSize,Ve=e.get(ie);if(Ve===void 0)continue;const ft=Ve.buffer,K=Ve.type,oe=Ve.bytesPerElement,Ce=K===o.INT||K===o.UNSIGNED_INT||ie.gpuType===Nc;if(ie.isInterleavedBufferAttribute){const le=ie.data,Ie=le.stride,He=ie.offset;if(le.isInstancedInterleavedBuffer){for(let Oe=0;Oe<W.locationSize;Oe++)m(W.location+Oe,le.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)g(W.location+Oe);o.bindBuffer(o.ARRAY_BUFFER,ft);for(let Oe=0;Oe<W.locationSize;Oe++)_(W.location+Oe,ye/W.locationSize,K,fe,Ie*oe,(He+ye/W.locationSize*Oe)*oe,Ce)}else{if(ie.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)m(W.location+le,ie.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let le=0;le<W.locationSize;le++)g(W.location+le);o.bindBuffer(o.ARRAY_BUFFER,ft);for(let le=0;le<W.locationSize;le++)_(W.location+le,ye/W.locationSize,K,fe,ye*oe,ye/W.locationSize*le*oe,Ce)}}else if(B!==void 0){const fe=B[J];if(fe!==void 0)switch(fe.length){case 2:o.vertexAttrib2fv(W.location,fe);break;case 3:o.vertexAttrib3fv(W.location,fe);break;case 4:o.vertexAttrib4fv(W.location,fe);break;default:o.vertexAttrib1fv(W.location,fe)}}}}y()}function A(){S();for(const b in n){const R=n[b];for(const D in R){const U=R[D];for(const F in U)h(U[F].object),delete U[F];delete R[D]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const D in R){const U=R[D];for(const F in U)h(U[F].object),delete U[F];delete R[D]}delete n[b.id]}function T(b){for(const R in n){const D=n[R];if(D[b.id]===void 0)continue;const U=D[b.id];for(const F in U)h(U[F].object),delete U[F];delete D[b.id]}}function S(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function QM(o,e,t){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eb(o,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Qt&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const S=T===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==$n&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==cn&&!S)}function l(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),_=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,M=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:M}}function tb(o){const e=this;let t=null,n=0,i=!1,s=!1;const r=new zi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=o.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{const y=s?0:n,_=y*4;let x=m.clippingState||null;l.value=x,x=h(p,d,_,f);for(let A=0;A!==_;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=f;_!==v;++_,x+=4)r.copy(u[_]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function nb(o){let e=new WeakMap;function t(r,a){return a===ta?r.mapping=$i:a===na&&(r.mapping=ys),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ta||a===na)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new M0(l.height);return c.fromEquirectangularTexture(o,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Yr=4,bp=[.125,.215,.35,.446,.526,.582],Zs=20,jh=new yr,wp=new Q;let Jh=null,Qh=0,eu=0,tu=!1;const Ks=(1+Math.sqrt(5))/2,zr=1/Ks,Sp=[new E(-Ks,zr,0),new E(Ks,zr,0),new E(-zr,0,Ks),new E(zr,0,Ks),new E(0,Ks,-zr),new E(0,Ks,zr),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class pa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jh,Qh,eu),this._renderer.xr.enabled=tu,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tt,minFilter:tt,generateMipmaps:!1,type:Pn,format:Qt,colorSpace:dn,depthBuffer:!1},i=Ap(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(s)),this._blurMaterial=sb(s,e,t)}return i}_compileMaterial(e){const t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,jh)}_sceneToCubeUV(e,t,n,i){const a=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wp),h.toneMapping=_i,h.autoClear=!1;const f=new hn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new Te(new qt,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(wp),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const _=this._cubeSize;bl(i,y*_,m>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===$i||e.mapping===ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tp());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new Te(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;bl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,jh)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Sp[(i-s-1)%Sp.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Te(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):Zs;g>Zs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);const m=[];let y=0;for(let T=0;T<Zs;++T){const S=T/v,w=Math.exp(-S*S/2);m.push(w),T===0?y+=w:T<g&&(y+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;const x=this._sizeLods[i],A=3*x*(i>_-Yr?i-_+Yr:0),M=4*(this._cubeSize-x);bl(t,A,M,3*x,2*x),l.setRenderTarget(t),l.render(u,jh)}}function ib(o){const e=[],t=[],n=[];let i=o;const s=o-Yr+1+bp.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);t.push(a);let l=1/a;r>o-Yr?l=bp[r-o+Yr-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*f),_=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let M=0;M<f;M++){const T=M%3*2/3-1,S=M>2?0:-1,w=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];y.set(w,v*p*M),_.set(d,g*p*M);const b=[M,M,M,M,M,M];x.set(b,m*p*M)}const A=new Ue;A.setAttribute("position",new Qe(y,v)),A.setAttribute("uv",new Qe(_,g)),A.setAttribute("faceIndex",new Qe(x,m)),e.push(A),i>Yr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ap(o,e,t){const n=new Mt(o,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(o,e,t,n,i){o.viewport.set(e,t,n,i),o.scissor.set(e,t,n,i)}function sb(o,e,t){const n=new Float32Array(Zs),i=new E(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zd(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Tp(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zd(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ep(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function zd(){return`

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
	`}function rb(o){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ta||l===na,h=l===$i||l===ys;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new pa(o)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new pa(o)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function ob(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ab(o,e,t,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){const A=y[_+0],M=y[_+1],T=y[_+2];d.push(A,M,M,T,T,A)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const A=_+0,M=_+1,T=_+2;d.push(A,M,M,T,T,A)}}else return;const g=new(f0(d)?pd:fd)(d,1);g.version=v;const m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lb(o,e,t){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,p){p!==0&&(o.drawElementsInstanced(n,f,s,d*r,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*v[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cb(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case o.TRIANGLES:t.triangles+=a*(s/3);break;case o.LINES:t.lines+=a*(s/2);break;case o.LINE_STRIP:t.lines+=a*(s-1);break;case o.LINE_LOOP:t.lines+=a*s;break;case o.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hb(o,e,t){const n=new WeakMap,i=new Ze;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const M=new Float32Array(x*A*4*u),T=new gr(M,x,A,u);T.type=cn,T.needsUpdate=!0;const S=_*4;for(let b=0;b<u;b++){const R=g[b],D=m[b],U=y[b],F=x*A*4*b;for(let V=0;V<R.count;V++){const B=V*S;f===!0&&(i.fromBufferAttribute(R,V),M[F+B+0]=i.x,M[F+B+1]=i.y,M[F+B+2]=i.z,M[F+B+3]=0),p===!0&&(i.fromBufferAttribute(D,V),M[F+B+4]=i.x,M[F+B+5]=i.y,M[F+B+6]=i.z,M[F+B+7]=0),v===!0&&(i.fromBufferAttribute(U,V),M[F+B+8]=i.x,M[F+B+9]=i.y,M[F+B+10]=i.z,M[F+B+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new X(x,A)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(o,"morphTargetBaseInfluence",p),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function ub(o,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const lg=new St,Cp=new Kc(1,1),cg=new gr,hg=new dd,ug=new ya,Rp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);function mo(o,e,t){const n=o[0];if(n<=0||n>0)return o;const i=e*t;let s=Rp[i];if(s===void 0&&(s=new Float32Array(i),Rp[i]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,o[r].toArray(s,a)}return s}function Ht(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function Gt(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function ch(o,e){let t=Pp[e];t===void 0&&(t=new Int32Array(e),Pp[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function db(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function fb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;o.uniform2fv(this.addr,e),Gt(t,e)}}function pb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;o.uniform3fv(this.addr,e),Gt(t,e)}}function mb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;o.uniform4fv(this.addr,e),Gt(t,e)}}function gb(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Dp.set(n),o.uniformMatrix2fv(this.addr,!1,Dp),Gt(t,n)}}function vb(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Lp.set(n),o.uniformMatrix3fv(this.addr,!1,Lp),Gt(t,n)}}function xb(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Ip.set(n),o.uniformMatrix4fv(this.addr,!1,Ip),Gt(t,n)}}function _b(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function yb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;o.uniform2iv(this.addr,e),Gt(t,e)}}function Mb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;o.uniform3iv(this.addr,e),Gt(t,e)}}function bb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;o.uniform4iv(this.addr,e),Gt(t,e)}}function wb(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function Sb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;o.uniform2uiv(this.addr,e),Gt(t,e)}}function Ab(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;o.uniform3uiv(this.addr,e),Gt(t,e)}}function Tb(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;o.uniform4uiv(this.addr,e),Gt(t,e)}}function Eb(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Cp.compareFunction=hd,s=Cp):s=lg,t.setTexture2D(e||s,i)}function Cb(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||hg,i)}function Rb(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ug,i)}function Pb(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||cg,i)}function Ib(o){switch(o){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return vb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return yb;case 35668:case 35672:return Mb;case 35669:case 35673:return bb;case 5125:return wb;case 36294:return Sb;case 36295:return Ab;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(o,e){o.uniform1fv(this.addr,e)}function Db(o,e){const t=mo(e,this.size,2);o.uniform2fv(this.addr,t)}function Ub(o,e){const t=mo(e,this.size,3);o.uniform3fv(this.addr,t)}function Fb(o,e){const t=mo(e,this.size,4);o.uniform4fv(this.addr,t)}function Nb(o,e){const t=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Ob(o,e){const t=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function kb(o,e){const t=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function Bb(o,e){o.uniform1iv(this.addr,e)}function zb(o,e){o.uniform2iv(this.addr,e)}function Vb(o,e){o.uniform3iv(this.addr,e)}function Hb(o,e){o.uniform4iv(this.addr,e)}function Gb(o,e){o.uniform1uiv(this.addr,e)}function Wb(o,e){o.uniform2uiv(this.addr,e)}function Xb(o,e){o.uniform3uiv(this.addr,e)}function qb(o,e){o.uniform4uiv(this.addr,e)}function Yb(o,e,t){const n=this.cache,i=e.length,s=ch(t,i);Ht(n,s)||(o.uniform1iv(this.addr,s),Gt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||lg,s[r])}function $b(o,e,t){const n=this.cache,i=e.length,s=ch(t,i);Ht(n,s)||(o.uniform1iv(this.addr,s),Gt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||hg,s[r])}function Kb(o,e,t){const n=this.cache,i=e.length,s=ch(t,i);Ht(n,s)||(o.uniform1iv(this.addr,s),Gt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||ug,s[r])}function Zb(o,e,t){const n=this.cache,i=e.length,s=ch(t,i);Ht(n,s)||(o.uniform1iv(this.addr,s),Gt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||cg,s[r])}function jb(o){switch(o){case 5126:return Lb;case 35664:return Db;case 35665:return Ub;case 35666:return Fb;case 35674:return Nb;case 35675:return Ob;case 35676:return kb;case 5124:case 35670:return Bb;case 35667:case 35671:return zb;case 35668:case 35672:return Vb;case 35669:case 35673:return Hb;case 5125:return Gb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Zb}}class Jb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ib(t.type)}}class Qb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}}class ew{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const nu=/(\w+)(\])?(\[|\.)?/g;function Up(o,e){o.seq.push(e),o.map[e.id]=e}function tw(o,e,t){const n=o.name,i=n.length;for(nu.lastIndex=0;;){const s=nu.exec(n),r=nu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Up(t,c===void 0?new Jb(a,o,e):new Qb(a,o,e));break}else{let u=t.map[a];u===void 0&&(u=new ew(a),Up(t,u)),t=u}}}class Ll{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);tw(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Fp(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const nw=37297;let iw=0;function sw(o,e){const t=o.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Np=new Xe;function rw(o){je._getMatrix(Np,je.workingColorSpace,o);const e=`mat3( ${Np.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(o)){case sa:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Op(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),i=o.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+sw(o.getShaderSource(e),r)}else return i}function ow(o,e){const t=rw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function aw(o,e){let t;switch(e){case $u:t="Linear";break;case Ku:t="Reinhard";break;case Zu:t="Cineon";break;case Lc:t="ACESFilmic";break;case Dc:t="AgX";break;case ju:t="Neutral";break;case Jm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wl=new E;function lw(){je.getLuminanceCoefficients(wl);const o=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function hw(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uw(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(e,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:o.getAttribLocation(e,r),locationSize:a}}return t}function Wo(o){return o!==""}function kp(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bp(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(o){return o.replace(dw,pw)}const fw=new Map;function pw(o,e){let t=ze[e];if(t===void 0){const n=fw.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ou(t)}const mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(o){return o.replace(mw,gw)}function gw(o,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vp(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===qu?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function xw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case $i:case ys:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _w(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function yw(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case va:e="ENVMAP_BLENDING_MULTIPLY";break;case Zm:e="ENVMAP_BLENDING_MIX";break;case jm:e="ENVMAP_BLENDING_ADD";break}return e}function Mw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bw(o,e,t,n){const i=o.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=vw(t),c=xw(t),h=_w(t),u=yw(t),d=Mw(t),f=cw(t),p=hw(s),v=i.createProgram();let g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(g=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?ze.tonemapping_pars_fragment:"",t.toneMapping!==_i?aw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,ow("linearToOutputTexel",t.outputColorSpace),lw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),r=Ou(r),r=kp(r,t),r=Bp(r,t),a=Ou(a),a=kp(a,t),a=Bp(a,t),r=zp(r),a=zp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+g+r,x=y+m+a,A=Fp(i,i.VERTEX_SHADER,_),M=Fp(i,i.FRAGMENT_SHADER,x);i.attachShader(v,A),i.attachShader(v,M),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(R){if(o.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(A).trim(),F=i.getShaderInfoLog(M).trim();let V=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,A,M);else{const J=Op(i,A,"vertex"),W=Op(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+J+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||F==="")&&(B=!1);B&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(A),i.deleteShader(M),S=new Ll(i,v),w=uw(i,v)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,nw)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iw++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=M,this}let ww=0;class Sw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Aw(e),t.set(e,n)),n}}class Aw{constructor(e){this.id=ww++,this.code=e,this.usedTimes=0}}function Tw(o,e,t,n,i,s,r){const a=new Hc,l=new Sw,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,R,D,U){const F=D.fog,V=U.geometry,B=w.isMeshStandardMaterial?D.environment:null,J=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),W=J&&J.mapping===co?J.image.height:null,ie=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=fe!==void 0?fe.length:0;let Ve=0;V.morphAttributes.position!==void 0&&(Ve=1),V.morphAttributes.normal!==void 0&&(Ve=2),V.morphAttributes.color!==void 0&&(Ve=3);let ft,K,oe,Ce;if(ie){const vt=si[ie];ft=vt.vertexShader,K=vt.fragmentShader}else ft=w.vertexShader,K=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),Ce=l.getFragmentShaderID(w);const le=o.getRenderTarget(),Ie=o.state.buffers.depth.getReversed(),He=U.isInstancedMesh===!0,Oe=U.isBatchedMesh===!0,at=!!w.map,j=!!w.matcap,re=!!J,L=!!w.aoMap,Pe=!!w.lightMap,te=!!w.bumpMap,be=!!w.normalMap,ae=!!w.displacementMap,Ne=!!w.emissiveMap,ve=!!w.metalnessMap,I=!!w.roughnessMap,C=w.anisotropy>0,z=w.clearcoat>0,Y=w.dispersion>0,ee=w.iridescence>0,$=w.sheen>0,Re=w.transmission>0,de=C&&!!w.anisotropyMap,Me=z&&!!w.clearcoatMap,et=z&&!!w.clearcoatNormalMap,se=z&&!!w.clearcoatRoughnessMap,Se=ee&&!!w.iridescenceMap,Fe=ee&&!!w.iridescenceThicknessMap,ke=$&&!!w.sheenColorMap,Ae=$&&!!w.sheenRoughnessMap,st=!!w.specularMap,Ke=!!w.specularColorMap,yt=!!w.specularIntensityMap,N=Re&&!!w.transmissionMap,pe=Re&&!!w.thicknessMap,q=!!w.gradientMap,Z=!!w.alphaMap,xe=w.alphaTest>0,ge=!!w.alphaHash,Ye=!!w.extensions;let Ct=_i;w.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ct=o.toneMapping);const nn={shaderID:ie,shaderType:w.type,shaderName:w.name,vertexShader:ft,fragmentShader:K,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:Ce,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&U._colorsTexture!==null,instancing:He,instancingColor:He&&U.instanceColor!==null,instancingMorph:He&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?o.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:dn,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:j,envMap:re,envMapMode:re&&J.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:Pe,bumpMap:te,normalMap:be,displacementMap:d&&ae,emissiveMap:Ne,normalMapObjectSpace:be&&w.normalMapType===r0,normalMapTangentSpace:be&&w.normalMapType===ws,metalnessMap:ve,roughnessMap:I,anisotropy:C,anisotropyMap:de,clearcoat:z,clearcoatMap:Me,clearcoatNormalMap:et,clearcoatRoughnessMap:se,dispersion:Y,iridescence:ee,iridescenceMap:Se,iridescenceThicknessMap:Fe,sheen:$,sheenColorMap:ke,sheenRoughnessMap:Ae,specularMap:st,specularColorMap:Ke,specularIntensityMap:yt,transmission:Re,transmissionMap:N,thicknessMap:pe,gradientMap:q,opaque:w.transparent===!1&&w.blending===gs&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:xe,alphaHash:ge,combine:w.combine,mapUv:at&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:Pe&&v(w.lightMap.channel),bumpMapUv:te&&v(w.bumpMap.channel),normalMapUv:be&&v(w.normalMap.channel),displacementMapUv:ae&&v(w.displacementMap.channel),emissiveMapUv:Ne&&v(w.emissiveMap.channel),metalnessMapUv:ve&&v(w.metalnessMap.channel),roughnessMapUv:I&&v(w.roughnessMap.channel),anisotropyMapUv:de&&v(w.anisotropyMap.channel),clearcoatMapUv:Me&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(w.sheenRoughnessMap.channel),specularMapUv:st&&v(w.specularMap.channel),specularColorMapUv:Ke&&v(w.specularColorMap.channel),specularIntensityMapUv:yt&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:pe&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(be||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(at||Z),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&R.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ct,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&je.getTransfer(w.map.colorSpace)===gt,decodeVideoTextureEmissive:Ne&&w.emissiveMap.isVideoTexture===!0&&je.getTransfer(w.emissiveMap.colorSpace)===gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ut,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ye&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&w.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function m(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(b,w),_(b,w),b.push(o.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const b=p[w.type];let R;if(b){const D=si[b];R=Kn.clone(D.uniforms)}else R=w.uniforms;return R}function A(w,b){let R;for(let D=0,U=h.length;D<U;D++){const F=h[D];if(F.cacheKey===b){R=F,++R.usedTimes;break}}return R===void 0&&(R=new bw(o,b,w,s),h.push(R)),R}function M(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:S}}function Ew(){let o=new WeakMap;function e(r){return o.has(r)}function t(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Cw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Hp(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Gp(){const o=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,p,v,g){let m=o[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},o[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),e++,m}function a(u,d,f,p,v,g){const m=r(u,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,p,v,g){const m=r(u,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Cw),n.length>1&&n.sort(d||Hp),i.length>1&&i.sort(d||Hp)}function h(){for(let u=e,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Rw(){let o=new WeakMap;function e(n,i){const s=o.get(n);let r;return s===void 0?(r=new Gp,o.set(n,[r])):i>=s.length?(r=new Gp,s.push(r)):r=s[i],r}function t(){o=new WeakMap}return{get:e,dispose:t}}function Pw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Q};break;case"SpotLight":t={position:new E,direction:new E,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new E,halfWidth:new E,halfHeight:new E};break}return o[e.id]=t,t}}}function Iw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Lw=0;function Dw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Uw(o){const e=new Pw,t=Iw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,s=new _e,r=new _e;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,A=0,M=0,T=0;c.sort(Dw);for(let w=0,b=c.length;w<b;w++){const R=c[w],D=R.color,U=R.intensity,F=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],U);T++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,W=t.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=B,f++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(D).multiplyScalar(U),B.distance=F,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[v]=B;const J=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,J.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[v]=J.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=V,x++}v++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(D).multiplyScalar(U),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=B,g++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const J=R.shadow,W=t.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=B,p++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(U),B.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[m]=B,m++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const S=n.hash;(S.directionalLength!==f||S.pointLength!==p||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==y||S.numPointShadows!==_||S.numSpotShadows!==x||S.numSpotMaps!==A||S.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,S.directionalLength=f,S.pointLength=p,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=y,S.numPointShadows=_,S.numSpotShadows=x,S.numSpotMaps=A,S.numLightProbes=T,n.version=Lw++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const _=c[m];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),r.identity(),s.copy(_.matrixWorld),s.premultiply(g),r.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Wp(o){const e=new Uw(o),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Fw(o){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let a;return r===void 0?(a=new Wp(o),e.set(i,[a])):s>=r.length?(a=new Wp(o),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ow=`uniform sampler2D shadow_pass;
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
}`;function kw(o,e,t){let n=new Sa;const i=new X,s=new X,r=new Ze,a=new oh({depthPacking:cd}),l=new Td,c={},h=t.maxTextureSize,u={[Ai]:en,[en]:Ai,[Ut]:Ut},d=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:Nw,fragmentShader:Ow}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ue;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Te(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let m=this.type;this.render=function(M,T,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const w=o.getRenderTarget(),b=o.getActiveCubeFace(),R=o.getActiveMipmapLevel(),D=o.state;D.setBlending(xi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==gi&&this.type===gi,F=m===gi&&this.type!==gi;for(let V=0,B=M.length;V<B;V++){const J=M[V],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ie=W.getFrameExtents();if(i.multiply(ie),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,W.mapSize.y=s.y)),W.map===null||U===!0||F===!0){const ye=this.type!==gi?{minFilter:Vt,magFilter:Vt}:{};W.map!==null&&W.map.dispose(),W.map=new Mt(i.x,i.y,ye),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const fe=W.getViewportCount();for(let ye=0;ye<fe;ye++){const Ve=W.getViewport(ye);r.set(s.x*Ve.x,s.y*Ve.y,s.x*Ve.z,s.y*Ve.w),D.viewport(r),W.updateMatrices(J,ye),n=W.getFrustum(),x(T,S,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===gi&&y(W,S),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,o.setRenderTarget(w,b,R)};function y(M,T){const S=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mt(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,o.setRenderTarget(M.mapPass),o.clear(),o.renderBufferDirect(T,null,S,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,o.setRenderTarget(M.map),o.clear(),o.renderBufferDirect(T,null,S,f,v,null)}function _(M,T,S,w){let b=null;const R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=S.isPointLight===!0?l:a,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=b.uuid,U=T.uuid;let F=c[D];F===void 0&&(F={},c[D]=F);let V=F[U];V===void 0&&(V=b.clone(),F[U]=V,T.addEventListener("dispose",A)),b=V}if(b.visible=T.visible,b.wireframe=T.wireframe,w===gi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=o.properties.get(b);D.light=S}return b}function x(M,T,S,w,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===gi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const U=e.update(M),F=M.material;if(Array.isArray(F)){const V=U.groups;for(let B=0,J=V.length;B<J;B++){const W=V[B],ie=F[W.materialIndex];if(ie&&ie.visible){const fe=_(M,ie,w,b);M.onBeforeShadow(o,M,T,S,U,fe,W),o.renderBufferDirect(S,null,U,fe,M,W),M.onAfterShadow(o,M,T,S,U,fe,W)}}}else if(F.visible){const V=_(M,F,w,b);M.onBeforeShadow(o,M,T,S,U,V,null),o.renderBufferDirect(S,null,U,V,M,null),M.onAfterShadow(o,M,T,S,U,V,null)}}const D=M.children;for(let U=0,F=D.length;U<F;U++)x(D[U],T,S,w,b)}function A(M){M.target.removeEventListener("dispose",A);for(const S in c){const w=c[S],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Bw={[Bl]:zl,[Vl]:Wl,[Hl]:Xl,[cr]:Gl,[zl]:Bl,[Wl]:Vl,[Xl]:Hl,[Gl]:cr};function zw(o,e){function t(){let N=!1;const pe=new Ze;let q=null;const Z=new Ze(0,0,0,0);return{setMask:function(xe){q!==xe&&!N&&(o.colorMask(xe,xe,xe,xe),q=xe)},setLocked:function(xe){N=xe},setClear:function(xe,ge,Ye,Ct,nn){nn===!0&&(xe*=Ct,ge*=Ct,Ye*=Ct),pe.set(xe,ge,Ye,Ct),Z.equals(pe)===!1&&(o.clearColor(xe,ge,Ye,Ct),Z.copy(pe))},reset:function(){N=!1,q=null,Z.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,q=null,Z=null,xe=null;return{setReversed:function(ge){if(pe!==ge){const Ye=e.get("EXT_clip_control");pe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const Ct=xe;xe=null,this.setClear(Ct)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?le(o.DEPTH_TEST):Ie(o.DEPTH_TEST)},setMask:function(ge){q!==ge&&!N&&(o.depthMask(ge),q=ge)},setFunc:function(ge){if(pe&&(ge=Bw[ge]),Z!==ge){switch(ge){case Bl:o.depthFunc(o.NEVER);break;case zl:o.depthFunc(o.ALWAYS);break;case Vl:o.depthFunc(o.LESS);break;case cr:o.depthFunc(o.LEQUAL);break;case Hl:o.depthFunc(o.EQUAL);break;case Gl:o.depthFunc(o.GEQUAL);break;case Wl:o.depthFunc(o.GREATER);break;case Xl:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Z=ge}},setLocked:function(ge){N=ge},setClear:function(ge){xe!==ge&&(pe&&(ge=1-ge),o.clearDepth(ge),xe=ge)},reset:function(){N=!1,q=null,Z=null,xe=null,pe=!1}}}function i(){let N=!1,pe=null,q=null,Z=null,xe=null,ge=null,Ye=null,Ct=null,nn=null;return{setTest:function(vt){N||(vt?le(o.STENCIL_TEST):Ie(o.STENCIL_TEST))},setMask:function(vt){pe!==vt&&!N&&(o.stencilMask(vt),pe=vt)},setFunc:function(vt,Jn,Ei){(q!==vt||Z!==Jn||xe!==Ei)&&(o.stencilFunc(vt,Jn,Ei),q=vt,Z=Jn,xe=Ei)},setOp:function(vt,Jn,Ei){(ge!==vt||Ye!==Jn||Ct!==Ei)&&(o.stencilOp(vt,Jn,Ei),ge=vt,Ye=Jn,Ct=Ei)},setLocked:function(vt){N=vt},setClear:function(vt){nn!==vt&&(o.clearStencil(vt),nn=vt)},reset:function(){N=!1,pe=null,q=null,Z=null,xe=null,ge=null,Ye=null,Ct=null,nn=null}}}const s=new t,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,A=null,M=null,T=new Q(0,0,0),S=0,w=!1,b=null,R=null,D=null,U=null,F=null;const V=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let ie=null,fe={};const ye=o.getParameter(o.SCISSOR_BOX),Ve=o.getParameter(o.VIEWPORT),ft=new Ze().fromArray(ye),K=new Ze().fromArray(Ve);function oe(N,pe,q,Z){const xe=new Uint8Array(4),ge=o.createTexture();o.bindTexture(N,ge),o.texParameteri(N,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(N,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ye=0;Ye<q;Ye++)N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY?o.texImage3D(pe,0,o.RGBA,1,1,Z,0,o.RGBA,o.UNSIGNED_BYTE,xe):o.texImage2D(pe+Ye,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,xe);return ge}const Ce={};Ce[o.TEXTURE_2D]=oe(o.TEXTURE_2D,o.TEXTURE_2D,1),Ce[o.TEXTURE_CUBE_MAP]=oe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[o.TEXTURE_2D_ARRAY]=oe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ce[o.TEXTURE_3D]=oe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),le(o.DEPTH_TEST),r.setFunc(cr),te(!1),be(Tu),le(o.CULL_FACE),L(xi);function le(N){h[N]!==!0&&(o.enable(N),h[N]=!0)}function Ie(N){h[N]!==!1&&(o.disable(N),h[N]=!1)}function He(N,pe){return u[N]!==pe?(o.bindFramebuffer(N,pe),u[N]=pe,N===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=pe),N===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=pe),!0):!1}function Oe(N,pe){let q=f,Z=!1;if(N){q=d.get(pe),q===void 0&&(q=[],d.set(pe,q));const xe=N.textures;if(q.length!==xe.length||q[0]!==o.COLOR_ATTACHMENT0){for(let ge=0,Ye=xe.length;ge<Ye;ge++)q[ge]=o.COLOR_ATTACHMENT0+ge;q.length=xe.length,Z=!0}}else q[0]!==o.BACK&&(q[0]=o.BACK,Z=!0);Z&&o.drawBuffers(q)}function at(N){return p!==N?(o.useProgram(N),p=N,!0):!1}const j={[fs]:o.FUNC_ADD,[Dm]:o.FUNC_SUBTRACT,[Um]:o.FUNC_REVERSE_SUBTRACT};j[Fm]=o.MIN,j[Nm]=o.MAX;const re={[Om]:o.ZERO,[km]:o.ONE,[Bm]:o.SRC_COLOR,[Ol]:o.SRC_ALPHA,[Xm]:o.SRC_ALPHA_SATURATE,[Gm]:o.DST_COLOR,[Vm]:o.DST_ALPHA,[zm]:o.ONE_MINUS_SRC_COLOR,[kl]:o.ONE_MINUS_SRC_ALPHA,[Wm]:o.ONE_MINUS_DST_COLOR,[Hm]:o.ONE_MINUS_DST_ALPHA,[qm]:o.CONSTANT_COLOR,[Ym]:o.ONE_MINUS_CONSTANT_COLOR,[$m]:o.CONSTANT_ALPHA,[Km]:o.ONE_MINUS_CONSTANT_ALPHA};function L(N,pe,q,Z,xe,ge,Ye,Ct,nn,vt){if(N===xi){v===!0&&(Ie(o.BLEND),v=!1);return}if(v===!1&&(le(o.BLEND),v=!0),N!==Lm){if(N!==g||vt!==w){if((m!==fs||x!==fs)&&(o.blendEquation(o.FUNC_ADD),m=fs,x=fs),vt)switch(N){case gs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case _s:o.blendFunc(o.ONE,o.ONE);break;case Eu:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cu:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case _s:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Eu:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cu:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,A=null,M=null,T.set(0,0,0),S=0,g=N,w=vt}return}xe=xe||pe,ge=ge||q,Ye=Ye||Z,(pe!==m||xe!==x)&&(o.blendEquationSeparate(j[pe],j[xe]),m=pe,x=xe),(q!==y||Z!==_||ge!==A||Ye!==M)&&(o.blendFuncSeparate(re[q],re[Z],re[ge],re[Ye]),y=q,_=Z,A=ge,M=Ye),(Ct.equals(T)===!1||nn!==S)&&(o.blendColor(Ct.r,Ct.g,Ct.b,nn),T.copy(Ct),S=nn),g=N,w=!1}function Pe(N,pe){N.side===Ut?Ie(o.CULL_FACE):le(o.CULL_FACE);let q=N.side===en;pe&&(q=!q),te(q),N.blending===gs&&N.transparent===!1?L(xi):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const Z=N.stencilWrite;a.setTest(Z),Z&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(o.SAMPLE_ALPHA_TO_COVERAGE):Ie(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(N){b!==N&&(N?o.frontFace(o.CW):o.frontFace(o.CCW),b=N)}function be(N){N!==Pm?(le(o.CULL_FACE),N!==R&&(N===Tu?o.cullFace(o.BACK):N===Im?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ie(o.CULL_FACE),R=N}function ae(N){N!==D&&(B&&o.lineWidth(N),D=N)}function Ne(N,pe,q){N?(le(o.POLYGON_OFFSET_FILL),(U!==pe||F!==q)&&(o.polygonOffset(pe,q),U=pe,F=q)):Ie(o.POLYGON_OFFSET_FILL)}function ve(N){N?le(o.SCISSOR_TEST):Ie(o.SCISSOR_TEST)}function I(N){N===void 0&&(N=o.TEXTURE0+V-1),ie!==N&&(o.activeTexture(N),ie=N)}function C(N,pe,q){q===void 0&&(ie===null?q=o.TEXTURE0+V-1:q=ie);let Z=fe[q];Z===void 0&&(Z={type:void 0,texture:void 0},fe[q]=Z),(Z.type!==N||Z.texture!==pe)&&(ie!==q&&(o.activeTexture(q),ie=q),o.bindTexture(N,pe||Ce[N]),Z.type=N,Z.texture=pe)}function z(){const N=fe[ie];N!==void 0&&N.type!==void 0&&(o.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{o.compressedTexImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{o.compressedTexImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{o.texSubImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{o.texSubImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{o.texStorage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{o.texStorage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{o.texImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{o.texImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(N){ft.equals(N)===!1&&(o.scissor(N.x,N.y,N.z,N.w),ft.copy(N))}function Ae(N){K.equals(N)===!1&&(o.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function st(N,pe){let q=c.get(pe);q===void 0&&(q=new WeakMap,c.set(pe,q));let Z=q.get(N);Z===void 0&&(Z=o.getUniformBlockIndex(pe,N.name),q.set(N,Z))}function Ke(N,pe){const Z=c.get(pe).get(N);l.get(pe)!==Z&&(o.uniformBlockBinding(pe,Z,N.__bindingPointIndex),l.set(pe,Z))}function yt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ie=null,fe={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,A=null,M=null,T=new Q(0,0,0),S=0,w=!1,b=null,R=null,D=null,U=null,F=null,ft.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:le,disable:Ie,bindFramebuffer:He,drawBuffers:Oe,useProgram:at,setBlending:L,setMaterial:Pe,setFlipSided:te,setCullFace:be,setLineWidth:ae,setPolygonOffset:Ne,setScissorTest:ve,activeTexture:I,bindTexture:C,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:Se,texImage3D:Fe,updateUBOMapping:st,uniformBlockBinding:Ke,texStorage2D:et,texStorage3D:se,texSubImage2D:$,texSubImage3D:Re,compressedTexSubImage2D:de,compressedTexSubImage3D:Me,scissor:ke,viewport:Ae,reset:yt}}function Vw(o,e,t,n,i,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new X,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,C){return f?new OffscreenCanvas(I,C):aa("canvas")}function v(I,C,z){let Y=1;const ee=ve(I);if((ee.width>z||ee.height>z)&&(Y=z/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const $=Math.floor(Y*ee.width),Re=Math.floor(Y*ee.height);u===void 0&&(u=p($,Re));const de=C?p($,Re):u;return de.width=$,de.height=Re,de.getContext("2d").drawImage(I,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Re+")."),de}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){o.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function _(I,C,z,Y,ee=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=C;if(C===o.RED&&(z===o.FLOAT&&($=o.R32F),z===o.HALF_FLOAT&&($=o.R16F),z===o.UNSIGNED_BYTE&&($=o.R8)),C===o.RED_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.R8UI),z===o.UNSIGNED_SHORT&&($=o.R16UI),z===o.UNSIGNED_INT&&($=o.R32UI),z===o.BYTE&&($=o.R8I),z===o.SHORT&&($=o.R16I),z===o.INT&&($=o.R32I)),C===o.RG&&(z===o.FLOAT&&($=o.RG32F),z===o.HALF_FLOAT&&($=o.RG16F),z===o.UNSIGNED_BYTE&&($=o.RG8)),C===o.RG_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.RG8UI),z===o.UNSIGNED_SHORT&&($=o.RG16UI),z===o.UNSIGNED_INT&&($=o.RG32UI),z===o.BYTE&&($=o.RG8I),z===o.SHORT&&($=o.RG16I),z===o.INT&&($=o.RG32I)),C===o.RGB_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.RGB8UI),z===o.UNSIGNED_SHORT&&($=o.RGB16UI),z===o.UNSIGNED_INT&&($=o.RGB32UI),z===o.BYTE&&($=o.RGB8I),z===o.SHORT&&($=o.RGB16I),z===o.INT&&($=o.RGB32I)),C===o.RGBA_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.RGBA8UI),z===o.UNSIGNED_SHORT&&($=o.RGBA16UI),z===o.UNSIGNED_INT&&($=o.RGBA32UI),z===o.BYTE&&($=o.RGBA8I),z===o.SHORT&&($=o.RGBA16I),z===o.INT&&($=o.RGBA32I)),C===o.RGB&&z===o.UNSIGNED_INT_5_9_9_9_REV&&($=o.RGB9_E5),C===o.RGBA){const Re=ee?sa:je.getTransfer(Y);z===o.FLOAT&&($=o.RGBA32F),z===o.HALF_FLOAT&&($=o.RGBA16F),z===o.UNSIGNED_BYTE&&($=Re===gt?o.SRGB8_ALPHA8:o.RGBA8),z===o.UNSIGNED_SHORT_4_4_4_4&&($=o.RGBA4),z===o.UNSIGNED_SHORT_5_5_5_1&&($=o.RGB5_A1)}return($===o.R16F||$===o.R32F||$===o.RG16F||$===o.RG32F||$===o.RGBA16F||$===o.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(I,C){let z;return I?C===null||C===Ki||C===hr?z=o.DEPTH24_STENCIL8:C===cn?z=o.DEPTH32F_STENCIL8:C===no&&(z=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ki||C===hr?z=o.DEPTH_COMPONENT24:C===cn?z=o.DEPTH_COMPONENT32F:C===no&&(z=o.DEPTH_COMPONENT16),z}function A(I,C){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vt&&I.minFilter!==tt?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function M(I){const C=I.target;C.removeEventListener("dispose",M),S(C),C.isVideoTexture&&h.delete(C)}function T(I){const C=I.target;C.removeEventListener("dispose",T),b(C)}function S(I){const C=n.get(I);if(C.__webglInit===void 0)return;const z=I.source,Y=d.get(z);if(Y){const ee=Y[C.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(I),Object.keys(Y).length===0&&d.delete(z)}n.remove(I)}function w(I){const C=n.get(I);o.deleteTexture(C.__webglTexture);const z=I.source,Y=d.get(z);delete Y[C.__cacheKey],r.memory.textures--}function b(I){const C=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(C.__webglFramebuffer[Y]))for(let ee=0;ee<C.__webglFramebuffer[Y].length;ee++)o.deleteFramebuffer(C.__webglFramebuffer[Y][ee]);else o.deleteFramebuffer(C.__webglFramebuffer[Y]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[Y])}else{if(Array.isArray(C.__webglFramebuffer))for(let Y=0;Y<C.__webglFramebuffer.length;Y++)o.deleteFramebuffer(C.__webglFramebuffer[Y]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Y=0;Y<C.__webglColorRenderbuffer.length;Y++)C.__webglColorRenderbuffer[Y]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[Y]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const z=I.textures;for(let Y=0,ee=z.length;Y<ee;Y++){const $=n.get(z[Y]);$.__webglTexture&&(o.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(z[Y])}n.remove(I)}let R=0;function D(){R=0}function U(){const I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function F(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function V(I,C){const z=n.get(I);if(I.isVideoTexture&&ae(I),I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){const Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,I,C);return}}t.bindTexture(o.TEXTURE_2D,z.__webglTexture,o.TEXTURE0+C)}function B(I,C){const z=n.get(I);if(I.version>0&&z.__version!==I.version){K(z,I,C);return}t.bindTexture(o.TEXTURE_2D_ARRAY,z.__webglTexture,o.TEXTURE0+C)}function J(I,C){const z=n.get(I);if(I.version>0&&z.__version!==I.version){K(z,I,C);return}t.bindTexture(o.TEXTURE_3D,z.__webglTexture,o.TEXTURE0+C)}function W(I,C){const z=n.get(I);if(I.version>0&&z.__version!==I.version){oe(z,I,C);return}t.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+C)}const ie={[jt]:o.REPEAT,[Jt]:o.CLAMP_TO_EDGE,[to]:o.MIRRORED_REPEAT},fe={[Vt]:o.NEAREST,[Fc]:o.NEAREST_MIPMAP_NEAREST,[Js]:o.NEAREST_MIPMAP_LINEAR,[tt]:o.LINEAR,[Jr]:o.LINEAR_MIPMAP_NEAREST,[ln]:o.LINEAR_MIPMAP_LINEAR},ye={[o0]:o.NEVER,[d0]:o.ALWAYS,[a0]:o.LESS,[hd]:o.LEQUAL,[l0]:o.EQUAL,[u0]:o.GEQUAL,[c0]:o.GREATER,[h0]:o.NOTEQUAL};function Ve(I,C){if(C.type===cn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===tt||C.magFilter===Jr||C.magFilter===Js||C.magFilter===ln||C.minFilter===tt||C.minFilter===Jr||C.minFilter===Js||C.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,ie[C.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,ie[C.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,ie[C.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,fe[C.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,fe[C.minFilter]),C.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,ye[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Vt||C.minFilter!==Js&&C.minFilter!==ln||C.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ft(I,C){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",M));const Y=C.source;let ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));const $=F(C);if($!==I.__cacheKey){ee[$]===void 0&&(ee[$]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ee[$].usedTimes++;const Re=ee[I.__cacheKey];Re!==void 0&&(ee[I.__cacheKey].usedTimes--,Re.usedTimes===0&&w(C)),I.__cacheKey=$,I.__webglTexture=ee[$].texture}return z}function K(I,C,z){let Y=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Y=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Y=o.TEXTURE_3D);const ee=ft(I,C),$=C.source;t.bindTexture(Y,I.__webglTexture,o.TEXTURE0+z);const Re=n.get($);if($.version!==Re.__version||ee===!0){t.activeTexture(o.TEXTURE0+z);const de=je.getPrimaries(je.workingColorSpace),Me=C.colorSpace===Vi?null:je.getPrimaries(C.colorSpace),et=C.colorSpace===Vi||de===Me?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let se=v(C.image,!1,i.maxTextureSize);se=Ne(C,se);const Se=s.convert(C.format,C.colorSpace),Fe=s.convert(C.type);let ke=_(C.internalFormat,Se,Fe,C.colorSpace,C.isVideoTexture);Ve(Y,C);let Ae;const st=C.mipmaps,Ke=C.isVideoTexture!==!0,yt=Re.__version===void 0||ee===!0,N=$.dataReady,pe=A(C,se);if(C.isDepthTexture)ke=x(C.format===ur,C.type),yt&&(Ke?t.texStorage2D(o.TEXTURE_2D,1,ke,se.width,se.height):t.texImage2D(o.TEXTURE_2D,0,ke,se.width,se.height,0,Se,Fe,null));else if(C.isDataTexture)if(st.length>0){Ke&&yt&&t.texStorage2D(o.TEXTURE_2D,pe,ke,st[0].width,st[0].height);for(let q=0,Z=st.length;q<Z;q++)Ae=st[q],Ke?N&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Se,Fe,Ae.data):t.texImage2D(o.TEXTURE_2D,q,ke,Ae.width,Ae.height,0,Se,Fe,Ae.data);C.generateMipmaps=!1}else Ke?(yt&&t.texStorage2D(o.TEXTURE_2D,pe,ke,se.width,se.height),N&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,se.width,se.height,Se,Fe,se.data)):t.texImage2D(o.TEXTURE_2D,0,ke,se.width,se.height,0,Se,Fe,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ke&&yt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,pe,ke,st[0].width,st[0].height,se.depth);for(let q=0,Z=st.length;q<Z;q++)if(Ae=st[q],C.format!==Qt)if(Se!==null)if(Ke){if(N)if(C.layerUpdates.size>0){const xe=Nu(Ae.width,Ae.height,C.format,C.type);for(const ge of C.layerUpdates){const Ye=Ae.data.subarray(ge*xe/Ae.data.BYTES_PER_ELEMENT,(ge+1)*xe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,ge,Ae.width,Ae.height,1,Se,Ye)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,se.depth,Se,Ae.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,q,ke,Ae.width,Ae.height,se.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?N&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,se.depth,Se,Fe,Ae.data):t.texImage3D(o.TEXTURE_2D_ARRAY,q,ke,Ae.width,Ae.height,se.depth,0,Se,Fe,Ae.data)}else{Ke&&yt&&t.texStorage2D(o.TEXTURE_2D,pe,ke,st[0].width,st[0].height);for(let q=0,Z=st.length;q<Z;q++)Ae=st[q],C.format!==Qt?Se!==null?Ke?N&&t.compressedTexSubImage2D(o.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Se,Ae.data):t.compressedTexImage2D(o.TEXTURE_2D,q,ke,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?N&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Se,Fe,Ae.data):t.texImage2D(o.TEXTURE_2D,q,ke,Ae.width,Ae.height,0,Se,Fe,Ae.data)}else if(C.isDataArrayTexture)if(Ke){if(yt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,pe,ke,se.width,se.height,se.depth),N)if(C.layerUpdates.size>0){const q=Nu(se.width,se.height,C.format,C.type);for(const Z of C.layerUpdates){const xe=se.data.subarray(Z*q/se.data.BYTES_PER_ELEMENT,(Z+1)*q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,Se,Fe,xe)}C.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,Fe,se.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,ke,se.width,se.height,se.depth,0,Se,Fe,se.data);else if(C.isData3DTexture)Ke?(yt&&t.texStorage3D(o.TEXTURE_3D,pe,ke,se.width,se.height,se.depth),N&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,Fe,se.data)):t.texImage3D(o.TEXTURE_3D,0,ke,se.width,se.height,se.depth,0,Se,Fe,se.data);else if(C.isFramebufferTexture){if(yt)if(Ke)t.texStorage2D(o.TEXTURE_2D,pe,ke,se.width,se.height);else{let q=se.width,Z=se.height;for(let xe=0;xe<pe;xe++)t.texImage2D(o.TEXTURE_2D,xe,ke,q,Z,0,Se,Fe,null),q>>=1,Z>>=1}}else if(st.length>0){if(Ke&&yt){const q=ve(st[0]);t.texStorage2D(o.TEXTURE_2D,pe,ke,q.width,q.height)}for(let q=0,Z=st.length;q<Z;q++)Ae=st[q],Ke?N&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,Se,Fe,Ae):t.texImage2D(o.TEXTURE_2D,q,ke,Se,Fe,Ae);C.generateMipmaps=!1}else if(Ke){if(yt){const q=ve(se);t.texStorage2D(o.TEXTURE_2D,pe,ke,q.width,q.height)}N&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Se,Fe,se)}else t.texImage2D(o.TEXTURE_2D,0,ke,Se,Fe,se);g(C)&&m(Y),Re.__version=$.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function oe(I,C,z){if(C.image.length!==6)return;const Y=ft(I,C),ee=C.source;t.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+z);const $=n.get(ee);if(ee.version!==$.__version||Y===!0){t.activeTexture(o.TEXTURE0+z);const Re=je.getPrimaries(je.workingColorSpace),de=C.colorSpace===Vi?null:je.getPrimaries(C.colorSpace),Me=C.colorSpace===Vi||Re===de?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const et=C.isCompressedTexture||C.image[0].isCompressedTexture,se=C.image[0]&&C.image[0].isDataTexture,Se=[];for(let Z=0;Z<6;Z++)!et&&!se?Se[Z]=v(C.image[Z],!0,i.maxCubemapSize):Se[Z]=se?C.image[Z].image:C.image[Z],Se[Z]=Ne(C,Se[Z]);const Fe=Se[0],ke=s.convert(C.format,C.colorSpace),Ae=s.convert(C.type),st=_(C.internalFormat,ke,Ae,C.colorSpace),Ke=C.isVideoTexture!==!0,yt=$.__version===void 0||Y===!0,N=ee.dataReady;let pe=A(C,Fe);Ve(o.TEXTURE_CUBE_MAP,C);let q;if(et){Ke&&yt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,pe,st,Fe.width,Fe.height);for(let Z=0;Z<6;Z++){q=Se[Z].mipmaps;for(let xe=0;xe<q.length;xe++){const ge=q[xe];C.format!==Qt?ke!==null?Ke?N&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,st,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,ge.width,ge.height,ke,Ae,ge.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,st,ge.width,ge.height,0,ke,Ae,ge.data)}}}else{if(q=C.mipmaps,Ke&&yt){q.length>0&&pe++;const Z=ve(Se[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,pe,st,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){Ke?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Se[Z].width,Se[Z].height,ke,Ae,Se[Z].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,st,Se[Z].width,Se[Z].height,0,ke,Ae,Se[Z].data);for(let xe=0;xe<q.length;xe++){const Ye=q[xe].image[Z].image;Ke?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,Ye.width,Ye.height,ke,Ae,Ye.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,st,Ye.width,Ye.height,0,ke,Ae,Ye.data)}}else{Ke?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ke,Ae,Se[Z]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,st,ke,Ae,Se[Z]);for(let xe=0;xe<q.length;xe++){const ge=q[xe];Ke?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,ke,Ae,ge.image[Z]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,st,ke,Ae,ge.image[Z])}}}g(C)&&m(o.TEXTURE_CUBE_MAP),$.__version=ee.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Ce(I,C,z,Y,ee,$){const Re=s.convert(z.format,z.colorSpace),de=s.convert(z.type),Me=_(z.internalFormat,Re,de,z.colorSpace),et=n.get(C),se=n.get(z);if(se.__renderTarget=C,!et.__hasExternalTextures){const Se=Math.max(1,C.width>>$),Fe=Math.max(1,C.height>>$);ee===o.TEXTURE_3D||ee===o.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Me,Se,Fe,C.depth,0,Re,de,null):t.texImage2D(ee,$,Me,Se,Fe,0,Re,de,null)}t.bindFramebuffer(o.FRAMEBUFFER,I),be(C)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Y,ee,se.__webglTexture,0,te(C)):(ee===o.TEXTURE_2D||ee>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Y,ee,se.__webglTexture,$),t.bindFramebuffer(o.FRAMEBUFFER,null)}function le(I,C,z){if(o.bindRenderbuffer(o.RENDERBUFFER,I),C.depthBuffer){const Y=C.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,$=x(C.stencilBuffer,ee),Re=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,de=te(C);be(C)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,de,$,C.width,C.height):z?o.renderbufferStorageMultisample(o.RENDERBUFFER,de,$,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,$,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Re,o.RENDERBUFFER,I)}else{const Y=C.textures;for(let ee=0;ee<Y.length;ee++){const $=Y[ee],Re=s.convert($.format,$.colorSpace),de=s.convert($.type),Me=_($.internalFormat,Re,de,$.colorSpace),et=te(C);z&&be(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,et,Me,C.width,C.height):be(C)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,et,Me,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Me,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ie(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(C.depthTexture);Y.__renderTarget=C,(!Y.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);const ee=Y.__webglTexture,$=te(C);if(C.depthTexture.format===sr)be(C)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ee,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ee,0);else if(C.depthTexture.format===ur)be(C)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ee,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(I){const C=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const Y=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Y){const ee=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),C.__depthDisposeCallback=ee}C.__boundDepthTexture=Y}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ie(C.__webglFramebuffer,I)}else if(z){C.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[Y]),C.__webglDepthbuffer[Y]===void 0)C.__webglDepthbuffer[Y]=o.createRenderbuffer(),le(C.__webglDepthbuffer[Y],I,!1);else{const ee=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[Y];o.bindRenderbuffer(o.RENDERBUFFER,$),o.framebufferRenderbuffer(o.FRAMEBUFFER,ee,o.RENDERBUFFER,$)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),le(C.__webglDepthbuffer,I,!1);else{const Y=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ee=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ee),o.framebufferRenderbuffer(o.FRAMEBUFFER,Y,o.RENDERBUFFER,ee)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Oe(I,C,z){const Y=n.get(I);C!==void 0&&Ce(Y.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),z!==void 0&&He(I)}function at(I){const C=I.texture,z=n.get(I),Y=n.get(C);I.addEventListener("dispose",T);const ee=I.textures,$=I.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(Y.__webglTexture===void 0&&(Y.__webglTexture=o.createTexture()),Y.__version=C.version,r.memory.textures++),$){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(C.mipmaps&&C.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Me=0;Me<C.mipmaps.length;Me++)z.__webglFramebuffer[de][Me]=o.createFramebuffer()}else z.__webglFramebuffer[de]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<C.mipmaps.length;de++)z.__webglFramebuffer[de]=o.createFramebuffer()}else z.__webglFramebuffer=o.createFramebuffer();if(Re)for(let de=0,Me=ee.length;de<Me;de++){const et=n.get(ee[de]);et.__webglTexture===void 0&&(et.__webglTexture=o.createTexture(),r.memory.textures++)}if(I.samples>0&&be(I)===!1){z.__webglMultisampledFramebuffer=o.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ee.length;de++){const Me=ee[de];z.__webglColorRenderbuffer[de]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const et=s.convert(Me.format,Me.colorSpace),se=s.convert(Me.type),Se=_(Me.internalFormat,et,se,Me.colorSpace,I.isXRRenderTarget===!0),Fe=te(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Fe,Se,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.RENDERBUFFER,z.__webglColorRenderbuffer[de])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=o.createRenderbuffer(),le(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if($){t.bindTexture(o.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(o.TEXTURE_CUBE_MAP,C);for(let de=0;de<6;de++)if(C.mipmaps&&C.mipmaps.length>0)for(let Me=0;Me<C.mipmaps.length;Me++)Ce(z.__webglFramebuffer[de][Me],I,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Me);else Ce(z.__webglFramebuffer[de],I,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(C)&&m(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let de=0,Me=ee.length;de<Me;de++){const et=ee[de],se=n.get(et);t.bindTexture(o.TEXTURE_2D,se.__webglTexture),Ve(o.TEXTURE_2D,et),Ce(z.__webglFramebuffer,I,et,o.COLOR_ATTACHMENT0+de,o.TEXTURE_2D,0),g(et)&&m(o.TEXTURE_2D)}t.unbindTexture()}else{let de=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),Ve(de,C),C.mipmaps&&C.mipmaps.length>0)for(let Me=0;Me<C.mipmaps.length;Me++)Ce(z.__webglFramebuffer[Me],I,C,o.COLOR_ATTACHMENT0,de,Me);else Ce(z.__webglFramebuffer,I,C,o.COLOR_ATTACHMENT0,de,0);g(C)&&m(de),t.unbindTexture()}I.depthBuffer&&He(I)}function j(I){const C=I.textures;for(let z=0,Y=C.length;z<Y;z++){const ee=C[z];if(g(ee)){const $=y(I),Re=n.get(ee).__webglTexture;t.bindTexture($,Re),m($),t.unbindTexture()}}}const re=[],L=[];function Pe(I){if(I.samples>0){if(be(I)===!1){const C=I.textures,z=I.width,Y=I.height;let ee=o.COLOR_BUFFER_BIT;const $=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=n.get(I),de=C.length>1;if(de)for(let Me=0;Me<C.length;Me++)t.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Me,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Me,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Me=0;Me<C.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=o.STENCIL_BUFFER_BIT)),de){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);const et=n.get(C[Me]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,et,0)}o.blitFramebuffer(0,0,z,Y,0,0,z,Y,ee,o.NEAREST),l===!0&&(re.length=0,L.length=0,re.push(o.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(re.push($),L.push($),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,L)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),de)for(let Me=0;Me<C.length;Me++){t.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Me,o.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);const et=n.get(C[Me]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Me,o.TEXTURE_2D,et,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const C=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function te(I){return Math.min(i.maxSamples,I.samples)}function be(I){const C=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ae(I){const C=r.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function Ne(I,C){const z=I.colorSpace,Y=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==dn&&z!==Vi&&(je.getTransfer(z)===gt?(Y!==Qt||ee!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),C}function ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=be}function dg(o,e){function t(n,i=Vi){let s;const r=je.getTransfer(i);if(n===$n)return o.UNSIGNED_BYTE;if(n===Oc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return o.BYTE;if(n===Qu)return o.SHORT;if(n===no)return o.UNSIGNED_SHORT;if(n===Nc)return o.INT;if(n===Ki)return o.UNSIGNED_INT;if(n===cn)return o.FLOAT;if(n===Pn)return o.HALF_FLOAT;if(n===td)return o.ALPHA;if(n===nd)return o.RGB;if(n===Qt)return o.RGBA;if(n===id)return o.LUMINANCE;if(n===sd)return o.LUMINANCE_ALPHA;if(n===sr)return o.DEPTH_COMPONENT;if(n===ur)return o.DEPTH_STENCIL;if(n===xa)return o.RED;if(n===_a)return o.RED_INTEGER;if(n===rd)return o.RG;if(n===Bc)return o.RG_INTEGER;if(n===zc)return o.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===$o)if(r===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===$l||n===Kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===jl||n===Jl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===jl)return r===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jl)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ql)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===fc||n===pc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ko)return r===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===mc||n===gc||n===vc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ko)return s.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}const Hw={type:"move"};class iu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hw)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ww=`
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

}`;class Xw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new St,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new nt({vertexShader:Gw,fragmentShader:Ww,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qw extends Ti{constructor(e,t){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=new Xw,g=t.getContextAttributes();let m=null,y=null;const _=[],x=[],A=new X;let M=null;const T=new Bt;T.viewport=new Ze;const S=new Bt;S.viewport=new Ze;const w=[T,S],b=new tg;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=_[K];return oe===void 0&&(oe=new iu,_[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=_[K];return oe===void 0&&(oe=new iu,_[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=_[K];return oe===void 0&&(oe=new iu,_[K]=oe),oe.getHandSpace()};function U(K){const oe=x.indexOf(K.inputSource);if(oe===-1)return;const Ce=_[oe];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,c||r),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",V);for(let K=0;K<_.length;K++){const oe=x[K];oe!==null&&(x[K]=null,_[K].disconnect(oe))}R=null,D=null,v.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mt(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,Ce=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?ur:sr,Ce=g.stencil?hr:Ki);const Ie={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Mt(d.textureWidth,d.textureHeight,{format:Qt,type:$n,depthTexture:new Kc(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(K){for(let oe=0;oe<K.removed.length;oe++){const Ce=K.removed[oe],le=x.indexOf(Ce);le>=0&&(x[le]=null,_[le].disconnect(Ce))}for(let oe=0;oe<K.added.length;oe++){const Ce=K.added[oe];let le=x.indexOf(Ce);if(le===-1){for(let He=0;He<_.length;He++)if(He>=x.length){x.push(Ce),le=He;break}else if(x[He]===null){x[He]=Ce,le=He;break}if(le===-1)break}const Ie=_[le];Ie&&Ie.connect(Ce)}}const B=new E,J=new E;function W(K,oe,Ce){B.setFromMatrixPosition(oe.matrixWorld),J.setFromMatrixPosition(Ce.matrixWorld);const le=B.distanceTo(J),Ie=oe.projectionMatrix.elements,He=Ce.projectionMatrix.elements,Oe=Ie[14]/(Ie[10]-1),at=Ie[14]/(Ie[10]+1),j=(Ie[9]+1)/Ie[5],re=(Ie[9]-1)/Ie[5],L=(Ie[8]-1)/Ie[0],Pe=(He[8]+1)/He[0],te=Oe*L,be=Oe*Pe,ae=le/(-L+Pe),Ne=ae*-L;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const ve=Oe+ae,I=at+ae,C=te-Ne,z=be+(le-Ne),Y=j*at/I*ve,ee=re*at/I*ve;K.projectionMatrix.makePerspective(C,z,Y,ee,ve,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ie(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let oe=K.near,Ce=K.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(Ce=v.depthFar)),b.near=S.near=T.near=oe,b.far=S.far=T.far=Ce,(R!==b.near||D!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,D=b.far),T.layers.mask=K.layers.mask|2,S.layers.mask=K.layers.mask|4,b.layers.mask=T.layers.mask|S.layers.mask;const le=K.parent,Ie=b.cameras;ie(b,le);for(let He=0;He<Ie.length;He++)ie(Ie[He],le);Ie.length===2?W(b,T,S):b.projectionMatrix.copy(T.projectionMatrix),fe(K,b,le)};function fe(K,oe,Ce){Ce===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ro*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ye=null;function Ve(K,oe){if(h=oe.getViewerPose(c||r),p=oe,h!==null){const Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let le=!1;Ce.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let He=0;He<Ce.length;He++){const Oe=Ce[He];let at=null;if(f!==null)at=f.getViewport(Oe);else{const re=u.getViewSubImage(d,Oe);at=re.viewport,He===0&&(e.setRenderTargetTextures(y,re.colorTexture,d.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(y))}let j=w[He];j===void 0&&(j=new Bt,j.layers.enable(He),j.viewport=new Ze,w[He]=j),j.matrix.fromArray(Oe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Oe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(at.x,at.y,at.width,at.height),He===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(j)}const Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const He=u.getDepthInformation(Ce[0]);He&&He.isValid&&He.texture&&v.init(e,He,i.renderState)}}for(let Ce=0;Ce<_.length;Ce++){const le=x[Ce],Ie=_[Ce];le!==null&&Ie!==void 0&&Ie.update(le,oe,c||r)}ye&&ye(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}const ft=new ag;ft.setAnimationLoop(Ve),this.setAnimationLoop=function(K){ye=K},this.dispose=function(){}}}const Vs=new In,Yw=new _e;function $w(o,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_0(o)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===en&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===en&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Vs.copy(x),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),g.envMapRotation.value.setFromMatrix4(Yw.makeRotationFromEuler(Vs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kw(o,e,t,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=i[y.id];x===void 0&&(p(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));const A=_.program;n.updateUBOMapping(y,A);const M=e.render.frame;s[y.id]!==M&&(d(y),s[y.id]=M)}function h(y){const _=u();y.__bindingPointIndex=_;const x=o.createBuffer(),A=y.__size,M=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,A,M),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=i[y.id],x=y.uniforms,A=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,_);for(let M=0,T=x.length;M<T;M++){const S=Array.isArray(x[M])?x[M]:[x[M]];for(let w=0,b=S.length;w<b;w++){const R=S[w];if(f(R,M,w,A)===!0){const D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let V=0;V<U.length;V++){const B=U[V],J=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,D+F,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,D,R.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(y,_,x,A){const M=y.value,T=_+"_"+x;if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:A[T]=M.clone(),!0;{const S=A[T];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return A[T]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function p(y){const _=y.uniforms;let x=0;const A=16;for(let T=0,S=_.length;T<S;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,R=w.length;b<R;b++){const D=w[b],U=Array.isArray(D.value)?D.value:[D.value];for(let F=0,V=U.length;F<V;F++){const B=U[F],J=v(B),W=x%A,ie=W%J.boundary,fe=W+ie;x+=ie,fe!==0&&A-fe<J.storage&&(x+=A-fe),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=J.storage}}}const M=x%A;return M>0&&(x+=A-M),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),o.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class fg{constructor(e={}){const{canvas:t=p0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=_i,this.toneMappingExposure=1;const x=this;let A=!1,M=0,T=0,S=null,w=-1,b=null;const R=new Ze,D=new Ze;let U=null;const F=new Q(0);let V=0,B=t.width,J=t.height,W=1,ie=null,fe=null;const ye=new Ze(0,0,B,J),Ve=new Ze(0,0,B,J);let ft=!1;const K=new Sa;let oe=!1,Ce=!1;const le=new _e,Ie=new _e,He=new E,Oe=new Ze,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function re(){return S===null?W:1}let L=n;function Pe(P,O){return t.getContext(P,O)}try{const P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ic}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),L===null){const O="webgl2";if(L=Pe(O,P),L===null)throw Pe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let te,be,ae,Ne,ve,I,C,z,Y,ee,$,Re,de,Me,et,se,Se,Fe,ke,Ae,st,Ke,yt,N;function pe(){te=new ob(L),te.init(),Ke=new dg(L,te),be=new eb(L,te,e,Ke),ae=new zw(L,te),be.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),Ne=new cb(L),ve=new Ew,I=new Vw(L,te,ae,ve,be,Ke,Ne),C=new nb(x),z=new rb(x),Y=new gy(L),yt=new JM(L,Y),ee=new ab(L,Y,Ne,yt),$=new ub(L,ee,Y,Ne),ke=new hb(L,be,I),se=new tb(ve),Re=new Tw(x,C,z,te,be,yt,se),de=new $w(x,ve),Me=new Rw,et=new Fw(te),Fe=new jM(x,C,z,ae,$,f,l),Se=new kw(x,$,be),N=new Kw(L,Ne,be,ae),Ae=new QM(L,te,Ne),st=new lb(L,te,Ne),Ne.programs=Re.programs,x.capabilities=be,x.extensions=te,x.properties=ve,x.renderLists=Me,x.shadowMap=Se,x.state=ae,x.info=Ne}pe();const q=new qw(x,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(P){P!==void 0&&(W=P,this.setSize(B,J,!1))},this.getSize=function(P){return P.set(B,J)},this.setSize=function(P,O,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,J=O,t.width=Math.floor(P*W),t.height=Math.floor(O*W),H===!0&&(t.style.width=P+"px",t.style.height=O+"px"),this.setViewport(0,0,P,O)},this.getDrawingBufferSize=function(P){return P.set(B*W,J*W).floor()},this.setDrawingBufferSize=function(P,O,H){B=P,J=O,W=H,t.width=Math.floor(P*H),t.height=Math.floor(O*H),this.setViewport(0,0,P,O)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(ye)},this.setViewport=function(P,O,H,G){P.isVector4?ye.set(P.x,P.y,P.z,P.w):ye.set(P,O,H,G),ae.viewport(R.copy(ye).multiplyScalar(W).round())},this.getScissor=function(P){return P.copy(Ve)},this.setScissor=function(P,O,H,G){P.isVector4?Ve.set(P.x,P.y,P.z,P.w):Ve.set(P,O,H,G),ae.scissor(D.copy(Ve).multiplyScalar(W).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(P){ae.setScissorTest(ft=P)},this.setOpaqueSort=function(P){ie=P},this.setTransparentSort=function(P){fe=P},this.getClearColor=function(P){return P.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(P=!0,O=!0,H=!0){let G=0;if(P){let k=!1;if(S!==null){const ne=S.texture.format;k=ne===zc||ne===Bc||ne===_a}if(k){const ne=S.texture.type,me=ne===$n||ne===Ki||ne===no||ne===hr||ne===Oc||ne===kc,we=Fe.getClearColor(),Ee=Fe.getClearAlpha(),Be=we.r,Ge=we.g,Le=we.b;me?(p[0]=Be,p[1]=Ge,p[2]=Le,p[3]=Ee,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=Be,v[1]=Ge,v[2]=Le,v[3]=Ee,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}O&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),Me.dispose(),et.dispose(),ve.dispose(),C.dispose(),z.dispose(),$.dispose(),yt.dispose(),N.dispose(),Re.dispose(),q.dispose(),q.removeEventListener("sessionstart",af),q.removeEventListener("sessionend",lf),Es.stop()};function Z(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=Ne.autoReset,O=Se.enabled,H=Se.autoUpdate,G=Se.needsUpdate,k=Se.type;pe(),Ne.autoReset=P,Se.enabled=O,Se.autoUpdate=H,Se.needsUpdate=G,Se.type=k}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ye(P){const O=P.target;O.removeEventListener("dispose",Ye),Ct(O)}function Ct(P){nn(P),ve.remove(P)}function nn(P){const O=ve.get(P).programs;O!==void 0&&(O.forEach(function(H){Re.releaseProgram(H)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,O,H,G,k,ne){O===null&&(O=at);const me=k.isMesh&&k.matrixWorld.determinant()<0,we=Gg(P,O,H,G,k);ae.setMaterial(G,me);let Ee=H.index,Be=1;if(G.wireframe===!0){if(Ee=ee.getWireframeAttribute(H),Ee===void 0)return;Be=2}const Ge=H.drawRange,Le=H.attributes.position;let lt=Ge.start*Be,pt=(Ge.start+Ge.count)*Be;ne!==null&&(lt=Math.max(lt,ne.start*Be),pt=Math.min(pt,(ne.start+ne.count)*Be)),Ee!==null?(lt=Math.max(lt,0),pt=Math.min(pt,Ee.count)):Le!=null&&(lt=Math.max(lt,0),pt=Math.min(pt,Le.count));const Ft=pt-lt;if(Ft<0||Ft===1/0)return;yt.setup(k,G,we,H,Ee);let Rt,ht=Ae;if(Ee!==null&&(Rt=Y.get(Ee),ht=st,ht.setIndex(Rt)),k.isMesh)G.wireframe===!0?(ae.setLineWidth(G.wireframeLinewidth*re()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(k.isLine){let De=G.linewidth;De===void 0&&(De=1),ae.setLineWidth(De*re()),k.isLineSegments?ht.setMode(L.LINES):k.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else k.isPoints?ht.setMode(L.POINTS):k.isSprite&&ht.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const De=k._multiDrawStarts,$t=k._multiDrawCounts,mt=k._multiDrawCount,Qn=Ee?Y.get(Ee).bytesPerElement:1,br=ve.get(G).currentProgram.getUniforms();for(let Dn=0;Dn<mt;Dn++)br.setValue(L,"_gl_DrawID",Dn),ht.render(De[Dn]/Qn,$t[Dn])}else if(k.isInstancedMesh)ht.renderInstances(lt,Ft,k.count);else if(H.isInstancedBufferGeometry){const De=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,$t=Math.min(H.instanceCount,De);ht.renderInstances(lt,Ft,$t)}else ht.render(lt,Ft)};function vt(P,O,H){P.transparent===!0&&P.side===Ut&&P.forceSinglePass===!1?(P.side=en,P.needsUpdate=!0,La(P,O,H),P.side=Ai,P.needsUpdate=!0,La(P,O,H),P.side=Ut):La(P,O,H)}this.compile=function(P,O,H=null){H===null&&(H=P),m=et.get(H),m.init(O),_.push(m),H.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),P!==H&&P.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const G=new Set;return P.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ne=k.material;if(ne)if(Array.isArray(ne))for(let me=0;me<ne.length;me++){const we=ne[me];vt(we,H,k),G.add(we)}else vt(ne,H,k),G.add(ne)}),_.pop(),m=null,G},this.compileAsync=function(P,O,H=null){const G=this.compile(P,O,H);return new Promise(k=>{function ne(){if(G.forEach(function(me){ve.get(me).currentProgram.isReady()&&G.delete(me)}),G.size===0){k(P);return}setTimeout(ne,10)}te.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Jn=null;function Ei(P){Jn&&Jn(P)}function af(){Es.stop()}function lf(){Es.start()}const Es=new ag;Es.setAnimationLoop(Ei),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(P){Jn=P,q.setAnimationLoop(P),P===null?Es.stop():Es.start()},q.addEventListener("sessionstart",af),q.addEventListener("sessionend",lf),this.render=function(P,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,O,S),m=et.get(P,_.length),m.init(O),_.push(m),Ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Ie),Ce=this.localClippingEnabled,oe=se.init(this.clippingPlanes,Ce),g=Me.get(P,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){const ne=x.xr.getDepthSensingMesh();ne!==null&&ph(ne,O,-1/0,x.sortObjects)}ph(P,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ie,fe),j=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,j&&Fe.addToRenderList(g,P),this.info.render.frame++,oe===!0&&se.beginShadows();const H=m.state.shadowsArray;Se.render(H,P,O),oe===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,k=g.transmissive;if(m.setupLights(),O.isArrayCamera){const ne=O.cameras;if(k.length>0)for(let me=0,we=ne.length;me<we;me++){const Ee=ne[me];hf(G,k,P,Ee)}j&&Fe.render(P);for(let me=0,we=ne.length;me<we;me++){const Ee=ne[me];cf(g,P,Ee,Ee.viewport)}}else k.length>0&&hf(G,k,P,O),j&&Fe.render(P),cf(g,P,O);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(x,P,O),yt.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],oe===!0&&se.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ph(P,O,H,G){if(P.visible===!1)return;if(P.layers.test(O.layers)){if(P.isGroup)H=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(O);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){G&&Oe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ie);const me=$.update(P),we=P.material;we.visible&&g.push(P,me,we,H,Oe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){const me=$.update(P),we=P.material;if(G&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Oe.copy(P.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Oe.copy(me.boundingSphere.center)),Oe.applyMatrix4(P.matrixWorld).applyMatrix4(Ie)),Array.isArray(we)){const Ee=me.groups;for(let Be=0,Ge=Ee.length;Be<Ge;Be++){const Le=Ee[Be],lt=we[Le.materialIndex];lt&&lt.visible&&g.push(P,me,lt,H,Oe.z,Le)}}else we.visible&&g.push(P,me,we,H,Oe.z,null)}}const ne=P.children;for(let me=0,we=ne.length;me<we;me++)ph(ne[me],O,H,G)}function cf(P,O,H,G){const k=P.opaque,ne=P.transmissive,me=P.transparent;m.setupLightsView(H),oe===!0&&se.setGlobalState(x.clippingPlanes,H),G&&ae.viewport(R.copy(G)),k.length>0&&Ia(k,O,H),ne.length>0&&Ia(ne,O,H),me.length>0&&Ia(me,O,H),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function hf(P,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Mt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Pn:$n,minFilter:ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const ne=m.state.transmissionRenderTarget[G.id],me=G.viewport||R;ne.setSize(me.z,me.w);const we=x.getRenderTarget();x.setRenderTarget(ne),x.getClearColor(F),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),j&&Fe.render(H);const Ee=x.toneMapping;x.toneMapping=_i;const Be=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),oe===!0&&se.setGlobalState(x.clippingPlanes,G),Ia(P,H,G),I.updateMultisampleRenderTarget(ne),I.updateRenderTargetMipmap(ne),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Le=0,lt=O.length;Le<lt;Le++){const pt=O[Le],Ft=pt.object,Rt=pt.geometry,ht=pt.material,De=pt.group;if(ht.side===Ut&&Ft.layers.test(G.layers)){const $t=ht.side;ht.side=en,ht.needsUpdate=!0,uf(Ft,H,G,Rt,ht,De),ht.side=$t,ht.needsUpdate=!0,Ge=!0}}Ge===!0&&(I.updateMultisampleRenderTarget(ne),I.updateRenderTargetMipmap(ne))}x.setRenderTarget(we),x.setClearColor(F,V),Be!==void 0&&(G.viewport=Be),x.toneMapping=Ee}function Ia(P,O,H){const G=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ne=P.length;k<ne;k++){const me=P[k],we=me.object,Ee=me.geometry,Be=G===null?me.material:G,Ge=me.group;we.layers.test(H.layers)&&uf(we,O,H,Ee,Be,Ge)}}function uf(P,O,H,G,k,ne){P.onBeforeRender(x,O,H,G,k,ne),P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),k.onBeforeRender(x,O,H,G,P,ne),k.transparent===!0&&k.side===Ut&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,x.renderBufferDirect(H,O,G,k,P,ne),k.side=Ai,k.needsUpdate=!0,x.renderBufferDirect(H,O,G,k,P,ne),k.side=Ut):x.renderBufferDirect(H,O,G,k,P,ne),P.onAfterRender(x,O,H,G,k,ne)}function La(P,O,H){O.isScene!==!0&&(O=at);const G=ve.get(P),k=m.state.lights,ne=m.state.shadowsArray,me=k.state.version,we=Re.getParameters(P,k.state,ne,O,H),Ee=Re.getProgramCacheKey(we);let Be=G.programs;G.environment=P.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(P.isMeshStandardMaterial?z:C).get(P.envMap||G.environment),G.envMapRotation=G.environment!==null&&P.envMap===null?O.environmentRotation:P.envMapRotation,Be===void 0&&(P.addEventListener("dispose",Ye),Be=new Map,G.programs=Be);let Ge=Be.get(Ee);if(Ge!==void 0){if(G.currentProgram===Ge&&G.lightsStateVersion===me)return ff(P,we),Ge}else we.uniforms=Re.getUniforms(P),P.onBeforeCompile(we,x),Ge=Re.acquireProgram(we,Ee),Be.set(Ee,Ge),G.uniforms=we.uniforms;const Le=G.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Le.clippingPlanes=se.uniform),ff(P,we),G.needsLights=Xg(P),G.lightsStateVersion=me,G.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Ge,G.uniformsList=null,Ge}function df(P){if(P.uniformsList===null){const O=P.currentProgram.getUniforms();P.uniformsList=Ll.seqWithValue(O.seq,P.uniforms)}return P.uniformsList}function ff(P,O){const H=ve.get(P);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Gg(P,O,H,G,k){O.isScene!==!0&&(O=at),I.resetTextureUnits();const ne=O.fog,me=G.isMeshStandardMaterial?O.environment:null,we=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:dn,Ee=(G.isMeshStandardMaterial?z:C).get(G.envMap||me),Be=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ge=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!H.morphAttributes.position,lt=!!H.morphAttributes.normal,pt=!!H.morphAttributes.color;let Ft=_i;G.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ft=x.toneMapping);const Rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=Rt!==void 0?Rt.length:0,De=ve.get(G),$t=m.state.lights;if(oe===!0&&(Ce===!0||P!==b)){const pn=P===b&&G.id===w;se.setState(G,P,pn)}let mt=!1;G.version===De.__version?(De.needsLights&&De.lightsStateVersion!==$t.state.version||De.outputColorSpace!==we||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==Ee||G.fog===!0&&De.fog!==ne||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==Be||De.vertexTangents!==Ge||De.morphTargets!==Le||De.morphNormals!==lt||De.morphColors!==pt||De.toneMapping!==Ft||De.morphTargetsCount!==ht)&&(mt=!0):(mt=!0,De.__version=G.version);let Qn=De.currentProgram;mt===!0&&(Qn=La(G,O,k));let br=!1,Dn=!1,yo=!1;const bt=Qn.getUniforms(),Bn=De.uniforms;if(ae.useProgram(Qn.program)&&(br=!0,Dn=!0,yo=!0),G.id!==w&&(w=G.id,Dn=!0),br||b!==P){ae.buffers.depth.getReversed()?(le.copy(P.projectionMatrix),Xv(le),qv(le),bt.setValue(L,"projectionMatrix",le)):bt.setValue(L,"projectionMatrix",P.projectionMatrix),bt.setValue(L,"viewMatrix",P.matrixWorldInverse);const Sn=bt.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,He.setFromMatrixPosition(P.matrixWorld)),be.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,Dn=!0,yo=!0)}if(k.isSkinnedMesh){bt.setOptional(L,k,"bindMatrix"),bt.setOptional(L,k,"bindMatrixInverse");const pn=k.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),bt.setValue(L,"boneTexture",pn.boneTexture,I))}k.isBatchedMesh&&(bt.setOptional(L,k,"batchingTexture"),bt.setValue(L,"batchingTexture",k._matricesTexture,I),bt.setOptional(L,k,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",k._indirectTexture,I),bt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",k._colorsTexture,I));const zn=H.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ke.update(k,H,Qn),(Dn||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,bt.setValue(L,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Bn.envMap.value=Ee,Bn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Bn.envMapIntensity.value=O.environmentIntensity),Dn&&(bt.setValue(L,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&Wg(Bn,yo),ne&&G.fog===!0&&de.refreshFogUniforms(Bn,ne),de.refreshMaterialUniforms(Bn,G,W,J,m.state.transmissionRenderTarget[P.id]),Ll.upload(L,df(De),Bn,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ll.upload(L,df(De),Bn,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(L,"center",k.center),bt.setValue(L,"modelViewMatrix",k.modelViewMatrix),bt.setValue(L,"normalMatrix",k.normalMatrix),bt.setValue(L,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const pn=G.uniformsGroups;for(let Sn=0,mh=pn.length;Sn<mh;Sn++){const Cs=pn[Sn];N.update(Cs,Qn),N.bind(Cs,Qn)}}return Qn}function Wg(P,O){P.ambientLightColor.needsUpdate=O,P.lightProbe.needsUpdate=O,P.directionalLights.needsUpdate=O,P.directionalLightShadows.needsUpdate=O,P.pointLights.needsUpdate=O,P.pointLightShadows.needsUpdate=O,P.spotLights.needsUpdate=O,P.spotLightShadows.needsUpdate=O,P.rectAreaLights.needsUpdate=O,P.hemisphereLights.needsUpdate=O}function Xg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,O,H){ve.get(P.texture).__webglTexture=O,ve.get(P.depthTexture).__webglTexture=H;const G=ve.get(P);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,O){const H=ve.get(P);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(P,O=0,H=0){S=P,M=O,T=H;let G=!0,k=null,ne=!1,me=!1;if(P){const Ee=ve.get(P);if(Ee.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Ee.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Ee.__hasExternalTextures)I.rebindTextures(P,ve.get(P.texture).__webglTexture,ve.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Le=P.depthTexture;if(Ee.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(P.width!==Le.image.width||P.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(me=!0);const Ge=ve.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?k=Ge[O][H]:k=Ge[O],ne=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?k=ve.get(P).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[H]:k=Ge,R.copy(P.viewport),D.copy(P.scissor),U=P.scissorTest}else R.copy(ye).multiplyScalar(W).floor(),D.copy(Ve).multiplyScalar(W).floor(),U=ft;if(ae.bindFramebuffer(L.FRAMEBUFFER,k)&&G&&ae.drawBuffers(P,k),ae.viewport(R),ae.scissor(D),ae.setScissorTest(U),ne){const Ee=ve.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,H)}else if(me){const Ee=ve.get(P.texture),Be=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,H||0,Be)}w=-1},this.readRenderTargetPixels=function(P,O,H,G,k,ne,me){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){ae.bindFramebuffer(L.FRAMEBUFFER,we);try{const Ee=P.texture,Be=Ee.format,Ge=Ee.type;if(!be.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=P.width-G&&H>=0&&H<=P.height-k&&L.readPixels(O,H,G,k,Ke.convert(Be),Ke.convert(Ge),ne)}finally{const Ee=S!==null?ve.get(S).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(P,O,H,G,k,ne,me){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){const Ee=P.texture,Be=Ee.format,Ge=Ee.type;if(!be.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=P.width-G&&H>=0&&H<=P.height-k){ae.bindFramebuffer(L.FRAMEBUFFER,we);const Le=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Le),L.bufferData(L.PIXEL_PACK_BUFFER,ne.byteLength,L.STREAM_READ),L.readPixels(O,H,G,k,Ke.convert(Be),Ke.convert(Ge),0);const lt=S!==null?ve.get(S).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,lt);const pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Wv(L,pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Le),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ne),L.deleteBuffer(Le),L.deleteSync(pt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,O=null,H=0){P.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,P=arguments[1]);const G=Math.pow(2,-H),k=Math.floor(P.image.width*G),ne=Math.floor(P.image.height*G),me=O!==null?O.x:0,we=O!==null?O.y:0;I.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,me,we,k,ne),ae.unbindTexture()};const qg=L.createFramebuffer(),Yg=L.createFramebuffer();this.copyTextureToTexture=function(P,O,H=null,G=null,k=0,ne=null){P.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1],O=arguments[2],ne=arguments[3]||0,H=null),ne===null&&(k!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=k,k=0):ne=0);let me,we,Ee,Be,Ge,Le,lt,pt,Ft;const Rt=P.isCompressedTexture?P.mipmaps[ne]:P.image;if(H!==null)me=H.max.x-H.min.x,we=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,Be=H.min.x,Ge=H.min.y,Le=H.isBox3?H.min.z:0;else{const zn=Math.pow(2,-k);me=Math.floor(Rt.width*zn),we=Math.floor(Rt.height*zn),P.isDataArrayTexture?Ee=Rt.depth:P.isData3DTexture?Ee=Math.floor(Rt.depth*zn):Ee=1,Be=0,Ge=0,Le=0}G!==null?(lt=G.x,pt=G.y,Ft=G.z):(lt=0,pt=0,Ft=0);const ht=Ke.convert(O.format),De=Ke.convert(O.type);let $t;O.isData3DTexture?(I.setTexture3D(O,0),$t=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),$t=L.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),$t=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const mt=L.getParameter(L.UNPACK_ROW_LENGTH),Qn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),br=L.getParameter(L.UNPACK_SKIP_PIXELS),Dn=L.getParameter(L.UNPACK_SKIP_ROWS),yo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Le);const bt=P.isDataArrayTexture||P.isData3DTexture,Bn=O.isDataArrayTexture||O.isData3DTexture;if(P.isDepthTexture){const zn=ve.get(P),pn=ve.get(O),Sn=ve.get(zn.__renderTarget),mh=ve.get(pn.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,mh.__webglFramebuffer);for(let Cs=0;Cs<Ee;Cs++)bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(P).__webglTexture,k,Le+Cs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(O).__webglTexture,ne,Ft+Cs)),L.blitFramebuffer(Be,Ge,me,we,lt,pt,me,we,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||P.isRenderTargetTexture||ve.has(P)){const zn=ve.get(P),pn=ve.get(O);ae.bindFramebuffer(L.READ_FRAMEBUFFER,qg),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yg);for(let Sn=0;Sn<Ee;Sn++)bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zn.__webglTexture,k,Le+Sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zn.__webglTexture,k),Bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,ne,Ft+Sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,ne),k!==0?L.blitFramebuffer(Be,Ge,me,we,lt,pt,me,we,L.COLOR_BUFFER_BIT,L.NEAREST):Bn?L.copyTexSubImage3D($t,ne,lt,pt,Ft+Sn,Be,Ge,me,we):L.copyTexSubImage2D($t,ne,lt,pt,Be,Ge,me,we);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Bn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D($t,ne,lt,pt,Ft,me,we,Ee,ht,De,Rt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D($t,ne,lt,pt,Ft,me,we,Ee,ht,Rt.data):L.texSubImage3D($t,ne,lt,pt,Ft,me,we,Ee,ht,De,Rt):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ne,lt,pt,me,we,ht,De,Rt.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ne,lt,pt,Rt.width,Rt.height,ht,Rt.data):L.texSubImage2D(L.TEXTURE_2D,ne,lt,pt,me,we,ht,De,Rt);L.pixelStorei(L.UNPACK_ROW_LENGTH,mt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,br),L.pixelStorei(L.UNPACK_SKIP_ROWS,Dn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,yo),ne===0&&O.generateMipmaps&&L.generateMipmap($t),ae.unbindTexture()},this.copyTextureToTexture3D=function(P,O,H=null,G=null,k=0){return P.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,P=arguments[2],O=arguments[3],k=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,O,H,G,k)},this.initRenderTarget=function(P){ve.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),ae.unbindTexture()},this.resetState=function(){M=0,T=0,S=null,ae.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const Zw=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Lc,AddEquation:fs,AddOperation:jm,AdditiveAnimationBlendMode:ad,AdditiveBlending:_s,AgXToneMapping:Dc,AlphaFormat:td,AlwaysCompare:d0,AlwaysDepth:zl,AlwaysStencilFunc:Pu,AmbientLight:K0,AnimationAction:sg,AnimationClip:ao,AnimationLoader:d_,AnimationMixer:B_,AnimationObjectGroup:O_,AnimationUtils:l_,ArcCurve:E0,ArrayCamera:tg,ArrowHelper:oy,AttachedBindMode:Ru,Audio:ng,AudioAnalyser:E_,AudioContext:Ud,AudioListener:S_,AudioLoader:M_,AxesHelper:ay,BackSide:en,BasicDepthPacking:s0,BasicShadowMap:jg,BatchedMesh:A0,Bone:Xc,BooleanKeyframeTrack:xr,Box2:Y_,Box3:un,Box3Helper:sy,BoxGeometry:qt,BoxHelper:iy,BufferAttribute:Qe,BufferGeometry:Ue,BufferGeometryLoader:Q0,ByteType:Ju,Cache:Xi,Camera:Gc,CameraHelper:ny,CanvasTexture:T0,CapsuleGeometry:Jc,CatmullRomCurve3:jc,CineonToneMapping:Zu,CircleGeometry:bs,ClampToEdgeWrapping:Jt,Clock:Fd,Color:Q,ColorKeyframeTrack:Rd,ColorManagement:je,CompressedArrayTexture:Ix,CompressedCubeTexture:Lx,CompressedTexture:$c,CompressedTextureLoader:f_,ConeGeometry:Ss,ConstantAlphaFactor:$m,ConstantColorFactor:qm,Controls:cy,CubeCamera:y0,CubeReflectionMapping:$i,CubeRefractionMapping:ys,CubeTexture:ya,CubeTextureLoader:p_,CubeUVReflectionMapping:co,CubicBezierCurve:_d,CubicBezierCurve3:C0,CubicInterpolant:W0,CullFaceBack:Tu,CullFaceFront:Im,CullFaceFrontBack:Zg,CullFaceNone:Pm,Curve:ui,CurvePath:P0,CustomBlending:Lm,CustomToneMapping:Jm,CylinderGeometry:wt,Cylindrical:q_,Data3DTexture:dd,DataArrayTexture:gr,DataTexture:Yn,DataTextureLoader:m_,DataUtils:ox,DecrementStencilOp:lv,DecrementWrapStencilOp:hv,DefaultLoadingManager:Y0,DepthFormat:sr,DepthStencilFormat:ur,DepthTexture:Kc,DetachedBindMode:Qm,DirectionalLight:fa,DirectionalLightHelper:ty,DiscreteInterpolant:X0,DodecahedronGeometry:Qc,DoubleSide:Ut,DstAlphaFactor:Vm,DstColorFactor:Gm,DynamicCopyUsage:Sv,DynamicDrawUsage:qi,DynamicReadUsage:Mv,EdgesGeometry:I0,EllipseCurve:Zc,EqualCompare:l0,EqualDepth:Hl,EqualStencilFunc:pv,EquirectangularReflectionMapping:ta,EquirectangularRefractionMapping:na,Euler:In,EventDispatcher:Ti,ExtrudeGeometry:th,FileLoader:ci,Float16BufferAttribute:dx,Float32BufferAttribute:ue,FloatType:cn,Fog:Wc,FogExp2:Ma,FramebufferTexture:Px,FrontSide:Ai,Frustum:Sa,GLBufferAttribute:G_,GLSL1:Tv,GLSL3:_c,GreaterCompare:c0,GreaterDepth:Wl,GreaterEqualCompare:u0,GreaterEqualDepth:Gl,GreaterEqualStencilFunc:xv,GreaterStencilFunc:gv,GridHelper:Q_,Group:Yt,HalfFloatType:Pn,HemisphereLight:Id,HemisphereLightHelper:J_,IcosahedronGeometry:Ta,ImageBitmapLoader:eg,ImageLoader:da,ImageUtils:m0,IncrementStencilOp:av,IncrementWrapStencilOp:cv,InstancedBufferAttribute:li,InstancedBufferGeometry:Ra,InstancedInterleavedBuffer:H_,InstancedMesh:Wi,Int16BufferAttribute:hx,Int32BufferAttribute:ux,Int8BufferAttribute:ax,IntType:Nc,InterleavedBuffer:ba,InterleavedBufferAttribute:Ms,Interpolant:po,InterpolateDiscrete:io,InterpolateLinear:so,InterpolateSmooth:Il,InvertStencilOp:uv,KeepStencilOp:$s,KeyframeTrack:di,LOD:S0,LatheGeometry:Aa,Layers:Hc,LessCompare:a0,LessDepth:Vl,LessEqualCompare:hd,LessEqualDepth:cr,LessEqualStencilFunc:mv,LessStencilFunc:fv,Light:Ts,LightProbe:J0,Line:Zi,Line3:$_,LineBasicMaterial:fn,LineCurve:yd,LineCurve3:R0,LineDashedMaterial:V0,LineLoop:vd,LineSegments:hi,LinearFilter:tt,LinearInterpolant:Cd,LinearMipMapLinearFilter:tv,LinearMipMapNearestFilter:ev,LinearMipmapLinearFilter:ln,LinearMipmapNearestFilter:Jr,LinearSRGBColorSpace:dn,LinearToneMapping:$u,LinearTransfer:sa,Loader:wn,LoaderUtils:vs,LoadingManager:Pd,LoopOnce:e0,LoopPingPong:n0,LoopRepeat:t0,LuminanceAlphaFormat:sd,LuminanceFormat:id,MOUSE:$g,Material:zt,MaterialLoader:lh,MathUtils:Xn,Matrix2:Bd,Matrix3:Xe,Matrix4:_e,MaxEquation:Nm,Mesh:Te,MeshBasicMaterial:hn,MeshDepthMaterial:oh,MeshDistanceMaterial:Td,MeshLambertMaterial:B0,MeshMatcapMaterial:z0,MeshNormalMaterial:Ad,MeshPhongMaterial:O0,MeshPhysicalMaterial:jn,MeshStandardMaterial:At,MeshToonMaterial:k0,MinEquation:Fm,MirroredRepeatWrapping:to,MixOperation:Zm,MultiplyBlending:Cu,MultiplyOperation:va,NearestFilter:Vt,NearestMipMapLinearFilter:Qg,NearestMipMapNearestFilter:Jg,NearestMipmapLinearFilter:Js,NearestMipmapNearestFilter:Fc,NeutralToneMapping:ju,NeverCompare:o0,NeverDepth:Bl,NeverStencilFunc:dv,NoBlending:xi,NoColorSpace:Vi,NoToneMapping:_i,NormalAnimationBlendMode:Vc,NormalBlending:gs,NotEqualCompare:h0,NotEqualDepth:Xl,NotEqualStencilFunc:vv,NumberKeyframeTrack:fr,Object3D:it,ObjectLoader:__,ObjectSpaceNormalMap:r0,OctahedronGeometry:Ea,OneFactor:km,OneMinusConstantAlphaFactor:Km,OneMinusConstantColorFactor:Ym,OneMinusDstAlphaFactor:Hm,OneMinusDstColorFactor:Wm,OneMinusSrcAlphaFactor:kl,OneMinusSrcColorFactor:zm,OrthographicCamera:yr,PCFShadowMap:qu,PCFSoftShadowMap:Yu,PMREMGenerator:pa,Path:la,PerspectiveCamera:Bt,Plane:zi,PlaneGeometry:vr,PlaneHelper:ry,PointLight:ah,PointLightHelper:Z_,Points:Yc,PointsMaterial:qc,PolarGridHelper:ey,PolyhedronGeometry:As,PositionalAudio:T_,PropertyBinding:ot,PropertyMixer:ig,QuadraticBezierCurve:Md,QuadraticBezierCurve3:bd,Quaternion:ct,QuaternionKeyframeTrack:pr,QuaternionLinearInterpolant:q0,RED_GREEN_RGTC2_Format:gc,RED_RGTC1_Format:od,REVISION:Ic,RGBADepthPacking:cd,RGBAFormat:Qt,RGBAIntegerFormat:zc,RGBA_ASTC_10x10_Format:hc,RGBA_ASTC_10x5_Format:ac,RGBA_ASTC_10x6_Format:lc,RGBA_ASTC_10x8_Format:cc,RGBA_ASTC_12x10_Format:uc,RGBA_ASTC_12x12_Format:dc,RGBA_ASTC_4x4_Format:Ql,RGBA_ASTC_5x4_Format:ec,RGBA_ASTC_5x5_Format:tc,RGBA_ASTC_6x5_Format:nc,RGBA_ASTC_6x6_Format:ic,RGBA_ASTC_8x5_Format:sc,RGBA_ASTC_8x6_Format:rc,RGBA_ASTC_8x8_Format:oc,RGBA_BPTC_Format:Ko,RGBA_ETC2_EAC_Format:Jl,RGBA_PVRTC_2BPPV1_Format:Kl,RGBA_PVRTC_4BPPV1_Format:$l,RGBA_S3TC_DXT1_Format:qo,RGBA_S3TC_DXT3_Format:Yo,RGBA_S3TC_DXT5_Format:$o,RGBDepthPacking:iv,RGBFormat:nd,RGBIntegerFormat:nv,RGB_BPTC_SIGNED_Format:fc,RGB_BPTC_UNSIGNED_Format:pc,RGB_ETC1_Format:Zl,RGB_ETC2_Format:jl,RGB_PVRTC_2BPPV1_Format:Yl,RGB_PVRTC_4BPPV1_Format:ql,RGB_S3TC_DXT1_Format:Xo,RGDepthPacking:sv,RGFormat:rd,RGIntegerFormat:Bc,RawShaderMaterial:Sd,Ray:ho,Raycaster:W_,RectAreaLight:Z0,RedFormat:xa,RedIntegerFormat:_a,ReinhardToneMapping:Ku,RenderTarget:g0,RepeatWrapping:jt,ReplaceStencilOp:ov,ReverseSubtractEquation:Um,RingGeometry:fo,SIGNED_RED_GREEN_RGTC2_Format:vc,SIGNED_RED_RGTC1_Format:mc,SRGBColorSpace:Tt,SRGBTransfer:gt,Scene:uo,ShaderChunk:ze,ShaderLib:si,ShaderMaterial:nt,ShadowMaterial:N0,Shape:or,ShapeGeometry:nh,ShapePath:ly,ShapeUtils:yi,ShortType:Qu,Skeleton:wa,SkeletonHelper:rg,SkinnedMesh:gd,Source:tr,Sphere:tn,SphereGeometry:Zn,Spherical:X_,SphericalHarmonics3:j0,SplineCurve:wd,SpotLight:Dd,SpotLightHelper:K_,Sprite:w0,SpriteMaterial:md,SrcAlphaFactor:Ol,SrcAlphaSaturateFactor:Xm,SrcColorFactor:Bm,StaticCopyUsage:wv,StaticDrawUsage:ra,StaticReadUsage:yv,StereoCamera:b_,StreamCopyUsage:Av,StreamDrawUsage:_v,StreamReadUsage:bv,StringKeyframeTrack:_r,SubtractEquation:Dm,SubtractiveBlending:Eu,TOUCH:Kg,TangentSpaceNormalMap:ws,TetrahedronGeometry:ih,Texture:St,TextureLoader:$0,TextureUtils:py,TorusGeometry:Ca,TorusKnotGeometry:sh,Triangle:Rn,TriangleFanDrawMode:xc,TriangleStripDrawMode:ld,TrianglesDrawMode:i0,TubeGeometry:rh,UVMapping:Uc,Uint16BufferAttribute:fd,Uint32BufferAttribute:pd,Uint8BufferAttribute:lx,Uint8ClampedBufferAttribute:cx,Uniform:kd,UniformsGroup:V_,UniformsLib:ce,UniformsUtils:Kn,UnsignedByteType:$n,UnsignedInt248Type:hr,UnsignedInt5999Type:ed,UnsignedIntType:Ki,UnsignedShort4444Type:Oc,UnsignedShort5551Type:kc,UnsignedShortType:no,VSMShadowMap:gi,Vector2:X,Vector3:E,Vector4:Ze,VectorKeyframeTrack:mr,VideoTexture:Rx,WebGL3DRenderTarget:v0,WebGLArrayRenderTarget:Zv,WebGLCoordinateSystem:vi,WebGLCubeRenderTarget:M0,WebGLMultipleRenderTargets:my,WebGLRenderTarget:Mt,WebGLRenderer:fg,WebGLUtils:dg,WebGPUCoordinateSystem:oa,WireframeGeometry:F0,WrapAroundEnding:ia,ZeroCurvatureEnding:Qs,ZeroFactor:Om,ZeroSlopeEnding:er,ZeroStencilOp:rv,createCanvasElement:p0},Symbol.toStringTag,{value:"Module"}));function pg(o,e=!1){const t=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new Ue;let c=0;for(let h=0;h<o.length;++h){const u=o[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<o.length;++d){const f=o[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=o[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Xp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const p=Xp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Xp(o){let e,t,n,i=-1,s=0;for(let c=0;c<o.length;++c){const h=o[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const r=new e(s),a=new Qe(r,t,n);let l=0;for(let c=0;c<o.length;++c){const h=o[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function qp(o,e){if(e===i0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===xc||e===ld){let t=o.getIndex();if(t===null){const r=[],a=o.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=t.count-2,i=[];if(e===xc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class jw extends wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nS(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new dS(t)}),this.register(function(t){return new fS(t)}),this.register(function(t){return new pS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new lS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new cS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new uS(t)}),this.register(function(t){return new hS(t)}),this.register(function(t){return new Qw(t)}),this.register(function(t){return new mS(t)}),this.register(function(t){return new gS(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=vs.extractUrlBase(e);r=vs.resolveURL(c,this.path)}else r=vs.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ci(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mg){try{r[Je.KHR_BINARY_GLTF]=new vS(e)}catch(u){i&&i(u);return}s=JSON.parse(r[Je.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new PS(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:r[u]=new eS;break;case Je.KHR_DRACO_MESH_COMPRESSION:r[u]=new xS(s,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:r[u]=new _S;break;case Je.KHR_MESH_QUANTIZATION:r[u]=new yS;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Jw(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Qw{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new Q(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ah(h),c.distance=u;break;case"spot":c=new Dd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class eS{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(e,t,n){const i=[];e.color=new Q(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],dn),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(i)}}class tS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class nS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new X(a,a)}return Promise.all(s)}}class iS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class sS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class rS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Q(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Tt)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class oS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class aS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new Q().setRGB(a[0],a[1],a[2],dn),Promise.all(s)}}class lS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class cS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new Q().setRGB(a[0],a[1],a[2],dn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Tt)),Promise.all(s)}}class hS{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class uS{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class dS{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class fS{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class pS{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class mS{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class gS{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const v=new _e,g=new E,m=new ct,y=new E(1,1,1),_=new Wi(p.geometry,p.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,v.compose(g,m,y));for(const x in l)if(x==="_COLOR_0"){const A=l[x];_.instanceColor=new li(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);it.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const mg="glTF",Do=12,Yp={JSON:1313821514,BIN:5130562};class vS{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Do,s=new DataView(e,Do);let r=0;for(;r<i;){const a=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===Yp.JSON){const c=new Uint8Array(e,Do+r,a);this.content=n.decode(c)}else if(l===Yp.BIN){const c=Do+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=ku[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=ku[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=eo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(f)},a,c,dn,d)})})}}class _S{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class yS{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class gg extends po{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,g=-2*f+3*d,m=f-d,y=1-g,_=m-d+u;for(let x=0;x!==a;x++){const A=r[v+x+a],M=r[v+x+l]*h,T=r[p+x+a],S=r[p+x]*h;s[x]=y*A+_*M+g*T+m*S}return s}}const MS=new ct;class bS extends gg{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return MS.fromArray(s).normalize().toArray(s),s}}const Gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$p={9728:Vt,9729:tt,9984:Fc,9985:Jr,9986:Js,9987:ln},Kp={33071:Jt,33648:to,10497:jt},su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wS={CUBICSPLINE:void 0,LINEAR:so,STEP:io},ru={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SS(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),o.DefaultMaterial}function Hs(o,e,t){for(const n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function AS(o,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):o.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):o.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):o.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=u),s&&(o.morphAttributes.color=d),o.morphTargetsRelative=!0,o})}function TS(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ES(o){let e;const t=o.extensions&&o.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ou(t.attributes):e=o.indices+":"+ou(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+ou(o.targets[n]);return e}function ou(o){let e="";const t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function Bu(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CS(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const RS=new _e;class PS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new $0(this.options.manager):this.textureLoader=new eg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ci(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Hs(s,a,i),Oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(vs.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=su[i.type],a=eo[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Qe(c,r,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],l=su[i.type],c=eo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let _=t.cache.get(y);_||(v=new c(a,m*f,i.count*f/h),_=new ba(v,f/h),t.cache.add(y,_)),g=new Ms(_,l,d%f/h,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),g=new Qe(v,l,p);if(i.sparse!==void 0){const m=su.SCALAR,y=eo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new y(r[1],_,i.sparse.count*m),M=new c(r[2],x,i.sparse.count*l);a!==null&&(g=new Qe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,S=A.length;T<S;T++){const w=A[T];if(g.setX(w,M[T*l]),l>=2&&g.setY(w,M[T*l+1]),l>=3&&g.setZ(w,M[T*l+2]),l>=4&&g.setW(w,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[r.sampler]||{};return h.magFilter=$p[d.magFilter]||tt,h.minFilter=$p[d.minFilter]||ln,h.wrapS=Kp[d.wrapS]||jt,h.wrapT=Kp[d.wrapT]||jt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==tt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=i.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){const g=new St(v);g.needsUpdate=!0,d(g)}),t.load(vs.resolveURL(u,s.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Oi(u,r),u.userData.mimeType=r.mimeType||CS(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(r);r=s.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new qc,zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new fn,zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return At}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const a={},l=s.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){const u=i[Je.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Q(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ut);const h=s.alphaMode||ru.OPAQUE;if(h===ru.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ru.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==hn&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new X(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==hn&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==hn){const u=s.emissiveFactor;a.emissive=new Q().setRGB(u[0],u[1],u[2],dn)}return s.emissiveTexture!==void 0&&r!==hn&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(c).then(function(){const u=new r(a);return s.name&&(u.name=s.name),Oi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Hs(i,u,s),u})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zp(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=ES(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Zp(new Ue,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?SS(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],g=r[f];let m;const y=c[f];if(g.mode===Gn.TRIANGLES||g.mode===Gn.TRIANGLE_STRIP||g.mode===Gn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new gd(v,y):new Te(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Gn.TRIANGLE_STRIP?m.geometry=qp(m.geometry,ld):g.mode===Gn.TRIANGLE_FAN&&(m.geometry=qp(m.geometry,xc));else if(g.mode===Gn.LINES)m=new hi(v,y);else if(g.mode===Gn.LINE_STRIP)m=new Zi(v,y);else if(g.mode===Gn.LINE_LOOP)m=new vd(v,y);else if(g.mode===Gn.POINTS)m=new Yc(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&TS(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Oi(m,s),g.extensions&&Hs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Hs(i,u[0],s),u[0];const d=new Yt;s.extensions&&Hs(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const d=new _e;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wa(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(v))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let y=0,_=d.length;y<_;y++){const x=d[y],A=f[y],M=p[y],T=v[y],S=g[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const w=n._createAnimationTracks(x,A,M,T,S);if(w)for(let b=0;b<w.length;b++)m.push(w[b])}return new ao(s,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,RS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Xc:c.length>1?h=new Yt:c.length===1?h=c[0]:h=new it,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),Oi(h,s),s.extensions&&Hs(n,h,s),s.matrix!==void 0){const u=new _e;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Yt;n.name&&(s.name=i.createUniqueName(n.name)),Oi(s,n),n.extensions&&Hs(t,s,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof zt||d instanceof St)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],a=e.name?e.name:e.uuid,l=[];os[s.path]===os.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(os[s.path]){case os.weights:c=fr;break;case os.rotation:c=pr;break;case os.position:case os.scale:c=mr;break;default:switch(n.itemSize){case 1:c=fr;break;case 2:case 3:default:c=mr;break}break}const h=i.interpolation!==void 0?wS[i.interpolation]:so,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+os[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Bu(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof pr?bS:gg;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function IS(o,e,t){const n=e.attributes,i=new un;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){const h=Bu(eo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new E,l=new E;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=Bu(eo[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}o.boundingBox=i;const r=new tn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=r}function Zp(o,e,t){const n=e.attributes,i=[];function s(r,a){return t.getDependency("accessor",r).then(function(l){o.setAttribute(a,l)})}for(const r in n){const a=ku[r]||r.toLowerCase();a in o.attributes||i.push(s(n[r],a))}if(e.indices!==void 0&&!o.index){const r=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});i.push(r)}return je.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),Oi(o,e),IS(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?AS(o,e.targets,t):o})}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.17.0
 * @author George Michael Brower
 * @license MIT
 */class Mi{constructor(e,t,n,i,s="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement("div"),this.domElement.classList.add("controller"),this.domElement.classList.add(i),this.$name=document.createElement("div"),this.$name.classList.add("name"),Mi.nextNameID=Mi.nextNameID||0,this.$name.id="lil-gui-name-"+ ++Mi.nextNameID,this.$widget=document.createElement(s),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class LS extends Mi{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function zu(o){let e,t;return(e=o.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=o.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=o.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),!!t&&"#"+t}const DS={isPrimitive:!0,match:o=>typeof o=="string",fromHexString:zu,toHexString:zu},ma={isPrimitive:!0,match:o=>typeof o=="number",fromHexString:o=>parseInt(o.substring(1),16),toHexString:o=>"#"+o.toString(16).padStart(6,0)},US={isPrimitive:!1,match:Array.isArray,fromHexString(o,e,t=1){const n=ma.fromHexString(o);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(255&n)/255*t},toHexString:([o,e,t],n=1)=>ma.toHexString(o*(n=255/n)<<16^e*n<<8^t*n<<0)},FS={isPrimitive:!1,match:o=>Object(o)===o,fromHexString(o,e,t=1){const n=ma.fromHexString(o);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(255&n)/255*t},toHexString:({r:o,g:e,b:t},n=1)=>ma.toHexString(o*(n=255/n)<<16^e*n<<8^t*n<<0)},NS=[DS,ma,US,FS];class OS extends Mi{constructor(e,t,n,i){var s;super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(s=this.initialValue,NS.find(r=>r.match(s))),this._rgbScale=i,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=zu(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class au extends Mi{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",i=>{i.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class kS extends Mi{constructor(e,t,n,i,s,r){super(e,t,n,"number"),this._initInput(),this.min(i),this.max(s);const a=r!==void 0;this.step(a?r:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=100*t+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=h=>{const u=parseFloat(this.$input.value);isNaN(u)||(this._snapClampSetValue(u+h),this.$input.value=this.getValue())};let t,n,i,s,r,a=!1;const l=h=>{if(a){const u=h.clientX-t,d=h.clientY-n;Math.abs(d)>5?(h.preventDefault(),this.$input.blur(),a=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(u)>5&&c()}if(!a){const u=h.clientY-i;r-=u*this._step*this._arrowKeyMultiplier(h),s+r>this._max?r=this._max-s:s+r<this._min&&(r=this._min-s),this._snapClampSetValue(s+r)}i=h.clientY},c=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",l),window.removeEventListener("mouseup",c)};this.$input.addEventListener("input",()=>{let h=parseFloat(this.$input.value);isNaN(h)||(this._stepExplicit&&(h=this._snap(h)),this.setValue(this._clamp(h)))}),this.$input.addEventListener("keydown",h=>{h.code==="Enter"&&this.$input.blur(),h.code==="ArrowUp"&&(h.preventDefault(),e(this._step*this._arrowKeyMultiplier(h))),h.code==="ArrowDown"&&(h.preventDefault(),e(this._step*this._arrowKeyMultiplier(h)*-1))}),this.$input.addEventListener("wheel",h=>{this._inputFocused&&(h.preventDefault(),e(this._step*this._normalizeMouseWheel(h)))},{passive:!1}),this.$input.addEventListener("mousedown",h=>{t=h.clientX,n=i=h.clientY,a=!0,s=this.getValue(),r=0,window.addEventListener("mousemove",l),window.addEventListener("mouseup",c)}),this.$input.addEventListener("focus",()=>{this._inputFocused=!0}),this.$input.addEventListener("blur",()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=d=>{const f=this.$slider.getBoundingClientRect();let p=(v=d,g=f.left,m=f.right,y=this._min,_=this._max,(v-g)/(m-g)*(_-y)+y);var v,g,m,y,_;this._snapClampSetValue(p)},t=d=>{e(d.clientX)},n=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",t),window.removeEventListener("mouseup",n)};let i,s,r=!1;const a=d=>{d.preventDefault(),this._setDraggingStyle(!0),e(d.touches[0].clientX),r=!1},l=d=>{if(r){const f=d.touches[0].clientX-i,p=d.touches[0].clientY-s;Math.abs(f)>Math.abs(p)?a(d):(window.removeEventListener("touchmove",l),window.removeEventListener("touchend",c))}else d.preventDefault(),e(d.touches[0].clientX)},c=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",l),window.removeEventListener("touchend",c)},h=this._callOnFinishChange.bind(this);let u;this.$slider.addEventListener("mousedown",d=>{this._setDraggingStyle(!0),e(d.clientX),window.addEventListener("mousemove",t),window.addEventListener("mouseup",n)}),this.$slider.addEventListener("touchstart",d=>{d.touches.length>1||(this._hasScrollBar?(i=d.touches[0].clientX,s=d.touches[0].clientY,r=!0):a(d),window.addEventListener("touchmove",l,{passive:!1}),window.addEventListener("touchend",c))},{passive:!1}),this.$slider.addEventListener("wheel",d=>{if(Math.abs(d.deltaX)<Math.abs(d.deltaY)&&this._hasScrollBar)return;d.preventDefault();const f=this._normalizeMouseWheel(d)*this._step;this._snapClampSetValue(this.getValue()+f),this.$input.value=this.getValue(),clearTimeout(u),u=setTimeout(h,400)},{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle("lil-gui-"+t,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){const t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class BS extends Mi{constructor(e,t,n,i){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this._values=Array.isArray(i)?i:Object.values(i),this._names=Array.isArray(i)?i:Object.keys(i),this._names.forEach(s=>{const r=document.createElement("option");r.innerHTML=s,this.$select.appendChild(r)}),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}}class zS extends Mi{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",i=>{i.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}let jp=!1;class Vd{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:i,title:s="Controls",injectStyles:r=!0,touchStyles:a=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",l=>{l.code!=="Enter"&&l.code!=="Space"||(l.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),a&&this.domElement.classList.add("allow-touch-styles"),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add("root"),!jp&&r&&((function(l){const c=document.createElement("style");c.innerHTML=l;const h=document.querySelector("head link[rel=stylesheet], head style");h?document.head.insertBefore(c,h):document.head.appendChild(c)})('.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"↕";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"▾";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"▸"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"✓";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}'),jp=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),i&&this.domElement.style.setProperty("--width",i+"px"),this.domElement.addEventListener("keydown",l=>l.stopPropagation()),this.domElement.addEventListener("keyup",l=>l.stopPropagation())}add(e,t,n,i,s){if(Object(n)===n)return new BS(this,e,t,n);const r=e[t];switch(typeof r){case"number":return new kS(this,e,t,n,i,s);case"boolean":return new LS(this,e,t);case"string":return new zS(this,e,t);case"function":return new au(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,r)}addColor(e,t,n=1){return new OS(this,e,t,n)}addFolder(e){return new Vd({parent:this,title:e})}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof au||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof au)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const i=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=i+"px"})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}const gn=60,Uo=new ct,Sl=new E;function VS(o){return o.replace(/^mixamorig:?/,"")}class Gi{constructor(e){this.q=new Float32Array(e*4),this.hips=new Float32Array(3);for(let t=0;t<e;t++)this.q[t*4+3]=1}copy(e){return this.q.set(e.q),this.hips.set(e.hips),this}}function Jp(o,e,t,n){if(n<=0)return o===e?o:o.copy(e);const i=e.q,s=t.q,r=o.q,a=1-n;for(let l=0;l<i.length;l+=4){const h=i[l]*s[l]+i[l+1]*s[l+1]+i[l+2]*s[l+2]+i[l+3]*s[l+3]<0?-n:n;let u=i[l]*a+s[l]*h,d=i[l+1]*a+s[l+1]*h,f=i[l+2]*a+s[l+2]*h,p=i[l+3]*a+s[l+3]*h;const v=1/Math.hypot(u,d,f,p);r[l]=u*v,r[l+1]=d*v,r[l+2]=f*v,r[l+3]=p*v}for(let l=0;l<3;l++)o.hips[l]=e.hips[l]*a+t.hips[l]*n;return o}class HS{constructor(e,t){this.modelRoot=e,this.mesh=null,e.traverse(n=>{n.isSkinnedMesh&&(this.mesh=n)}),this.bones=this.mesh.skeleton.bones,this.nb=this.bones.length,this.names=this.bones.map(n=>VS(n.name)),this.index=Object.fromEntries(this.names.map((n,i)=>[n,i])),this.parent=this.bones.map(n=>this.bones.indexOf(n.parent)),this.hipsBone=this.bones[this.index.Hips],this.armature=this.hipsBone.parent,this.unit=this.armature.scale.y,this.rest=new Gi(this.nb),this.bones.forEach((n,i)=>n.quaternion.toArray(this.rest.q,i*4)),this.hipsBone.position.toArray(this.rest.hips),this.restPos=this.bones.map(n=>n.position.clone()),this.markers=["LeftFoot","RightFoot","LeftToeBase","RightToeBase","LeftHand","RightHand","Head","Hips"],this.clips={},e.updateMatrixWorld(!0),this.rootInv=new _e().copy(e.matrixWorld).invert();for(const n of t)this.clips[n.name]=this._bake(n);this._groundRefs();for(const n in this.clips)this._analyse(this.clips[n]);this.applyPose(this.rest)}_bake(e){const t=this.nb,n=Math.max(2,Math.round(e.duration*gn)+1),i=new Float32Array(n*t*4),s=new Float32Array(n*3);for(let r=0;r<n;r++)i.set(this.rest.q,r*t*4),s.set(this.rest.hips,r*3);for(const r of e.tracks){const a=r.name.lastIndexOf("."),l=this.bones.findIndex(u=>u.name===r.name.slice(0,a)),c=r.name.slice(a+1);if(l<0)continue;const h=r.createInterpolant();if(c==="quaternion")for(let u=0;u<n;u++){const d=h.evaluate(Math.min(u/gn,e.duration)),f=(u*t+l)*4;Uo.set(d[0],d[1],d[2],d[3]).normalize(),i[f]=Uo.x,i[f+1]=Uo.y,i[f+2]=Uo.z,i[f+3]=Uo.w}else if(c==="position"&&l===this.index.Hips)for(let u=0;u<n;u++){const d=h.evaluate(Math.min(u/gn,e.duration));s[u*3]=d[0],s[u*3+1]=d[1],s[u*3+2]=d[2]}}for(let r=0;r<t;r++)for(let a=1;a<n;a++){const l=((a-1)*t+r)*4,c=(a*t+r)*4;i[l]*i[c]+i[l+1]*i[c+1]+i[l+2]*i[c+2]+i[l+3]*i[c+3]<0&&(i[c]*=-1,i[c+1]*=-1,i[c+2]*=-1,i[c+3]*=-1)}return{name:e.name,duration:(n-1)/gn,frames:n,q:i,hips:s,rawHips:s.slice(),root:new Float32Array(n*3),hasRootMotion:!1,markers:{},contactL:null,contactR:null,speed:0}}extractRoot(e,t={}){const n=this.clips[e],{xz:i=!0,y:s=!1,smooth:r=.12}=t,a=n.frames,l=this.unit;if(n.hips.set(n.rawHips),n.root.fill(0),i){const c=new Float32Array(a),h=new Float32Array(a);for(let f=0;f<a;f++)c[f]=n.rawHips[f*3]-n.rawHips[0],h[f]=n.rawHips[f*3+2]-n.rawHips[2];const u=lu(c,r*gn),d=lu(h,r*gn);for(let f=0;f<a;f++)n.root[f*3]=u[f]*l,n.root[f*3+2]=d[f]*l,n.hips[f*3]=n.rawHips[f*3]-u[f],n.hips[f*3+2]=n.rawHips[f*3+2]-d[f]}if(s){this._markers(n);const c=new Float32Array(a);for(let u=0;u<a;u++)c[u]=Math.max(0,this.soleHeight(n,u));const h=lu(c,.03*gn);for(let u=0;u<a;u++)n.root[u*3+1]=h[u],n.hips[u*3+1]=n.rawHips[u*3+1]-h[u]/l}return n.hasRootMotion=i||s,this._analyse(n),n}_markers(e){const t=this._tmpPose||(this._tmpPose=new Gi(this.nb)),n=this.markers.map(s=>this.index[s]),i={};for(const s of this.markers)i[s]=new Float32Array(e.frames*3);for(let s=0;s<e.frames;s++)this.sampleFrame(e,s,t),this.applyPose(t),this.armature.updateMatrixWorld(!0),this.markers.forEach((r,a)=>{Sl.setFromMatrixPosition(this.bones[n[a]].matrixWorld).applyMatrix4(this.rootInv),i[r][s*3]=Sl.x,i[r][s*3+1]=Sl.y,i[r][s*3+2]=Sl.z});e.markers=i}_groundRefs(){const e=this.clips.Idle||Object.values(this.clips)[0];this._markers(e);const t=n=>{let i=1e9;for(let s=0;s<e.frames;s++)i=Math.min(i,e.markers[n][s*3+1]);return i};this.ankleGround=Math.min(t("LeftFoot"),t("RightFoot")),this.toeGround=Math.min(t("LeftToeBase"),t("RightToeBase"))}soleHeight(e,t,n){const i=a=>e.markers[a][t*3+1],s=Math.min(i("LeftFoot")-this.ankleGround,i("LeftToeBase")-this.toeGround),r=Math.min(i("RightFoot")-this.ankleGround,i("RightToeBase")-this.toeGround);return n==="L"?s:n==="R"?r:Math.min(s,r)}_analyse(e){this._markers(e);const t=e.frames;e.contactL=new Uint8Array(t),e.contactR=new Uint8Array(t);let n=0,i=0;for(let s=0;s<t;s++){const r=Math.max(0,s-1),a=Math.min(t-1,s+1);for(const[l,c,h]of[["L","LeftFoot",e.contactL],["R","RightFoot",e.contactR]]){const u=this.soleHeight(e,s,l),d=e.markers[c],f=(d[a*3+1]-d[r*3+1])*gn/(a-r||1);if(u<.035&&Math.abs(f)<.6){h[s]=1;const p=(d[a*3+2]-d[r*3+2])*gn/(a-r||1);n+=-p,i++}}}e.speed=i?n/i:0}sampleFrame(e,t,n){const i=this.nb*4;return n.q.set(e.q.subarray(t*i,t*i+i)),n.hips[0]=e.hips[t*3],n.hips[1]=e.hips[t*3+1],n.hips[2]=e.hips[t*3+2],n}sample(e,t,n,i=!1){const s=e.duration;i?(t%=s,t<0&&(t+=s)):t=Math.min(Math.max(t,0),s);const r=t*gn;let a=Math.floor(r);a>=e.frames-1&&(a=e.frames-2);const l=r-a,c=1-l,h=this.nb*4,u=a*h,d=u+h,f=e.q,p=n.q;for(let m=0;m<h;m+=4){const y=f[u+m]*c+f[d+m]*l,_=f[u+m+1]*c+f[d+m+1]*l,x=f[u+m+2]*c+f[d+m+2]*l,A=f[u+m+3]*c+f[d+m+3]*l,M=1/Math.hypot(y,_,x,A);p[m]=y*M,p[m+1]=_*M,p[m+2]=x*M,p[m+3]=A*M}const v=e.hips,g=a*3;return n.hips[0]=v[g]*c+v[g+3]*l,n.hips[1]=v[g+1]*c+v[g+4]*l,n.hips[2]=v[g+2]*c+v[g+5]*l,n}rootAt(e,t,n){t=Math.min(Math.max(t,0),e.duration);const i=t*gn;let s=Math.floor(i);s>=e.frames-1&&(s=e.frames-2);const r=i-s,a=s*3,l=e.root;return n.set(l[a]+(l[a+3]-l[a])*r,l[a+1]+(l[a+4]-l[a+1])*r,l[a+2]+(l[a+5]-l[a+2])*r)}markerAt(e,t,n,i){const s=Math.min(e.frames-1,Math.max(0,Math.round(n*gn))),r=e.markers[t];return i.set(r[s*3],r[s*3+1],r[s*3+2])}contactAt(e,t,n,i=!1){i&&(t%=e.duration,t<0&&(t+=e.duration));const s=Math.min(e.frames-1,Math.max(0,Math.round(t*gn)));return(n==="L"?e.contactL:e.contactR)[s]===1}applyPose(e){const t=this.bones,n=e.q;for(let i=0;i<t.length;i++)t[i].quaternion.set(n[i*4],n[i*4+1],n[i*4+2],n[i*4+3]);this.hipsBone.position.set(e.hips[0],e.hips[1],e.hips[2])}report(){const e=[];for(const t of Object.values(this.clips)){const n=t.frames,i=(n-1)*3,s=r=>{const a=[];let l=-1;for(let c=0;c<=n;c++){const h=c<n&&r[c];h&&l<0&&(l=c),!h&&l>=0&&(a.push(`${(l/gn).toFixed(2)}-${((c-1)/gn).toFixed(2)}`),l=-1)}return a.join(" ")};e.push({name:t.name,dur:+t.duration.toFixed(2),travel:[t.root[i],t.root[i+1],t.root[i+2]].map(r=>+r.toFixed(2)),speed:+t.speed.toFixed(2),L:s(t.contactL),R:s(t.contactR)})}return e}}function lu(o,e){if(e<.5)return o.slice();const t=o.length,n=Math.ceil(e*3),i=new Float32Array(t),s=[];let r=0;for(let d=-n;d<=n;d++){const f=Math.exp(-(d*d)/(2*e*e));s.push(f),r+=f}const a=o[1]-o[0],l=o[t-1]-o[t-2],c=d=>d<0?o[0]+a*d:d>=t?o[t-1]+l*(d-t+1):o[d];for(let d=0;d<t;d++){let f=0;for(let p=-n;p<=n;p++)f+=c(d+p)*s[p+n];i[d]=f/r}const h=i[0];for(let d=0;d<t;d++)i[d]-=h*(1-d/(t-1));const u=i[t-1]-o[t-1];for(let d=0;d<t;d++)i[d]-=u*(d/(t-1));return i}const vg=.69314718056,Hd=o=>4*vg/(o+1e-5),Gd=o=>1/(1+o+.48*o*o+.235*o*o*o);function js(o,e,t,n){return e+(o-e)*Math.exp(-vg*n/(t+1e-5))}function us(o,e,t,n){const i=Hd(t)/2,s=o.x-e,r=o.v+s*i,a=Gd(i*n);return o.x=a*(s+r*n)+e,o.v=a*(o.v-r*i*n),o.x}function Gr(o,e,t,n,i){const s=Hd(n)/2,r=Gd(s*i);for(const a of["x","y","z"]){const l=o[a]-t[a],c=e[a]+l*s;o[a]=r*(l+c*i)+t[a],e[a]=r*(e[a]-c*s*i)}}function Qp(o,e,t,n,i){const s=Hd(n)/2,r=Gd(s*i);for(let a=0;a<3;a++){const l=e[t+a]+o[t+a]*s;o[t+a]=r*(o[t+a]+l*i),e[t+a]=r*(e[t+a]-l*s*i)}}const Wn=(o,e,t)=>Math.min(t,Math.max(e,o)),ps=o=>Wn(o,0,1),Al=(o,e,t)=>o+(e-o)*t,Fo=(o,e,t)=>{const n=ps((t-o)/(e-o));return n*n*(3-2*n)},GS=o=>(o=(o+Math.PI)%(Math.PI*2),o<0&&(o+=Math.PI*2),o-Math.PI);class WS{constructor(e){this.nb=e,this.off=new Float32Array(e*3),this.offV=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.hOff=new Float32Array(3),this.hOffV=new Float32Array(3),this.hVel=new Float32Array(3),this.prev=new Gi(e),this.lastSrc=new Gi(e),this.halflife=.1,this.pending=!1,this.fixVel=!1,this.started=!1}transition(e=.1){this.pending=!0,this.halflife=e}update(e,t,n){const i=this.nb;if(this.started||(this.prev.copy(e),this.lastSrc.copy(e),this.started=!0,this.pending=!1),this.pending){for(let s=0;s<i;s++)cu(this.prev.q,e.q,s*4,this.off,s*3),this.offV[s*3]=this.vel[s*3],this.offV[s*3+1]=this.vel[s*3+1],this.offV[s*3+2]=this.vel[s*3+2];for(let s=0;s<3;s++)this.hOff[s]=this.prev.hips[s]-e.hips[s],this.hOffV[s]=this.hVel[s];this.pending=!1,this.fixVel=!0}else if(this.fixVel&&t>1e-4){const s=1/t;for(let r=0;r<i;r++)cu(e.q,this.lastSrc.q,r*4,as,0),this.offV[r*3]-=as[0]*s,this.offV[r*3+1]-=as[1]*s,this.offV[r*3+2]-=as[2]*s,XS(this.offV,r*3,14);for(let r=0;r<3;r++)this.hOffV[r]-=(e.hips[r]-this.lastSrc.hips[r])*s;this.fixVel=!1}for(let s=0;s<i;s++)Qp(this.off,this.offV,s*3,this.halflife,t);Qp(this.hOff,this.hOffV,0,this.halflife,t);for(let s=0;s<i;s++)qS(this.off,s*3,e.q,s*4,n.q);for(let s=0;s<3;s++)n.hips[s]=e.hips[s]+this.hOff[s];if(t>1e-4){const s=1/t;for(let r=0;r<i;r++)cu(n.q,this.prev.q,r*4,as,0),this.vel[r*3]=as[0]*s,this.vel[r*3+1]=as[1]*s,this.vel[r*3+2]=as[2]*s;for(let r=0;r<3;r++)this.hVel[r]=(n.hips[r]-this.prev.hips[r])*s}return this.prev.copy(n),this.lastSrc.copy(e),n}}const as=new Float32Array(3);function XS(o,e,t){const n=Math.hypot(o[e],o[e+1],o[e+2]);if(n>t){const i=t/n;o[e]*=i,o[e+1]*=i,o[e+2]*=i}}function cu(o,e,t,n,i){const s=o[t],r=o[t+1],a=o[t+2],l=o[t+3],c=-e[t],h=-e[t+1],u=-e[t+2],d=e[t+3];let f=s*d+l*c+r*u-a*h,p=r*d+l*h+a*c-s*u,v=a*d+l*u+s*h-r*c,g=l*d-s*c-r*h-a*u;g<0&&(f=-f,p=-p,v=-v,g=-g);const m=Math.hypot(f,p,v);if(m<1e-6){n[i]=2*f,n[i+1]=2*p,n[i+2]=2*v;return}const y=2*Math.atan2(m,g)/m;n[i]=f*y,n[i+1]=p*y,n[i+2]=v*y}function qS(o,e,t,n,i){const s=o[e],r=o[e+1],a=o[e+2],l=Math.hypot(s,r,a);let c,h,u,d;if(l<1e-6)c=s*.5,h=r*.5,u=a*.5,d=1;else{const M=Math.sin(l*.5)/l;c=s*M,h=r*M,u=a*M,d=Math.cos(l*.5)}const f=t[n],p=t[n+1],v=t[n+2],g=t[n+3],m=c*g+d*f+h*v-u*p,y=h*g+d*p+u*f-c*v,_=u*g+d*v+c*p-h*f,x=d*g-c*f-h*p-u*v,A=1/Math.hypot(m,y,_,x);i[n]=m*A,i[n+1]=y*A,i[n+2]=_*A,i[n+3]=x*A}const Qo=new ct,em=new ct,ls=new E,cs=new E,No=new E,Ui=new E,Vr=new E,Oo=new E,Gs=new E,Ws=new E,tm=new ct;function $r(o,e){o.parent.getWorldQuaternion(Qo),em.copy(Qo).invert().multiply(e).multiply(Qo),o.quaternion.premultiply(em).normalize()}function nm(o,e){o.parent.getWorldQuaternion(Qo),o.quaternion.copy(Qo.invert()).multiply(e).normalize()}function im(o,e,t,n,i,s=1){o.getWorldPosition(ls),e.getWorldPosition(cs),t.getWorldPosition(No);const r=ls.distanceTo(cs),a=cs.distanceTo(No);s<1?Oo.copy(No).lerp(n,s):Oo.copy(n),Ui.copy(Oo).sub(ls);const l=Math.min(Math.max(Ui.length(),Math.abs(r-a)+.001),(r+a)*.9995);Ui.normalize(),Gs.copy(cs).sub(ls),Vr.copy(Gs).addScaledVector(Ui,-Gs.dot(Ui)),Ws.copy(i).addScaledVector(Ui,-i.dot(Ui)).normalize(),Vr.addScaledVector(Ws,r*.25),Vr.lengthSq()<1e-8&&Vr.copy(Ws),Vr.normalize();const c=(r*r-a*a+l*l)/(2*l),h=Math.sqrt(Math.max(0,r*r-c*c));Oo.copy(ls).addScaledVector(Ui,c).addScaledVector(Vr,h),Gs.copy(cs).sub(ls).normalize(),Ws.copy(Oo).sub(ls).normalize(),$r(o,tm.setFromUnitVectors(Gs,Ws)),e.getWorldPosition(cs),t.getWorldPosition(No),Gs.copy(No).sub(cs).normalize(),Ws.copy(ls).addScaledVector(Ui,l).sub(cs).normalize(),$r(e,tm.setFromUnitVectors(Gs,Ws))}const _n={walkSpeed:1.45,runSpeed:4.4,sprintSpeed:6.4,gravity:27,jumpSpeed:9,clipSpeed:{Walking:1.45,Running:4.9}},Tn={clip:"Basic_Jump",pre:1.53,takeoff:1.69,land:2.4,end:3.55},wc={light1:{clip:"Weapon_Combo",t0:.2,t1:.98,rate:[[0,1.75],[.44,1.15],[.8,1.3]],hits:[[.46,.78]],cancel:.66,moveCancel:.86,chain:{light:"light2",heavy:"heavy",spin:"spin"},power:1,shake:.25},light2:{clip:"Weapon_Combo",t0:.98,t1:1.82,rate:[[0,1.3]],hits:[[1.14,1.42],[1.44,1.7]],cancel:1.58,moveCancel:1.72,chain:{light:"light3",heavy:"heavy",spin:"spin"},power:1,shake:.25},light3:{clip:"Weapon_Combo",t0:1.82,t1:3.5,rate:[[0,1.25],[2.45,1.6]],hits:[[2,2.42]],cancel:2.6,moveCancel:2.62,chain:{spin:"spin"},power:1.7,shake:.5,slamAt:2.32},heavy:{clip:"Attack",t0:.12,t1:2.65,rate:[[0,2],[.86,1.05],[1.2,1.9]],hits:[[.98,1.2]],cancel:1.5,moveCancel:1.55,chain:{light:"light1"},power:2.6,shake:.9,slamAt:1.11},spin:{clip:"Axe_Spin_Attack",t0:.12,t1:2.35,rate:[[0,1.6],[.72,1.1],[1.2,1.7]],hits:[[.72,1.18]],cancel:1.28,moveCancel:1.4,chain:{light:"light1",heavy:"heavy"},power:1.9,shake:.5},leap:{clip:"_360_Power_Spin_Jump",t0:.48,t1:2.95,rate:[[0,1.35],[1,1],[2.1,1.6]],hits:[[1,1.42],[1.5,2.02]],cancel:2.25,moveCancel:2.3,chain:{light:"light1"},power:3,shake:1,slamAt:1.98}},xg={cheer:{clip:"Cheer_with_Both_Hands",loop:!1,label:"Acclamation"},dance:{clip:"FunnyDancing_02",loop:!0,label:"Danse"},agree:{clip:"Agree_Gesture",loop:!1,label:"Approbation"},sit:{clip:"Sit_Cross_Legged",loop:!0,label:"Assis en tailleur"},drink:{clip:"Sit_and_Drink",loop:!0,label:"Assis, boit"},alert:{clip:"Alert",loop:!1,label:"Aux aguets"}},YS={clip:"Knock_Down_1",lie:.55,upFrom:2.35,upTo:0,upRate:1.25},sm=new E(0,1,0),fi=new E,rm=new E,vn=new E,Kt=new ct,Fi=new ct,om=new E,ko=new E,pi=new E,mi=new E,Xs=new E,ii=new E,$S=new ct;class KS{constructor(e){this.root=new Yt,this.tilt=new Yt,this.root.add(this.tilt),this.tilt.add(e.scene),this.bank=new HS(e.scene,e.animations);const t=this.bank;this.B=Object.fromEntries(t.names.map((i,s)=>[i,t.bones[s]])),t.mesh.frustumCulled=!1,t.mesh.castShadow=!0,t.mesh.receiveShadow=!0,this._rigidHead(),this.reaches=[];const n=new Set(["Walking","Running","Idle","Attack","Axe_Spin_Attack"]);for(const i of Object.values(t.clips)){if(n.has(i.name))continue;const s=(i.frames-1)*3;Math.hypot(i.rawHips[s]-i.rawHips[0],i.rawHips[s+2]-i.rawHips[2])*t.unit>.1&&t.extractRoot(i.name,{xz:!0})}t.extractRoot(Tn.clip,{xz:!0,y:!0}),this.loco={idle:t.clips.Idle,walk:t.clips.Walking,run:t.clips.Running,phase:0,idleT:0,offW:this._phaseOffset(t.clips.Walking),offR:this._phaseOffset(t.clips.Running)},this.src=new Gi(t.nb),this.out=new Gi(t.nb),this._pA=new Gi(t.nb),this._pB=new Gi(t.nb),this.inert=new WS(t.nb),this.pos=this.root.position,this.vel=new E,this.acc=new E,this.yaw=0,this.yawS={x:0,v:0},this.vy=0,this.grounded=!0,this.speed=0,this.state="loco",this.t=0,this.move=null,this.moveName="",this.queued=null,this.hitId=0,this.hitActive=!1,this.emote=null,this.downPhase=0,this.viewer=null,this.idleTime=0,this.buffer={light:0,heavy:0,spin:0,leap:0,jump:0},this.events=[],this.attackSpeed=1,this.warp=1,this.aimYaw=null,this.opts={lean:!0,lookAt:!0,footIK:!0,overlap:!0,squash:!0,inertialize:!0},this.ground=()=>0,this.hipDrop=0,this.leanP={x:0,v:0},this.leanR={x:0,v:0},this.lagP=0,this.lagR=0,this.lookYaw={x:0,v:0},this.lookPitch={x:0,v:0},this.lookW={x:0,v:0},this.squash={x:0,v:0},this.feet=["Left","Right"].map(i=>({side:i,up:this.B[`${i}UpLeg`],low:this.B[`${i}Leg`],foot:this.B[`${i}Foot`],toe:this.B[`${i}ToeBase`],locked:!1,lockPos:new E,lockQuat:new ct,off:new E,offV:new E,qOff:new ct,stepLen:0,h:0,prevH:1,target:new E})),this.ikWeight=1,this.armBones=["Shoulder","Arm","ForeArm","Hand"].flatMap(i=>[t.index[`Left${i}`],t.index[`Right${i}`]]),this.carry=new Gi(t.nb),t.sample(this.loco.idle,0,this.carry,!0),this.weapons=[],this.debug={state:"loco",clip:"Idle",t:0,rate:1},t.sample(this.loco.idle,0,this.src,!0)}_rigidHead(){const e=this.bank.mesh.geometry,t=e.attributes.skinIndex,n=e.attributes.skinWeight,i=this.bank.index,s=i.Head,r=new Set([i.Head,i.HeadTop_End,i.headfront]);for(let a=0;a<t.count;a++){let l=0;for(let d=0;d<4;d++)r.has(t.getComponent(a,d))&&(l+=n.getComponent(a,d));if(l<.25)continue;const c=Fo(.25,.6,l),h=l<.999?(1-c)/(1-l):0;let u=!1;for(let d=0;d<4;d++)r.has(t.getComponent(a,d))?(t.setComponent(a,d,s),n.setComponent(a,d,u?0:c),u=!0):n.setComponent(a,d,n.getComponent(a,d)*h)}t.needsUpdate=!0,n.needsUpdate=!0}_phaseOffset(e){const t=e.frames-1,n=e.markers.LeftFoot,i=e.markers.RightFoot;let s=0,r=0;for(let a=0;a<t;a++){const l=n[a*3+2]-i[a*3+2],c=2*Math.PI*a/t;s+=l*Math.cos(c),r+=l*Math.sin(c)}return Math.atan2(r,s)/(2*Math.PI)}press(e){e in this.buffer&&(this.buffer[e]=.24)}playEmote(e){this.state!=="loco"&&this.state!=="emote"&&this.state!=="viewer"||(this.emote=xg[e],this.state="emote",this.t=0,this.inert.transition(.12))}knockDown(){this.state==="down"||!this.grounded||(this.state="down",this.downPhase=0,this.t=0,this.hitActive=!1,this.inert.transition(.06),this.squashKick(-.5))}viewClip(e){if(!e){this.state==="viewer"&&this._toLoco(.15);return}this.viewer={clip:this.bank.clips[e],origin:this.pos.clone()},this.pos.y=this.ground(this.pos.x,this.pos.z),this.vy=0,this.grounded=!0,this.state="viewer",this.t=0,this.hitActive=!1,this.inert.transition(.1)}squashKick(e){this.squash.v+=e}settle(e){if(!this.grounded||this.state==="viewer"||e<=0)return;const t=this.ground(this.pos.x,this.pos.z);this.pos.y=js(this.pos.y,t,t>this.pos.y?.035:.05,e)}addWeapon(e,t,n){this.weapons.push({hand:e,socket:t,points:n,q:new ct})}_carryArms(e){const t=this.src.q,n=this.carry.q;for(const i of this.armBones){const s=i*4,a=t[s]*n[s]+t[s+1]*n[s+1]+t[s+2]*n[s+2]+t[s+3]*n[s+3]<0?-e:e,l=1-e,c=t[s]*l+n[s]*a,h=t[s+1]*l+n[s+1]*a,u=t[s+2]*l+n[s+2]*a,d=t[s+3]*l+n[s+3]*a,f=1/Math.hypot(c,h,u,d);t[s]=c*f,t[s+1]=h*f,t[s+2]=u*f,t[s+3]=d*f}}update(e,t){for(const i in this.buffer)this.buffer[i]=Math.max(0,this.buffer[i]-e);this.cmd=t;const n=t.move.lengthSq()>.01;switch(this.state){case"loco":this._loco(e,t,n);break;case"jumpStart":this._jumpStart(e,t);break;case"air":this._air(e,t);break;case"land":this._land(e,t,n);break;case"action":this._action(e,t,n);break;case"emote":this._emote(e,t,n);break;case"down":this._down(e);break;case"viewer":this._viewer(e,t,n);break}this.speed=Math.hypot(this.vel.x,this.vel.z),this.root.rotation.y=this.yaw,this.opts.inertialize||(this.inert.pending=!1,this.inert.off.fill(0),this.inert.offV.fill(0),this.inert.hOff.fill(0),this.inert.hOffV.fill(0)),this.inert.update(this.src,e,this.out),this.bank.applyPose(this.out),this._procedural(e,t),this.debug.state=this.state}_steer(e,t,n,i,s=.075){fi.set(t.move.x*n,0,t.move.y*n),Gr(this.vel,this.acc,fi,i,e),this.vel.y=0,this.acc.y=0,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,fi.lengthSq()>.04?this._turnTo(Math.atan2(fi.x,fi.z),s,e):this._turnTo(this.yaw,s,e)}_turnTo(e,t,n){const i=this.yaw+GS(e-this.yaw);this.yawS.x=this.yaw,us(this.yawS,i,t,n),this.yaw=this.yawS.x}_locoPose(e){const t=this.loco,n=this.bank,i=_n,s=this.speed,r=i.clipSpeed.Walking,a=i.clipSpeed.Running,l=Fo(0,1,ps((s-r*1.15)/(a*.8-r*1.15))),c=Fo(.05,r*.75,s),h=Al(r,a,l),u=Al(t.walk.duration,t.run.duration,l),d=s>.05?Wn(s/h,.55,1.45):1;t.phase=(t.phase+e*d/u)%1,t.idleT+=e;const f=p=>p-Math.floor(p);if(c<.999&&n.sample(t.idle,t.idleT,this.src,!0),c>.001){const p=this._pA,v=this._pB;l<.999&&n.sample(t.walk,f(t.phase+t.offW)*t.walk.duration,p,!0),l>.001&&n.sample(t.run,f(t.phase+t.offR)*t.run.duration,v,!0);const g=l<=.001?p:l>=.999?v:Jp(p,p,v,l);c>=.999?this.src.copy(g):Jp(this.src,this.src,g,c)}this.debug.clip=c<.5?"Idle":l<.5?"Walking":"Running",this.debug.t=t.phase,this.debug.rate=d}_loco(e,t,n){const i=_n,s=t.walk?i.walkSpeed:t.sprint?i.sprintSpeed:i.runSpeed;if(this._steer(e,t,s,n?.11:.085),this.speed=Math.hypot(this.vel.x,this.vel.z),this._locoPose(e),this.idleTime=this.speed<.1?this.idleTime+e:0,this.idleTime>11){this.idleTime=0,this.playEmote("alert");return}if(this.buffer.jump>0){this.buffer.jump=0,this._startJump();return}for(const r of["leap","spin","heavy","light"])if(this.buffer[r]>0){this._startMove(r==="light"?"light1":r,.05);return}}_startJump(){this.state="jumpStart",this.t=Tn.pre,this.inert.transition(.035),this.squashKick(-1.4)}_jumpStart(e,t){this._steer(e,t,t.sprint?_n.sprintSpeed:_n.runSpeed,.15),this.t+=e*2.4,this.bank.sample(this.bank.clips[Tn.clip],this.t,this.src),this._carryArms(.7),this._dbg(Tn.clip,2.4),this.t>=Tn.takeoff&&(this.state="air",this.vy=_n.jumpSpeed,this.grounded=!1,this.cutJump=!1,this.squashKick(2.6),this.events.push({type:"jump",pos:this.pos.clone()}))}_air(e,t){const n=_n;!t.jumpHeld&&this.vy>3&&!this.cutJump&&(this.vy*=.55,this.cutJump=!0),this.vy-=n.gravity*e,this.pos.y+=this.vy*e,this._steer(e,t,t.sprint?n.sprintSpeed:n.runSpeed,.28,.14);const i=ps((n.jumpSpeed-this.vy)/(2*n.jumpSpeed));this.t=Al(Tn.takeoff,Tn.land-.03,i),this.bank.sample(this.bank.clips[Tn.clip],this.t,this.src),this._carryArms(.7),this._dbg(Tn.clip,0);const s=this.ground(this.pos.x,this.pos.z);if(this.pos.y<=s&&this.vy<0){const r=-this.vy;this.pos.y=s,this.vy=0,this.grounded=!0,this.state="land",this.t=Tn.land,this.inert.transition(.045),this.squashKick(-r*.32),this.events.push({type:"land",pos:this.pos.clone(),power:ps(r/12)})}}_land(e,t,n){this._steer(e,t,_n.runSpeed*.75,.1);const i=1.9;this.t+=e*i,this.bank.sample(this.bank.clips[Tn.clip],this.t,this.src),this._carryArms(.7),this._dbg(Tn.clip,i);const s=this.t-Tn.land;if(s>.12){if(this.buffer.jump>0){this.buffer.jump=0,this._startJump();return}for(const r of["leap","spin","heavy","light"])if(this.buffer[r]>0){this._startMove(r==="light"?"light1":r,.06);return}}(n&&s>.16||this.t>=Tn.end)&&this._toLoco(n?.11:.16)}_toLoco(e){this.state="loco",this.move=null,this.hitActive=!1,this.emote=null,this.viewer=null,this.idleTime=0,this.inert.transition(e)}_startMove(e,t){this.buffer.light=this.buffer.heavy=this.buffer.spin=this.buffer.leap=0;const n=wc[e],i=this.move&&this.move.clip===n.clip&&Math.abs(this.t-n.t0)<.05;this.move=n,this.moveName=e,this.queued=null,this.state="action",i||(this.t=n.t0,this.inert.transition(t)),this._lastHitWin=-1,this._slamDone=!1;const s=this.cmd;this.aimYaw=s&&s.move.lengthSq()>.04?Math.atan2(s.move.x,s.move.y):this.yaw,this.warp=1;const r=s&&s.aim?s.aim(this,this.aimYaw):null;if(r){this.aimYaw=r.yaw;const a=this.bank.clips[n.clip],l=this.bank.rootAt(a,n.hits[0][0],fi).z-this.bank.rootAt(a,n.t0,rm).z;l>.25&&(this.warp=Wn((r.dist-1.75)/l,.15,1.5))}this.events.push({type:"attackStart",name:e})}_rate(e,t){let n=1;for(const[i,s]of e.rate)t>=i&&(n=s);return n*this.attackSpeed}_applyRoot(e,t,n,i=1){this.bank.rootAt(e,t,om),this.bank.rootAt(e,n,ko).sub(om);const s=Math.sin(this.yaw),r=Math.cos(this.yaw);this.pos.x+=(ko.x*r+ko.z*s)*i,this.pos.z+=(-ko.x*s+ko.z*r)*i}_action(e,t,n){const i=this.move,s=this.bank.clips[i.clip],r=this._rate(i,this.t),a=this.t;if(this.t=Math.min(this.t+e*r,i.t1),Gr(this.vel,this.acc,fi.set(0,0,0),.07,e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.t<i.hits[0][0]?this._turnTo(this.aimYaw,.05,e):this._turnTo(this.yaw,.05,e),this._applyRoot(s,a,this.t,this.warp),this.bank.sample(s,this.t,this.src),this._dbg(i.clip,r),this.hitActive=!1,i.hits.forEach(([l,c],h)=>{this.t>=l&&this.t<=c&&(this.hitActive=!0,this._lastHitWin!==h&&(this._lastHitWin=h,this.hitId++,this.events.push({type:"swing",power:i.power})))}),i.slamAt&&!this._slamDone&&this.t>=i.slamAt&&(this._slamDone=!0,this.events.push({type:"slam",power:i.power}),this.squashKick(-1.2)),this.t>=i.cancel){for(const l in i.chain)if(this.buffer[l]>0){const c=wc[i.chain[l]];if(c.clip===i.clip&&Math.abs(c.t0-i.t1)<.01)this.queued=i.chain[l],this.buffer[l]=0;else{this._startMove(i.chain[l],.07);return}}if(this.buffer.jump>0&&this.t>=i.moveCancel){this.buffer.jump=0,this._startJump(),this.move=null,this.hitActive=!1;return}}if(this.t>=i.moveCancel&&n&&!this.queued){this._toLoco(.13);return}this.t>=i.t1&&(this.queued?this._startMove(this.queued,.05):this._toLoco(.15))}_emote(e,t,n){const i=this.emote,s=this.bank.clips[i.clip];this._steer(e,{move:ZS},0,.08);const r=this.t;this.t+=e,i.loop&&this.t>=s.duration?this.t-=s.duration:s.hasRootMotion&&this._applyRoot(s,r,Math.min(this.t,s.duration)),this.bank.sample(s,this.t,this.src,i.loop),this._dbg(i.clip,1);const a=n||this.buffer.jump>0||this.buffer.light>0||this.buffer.heavy>0||this.buffer.spin>0||this.buffer.leap>0;(a||!i.loop&&this.t>=s.duration)&&this._toLoco(a?.14:.2)}_down(e){const t=YS,n=this.bank.clips[t.clip];Gr(this.vel,this.acc,fi.set(0,0,0),.05,e);const i=this.t;if(this.downPhase===0)this.t=Math.min(this.t+e*1.15,n.duration),this._applyRoot(n,i,this.t),!this._thud&&this.t>1.55&&(this._thud=!0,this.events.push({type:"land",pos:this.pos.clone(),power:.9})),this.t>=n.duration&&(this.downPhase=1,this._lie=0);else if(this.downPhase===1)this._lie+=e,this._lie>t.lie&&(this.downPhase=2,this.t=t.upFrom,this.inert.transition(.1));else{const s=ps((t.upFrom-this.t)/(t.upFrom-t.upTo));if(this.t=Math.max(t.upTo,this.t-e*t.upRate*Al(.55,1.25,Fo(0,.5,s))),this._applyRoot(n,i,this.t),this.t<=t.upTo){this._thud=!1,this._toLoco(.2);return}}this.bank.sample(n,this.t,this.src),this._dbg(t.clip,this.downPhase===2?-1.25:1.15)}_viewer(e,t,n){const i=this.viewer,s=i.clip;Gr(this.vel,this.acc,fi.set(0,0,0),.05,e);const r=this.t;this.t+=e*(i.rate??1),this.t>=s.duration?(this._applyRoot(s,r,s.duration),this.t=0,this.pos.copy(i.origin),this.inert.transition(.08)):i.paused||this._applyRoot(s,r,this.t),this.bank.sample(s,this.t,this.src),this._dbg(s.name,i.rate??1),(n||this.buffer.jump>0||this.buffer.light>0||this.buffer.heavy>0)&&this._toLoco(.15)}_dbg(e,t){this.debug.clip=e,this.debug.t=this.t,this.debug.rate=t}_procedural(e,t){const n=this.opts,i=this.B,s=Math.sin(this.yaw),r=Math.cos(this.yaw),a=fi.set(s,0,r),l=rm.set(r,0,-s),c=this.state==="loco"||this.state==="land"||this.state==="jumpStart",h=this.acc.dot(l),u=this.acc.dot(a);let d=0,f=0;n.lean&&c?(d=-Wn(h*.017,-.25,.25),f=Wn(u*.011,-.16,.2)+Fo(_n.runSpeed,_n.sprintSpeed,this.speed)*.07):n.lean&&this.state==="air"&&(f=Wn(this.speed*.012,0,.1)),us(this.leanR,d,.11,e),us(this.leanP,f,.11,e),this.tilt.scale.set(1,1,1),this.tilt.rotation.set(0,0,0),this.tilt.position.y=-this.hipDrop;const p=n.footIK&&this.grounded&&this.state!=="down";this.ikWeight=js(this.ikWeight,p?1:0,.05,e);const v=this.speed<.35;for(const x of this.feet)x.foot.getWorldPosition(x.target),x.foot.getWorldQuaternion(x.lockQuat0||(x.lockQuat0=new ct)),x.toe.getWorldPosition(vn),x.prevH=x.h,x.h=Math.min(x.target.y+this.hipDrop-this.pos.y-this.bank.ankleGround,vn.y+this.hipDrop-this.pos.y-this.bank.toeGround),x.gOff=Wn(this.ground(x.target.x,x.target.z)-this.pos.y,-.45,.45);const g=Math.min(this.feet[0].gOff||0,this.feet[1].gOff||0);if(this.hipDrop=js(this.hipDrop,p?Math.max(0,-g):0,.06,e),this.tilt.rotation.set(this.leanP.x,0,this.leanR.x),n.overlap){this.lagP=js(this.lagP,this.leanP.x,.2,e),this.lagR=js(this.lagR,this.leanR.x,.2,e);const x=(this.lagP-this.leanP.x)*.55,A=(this.lagR-this.leanR.x)*.55;Math.abs(x)+Math.abs(A)>1e-4&&(Kt.setFromAxisAngle(l,x),Fi.setFromAxisAngle(a,A),Kt.multiply(Fi),$r(i.Spine1,Kt),$r(i.Neck,Kt))}let m=0,y=0,_=0;if(n.lookAt&&t.lookTarget&&(this.state==="loco"||this.state==="air"||this.state==="land"||this.state==="action")){i.Head.getWorldPosition(vn);const x=t.lookTarget.x-vn.x,A=t.lookTarget.y-vn.y,M=t.lookTarget.z-vn.z,T=x*r-M*s,S=x*s+M*r,w=Math.atan2(T,S);Math.abs(w)<2.1&&(y=Wn(w,-1.1,1.1),_=Wn(Math.atan2(A,Math.hypot(T,S)),-.5,.45),m=this.state==="action"?.35:1)}if(us(this.lookW,m,.12,e),us(this.lookYaw,y,.1,e),us(this.lookPitch,_,.1,e),this.lookW.x>.01){const x=this.lookW.x;for(const[A,M]of[[i.Spine2,.2],[i.Neck,.3],[i.Head,.5]])Kt.setFromAxisAngle(sm,this.lookYaw.x*M*x),Fi.setFromAxisAngle(l,-this.lookPitch.x*M*x),$r(A,Kt.multiply(Fi))}for(const x of this.reaches)x.w<.005||(vn.copy(l).multiplyScalar(x.side).addScaledVector(a,-.35).addScaledVector(sm,.25),im(x.upper,x.lower,x.hand,x.target,vn,x.w));if(this._avoidBody(e),this.ikWeight>.01)this._footIK(e,a,v);else for(const x of this.feet)x.locked=!1,x.off.set(0,0,0);if(this.grounded&&this.speed>.8&&this.state==="loco")for(const x of this.feet)x.h<.04&&x.prevH>=.04&&this.events.push({type:"step",pos:x.target.clone(),speed:this.speed});if(us(this.squash,0,.075,e),n.squash){const x=Wn(this.squash.x*.03,-.07,.07),A=1/Math.sqrt(1+x);this.tilt.scale.set(A,1+x,A)}}_avoidBody(e){if(!this.weapons.length)return;this.B.Hips.getWorldPosition(vn);const n=vn.x,i=vn.z,s=this.pos.y,r=this.state==="action",a=1-Math.exp(-e*(r?30:16));for(const l of this.weapons){if(Kt.identity(),l.socket.visible&&!l.socket.userData.holstered){const c=this.state==="down";l.hand.getWorldPosition(pi),l.socket.updateWorldMatrix(!0,!1);const h=Math.sign((pi.x-n)*Math.cos(this.yaw)-(pi.z-i)*Math.sin(this.yaw))||1;c&&(Xs.copy(l.points[l.points.length-1]).applyMatrix4(l.socket.matrixWorld).sub(pi),ii.copy(Xs),ii.y=0,ii.lengthSq()<.01&&ii.set(Math.cos(this.yaw)*h,0,-Math.sin(this.yaw)*h),ii.normalize().multiplyScalar(Xs.length()),ii.y=s+.06-pi.y,Kt.setFromUnitVectors(Xs.normalize(),ii.normalize()));for(let d=0;d<3;d++){let f=0,p=0,v=0,g=0,m=0,y=0,_=!1;for(const x of l.points){mi.copy(x).applyMatrix4(l.socket.matrixWorld).sub(pi).applyQuaternion(Kt).add(pi);const A=mi.y-s;if(.04-A>f&&(f=.04-A,p=mi.x,v=mi.y,g=mi.z,_=!0),c||A<.05||A>2.25)continue;let M=A<1.3?.5:.4;r&&(M*=.62);const T=Math.hypot(mi.x-n,mi.z-i);M-T>f&&(f=M-T,p=mi.x,v=mi.y,g=mi.z,m=M,y=T,_=!1)}if(f<.005)break;if(Xs.set(p,v,g).sub(pi),_)ii.set(p,s+.05,g).sub(pi);else{let x=p-n,A=g-i;y<.05?(x=Math.cos(this.yaw)*h,A=-Math.sin(this.yaw)*h):(x/=y,A/=y),ii.set(n+x*(m+.02),v,i+A*(m+.02)).sub(pi)}if(Xs.lengthSq()<1e-4||ii.lengthSq()<1e-4)break;Fi.setFromUnitVectors(Xs.normalize(),ii.normalize()),Kt.premultiply(Fi)}const u=2*Math.acos(Math.min(1,Math.abs(Kt.w)));u>1.3&&!c&&Kt.slerp($S.identity(),1-1.3/u)}l.q.slerp(Kt,a),Math.abs(l.q.w)<.99999&&$r(l.hand,l.q)}}_footIK(e,t,n){const i=n&&(this.state==="loco"||this.state==="emote"||this.state==="action"),s=r=>this.feet[r===this.feet[0]?1:0];for(const r of this.feet){const a=r.target;if(i&&r.h<.05){if(!r.locked&&r.off.lengthSq()<4e-4&&(r.locked=!0,r.lockPos.copy(a).add(r.off),r.lockQuat.copy(r.lockQuat0)),r.locked){const u=Math.hypot(r.lockPos.x-a.x,r.lockPos.z-a.z),d=r.lockQuat.angleTo(r.lockQuat0),f=s(r),p=!f.locked&&f.off.lengthSq()>9e-4;(u>.34||d>1||(u>.13||d>.5)&&!p)&&this._release(r,a)}}else r.locked&&this._release(r,a);r.locked?(r.off.set(r.lockPos.x-a.x,0,r.lockPos.z-a.z),r.qOff.copy(r.lockQuat).multiply(Kt.copy(r.lockQuat0).invert())):(Gr(r.off,r.offV,vn.set(0,0,0),.055,e),r.qOff.slerp(Kt.identity(),1-Math.exp(-e*14)));const c=r.locked||r.stepLen<.001?0:Math.sin(Math.PI*ps(Math.hypot(r.off.x,r.off.z)/r.stepLen))*Math.min(.09,r.stepLen*.45);vn.copy(a).add(r.off);const h=r.gOff||0;vn.y=Math.max(a.y+this.hipDrop+h+c,this.pos.y+h+this.bank.ankleGround*.92),Fi.copy(r.qOff).multiply(r.lockQuat0),im(r.up,r.low,r.foot,vn,t,this.ikWeight),this.ikWeight>.99?nm(r.foot,Fi):(r.foot.getWorldQuaternion(Kt),nm(r.foot,Kt.slerp(Fi,this.ikWeight)))}}_release(e,t){e.locked=!1,e.off.set(e.lockPos.x-t.x,0,e.lockPos.z-t.z),e.offV.set(0,0,0),e.stepLen=Math.hypot(e.off.x,e.off.z)}}const ZS=new X;class go{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jS=new yr(-1,1,1,-1,0,1);class JS extends Ue{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const QS=new JS;class bi{constructor(e){this._mesh=new Te(QS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Mn={u:{tAtmoTrans:{value:null},tAtmoSky:{value:null},tAtmoClouds:{value:null},uSunDir:{value:new E(0,1,0)},uMoonDir:{value:new E(0,-1,0)},uSkyScale:{value:6},uFogDensity:{value:1/6e3},uFogFalloff:{value:1/120},uFogY0:{value:0},uFogLight:{value:1},uFogTint:{value:new Q(1,1,1)},uFlash:{value:0},uNight:{value:0},uWet:{value:0},uRain:{value:0},uEnvTime:{value:0},uWindVec:{value:new X(1,0)}}},Wd=`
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
`,eA=`
${Wd}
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
}`,tA=`
${Wd}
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
}`,nA=`
${Wd}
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
}`,Xd=`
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
`,iA=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`,sA=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;
#endif`,rA=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
  uniform vec3 fogColor;
  uniform float fogDensity;
  ${Xd}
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
#endif`,oA=`
#ifdef USE_FOG
  {
    float fogT = exp(-atmoFogDepth(vFogWorld));
    gl_FragColor.rgb = mix(atmoFogColor(normalize(vFogWorld - cameraPosition)), gl_FragColor.rgb, fogT);
  }
#endif`;function aA(){ze.fog_pars_vertex=iA,ze.fog_vertex=sA,ze.fog_pars_fragment=rA,ze.fog_fragment=oA,zt.prototype.onBeforeCompile=qd}function qd(o){Object.assign(o.uniforms,Mn.u)}const hu=6360,lA=6460,cA=[.005802,.013558,.0331],hA=[65e-5,.001881,85e-6];function am(o,e,t){const n=o[0]*e[0]+o[1]*e[1]+o[2]*e[2],i=o[0]**2+o[1]**2+o[2]**2-t*t,s=n*n-i;if(s<0)return-1;const r=Math.sqrt(s),a=-n-r,l=-n+r;return a>0?a:l>0?l:-1}function lm(o,e,t=1){const n=[0,hu+e,0],i=[o.x,o.y,o.z];if(am(n,i,hu)>0)return[0,0,0];const s=am(n,i,lA),r=48,a=[0,0,0];for(let l=0;l<r;l++){const c=(l+.5)/r*s,h=i[0]*c,u=n[1]+i[1]*c,d=i[2]*c,f=Math.hypot(h,u,d)-hu,p=Math.exp(-f/8),v=Math.exp(-f/1.2),g=Math.max(0,1-Math.abs(f-25)/15);for(let m=0;m<3;m++)a[m]+=(cA[m]*p+.0044*t*v+hA[m]*g)*s/r}return a.map(l=>Math.exp(-l))}class uA{constructor(e,{skyW:t=256,skyH:n=128}={}){this.renderer=e;const i={type:Pn,minFilter:tt,magFilter:tt,depthBuffer:!1,wrapS:Jt,wrapT:Jt};this.trans=new Mt(256,64,i),this.multi=new Mt(32,32,i),this.sky=new Mt(t,n,{...i,wrapS:jt});const s="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r={value:1};this.mie=r,this.qTrans=new bi(new nt({vertexShader:s,fragmentShader:eA,uniforms:{uMie:r}})),this.qMulti=new bi(new nt({vertexShader:s,fragmentShader:tA,uniforms:{uMie:r,tTrans:{value:this.trans.texture}}})),this.skyU={uMie:r,tTrans:{value:this.trans.texture},tMulti:{value:this.multi.texture},uSun:{value:new E(0,1,0)},uMoon:{value:new E(0,-1,0)},uCamH:{value:.25},uMoonE:{value:0}},this.qSky=new bi(new nt({vertexShader:s,fragmentShader:nA,uniforms:this.skyU})),Mn.u.tAtmoTrans.value=this.trans.texture,Mn.u.tAtmoSky.value=this.sky.texture,this._key="",this.bakeStatic()}_draw(e,t){const n=this.renderer,i=n.getRenderTarget();n.setRenderTarget(t),e.render(n),n.setRenderTarget(i)}bakeStatic(){this._draw(this.qTrans,this.trans),this._draw(this.qMulti,this.multi),this._mie=this.mie.value}update(e,t,n,i){const s=`${e.x.toFixed(4)},${e.y.toFixed(4)},${e.z.toFixed(4)},${t.y.toFixed(3)},${n.toFixed(5)},${i.toFixed(3)}`;return s===this._key?!1:(this._key=s,this.mie.value=i,Math.abs(this._mie-i)>.02&&this.bakeStatic(),this.skyU.uSun.value.copy(e),this.skyU.uMoon.value.copy(t),this.skyU.uMoonE.value=n,this._draw(this.qSky,this.sky),Mn.u.uSunDir.value.copy(e),Mn.u.uMoonDir.value.copy(t),!0)}}function dA(o,e={sun:new E,moon:new E}){const t=35*Math.PI/180,n=-4*Math.PI/180,i=(r,a,l)=>{const c=Math.asin(Math.sin(t)*Math.sin(a)+Math.cos(t)*Math.cos(a)*Math.cos(r)),h=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(t)-Math.tan(a)*Math.cos(t));return l.set(Math.cos(c)*Math.sin(h),Math.sin(c),Math.cos(c)*Math.cos(h))},s=(o-12)/24*Math.PI*2;return i(s,n,e.sun),i(s+Math.PI*.92,8*Math.PI/180,e.moon),e}const Yd=15,an=Yd+6,Bo=190,cm=2600,fA=150,Wr=400,hs=Wr/2,ri=[[0,16],[0,26],[5,38],[7,50],[2,62],[-6,74],[-7,86],[-4,95]],$e={x:-6,z:112,r:17},ki=new Uint8Array(512);{let o=1234567;for(let e=0;e<256;e++)ki[e]=e;for(let e=255;e>0;e--){o=o*1664525+1013904223>>>0;const t=o%(e+1);[ki[e],ki[t]]=[ki[t],ki[e]]}for(let e=0;e<256;e++)ki[e+256]=ki[e]}const Tl=(o,e)=>ki[ki[o&255]+e&255]/255;function $d(o,e){const t=Math.floor(o),n=Math.floor(e),i=o-t,s=e-n,r=i*i*(3-2*i),a=s*s*(3-2*s),l=Tl(t,n),c=Tl(t+1,n),h=Tl(t,n+1),u=Tl(t+1,n+1);return l+(c-l)*r+(h-l)*a+(l-c-h+u)*r*a}const Sc=(o,e,t=5)=>{let n=.5,i=0,s=0;for(let r=0;r<t;r++)i+=n*$d(o,e),s+=n,o=o*2.03+17.1,e=e*2.03+9.7,n*=.5;return i/s},hm=(o,e,t=6)=>{let n=.5,i=0,s=0,r=1;for(let a=0;a<t;a++){let l=1-Math.abs($d(o,e)*2-1);l*=l*r,r=Math.min(1,l*1.6),i+=n*l,s+=n,o=o*2.07+31.3,e=e*2.07+5.1,n*=.5}return i/s},Nn=(o,e,t)=>{const n=Math.min(1,Math.max(0,(t-o)/(e-o)));return n*n*(3-2*n)};function vo(o,e){let t=1e9,n=0,i=0;for(let s=0;s<ri.length-1;s++){const[r,a]=ri[s],[l,c]=ri[s+1],h=l-r,u=c-a,d=Math.hypot(h,u),f=Math.min(1,Math.max(0,((o-r)*h+(e-a)*u)/(d*d))),p=Math.hypot(o-r-h*f,e-a-u*f);p<t&&(t=p,n=i+f*d),i+=d}return[t,n]}const pA=ri.slice(1).reduce((o,e,t)=>o+Math.hypot(e[0]-ri[t][0],e[1]-ri[t][1]),0);function _g(o,e){const t=Math.hypot(o,e);let n=(Sc(o/64,e/64)-.45)*14+(Sc(o/23+4,e/23)-.5)*2.5;return n-=Math.max(0,e-10)*.085,n+=Nn(110,260,t)*(55+210*hm(o/330+7,e/330)),n+=Nn(600,1300,t)*260*hm(o/700+1,e/700+3),n}const mA=(()=>{let o=0;for(let e=0;e<16;e++){const t=e/16*Math.PI*2;o+=_g($e.x+Math.cos(t)*$e.r,$e.z+Math.sin(t)*$e.r)}return Math.min(o/16-1.2,-6)})(),ai=mA;function gA(o){const e=Math.min(1,o/pA),t=ai+.9;return t*(e*e*(3-2*e))*.35+t*e*.65}function Dl(o,e){const t=Math.hypot(o,e);let n=_g(o,e);const[i,s]=vo(o,e),r=1-Nn(2,10,i);r>0&&(n+=(gA(s)-.05-n)*r);const a=Math.hypot(o-$e.x,e-$e.z);if(a<$e.r+9){const c=ai-2.6*Math.max(0,1-(a/$e.r)**2)+.25;n+=(Math.min(n,c)-n)*(1-Nn($e.r-2,$e.r+9,a)),a<$e.r&&(n=Math.min(n,c))}const l=1-Nn(an-2,an+9,t);return n+=(-.03-n)*l,t<an-2&&(n=-.03),n}class vA{constructor(e,t,n){this.preset=n;const i=401,s=Wr/(i-1);this.N=i,this.CELL=s;const r=new Float32Array(i*i);for(let c=0;c<i;c++)for(let h=0;h<i;h++)r[c*i+h]=Dl(-hs+h*s,-hs+c*s);this.H=r,this.heightTex=new Yn(r,i,i,xa,cn),this.heightTex.needsUpdate=!0;const a=800,l=new Uint8Array(a*a*4);for(let c=0;c<a;c++)for(let h=0;h<a;h++){const u=-hs+(h+.5)*Wr/a,d=-hs+(c+.5)*Wr/a,f=(c*a+h)*4,[p]=vo(u,d),v=Math.hypot(u,d),g=Math.max(1-Nn(1.3,2.3,p+($d(u*.9,d*.9)-.5)*.7),v<an?1-Nn(an-3,an,v):0),m=this.h(u,d),y=this.slope(u,d),_=Math.hypot(u-$e.x,d-$e.z),x=1-Nn(.3,2.2,m-ai)*Nn($e.r-1,$e.r+3,_),A=n.forestDensity?n.forestDensity(u,d):Nn(.42,.62,Sc(u/40+3,d/40+8,4))*Nn(30,60,v);let M=(1-g)*(1-x)*(1-Nn(.45,.8,y))*(v>Yd+.8?1:0)*(n.forestDensity?1-A*.85:1);M*=.45+.55*Nn(.25,.6,Sc(u/9+2,d/9,3)),l[f]=g*255,l[f+1]=M*255,l[f+2]=x*255,l[f+3]=A*255}this.splat=l,this.S=a,this.splatTex=new Yn(l,a,a,Qt),this.splatTex.minFilter=this.splatTex.magFilter=tt,this.splatTex.needsUpdate=!0,this.material=xA(t,this.splatTex,!!n.forest),this.group=new Yt,this.group.add(this._nearMesh(),...this._farRings())}h(e,t){const n=this.N,i=(e+hs)/this.CELL,s=(t+hs)/this.CELL;if(i<0||s<0||i>=n-1||s>=n-1)return Dl(e,t);const r=Math.floor(i),a=Math.floor(s),l=i-r,c=s-a,h=this.H,u=a*n+r;return(h[u]*(1-l)+h[u+1]*l)*(1-c)+(h[u+n]*(1-l)+h[u+n+1]*l)*c}slope(e,t){const i=(this.h(e+.75,t)-this.h(e-.75,t))/1.5,s=(this.h(e,t+.75)-this.h(e,t-.75))/(2*.75);return 1-1/Math.sqrt(1+i*i+s*s)}splatAt(e,t,n){const i=this.S,s=Math.min(i-1,Math.max(0,Math.floor((e+hs)/Wr*i))),r=Math.min(i-1,Math.max(0,Math.floor((t+hs)/Wr*i)));return this.splat[(r*i+s)*4+n]/255}_nearMesh(){const e=this.preset.terrainStep,t=Math.round(2*Bo/e),n=[],i=[],s=new Int32Array((t+1)*(t+1)).fill(-1);for(let l=0;l<=t;l++)for(let c=0;c<=t;c++){const h=-Bo+c*e,u=-Bo+l*e;Math.hypot(h,u)>Bo+e*1.5||(s[l*(t+1)+c]=n.length/3,n.push(h,this.h(h,u),u))}for(let l=0;l<t;l++)for(let c=0;c<t;c++){const h=s[l*(t+1)+c],u=s[l*(t+1)+c+1],d=s[(l+1)*(t+1)+c],f=s[(l+1)*(t+1)+c+1];h<0||u<0||d<0||f<0||i.push(h,d,u,u,d,f)}const r=new Ue;r.setAttribute("position",new ue(n,3)),r.setIndex(i),r.computeVertexNormals();const a=new Te(r,this.material);return a.receiveShadow=!0,a}_farRings(){const e=[],n=[];for(let l=Bo-6;l<cm;l*=1.045)n.push(l);n.push(cm);const i=[],s=[];for(let l=0;l<n.length;l++)for(let c=0;c<=256;c++){const h=c/256*Math.PI*2,u=n[l],d=Math.sin(h)*u,f=Math.cos(h)*u;i.push(d,Dl(d,f)-(l===0?.6:.25),f)}for(let l=0;l<n.length-1;l++)for(let c=0;c<256;c++){const h=l*257+c,u=h+256+1;this.preset.forest?s.push(h,u,h+1,h+1,u,u+1):s.push(h,h+1,u,h+1,u+1,u)}const r=new Ue;r.setAttribute("position",new ue(i,3)),r.setIndex(s),r.computeVertexNormals();const a=new Te(r,this.material);return a.frustumCulled=!1,e.push(a),e}}function xA(o,e,t){const n=new At({color:16777215,roughness:.92,metalness:0});return t&&(n.defines={FOREST_MODE:1}),n.customProgramCacheKey=()=>"terrain"+(t?"-forest":""),n.onBeforeCompile=i=>{qd(i),i.uniforms.tLayers={value:o},i.uniforms.tSplat={value:e},i.uniforms.uWater={value:ai},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNw;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vNw = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        uniform sampler2DArray tLayers; uniform sampler2D tSplat; uniform float uWater;
        varying vec3 vW; varying vec3 vNw;
        float th_hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        vec2 th_hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
        float th_noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(th_hash(i), th_hash(i+vec2(1,0)), f.x), mix(th_hash(i+vec2(0,1)), th_hash(i+vec2(1,1)), f.x), f.y); }
        // hex (stochastic) tiling: three samples of the same layer, each with its own offset and turn, blended on a triangle grid
        vec4 hexTile(float layer, vec2 uv){
          vec2 g = vec2(uv.x - uv.y * 0.57735, uv.y * 1.1547) * 2.2;
          vec2 b = floor(g), f = fract(g);
          float s = step(1.0, f.x + f.y);
          vec2 v0 = b + s, v1 = b + vec2(1.0 - s, s), v2 = b + vec2(s, 1.0 - s);
          vec3 w = s > 0.5 ? vec3(f.x + f.y - 1.0, 1.0 - f.y, 1.0 - f.x) : vec3(1.0 - f.x - f.y, f.x, f.y);
          w = pow(w, vec3(5.0)); w /= dot(w, vec3(1.0));
          vec2 dx = dFdx(uv), dy = dFdy(uv);
          vec4 acc = vec4(0.0);
          for (int k = 0; k < 3; k++) {
            vec2 v = k == 0 ? v0 : (k == 1 ? v1 : v2);
            vec2 h = th_hash2(v); float a = h.x * 6.2831;
            mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
            acc += textureGrad(tLayers, vec3(R * uv + h * 7.0, layer), R * dx, R * dy) * w[k];
          }
          return acc;
        }
        vec4 layerAt(float layer, vec2 uv, float far){ return far > 0.5 ? texture(tLayers, vec3(uv, layer)) : hexTile(layer, uv); }
        float puddle = 0.0;`).replace("#include <map_fragment>",`
        vec2 sUv = (vW.xz + 200.0) / 400.0;
        vec4 sp = texture2D(tSplat, sUv);
        float inMap = step(0.0, sUv.x) * step(sUv.x, 1.0) * step(0.0, sUv.y) * step(sUv.y, 1.0);
        sp *= inMap;
        float dist = length(vW - cameraPosition), far = step(120.0, dist);
        vec3 n = normalize(vNw);
        float slope = 1.0 - n.y;
        float macro = th_noise(vW.xz * 0.045) * 0.6 + th_noise(vW.xz * 0.011) * 0.4;
        // weights
        float wRock = smoothstep(0.32, 0.55, slope + (macro - 0.5) * 0.25) + smoothstep(80.0, 160.0, vW.y) * 0.6;
        float wPath = sp.r, wShore = sp.b * (1.0 - wPath);
        float wSoil = smoothstep(0.55, 0.8, th_noise(vW.xz * 0.12 + 7.0)) * (1.0 - wPath) * 0.7;
        vec2 uvg = vW.xz / 3.2, uvr = vec2(vW.x + vW.z * 0.3, vW.y * 1.6 + vW.z * 0.15) / 5.0;
        vec4 cG = layerAt(0.0, uvg, far), cS = layerAt(1.0, uvg * 1.2, far), cR = layerAt(2.0, mix(uvr, uvg * 0.8, n.y * n.y), far);
        vec4 cP = layerAt(3.0, vW.xz / 2.6, far), cH = layerAt(4.0, vW.xz / 1.6, far);
        vec4 col = mix(cG, cS, wSoil);
        col = mix(col, cH, wShore);
        col = mix(col, cP, wPath);
        col = mix(col, cR, clamp(wRock * (1.0 - wPath), 0.0, 1.0));
        // forest floor seen from afar: darker, cooler canopy tone on the far hills
        float forest = max(sp.a, (1.0 - inMap) * smoothstep(0.45, 0.62, th_noise(vW.xz * 0.006 + 3.0)) * (1.0 - smoothstep(0.45, 0.7, slope)) * (1.0 - smoothstep(170.0, 260.0, vW.y)));
        col.rgb = mix(col.rgb, col.rgb * vec3(0.42, 0.55, 0.4), forest * smoothstep(40.0, 140.0, dist));
        // wet band at the water line, dark under water
        float wet = 1.0 - smoothstep(0.0, 0.6, vW.y - uWater);
        col.rgb *= 1.0 - 0.38 * wet;
        col.rgb *= 0.86 + 0.28 * macro;
        float tRough = mix(0.95, 0.7, wet);
        #ifdef FOREST_MODE
        {
          // under the trees: needles, dead leaves and moss instead of grass
          float fd = sp.a * (1.0 - wPath);
          vec3 litter = cS.rgb * vec3(0.62, 0.48, 0.36) * (0.8 + 0.4 * th_noise(vW.xz * 0.6));
          vec3 moss = vec3(0.12, 0.17, 0.06) * (0.7 + 0.6 * th_noise(vW.xz * 0.35 + 4.0));
          vec3 floorCol = mix(litter, moss, smoothstep(0.45, 0.75, th_noise(vW.xz * 0.09 + 2.0)) * 0.7);
          col.rgb = mix(col.rgb, floorCol, smoothstep(0.15, 0.6, fd) * (1.0 - wRock));
          col.rgb = mix(col.rgb, col.rgb * vec3(0.5, 0.52, 0.5), clamp(wRock * (1.0 - wPath), 0.0, 1.0));   // wet dark mountain rock, not pale limestone
          // far away: colours worked out here (no tiled texture to shimmer), the same layers by the same rules
          float k = smoothstep(70.0, 150.0, dist);
          if (k > 0.0) {
            float n1 = th_noise(vW.xz * 0.013), n2 = th_noise(vW.xz * 0.05 + 3.0), n3 = th_noise(vec2(vW.x + vW.z, vW.y * 3.0) * 0.04);
            vec3 meadow = mix(vec3(0.055, 0.08, 0.025), vec3(0.11, 0.11, 0.04), n1) * (0.85 + 0.3 * n2);
            vec3 rock = mix(vec3(0.075, 0.072, 0.066), vec3(0.15, 0.14, 0.125), n3) * (0.8 + 0.35 * n2);
            float fFar = max(sp.a, (1.0 - inMap) * smoothstep(0.4, 0.55, th_noise(vW.xz * 0.008 + 3.0) * 0.6 + n2 * 0.4) * (1.0 - smoothstep(280.0, 360.0, vW.y)));
            vec3 under = mix(vec3(0.025, 0.035, 0.015), vec3(0.045, 0.04, 0.022), n2);
            vec3 c = mix(meadow, under, fFar);
            float rk = clamp(smoothstep(0.38, 0.62, slope + (n1 - 0.5) * 0.3) + smoothstep(300.0, 420.0, vW.y + n2 * 60.0), 0.0, 1.0);
            c = mix(c, rock, rk);
            col.rgb = mix(col.rgb, c, k);
          }
          // wet ground: darker, glossy, puddles in the hollows and on the path; rings where drops fall
          float pud = smoothstep(0.62, 0.72, th_noise(vW.xz * 0.21) * 0.7 + (1.0 - slope * 4.0) * 0.3 + wPath * 0.12) * uWet * (1.0 - smoothstep(0.08, 0.2, slope));
          col.rgb *= 1.0 - 0.3 * uWet - 0.25 * pud;
          tRough = mix(tRough, 0.42, uWet * 0.8);
          tRough = mix(tRough, 0.04, pud);
          puddle = pud;
        }
        #endif
        diffuseColor.rgb *= col.rgb;
        float tHeight = col.a;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = tRough;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // bump from the layer height (screen-space derivatives), faded with distance
          float bs = 0.045 * (1.0 - smoothstep(25.0, 90.0, dist));
          vec3 pos = -vViewPosition;
          vec3 dpx = dFdx(pos), dpy = dFdy(pos);
          float dhx = dFdx(tHeight) * bs, dhy = dFdy(tHeight) * bs;
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
          normal = normalize(abs(det) * normal - grad);
          #ifdef FOREST_MODE
          // puddles are flat mirrors; raindrops ring them
          if (puddle > 0.01) {
            vec3 nFlat = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
            vec2 cell = floor(vW.xz * 1.6), f = fract(vW.xz * 1.6) - 0.5;
            float h = th_hash(cell), age = fract(uEnvTime * 0.9 + h);
            float ring = sin((length(f - (th_hash2(cell) - 0.5) * 0.5) - age * 0.5) * 60.0) * (1.0 - age) * step(0.3, uRain) * smoothstep(0.5, 0.0, length(f));
            vec3 rip = normalize((viewMatrix * vec4(dFdx(ring) * 0.0 + ring * 0.08, 1.0, ring * 0.05, 0.0)).xyz);
            normal = normalize(mix(normal, mix(nFlat, rip, 0.6), puddle));
          }
          #endif
        }`)},n}const ar={cedar:0,fir:1,pine:2,maple:3,beech:4,fern:5,sasa:6},Kr={cedar:0,pine:1,smooth:2};function yg(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}const qn=(o,e,t,n=1)=>`hsla(${o},${e}%,${t}%,${n})`;function um(o,e,t,{hue:n,sat:i,light:s,len:r,density:a,flat:l}){const c=[],h=(f,p,v,g,m)=>{const y=[];let _=v,x=f,A=p;for(let M=0;M<=12;M++)y.push([x,A]),_+=(t()-.5)*.08+(l?0:.012),x+=Math.cos(_)*g/12,A+=Math.sin(_)*g/12;if(c.push({pts:y,depth:m,L:g}),m<2)for(let M=2;M<11;M+=1+(t()*2|0)){const[T,S]=y[M],w=M%2?1:-1,b=v+w*(.75+t()*.35);h(T,S,b,g*(.48-M*.022)*(.8+t()*.4),m+1)}};h(e*.5,e*.97,-Math.PI/2+(t()-.5)*.2,e*.9,0),o.lineCap="round",o.lineJoin="round";for(const f of c)o.strokeStyle=qn(n,i,s*.7),o.lineWidth=r*(f.depth===2?1.5:1.9)*(l?1.1:1.3),o.beginPath(),f.pts.forEach(([p,v],g)=>g?o.lineTo(p,v):o.moveTo(p,v)),o.stroke();for(const f of c)o.strokeStyle=qn(n-50,30,22),o.lineWidth=f.depth===0?5:f.depth===1?2.6:1.4,o.beginPath(),f.pts.forEach(([p,v],g)=>g?o.lineTo(p,v):o.moveTo(p,v)),o.stroke();const u=5,d=Array.from({length:u},()=>new Path2D);for(const f of c){const p=Math.round(f.L/e*a*(f.depth===2?1.4:1));for(let v=0;v<p;v++){const g=v/p,m=Math.min(11,Math.floor(g*12)),y=g*12-m,[_,x]=f.pts[m],[A,M]=f.pts[m+1],T=_+(A-_)*y,S=x+(M-x)*y,w=Math.atan2(M-x,A-_);for(const b of l?[-1,1]:[-1,1,0]){const R=w+b*(l?1.25:.65)+(t()-.5)*.35,D=r*(.7+t()*.5)*(1-g*.35),U=d[Math.min(u-1,Math.floor(t()*u*(.4+.6*g)))];U.moveTo(T,S),U.lineTo(T+Math.cos(R)*D,S+Math.sin(R)*D)}}}for(let f=0;f<u;f++)o.strokeStyle=qn(n+f*3,i,s+f*5),o.lineWidth=l?3.2:2.8,o.stroke(d[f])}function _A(o,e,t){for(let n=0;n<9;n++){const i=e*(.2+t()*.6),s=e*(.2+t()*.6),r=-Math.PI/2+(t()-.5)*1.6;o.strokeStyle=qn(25,35,25),o.lineWidth=4,o.beginPath(),o.moveTo(e*.5,e*.98),o.quadraticCurveTo(e*.5,(e+s)/2,i,s+20),o.stroke();for(let a=0;a<4;a++){const l=new Path2D;o.strokeStyle=qn(95+a*4,34,18+a*7),o.lineWidth=2.6;for(let c=0;c<120;c++){const h=r+(t()-.5)*2.8,u=e*(.1+t()*.12);l.moveTo(i,s),l.quadraticCurveTo(i+Math.cos(h)*u*.5,s+Math.sin(h)*u*.5-6,i+Math.cos(h)*u,s+Math.sin(h)*u)}o.stroke(l)}}}function yA(o,e,t,n,i,s,r,a){if(o.save(),o.translate(e,t),o.rotate(n),o.scale(i,i),o.beginPath(),s==="maple")for(let c=0;c<=14;c++){const h=-Math.PI/2+(c/14-.5)*Math.PI*1.75,u=c%2?.32:c===7?1:.78+.18*Math.cos(h+Math.PI/2),d=Math.cos(h)*u,f=Math.sin(h)*u;c?o.lineTo(d,f):o.moveTo(d,f)}else s==="beech"?(o.moveTo(0,.05),o.bezierCurveTo(.42,-.15,.35,-.75,0,-1),o.bezierCurveTo(-.35,-.75,-.42,-.15,0,.05)):(o.moveTo(0,0),o.bezierCurveTo(.16,-.25,.14,-.8,0,-1.3),o.bezierCurveTo(-.14,-.8,-.16,-.25,0,0));if(o.closePath(),o.fillStyle=r,o.fill(),o.strokeStyle=a,o.lineWidth=.035,o.beginPath(),o.moveTo(0,0),o.lineTo(0,s==="sasa"?-1.2:-.9),o.stroke(),s==="maple")for(const l of[-1.1,-.5,.5,1.1])o.beginPath(),o.moveTo(0,0),o.lineTo(Math.sin(l)*.7,-Math.cos(l)*.7),o.stroke();o.restore()}function uu(o,e,t,n){const i=n==="maple"?34:n==="beech"?44:22;o.strokeStyle=n==="sasa"?qn(70,35,30):qn(20,25,24),o.lineWidth=3;const s=[];for(let r=0;r<(n==="sasa"?5:6);r++){const a=-Math.PI/2+(t()-.5)*1.9,l=e*(.32+t()*.16),c=e*.5+Math.cos(a)*l,h=e*.96+Math.sin(a)*l;o.beginPath(),o.moveTo(e*.5,e*.98),o.quadraticCurveTo(e*.5+Math.cos(a)*l*.3,e*.8,c,h),o.stroke(),s.push([c,h,a])}for(let r=0;r<i;r++){const[a,l,c]=s[r%s.length],h=t(),u=e*.5+(a-e*.5)*(.35+.65*h)+(t()-.5)*e*.12,d=e*.96+(l-e*.96)*(.35+.65*h)+(t()-.5)*e*.1,f=r/i;let p;if(n==="maple"){const g=[2,8,14,22,30][t()*5|0];p=qn(g,70+t()*15,30+f*18+t()*6)}else n==="beech"?p=qn(78+t()*18,45+t()*15,24+f*16+t()*5):p=qn(85+t()*15,38,26+f*14+t()*5);const v=e*(n==="maple"?.075:n==="beech"?.07:.15)*(.75+t()*.5);yA(o,u,d,c+Math.PI/2+(t()-.5)*1.2,v,n,p,"rgba(0,0,0,0.25)")}}function MA(o,e,t){for(let n=0;n<3;n++){const i=-Math.PI/2+(n-1)*.5+(t()-.5)*.2,s=e*(.78-Math.abs(n-1)*.12);let r=e*.5,a=e*.98,l=i;const c=[];for(let h=0;h<=24;h++)c.push([r,a,l]),l+=.018*(n-1||.6),r+=Math.cos(l)*s/24,a+=Math.sin(l)*s/24;o.strokeStyle=qn(80,35,24),o.lineWidth=2.5,o.beginPath(),c.forEach(([h,u],d)=>d?o.lineTo(h,u):o.moveTo(h,u)),o.stroke();for(let h=2;h<24;h++){const[u,d,f]=c[h],p=e*.16*Math.sin(h/24*Math.PI)*(1-h/30);for(const v of[-1,1]){const g=f+v*1.15;o.fillStyle=qn(92+t()*10,42,24+t()*14),o.beginPath(),o.moveTo(u,d);for(let m=0;m<=6;m++){const y=m/6,_=Math.sin(y*Math.PI)*p*.22*(m%2?.7:1);o.lineTo(u+Math.cos(g)*p*y+Math.cos(g+1.57)*_,d+Math.sin(g)*p*y+Math.sin(g+1.57)*_)}for(let m=6;m>=0;m--){const y=m/6,_=Math.sin(y*Math.PI)*p*.22;o.lineTo(u+Math.cos(g)*p*y-Math.cos(g+1.57)*_,d+Math.sin(g)*p*y-Math.sin(g+1.57)*_)}o.fill()}}}}function bA(o,e){const t=o.data,n=e*e,i=new Float32Array(n*3),s=new Float32Array(n);for(let a=0;a<n;a++){const l=t[a*4+3]/255;s[a]=l>.5?1:0,i[a*3]=t[a*4]*s[a],i[a*3+1]=t[a*4+1]*s[a],i[a*3+2]=t[a*4+2]*s[a]}const r=[{s:e,c:i,w:s}];for(;r[r.length-1].s>1;){const{s:a,c:l,w:c}=r[r.length-1],h=a>>1,u=new Float32Array(h*h*3),d=new Float32Array(h*h);for(let f=0;f<h;f++)for(let p=0;p<h;p++){let v=0,g=0,m=0,y=0;for(const[x,A]of[[0,0],[1,0],[0,1],[1,1]]){const M=(f*2+A)*a+p*2+x;v+=c[M],g+=l[M*3],m+=l[M*3+1],y+=l[M*3+2]}const _=f*h+p;d[_]=v,u[_*3]=g,u[_*3+1]=m,u[_*3+2]=y}r.push({s:h,c:u,w:d})}{const a=r[r.length-1];a.w[0]>0&&(a.c[0]/=a.w[0],a.c[1]/=a.w[0],a.c[2]/=a.w[0])}for(let a=r.length-2;a>=0;a--){const{s:l,c,w:h}=r[a],u=r[a+1];for(let d=0;d<l;d++)for(let f=0;f<l;f++){const p=d*l+f;if(h[p]>0){c[p*3]/=h[p],c[p*3+1]/=h[p],c[p*3+2]/=h[p],h[p]=1;continue}const v=(d>>1)*u.s+(f>>1);c[p*3]=u.c[v*3],c[p*3+1]=u.c[v*3+1],c[p*3+2]=u.c[v*3+2],h[p]=1}}for(let a=0;a<n;a++)t[a*4+3]<128&&(t[a*4]=i[a*3],t[a*4+1]=i[a*3+1],t[a*4+2]=i[a*3+2])}function wA(o=512){const e=[(r,a)=>um(r,o,a,{hue:100,sat:38,light:14,len:o*.04,density:220,flat:!1}),(r,a)=>um(r,o,a,{hue:120,sat:30,light:13,len:o*.055,density:190,flat:!0}),(r,a)=>_A(r,o,a),(r,a)=>uu(r,o,a,"maple"),(r,a)=>uu(r,o,a,"beech"),(r,a)=>MA(r,o,a),(r,a)=>uu(r,o,a,"sasa")],t=new Uint8Array(o*o*4*e.length),n=document.createElement("canvas");n.width=n.height=o;const i=n.getContext("2d",{willReadFrequently:!0});e.forEach((r,a)=>{i.clearRect(0,0,o,o),r(i,yg(101+a*17));const l=i.getImageData(0,0,o,o);bA(l,o),t.set(l.data,a*o*o*4)});const s=new gr(t,o,o,e.length);return s.colorSpace=Tt,s.generateMipmaps=!0,s.minFilter=ln,s.magFilter=tt,s.wrapS=s.wrapT=Jt,s.anisotropy=4,s.needsUpdate=!0,s}function SA(o=256,e=512){const t=new Uint8Array(o*e*4*3),n=yg(7),i=64,s=new Float32Array(i*i);for(let c=0;c<i*i;c++)s[c]=n();const r=(c,h,u,d)=>{const f=Math.floor(c),p=Math.floor(h),v=c-f,g=h-p,m=v*v*(3-2*v),y=g*g*(3-2*g),_=(S,w)=>s[(w%d+d)%d%i*i+(S%u+u)%u%i],x=_(f,p),A=_(f+1,p),M=_(f,p+1),T=_(f+1,p+1);return x+(A-x)*m+(M-x)*y+(x-A-M+T)*m*y},a=[(c,h)=>{const u=r(c*24,h*3,24,3)*.6+r(c*64,h*6,64,6)*.4,d=Math.pow(u,1.4);return[[.36+d*.2,.2+d*.12,.13+d*.08],d]},(c,h)=>{const u=c*6,d=h*5+r(c*6,h*5,6,5)*.8,f=Math.floor(u),p=Math.floor(d+f%2*.5),v=u-f,g=d+f%2*.5-p,m=Math.min(v,1-v,g*.6,(1-g)*.6),y=Math.min(1,m*9),_=r(c*40,h*40,40,40),x=y*(.6+.4*_);return[[.2+x*.36,.13+x*.2,.1+x*.12],x]},(c,h)=>{const u=r(c*8,h*8,8,8)*.6+r(c*32,h*16,32,16)*.4,d=r(c*48,h*90,48,90)>.86?.15:0,f=.5+u*.3-d;return[[.33+u*.12-d,.32+u*.11-d,.29+u*.1-d],f]}];a.forEach((c,h)=>{for(let u=0;u<e;u++)for(let d=0;d<o;d++){const[f,p]=c(d/o,u/e),v=(h*o*e+u*o+d)*4;t[v]=Math.min(255,f[0]*255),t[v+1]=Math.min(255,f[1]*255),t[v+2]=Math.min(255,f[2]*255),t[v+3]=Math.max(0,Math.min(255,p*255))}});const l=new gr(t,o,e,a.length);return l.colorSpace=Tt,l.wrapS=l.wrapT=jt,l.generateMipmaps=!0,l.minFilter=ln,l.magFilter=tt,l.anisotropy=4,l.needsUpdate=!0,l}function hh(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}const AA=(o,e,t)=>{const n=Math.min(1,Math.max(0,(t-o)/(e-o)));return n*n*(3-2*n)},ut=(o=0,e=0,t=0)=>new E(o,e,t);class Kd{constructor(){this.p=[],this.n=[],this.uv=[],this.a=[],this.b=[],this.idx=[]}get count(){return this.p.length/3}vert(e,t,n,i,s,r){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,i),this.a.push(...s),this.b.push(...r),this.count-1}geometry(){const e=new Ue;return e.setAttribute("position",new ue(this.p,3)),e.setAttribute("normal",new ue(this.n,3)),e.setAttribute("uv",new ue(this.uv,2)),e.setAttribute("aInfo",new ue(this.a,4)),e.setAttribute("aWind",new ue(this.b,4)),e.setIndex(this.idx),e}}function Vu(o,e,t,n,i,s,r,a){let l=e[1].clone().sub(e[0]).normalize(),c=Math.abs(l.y)<.9?ut(0,1,0).cross(l).normalize():ut(1,0,0).cross(l).normalize();const h=o.count;let u=0;const d=Math.max(1,Math.round(2*Math.PI*t[0]/.45));for(let f=0;f<e.length;f++){if(f>0){const v=(f<e.length-1?e[f+1].clone().sub(e[f-1]):e[f].clone().sub(e[f-1])).normalize(),g=l.clone().cross(v),m=g.length();m>1e-6&&c.applyAxisAngle(g.normalize(),Math.asin(Math.min(1,m))),l=v,u+=e[f].distanceTo(e[f-1])}const p=l.clone().cross(c).normalize();for(let v=0;v<=n;v++){const g=v/n*Math.PI*2,m=Math.cos(g),y=Math.sin(g),_=c.clone().multiplyScalar(m).addScaledVector(p,y),x=e[f].clone().addScaledVector(_,t[f]);o.vert(x,_,v/n*d,u/1.2,[-1-i,1,0,0],[a,s[f],0,e[f].y/r])}}for(let f=0;f<e.length-1;f++)for(let p=0;p<n;p++){const v=h+f*(n+1)+p,g=v+n+1;o.idx.push(v,g,v+1,v+1,g,g+1)}}function Ac(o,e,t,n,i,s,r,a,l,c,h,u,d){const f=t.clone().normalize(),p=f.clone().cross(n).normalize();p.lengthSq()<1e-6&&p.set(1,0,0);const v=p.clone().cross(f).normalize(),g=[[-.5,0],[.5,0],[.5,1],[-.5,1]],m=o.count;for(const[y,_]of g){const x=e.clone().addScaledVector(p,y*i).addScaledVector(f,_*s),A=x.clone().sub(a.c);A.y*=a.ry>0?a.rx/a.ry:1;const M=v.clone().multiplyScalar(.25).addScaledVector(A.normalize(),.9).normalize();o.vert(x,M,y+.5,1-_,[r,l,1,d],[h,c,.6+_*.4,x.y/u])}o.idx.push(m,m+1,m+2,m,m+2,m+3)}function Mg(o,e){const t=o.clone().sub(e.c);return t.x/=e.rx,t.z/=e.rx,t.y/=e.ry,Xn.clamp(.3+.75*t.length()**1.6,.3,1)*(.75+.25*AA(e.c.y-e.ry,e.c.y+e.ry,o.y))}function dm(o,e,t){const n=hh(o),i=new Kd,s=e==="fir",r=s?15+n()*6:19+n()*7,a=r*(s?.021:.019),l=r*(s?.14:.3),c=r*(s?.27:.17),h=n()*6.28,u=ut((n()-.5)*.4,0,(n()-.5)*.4),d=[],f=[],p=[];for(let y=0;y<=8;y++){const _=y/8;d.push(ut(u.x*_*_,r*_,u.z*_*_)),f.push(a*(1-_*.92)*(y===0?1.35:1)),p.push(_*_*.35)}Vu(i,d,f,t?6:9,s?Kr.smooth:Kr.cedar,p,r,h);const v={c:ut(0,(l+r)/2,0),rx:c*.8,ry:(r-l)/2},g=s?ar.fir:ar.cedar,m=Math.round((s?70:90)*(t?.5:1));for(let y=0;y<m;y++){const _=y/m,x=l+(r*.97-l)*_,A=s?Math.floor(y/5)*.7+y%5*(Math.PI*2/5)+n()*.3:y*2.39996+n()*.2,M=c*Math.pow(1-_,.85)*(.75+n()*.4)+.3,T=Xn.lerp(s?-.12:-.3,.55,_)+(n()-.5)*.15,S=ut(Math.cos(A)*Math.cos(T),Math.sin(T),Math.sin(A)*Math.cos(T)),w=ut(u.x*(x/r)**2,x,u.z*(x/r)**2),b=s?.15:.28,R=[w,w.clone().addScaledVector(S,M*.5).add(ut(0,-b*M*.25,0)),w.clone().addScaledVector(S,M).add(ut(0,-b*M,0))],D=(x/r)**2*.35;(!t||M>1.6)&&Vu(i,R,[a*.28*(1-_*.6),a*.14,.015],t?3:4,s?Kr.smooth:Kr.cedar,[D,D+.3,D+.6],r,h);const U=Math.max(1,Math.round(M/(t?1.2:.7)));for(let F=0;F<U;F++){const V=(F+.5)/U,B=R[0].clone().lerp(R[1],Math.min(1,V*2)).lerp(R[2],Math.max(0,V*2-1)),J=S.clone().add(ut((n()-.5)*.5,-b*.6+(n()-.5)*.3,(n()-.5)*.5)),W=ut((n()-.5)*.4,1,(n()-.5)*.4).normalize(),ie=(s?1.9:1.6)*(.8+n()*.45)*(1-_*.4)*(t?1.45:1);B.addScaledVector(J,-ie*.25);const fe=t?[-.75,.75]:[-.95,0,.95];for(const ye of fe){const Ve=W.clone().applyAxisAngle(J.clone().normalize(),ye+(n()-.5)*.3);Ac(i,B,J,Ve,ie*(s?.8:.85),ie,g,v,Mg(B,v)*(ye===0?1:.88),D+.4+V*.5,h+F+ye,r,n()*.12-.06)}}}for(let y=0;y<4;y++){const _=y*1.57+n();Ac(i,ut(u.x,r*.9,u.z),ut(Math.cos(_)*.25,1,Math.sin(_)*.25),ut(Math.cos(_+1.57),0,Math.sin(_+1.57)),.9,r*.12,g,v,1,.5,h,r,0)}return{geometry:i.geometry(),H:r,R:v.rx+.4,trunk:a*1.3}}function du(o,e,t){const n=hh(o),i=new Kd,s=e==="pine",r=e==="maple",a=s?14+n()*6:r?6+n()*3:12+n()*5,l=a*(s?.022:r?.03:.028),c=s?Kr.pine:Kr.smooth,h=s?ar.pine:r?ar.maple:ar.beech,u=n()*6.28,d={c:ut(0,a*(s?.82:.62),0),rx:a*(s?.3:r?.55:.36),ry:a*(s?.16:r?.3:.36)},f=[],p=(g,m,y,_,x,A)=>{const M=[g],T=[_],S=[A];let w=g.clone(),b=m.clone();const R=x===0?7:4;for(let F=1;F<=R;F++)b.add(ut((n()-.5)*.35,(s&&x===0?.05:.08)*(1-x*.3),(n()-.5)*.35)).normalize(),s&&x===0&&(b.x+=Math.sin(F*.9+o)*.12),w=w.clone().addScaledVector(b,y/R),M.push(w),T.push(_*(1-F/R*.7)),S.push(A+(w.y/a)**2*.3+F/R*.25*x);if(Vu(i,M,T,t?x?3:6:x?5:9,c,S,a,u),x>=(t?2:3)||y<.8){f.push([w,b,S[S.length-1]]);return}const U=x===0?s?5:4:3;for(let F=0;F<U;F++){const V=Math.floor(R*(s&&x===0?.6+.4*F/U:.35+.6*(F+n())/U)),B=F*2.39996+n(),J=ut(Math.cos(B),0,Math.sin(B)),W=b.clone().multiplyScalar(s?.35:.55).addScaledVector(J,s?.9:.75).add(ut(0,s?.15:.35,0)).normalize();p(M[Math.min(V,R)],W,y*(s?.55:.6)*(.8+n()*.4),T[Math.min(V,R)]*.6,x+1,S[Math.min(V,R)])}x>0&&f.push([w,b,S[S.length-1]])};if(r&&n()<.7)for(let g=0;g<2+(n()<.4?1:0);g++){const m=g*2.2+n();p(ut(),ut(Math.cos(m)*.35,1,Math.sin(m)*.35).normalize(),a*.55,l*.75,0,0)}else p(ut(),ut((n()-.5)*(s?.3:.1),1,(n()-.5)*(s?.3:.1)).normalize(),a*(s?.78:.6),l,0,0);const v=Math.round((s?12:r?9:10)*(t?.45:1));for(const[g,m,y]of f)for(let _=0;_<v;_++){const x=ut((n()-.5)*2,(n()-.5)*(s?.6:1.6),(n()-.5)*2).multiplyScalar(s?1.1:.9),A=g.clone().add(x),M=A.clone().sub(d.c),T=Math.hypot(M.x/d.rx,M.y/d.ry,M.z/d.rx);T>1.05&&A.copy(d.c).add(M.multiplyScalar(1.05/T));const S=s?ut((n()-.5)*.6,1,(n()-.5)*.6):m.clone().add(ut((n()-.5)*1.4,.4+n()*.5,(n()-.5)*1.4)),w=ut(n()-.5,s?2:.6+n(),n()-.5).normalize(),b=(s?1.3:r?1.25:1.45)*(.8+n()*.4)*(t?1.5:1);A.addScaledVector(S.clone().normalize(),-b*.35),Ac(i,A,S,w,b,b,h,d,Mg(A,d),y+.5,u+_,a,n()*.16-.08)}return{geometry:i.geometry(),H:a,R:d.rx+.8,trunk:l*1.2}}function fu(o,e){const t=hh(o),n=new Kd,i=e==="fern",s=i?9:12,r={c:ut(0,.2,0),rx:1,ry:.6};for(let a=0;a<s;a++){const l=a/s*Math.PI*2+t()*.4,c=ut(Math.cos(l),0,Math.sin(l)),h=c.clone().multiplyScalar(i?.9:.4).add(ut(0,i?.55+t()*.3:1,0)),u=ut(0,1,0).addScaledVector(c,i?-.3:.8).normalize(),d=i?.8+t()*.35:.7+t()*.3;Ac(n,c.clone().multiplyScalar(.05),h,u,d*(i?.6:.8),d,i?ar.fern:ar.sasa,r,.55+t()*.35,.35,t()*6,1,t()*.1)}return{geometry:n.geometry(),H:1,R:.8,trunk:0}}const TA=`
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
  }`;function bg(o,e,t,n){qd(o),o.uniforms.tLeaves={value:e},o.uniforms.tBark={value:t},o.uniforms.uSunView=Tc.uSunView,o.uniforms.uSunCol=Tc.uSunCol,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 aInfo; attribute vec4 aWind;
      uniform vec2 uWindVec; uniform float uEnvTime;
      varying vec4 vInfo; varying vec2 vUv2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vInfo = aInfo; vUv2 = uv;
      ${TA}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
    precision highp sampler2DArray;
    uniform sampler2DArray tLeaves, tBark; uniform vec3 uSunView, uSunCol;
    varying vec4 vInfo; varying vec2 vUv2;
    float leafAlpha(){
      if (vInfo.x < -0.5) return 1.0;
      float a = texture(tLeaves, vec3(vUv2, vInfo.x)).a;
      return a;
    }`)}const Tc={uSunView:{value:new E(0,1,0)},uSunCol:{value:new Q(1,1,1)}};function EA(o,e){const t=new At({roughness:.85,metalness:0,side:Ut,alphaToCoverage:!0});return t.onBeforeCompile=n=>{bg(n,o,e),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"forest-tree",t}function CA(o,e){const t=new oh({depthPacking:cd,side:Ut});return t.onBeforeCompile=n=>{bg(n,o,e),n.fragmentShader=n.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      if (leafAlpha() < 0.5) discard;`)},t.customProgramCacheKey=()=>"forest-depth",t}const RA=`
  attribute vec4 aInfo; varying vec4 vInfo; varying vec2 vUv2; varying vec3 vN;
  void main(){ vInfo = aInfo; vUv2 = uv; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,PA=`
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
  }`,IA=`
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
  }`,LA=`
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
  }`,DA=[{name:"cedar",make:(o,e)=>dm(o,"cedar",e),n:3},{name:"fir",make:(o,e)=>dm(o,"fir",e),n:3},{name:"pine",make:(o,e)=>du(o,"pine",e),n:3},{name:"maple",make:(o,e)=>du(o,"maple",e),n:2},{name:"beech",make:(o,e)=>du(o,"beech",e),n:3}],wg={low:{near:30,mid:90,far:650,spacingNear:6.5,spacingFar:17,cell:[64,128],under:45,underStep:2.2},medium:{near:40,mid:120,far:1e3,spacingNear:5.8,spacingFar:14,cell:[96,192],under:60,underStep:1.8},high:{near:55,mid:150,far:1400,spacingNear:5.2,spacingFar:12,cell:[128,256],under:75,underStep:1.5}};class UA{constructor(e,t,n,i,s=wg.high){this.q=s,this.scene=t;const r=wA(512),a=SA();this.mat=EA(r,a),this.depth=CA(r,a),this.variants=[];let l=11;for(const h of DA)for(let u=0;u<h.n;u++,l+=7){const d=h.make(l,0),f=h.make(l,1);this.variants.push({species:h.name,full:d,light:f,H:d.H,R:d.R,trunk:d.trunk})}this.under=[fu(3,"fern"),fu(5,"fern"),fu(9,"sasa")],this._bakeImpostors(e,r,a);const c=(h,u)=>{const d=new Wi(h,this.mat,4096);return d.customDepthMaterial=this.depth,d.castShadow=u,d.receiveShadow=!0,d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(qi),t.add(d),d};for(const h of this.variants)h.imFull=c(h.full.geometry,!0),h.imLight=c(h.light.geometry,!1);this.underMeshes=this.under.map(h=>c(h.geometry,!1)),this.trees=[],this.obstacles=[],this._place(n,i),this._impostorMesh(t),this._last=new E(1e9,0,0),this._m=new _e,this._q=new ct,this._s=new E,this._p=new E,this._c=new Q}_place(e,t){const n=hh(2026),i=this.q,s=this.trees,r=(c,h,u,d,f)=>{const p=t.edge(c,h),v=n();return p>.5&&u<60?v<.6?"maple":v<.85?"beech":"cedar":u>210?v<.65?"pine":"fir":u>120?v<.45?"fir":v<.8?"cedar":"pine":d>.3?v<.5?"pine":"cedar":v<.55?"cedar":v<.75?"beech":v<.88?"fir":v<.95?"maple":"pine"},a={};this.variants.forEach((c,h)=>(a[c.species]=a[c.species]||[]).push(h));const l=(c,h,u)=>{for(let d=-h;d<=h;d+=u)for(let f=-h;f<=h;f+=u){const p=f+(n()-.5)*u*.9,v=d+(n()-.5)*u*.9,g=Math.hypot(p,v);if(g<c||g>h)continue;const m=t.density(p,v);if(n()>m)continue;const y=t.height(p,v),_=t.slope(p,v);if(_>.62||y>330+(n()-.5)*60)continue;const x=r(p,v,y,_),A=a[x],M=A[n()*A.length|0],T=this.variants[M],S=(.78+n()*.45)*(y>200?.8:1);t.blocked(p,v,T.trunk*S+.6)||(s.push({x:p,y:y-.15,z:v,s:S,yaw:n()*Math.PI*2,v:M,tint:(n()-.5)*.14}),g<175&&this.obstacles.push({x:p,z:v,r:T.trunk*S+.15}))}};l(0,260,i.spacingNear),l(260,i.far,i.spacingFar),this.undergrowthSpots=[];for(let c=-i.under;c<=i.under;c+=i.underStep)for(let h=-i.under;h<=i.under;h+=i.underStep){const u=h+(n()-.5)*i.underStep,d=c+(n()-.5)*i.underStep;if(Math.hypot(u,d)>i.under)continue;const f=t.density(u,d)*.85+t.edge(u,d)*.2;n()>f*.75||t.blocked(u,d,.4)||t.slope(u,d)>.4||this.undergrowthSpots.push({x:u,y:t.height(u,d)-.05,z:d,s:.7+n()*.7,yaw:n()*6.28,k:n()<.6?n()<.5?0:1:2})}}_bakeImpostors(e,t,n){const[i,s]=this.q.cell,r=8,a=this.variants.length,l=new Mt(i*r,s*a,{count:2,depthBuffer:!0,generateMipmaps:!0,minFilter:ln,magFilter:tt}),c=new nt({glslVersion:_c,vertexShader:RA,fragmentShader:PA,uniforms:{tLeaves:{value:t},tBark:{value:n}},side:Ut}),h=new uo,u=new yr(-1,1,1,0,.1,200),d=e.getRenderTarget(),f=e.getClearColor(new Q),p=e.getClearAlpha();e.setRenderTarget(l),e.setClearColor(2240540,0),e.clear();const v=e.getScissorTest();e.setScissorTest(!0),this.varUniform=[],this.variants.forEach((g,m)=>{const y=new Te(g.light.geometry,c);h.add(y);const _=g.R,x=g.H*1.04;u.left=-_,u.right=_,u.top=x,u.bottom=0,u.updateProjectionMatrix();for(let A=0;A<r;A++){const M=A/r*Math.PI*2;u.position.set(Math.sin(M)*100,0,Math.cos(M)*100),u.lookAt(0,0,0),u.position.y=0,u.updateMatrixWorld(),e.setViewport(A*i,m*s,i,s),e.setScissor(A*i,m*s,i,s),e.render(h,u)}h.remove(y),this.varUniform.push(new Ze(_,x,m/a,1/a))}),e.setScissorTest(v),e.setRenderTarget(d),e.setClearColor(f,p),e.setViewport(0,0,e.domElement.width/e.getPixelRatio(),e.domElement.height/e.getPixelRatio()),this.atlas=l,c.dispose(),this._fitStrips(e,l,i,s,r,a)}_fitStrips(e,t,n,i,s,r,a=8){this.strips=Array.from({length:128},()=>new Ze(0,0,0,0)),this.stripRatio=[];const l=new URLSearchParams(location.search).get("strips")==="0",c=n*s,h=l?null:new Uint8Array(c*i*r*4);h&&e.readRenderTargetPixels(t,0,0,c,i*r,h);const u=2;for(let d=0;d<r;d++){if(l){this.strips[d*8].set(0,1,0,1),this.stripRatio.push(1);continue}const f=new Int32Array(i).fill(n),p=new Int32Array(i).fill(-1);for(let S=0;S<i;S++){const w=(d*i+S)*c;for(let b=0;b<s;b++)for(let R=0;R<n;R++)h[(w+b*n+R)*4+3]>4&&(R<f[S]&&(f[S]=R),R>p[S]&&(p[S]=R))}const v=Int32Array.from(f),g=Int32Array.from(p);for(let S=0;S<i;S++)for(let w=-u;w<=u;w++){const b=S+w;b<0||b>=i||(v[S]=Math.min(v[S],f[b]),g[S]=Math.max(g[S],p[b]))}const m=new Float64Array((i+1)*(i+1));for(let S=0;S<i;S++){let w=n,b=-1;for(let R=S+1;R<=i;R++)v[R-1]<w&&(w=v[R-1]),g[R-1]>b&&(b=g[R-1]),m[S*(i+1)+R]=b<w?0:(R-S)*(Math.min(n-1,b+u)-Math.max(0,w-u)+1)}const y=1e18,_=Array.from({length:a+1},()=>new Float64Array(i+1).fill(y)),x=Array.from({length:a+1},()=>new Int32Array(i+1));_[0][0]=0;for(let S=1;S<=a;S++)for(let w=1;w<=i;w++)for(let b=S-1;b<w;b++){const R=_[S-1][b]+m[b*(i+1)+w];R<_[S][w]&&(_[S][w]=R,x[S][w]=b)}const A=[];let M=i;for(let S=a;S>=1;S--){const w=x[S][M];A.unshift([w,M]),M=w}let T=0;A.forEach(([S,w],b)=>{let R=n,D=-1;for(let V=S;V<w;V++)R=Math.min(R,v[V]),D=Math.max(D,g[V]);if(D<R){this.strips[d*8+b].set(.5,.5,S/i,w/i);return}const U=Math.max(0,R-u),F=Math.min(n,D+u+1);this.strips[d*8+b].set(U/n,F/n,S/i,w/i),T+=(w-S)*(F-U)}),this.stripRatio.push(T/(n*i))}}_impostorMesh(e){const t=this.trees.length,n=new Ra,i=[],s=[];for(let l=0;l<8;l++){const c=l*4;i.push(0,0,l,1,0,l,1,1,l,0,1,l),s.push(c,c+1,c+2,c,c+2,c+3)}n.setAttribute("position",new ue(i,3)),n.setIndex(s),this.impPos=new li(new Float32Array(t*4),4).setUsage(qi),this.impData=new li(new Float32Array(t*4),4).setUsage(qi),n.setAttribute("aPos",this.impPos),n.setAttribute("aData",this.impData),n.instanceCount=0;const r=this.varUniform.concat(Array.from({length:16-this.varUniform.length},()=>new Ze));this.impU={tColor:{value:this.atlas.textures[0]},tNormal:{value:this.atlas.textures[1]},uVar:{value:r},uStrip:{value:this.strips},uFrames:{value:8},uSunW:{value:new E(0,1,0)},uSunCol:{value:new Q},uSkyUp:{value:new Q},uSkyDown:{value:new Q}};const a=new nt({uniforms:{...Kn.clone(ce.fog),...Mn.u,...this.impU},vertexShader:IA,fragmentShader:LA,fog:!0,alphaToCoverage:!0,side:Ut});this.impostors=new Te(n,a),this.impostors.frustumCulled=!1,e.add(this.impostors)}setLight(e,t,n){const i=e.userData.dir||e.position.clone().sub(e.target.position).normalize();this.impU.uSunW.value.copy(i),this.impU.uSunCol.value.copy(e.color).multiplyScalar(e.intensity),this.impU.uSkyUp.value.copy(t.color).multiplyScalar(t.intensity/Math.PI),this.impU.uSkyDown.value.copy(t.groundColor).multiplyScalar(t.intensity/Math.PI),Tc.uSunCol.value.copy(e.color).multiplyScalar(e.intensity/Math.PI),Tc.uSunView.value.copy(i).transformDirection(n.matrixWorldInverse)}update(e,t=!1){const n=e.position;if(!t&&n.distanceToSquared(this._last)<9)return;this._last.copy(n);const i=this.q,s=i.near**2,r=i.mid**2,a=i.far**2;for(const x of this.variants)x.imFull.count=0,x.imLight.count=0;let l=0;const c=this.impPos.array,h=this.impData.array,u=this._m,d=this._q,f=this._s,p=this._p,v=ut(0,1,0),g=this._c;for(const x of this.trees){const A=x.x-n.x,M=x.z-n.z,T=A*A+M*M;if(!(T>a))if(T<r){const S=this.variants[x.v],w=T<s?S.imFull:S.imLight;if(w.count>=4096)continue;d.setFromAxisAngle(v,x.yaw),u.compose(p.set(x.x,x.y,x.z),d,f.set(x.s,x.s,x.s)),w.setMatrixAt(w.count,u),w.setColorAt(w.count,g.setRGB(1+x.tint,1+x.tint*.4,1-x.tint*.5)),w.count++}else c[l*4]=x.x,c[l*4+1]=x.y,c[l*4+2]=x.z,c[l*4+3]=x.s,h[l*4]=x.yaw,h[l*4+1]=x.v,h[l*4+2]=x.tint,h[l*4+3]=1,l++}for(const x of this.variants)for(const A of[x.imFull,x.imLight])A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0);this.impostors.geometry.instanceCount=l,this.impPos.needsUpdate=!0,this.impData.needsUpdate=!0;const m=i.under**2;for(const x of this.underMeshes)x.count=0;for(const x of this.undergrowthSpots){const A=x.x-n.x,M=x.z-n.z;if(A*A+M*M>m)continue;const T=this.underMeshes[x.k];T.count>=4096||(d.setFromAxisAngle(v,x.yaw),u.compose(p.set(x.x,x.y,x.z),d,f.set(x.s,x.s,x.s)),T.setMatrixAt(T.count,u),T.count++)}for(const x of this.underMeshes)x.instanceMatrix.needsUpdate=!0;let y=0;for(let x=0;x<l;x++)y+=this.stripRatio[h[x*4+1]|0]*c[x*4+3]*c[x*4+3]*this.variants[h[x*4+1]|0].R*this.variants[h[x*4+1]|0].H;let _=0;for(let x=0;x<l;x++)_+=c[x*4+3]*c[x*4+3]*this.variants[h[x*4+1]|0].R*this.variants[h[x*4+1]|0].H;this.stats={trees:this.trees.length,impostors:l,stripArea:+(y/Math.max(1e-9,_)).toFixed(3)}}}class uh extends Te{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Bt;const n=this,i=t.color!==void 0?new Q(t.color):new Q(8355711),s=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,l=t.shader||uh.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new zi,u=new E,d=new E,f=new E,p=new _e,v=new E(0,0,-1),g=new Ze,m=new E,y=new E,_=new Ze,x=new _e,A=this.camera,M=new Mt(s,r,{samples:c,type:Pn}),T=new nt({name:l.name!==void 0?l.name:"unspecified",uniforms:Kn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(S,w,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),p.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(f),y.subVectors(d,v),y.reflect(u).negate(),y.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(y),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const R=A.projectionMatrix;_.x=(Math.sign(g.x)+R.elements[8])/R.elements[0],_.y=(Math.sign(g.y)+R.elements[9])/R.elements[5],_.z=-1,_.w=(1+R.elements[10])/R.elements[14],g.multiplyScalar(2/g.dot(_)),R.elements[2]=g.x,R.elements[6]=g.y,R.elements[10]=g.z+1-a,R.elements[14]=g.w,n.visible=!1;const D=S.getRenderTarget(),U=S.xr.enabled,F=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(M),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(w,A),S.xr.enabled=U,S.shadowMap.autoUpdate=F,S.setRenderTarget(D);const V=b.viewport;V!==void 0&&S.state.viewport(V),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}}uh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};class FA{constructor(e,{x:t,z:n,r:i,y:s},{reflect:r=!0,scale:a=.5}={}){this.u={tHeight:{value:e.heightTex},uCell:{value:e.CELL},uY:{value:s},tReflect:{value:null},uTexMat:{value:new _e},uHasReflect:{value:r?1:0},uSunCol:{value:new Q}};const l=new nt({uniforms:{...Kn.clone(ce.fog),...Mn.u,...this.u},transparent:!0,depthWrite:!1,fog:!0,vertexShader:`
        uniform mat4 uTexMat;
        varying vec3 vW; varying vec4 vRefl;
        #include <fog_pars_vertex>
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vRefl = uTexMat * vec4(position, 1.0);
          vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        uniform sampler2D tHeight, tReflect; uniform float uCell, uY, uHasReflect; uniform vec3 uSunCol;
        varying vec3 vW; varying vec4 vRefl;
        #include <fog_pars_fragment>
        float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hsh(i), hsh(i + vec2(1, 0)), f.x), mix(hsh(i + vec2(0, 1)), hsh(i + vec2(1, 1)), f.x), f.y); }
        float hgt(vec2 p){
          vec2 g = (p + 200.0) / uCell; vec2 i = floor(g), f = g - i;
          float a = texelFetch(tHeight, ivec2(i), 0).r, b = texelFetch(tHeight, ivec2(i) + ivec2(1, 0), 0).r;
          float c = texelFetch(tHeight, ivec2(i) + ivec2(0, 1), 0).r, d = texelFetch(tHeight, ivec2(i) + ivec2(1, 1), 0).r;
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        // three wave fields turned against each other, moving with the wind; strength from the wind speed
        float waves(vec2 p){
          float w = length(uWindVec); vec2 wd = w > 0.01 ? uWindVec / w : vec2(1.0, 0.0);
          float t = uEnvTime;
          mat2 R1 = mat2(0.8, -0.6, 0.6, 0.8), R2 = mat2(0.28, 0.96, -0.96, 0.28);
          float h = n2(p * 0.9 - wd * t * 0.5) * 0.5 + n2(R1 * p * 2.3 - wd * t * 0.9) * 0.3 + n2(R2 * p * 5.1 + wd.yx * t * 1.3) * 0.2;
          return h * (0.25 + clamp(w / 8.0, 0.0, 1.2));
        }
        // raindrops: one ring per cell, starting at a random moment
        vec2 rain(vec2 p){
          vec2 g = vec2(0.0);
          for (int k = 0; k < 2; k++) {
            vec2 q = p * (2.2 + float(k) * 1.3) + float(k) * 7.0, c = floor(q), f = fract(q);
            vec2 o = vec2(hsh(c), hsh(c + 3.1)) * 0.6 + 0.2;
            float age = fract(uEnvTime * 0.8 + hsh(c + 9.7));
            vec2 d = f - o; float l = length(d);
            float ring = sin((l - age * 0.55) * 55.0) * smoothstep(0.55, 0.0, l) * (1.0 - age) * smoothstep(age * 0.55 + 0.08, age * 0.55, l);
            g += d / max(l, 1e-3) * ring;
          }
          return g * uRain;
        }
        void main(){
          float depth = max(0.0, uY - hgt(vW.xz));
          vec2 e = vec2(0.05, 0.0);
          float h0 = waves(vW.xz);
          vec2 slope = vec2(h0 - waves(vW.xz + e.xy), h0 - waves(vW.xz + e.yx)) * 1.2 + rain(vW.xz) * 0.35;
          vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
          vec3 v = normalize(cameraPosition - vW);
          float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
          vec3 r = reflect(-v, n);
          vec3 sky = atmoDome(vec3(r.x, max(r.y, 0.02), r.z));
          vec3 refl = sky;
          if (uHasReflect > 0.5) {
            vec2 uv = vRefl.xy / vRefl.w + n.xz * 0.045;
            vec4 m = texture2D(tReflect, uv);
            refl = mix(sky, m.rgb, m.a);
          }
          float glint = pow(max(dot(r, uSunDir), 0.0), 400.0) * 60.0 + pow(max(dot(r, uSunDir), 0.0), 40.0) * 0.6;
          vec3 body = mix(vec3(0.035, 0.05, 0.03), vec3(0.006, 0.012, 0.012), 1.0 - exp(-depth * 0.8));
          body *= atmoDome(vec3(0.0, 1.0, 0.0)) * 0.6 + 0.02;
          vec3 col = mix(body, refl, fres) + uSunCol * glint;
          float alpha = smoothstep(0.0, 0.3, depth) * 0.94 + fres * 0.06;
          gl_FragColor = vec4(col, alpha);
          #include <fog_fragment>
        }`});this.mesh=new Te(new bs(i+6,96),l),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.set(t,s,n),this.mesh.renderOrder=2,r&&(this.mirror=new uh(new bs(i+6,8),{textureWidth:512,textureHeight:512,clipBias:.02}),this.mirror.rotation.x=-Math.PI/2,this.mirror.position.set(t,s+.01,n),this.mirror.updateMatrixWorld(!0),this.u.tReflect.value=this.mirror.getRenderTarget().texture,this.u.uTexMat.value=this.mirror.material.uniforms.textureMatrix.value,this.scale=a,this._busy=!1,this.mesh.onBeforeRender=(c,h,u)=>{if(this._busy)return;this._busy=!0;const d=this.mirror.getRenderTarget(),f=c.getDrawingBufferSize(new X),p=Math.max(64,Math.round(f.x*this.scale)),v=Math.max(64,Math.round(f.y*this.scale));(d.width!==p||d.height!==v)&&d.setSize(p,v);const g=c.shadowMap.autoUpdate;c.shadowMap.autoUpdate=!1,this.mesh.visible=!1,this.mirror.onBeforeRender(c,h,u),this.mesh.visible=!0,c.shadowMap.autoUpdate=g,this._busy=!1})}setSun(e){this.u.uSunCol.value.copy(e.color).multiplyScalar(e.intensity)}update(){}}const NA=["grass","soil","rock","path","shore"];function OA(){self.onmessage=o=>{const{kind:e,S:t,seed:n}=o.data;let i=n>>>0;const s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=256,a=new Uint16Array(r*2);for(let m=0;m<r;m++)a[m]=m;for(let m=r-1;m>0;m--){const y=s()*(m+1)|0,_=a[m];a[m]=a[y],a[y]=_}for(let m=0;m<r;m++)a[m+r]=a[m];const l=m=>(m&255)/255,c=(m,y,_)=>{const x=Math.floor(m),A=Math.floor(y),M=m-x,T=y-A,S=M*M*(3-2*M),w=T*T*(3-2*T),b=(x%_+_)%_,R=(A%_+_)%_,D=(b+1)%_,U=(R+1)%_,F=(ie,fe)=>l(a[a[ie&255]+(fe&255)]),V=F(b,R),B=F(D,R),J=F(b,U),W=F(D,U);return V+(B-V)*S+(J-V)*w+(V-B-J+W)*S*w},h=(m,y,_,x)=>{let A=.5,M=0,T=0;for(let S=0;S<x;S++){const w=_<<S;M+=A*c(m*w,y*w,w),T+=A,A*=.5}return M/T},u=m=>{const y=[];for(let _=0;_<m;_++)for(let x=0;x<m;x++)y.push([(x+.15+s()*.7)/m,(_+.15+s()*.7)/m,s()]);return y},d=(m,y,_,x)=>{const A=Math.floor(m*_),M=Math.floor(y*_);let T=9,S=9,w=0;for(let b=-1;b<=1;b++)for(let R=-1;R<=1;R++){const D=A+R,U=M+b,F=(D%_+_)%_,V=(U%_+_)%_,B=x[V*_+F],J=B[0]+(D-F)/_,W=B[1]+(U-V)/_,ie=Math.hypot(m-J,y-W);ie<T?(S=T,T=ie,w=B[2]):ie<S&&(S=ie)}return[T*_,S*_,w]},f=new Uint8Array(t*t*4),p=(m,y,_,x,A)=>{f[m]=Math.max(0,Math.min(255,y*255)),f[m+1]=Math.max(0,Math.min(255,_*255)),f[m+2]=Math.max(0,Math.min(255,x*255)),f[m+3]=Math.max(0,Math.min(255,A*255))},v=e==="shore"||e==="soil"?u(e==="shore"?26:34):null,g=e==="path"?u(5):null;for(let m=0;m<t;m++)for(let y=0;y<t;y++){const _=y/t,x=m/t,A=(m*t+y)*4;if(e==="grass"){const M=h(_,x,4,4),T=h(_,x,32,3),S=c(_*160,x*40,160)*.6+c(_*40,x*170,40)*.4,w=Math.max(0,h(_+.3,x,6,3)-.55)*2.2;let b=.19+.08*M,R=.27+.1*M,D=.09+.03*T;b+=w*.18,R+=w*.08,D+=w*.02;const U=.72+.5*S*T;p(A,b*U,R*U,D*U,.35+.45*S*T)}else if(e==="soil"){const M=h(_,x,5,5),[T,,S]=d(_,x,34,v),w=T<.28?1-T/.28:0;let b=.27+.1*M,R=.2+.07*M,D=.14+.05*M;if(w>0){const U=.38+.25*S;b=b*(1-w)+U*1.02*w,R=R*(1-w)+U*w,D=D*(1-w)+U*.95*w}p(A,b,R,D,.3+.35*M+.4*Math.sqrt(w))}else if(e==="rock"){const M=h(_,x,3,5),T=.5+.5*Math.sin((x*9+h(_,x,4,3)*2.2)*Math.PI*2),[S,w]=d(_,x,7,g||self._rk||(self._rk=u(7))),b=Math.max(0,1-(w-S)*9),R=Math.max(0,h(_+.7,x+.2,8,3)-.62)*3;let D=.36+.16*M+.06*T,U=D*1.02,F=D*.97,V=D*.93;U=U*(1-R)+.42*R,F=F*(1-R)+.45*R,V=V*(1-R)+.28*R;const B=1-.55*b;p(A,U*B,F*B,V*B,(.45+.35*M+.15*T)*(1-.8*b))}else if(e==="path"){const[M,T,S]=d(_,x,5,g),w=T-M,b=h(_,x,8,4),R=Math.min(1,Math.max(0,(w-.06)/.08)),D=Math.max(0,1-w/.16)*Math.max(0,h(_,x,12,3)-.35)*2;let U=.4+.12*S+.12*b,F=U*1.03,V=U,B=U*.95;const J=.2,W=.17,ie=.14;F=J+(F-J)*R,V=W+(V-W)*R,B=ie+(B-ie)*R,F=F*(1-D)+.2*D,V=V*(1-D)+.27*D,B=B*(1-D)+.1*D,p(A,F,V,B,.12+.75*R*(.85+.15*b))}else{const M=h(_,x,6,4),[T,,S]=d(_,x,26,v),w=T<.42?1-T/.42:0,R=(.33+.1*M)*(1-w)+(.36+.3*S)*w;p(A,R*1.01,R,R*.97,.25+.6*Math.sqrt(w))}}self.postMessage({kind:e,out:f},[f.buffer])}}async function kA(o,e=512){const t=URL.createObjectURL(new Blob([`(${OA.toString()})()`],{type:"text/javascript"})),n=NA.map((a,l)=>new Promise((c,h)=>{const u=new Worker(t);u.onmessage=d=>{c(d.data.out),u.terminate()},u.onerror=d=>{h(d),u.terminate()},u.postMessage({kind:a,S:e,seed:101+l*7919})})),i=await Promise.all(n);URL.revokeObjectURL(t);const s=new Uint8Array(e*e*4*i.length);i.forEach((a,l)=>s.set(a,l*e*e*4));const r=new gr(s,e,e,i.length);return r.format=Qt,r.type=$n,r.colorSpace=Tt,r.wrapS=r.wrapT=jt,r.minFilter=ln,r.magFilter=tt,r.generateMipmaps=!0,r.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,r}class BA{constructor(e,t,n){const i=t.grass,s=t.grassSize;this.L=s;const r=4,a=[],l=[],c=[];for(let v=0;v<=r;v++){const g=v/r,m=.045*(1-g*.85);if(a.push(-m,g,.012*(1-g),m,g,.012*(1-g)),l.push(0,g,1,g),v<r){const y=v*2;c.push(y,y+1,y+2,y+1,y+3,y+2)}}const h=new Ra;h.setAttribute("position",new ue(a,3)),h.setAttribute("uv",new ue(l,2)),h.setIndex(c);const u=new Float32Array(i*4);let d=99;const f=()=>(d=d*1664525+1013904223>>>0)/4294967296;for(let v=0;v<i;v++)u[v*4]=f()*s,u[v*4+1]=f()*s,u[v*4+2]=f(),u[v*4+3]=f();h.setAttribute("aInst",new li(u,4)),h.instanceCount=i,this.uniforms=Kn.merge([ce.fog,{tHeight:{value:e.heightTex},tSplat:{value:e.splatTex},uFocus:{value:new E},uPlayer:{value:new E(0,-99,0)},uTime:{value:0},uL:{value:s},uSun:{value:n.clone()},uSunCol:{value:new Q(1,.62,.36).multiplyScalar(2.2)},uSky:{value:new Q(.32,.3,.5)},uMapN:{value:e.N},uCell:{value:e.CELL}}]);const p=new nt({uniforms:this.uniforms,side:Ut,fog:!0,vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        attribute vec4 aInst;
        uniform sampler2D tHeight, tSplat; uniform vec3 uFocus, uPlayer, uSun; uniform float uTime, uL, uMapN, uCell;
        varying float vT; varying vec3 vCol; varying float vLight;
        float hgt(vec2 p){
          vec2 g = (p + 200.0) / uCell; vec2 i = floor(g), f = g - i;
          float a = texelFetch(tHeight, ivec2(i), 0).r, b = texelFetch(tHeight, ivec2(i) + ivec2(1, 0), 0).r;
          float c = texelFetch(tHeight, ivec2(i) + ivec2(0, 1), 0).r, d = texelFetch(tHeight, ivec2(i) + ivec2(1, 1), 0).r;
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          float a = fract(sin(dot(i, vec2(127.1,311.7)))*43758.5), b = fract(sin(dot(i+vec2(1,0), vec2(127.1,311.7)))*43758.5);
          float c = fract(sin(dot(i+vec2(0,1), vec2(127.1,311.7)))*43758.5), d = fract(sin(dot(i+vec2(1,1), vec2(127.1,311.7)))*43758.5);
          return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
        void main(){
          // keep each blade at a fixed world place inside a square that follows the focus
          vec2 wp = uFocus.xz + mod(aInst.xy - uFocus.xz + uL * 0.5, uL) - uL * 0.5;
          vec4 sp = texture2D(tSplat, (wp + 200.0) / 400.0);
          float edge = 1.0 - smoothstep(uL * 0.36, uL * 0.5, length(wp - uFocus.xz));
          float tall = (0.28 + 0.38 * aInst.z) * (0.55 + 0.45 * n2(wp * 0.21)) * step(aInst.w, sp.g) * edge;
          vec3 p = position; p.y *= tall; p.x *= 0.7 + aInst.w;
          float yaw = aInst.z * 37.0;
          p.xz = mat2(cos(yaw), -sin(yaw), sin(yaw), cos(yaw)) * p.xz;
          float t = position.y; vT = t;
          // one gust field rolling downwind, flutter on top
          vec2 wind = normalize(vec2(0.8, 0.45));
          float gust = n2(wp * 0.07 - wind * uTime * 1.1) * 0.75 + n2(wp * 0.23 - wind * uTime * 2.3) * 0.25;
          float bend = (0.18 + 0.75 * gust) * t * t;
          vec2 off = wind * bend * tall + vec2(sin(uTime * 3.1 + aInst.z * 40.0), cos(uTime * 2.7 + aInst.w * 40.0)) * 0.025 * t * tall;
          // the panda walks through: blades lean away and lie down
          vec2 dv = wp - uPlayer.xz; float dl = length(dv);
          float push = (1.0 - smoothstep(0.25, 1.1, dl)) * step(abs(uPlayer.y - hgt(wp)), 1.2);
          off += normalize(dv + 1e-4) * push * t * tall * 0.9;
          p.y -= push * 0.55 * t * tall;
          vec3 w = vec3(wp.x + p.x + off.x, hgt(wp) + p.y, wp.y + p.z + off.y);
          vec4 mvPosition = viewMatrix * vec4(w, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          // colour: dark base, sunlit tips, dry straw in patches, a little variety per blade
          float dry = smoothstep(0.55, 0.8, n2(wp * 0.06 + 3.0));
          vec3 base = vec3(0.05, 0.08, 0.03), tip = mix(vec3(0.24, 0.34, 0.1), vec3(0.5, 0.42, 0.2), dry * 0.8 + aInst.w * 0.15);
          vCol = mix(base, tip, t);
          vec3 nrm = normalize(vec3(-off.x, 1.2, -off.y));
          vLight = max(dot(nrm, uSun), 0.0);
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        uniform vec3 uSun, uSunCol, uSky;
        varying float vT; varying vec3 vCol; varying float vLight;
        void main(){
          vec3 view = normalize(cameraPosition);
          // translucency: low sun behind the blades lights them through
          float back = pow(max(0.0, 1.0 - vLight), 2.0) * vT;
          vec3 col = vCol * (uSky * 0.9 + uSunCol * (0.35 * vLight + 0.55 * back * vT));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});this.mesh=new Te(h,p),this.mesh.frustumCulled=!1}update(e,t,n){this.uniforms.uTime.value=e,this.uniforms.uFocus.value.copy(t),this.uniforms.uPlayer.value.copy(n)}}class zA{constructor(e,t){this.uniforms=Kn.merge([ce.fog,{tHeight:{value:e.heightTex},uCell:{value:e.CELL},uY:{value:ai},uTime:{value:0},uSun:{value:t.clone()},uSunCol:{value:new Q(1,.55,.25).multiplyScalar(5)},uHorizon:{value:new Q(.95,.45,.22)},uZenith:{value:new Q(.09,.11,.26)}}]);const n=new nt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,fog:!0,vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        uniform sampler2D tHeight; uniform float uCell, uY, uTime; uniform vec3 uSun, uSunCol, uHorizon, uZenith;
        varying vec3 vW;
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          float a = fract(sin(dot(i, vec2(127.1,311.7)))*43758.5), b = fract(sin(dot(i+vec2(1,0), vec2(127.1,311.7)))*43758.5);
          float c = fract(sin(dot(i+vec2(0,1), vec2(127.1,311.7)))*43758.5), d = fract(sin(dot(i+vec2(1,1), vec2(127.1,311.7)))*43758.5);
          return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
        float hgt(vec2 p){
          vec2 g = (p + 200.0) / uCell; vec2 i = floor(g), f = g - i;
          float a = texelFetch(tHeight, ivec2(i), 0).r, b = texelFetch(tHeight, ivec2(i) + ivec2(1, 0), 0).r;
          float c = texelFetch(tHeight, ivec2(i) + ivec2(0, 1), 0).r, d = texelFetch(tHeight, ivec2(i) + ivec2(1, 1), 0).r;
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);   // bilinear: a smooth shore line, no steps
        }
        float waves(vec2 p){ return n2(p * 1.7 + vec2(uTime * 0.35, uTime * 0.2)) * 0.6 + n2(p * 4.3 - vec2(uTime * 0.6, -uTime * 0.25)) * 0.4; }
        void main(){
          float depth = max(0.0, uY - hgt(vW.xz));
          vec2 e = vec2(0.06, 0.0);
          float h0 = waves(vW.xz);
          vec3 n = normalize(vec3((h0 - waves(vW.xz + e.xy)) * 0.9, 1.0, (h0 - waves(vW.xz + e.yx)) * 0.9));
          vec3 v = normalize(cameraPosition - vW);
          float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
          vec3 r = reflect(-v, n);
          vec3 sky = mix(uHorizon, uZenith, smoothstep(0.0, 0.5, r.y));
          float glint = pow(max(dot(r, uSun), 0.0), 220.0);
          vec3 body = mix(vec3(0.05, 0.12, 0.1), vec3(0.008, 0.025, 0.035), 1.0 - exp(-depth * 0.9));
          vec3 col = mix(body, sky, fres) + uSunCol * glint;
          float alpha = smoothstep(0.0, 0.35, depth) * 0.92 + fres * 0.08;
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});this.mesh=new Te(new bs($e.r+6,96),n),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.set($e.x,ai,$e.z),this.mesh.renderOrder=2}update(e){this.uniforms.uTime.value=e}}function Zd(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function pu(o){const e=Zd(o),t=[],n=9+e()*5,i=new wt(.12,.32,n*.45,7);i.translate(0,n*.225,0),Ec(i,[.22,.15,.11],[.33,.22,.15]),t.push(i);const s=6+Math.floor(e()*3);for(let r=0;r<s;r++){const a=r/s,l=(1-a)*(2.4+e()*.6)+.35,c=2.2+e()*.8,h=new Ss(l,c,11,3,!0),u=h.attributes.position;for(let d=0;d<u.count;d++){const f=u.getX(d),p=u.getY(d),v=u.getZ(d),g=Math.atan2(v,f);if(p<c*.4){const m=p<-c*.45,y=1+(m?.3:.12)*Math.sin(g*7+r*1.7)+(e()-.5)*(m?.32:.12);u.setX(d,f*y),u.setZ(d,v*y),m&&u.setY(d,p-.35*y+(e()-.5)*.3)}else p>c*.45&&(u.setX(d,f+(e()-.5)*.08),u.setZ(d,v+(e()-.5)*.08))}h.computeVertexNormals(),h.translate(0,n*.3+a*n*.66,0),Ec(h,[.07,.12,.08],[.2,.27,.13],c),t.push(h)}return pg(t.map(r=>r.toNonIndexed()))}function Ec(o,e,t,n=1){o.computeBoundingBox();const i=o.attributes.position,s=[],r=o.boundingBox.min.y,a=o.boundingBox.max.y;for(let l=0;l<i.count;l++){const c=(i.getY(l)-r)/Math.max(.001,a-r),h=n>1?1-c:c;for(let u=0;u<3;u++)s.push(Math.pow(e[u]+(t[u]-e[u])*h,2.2))}o.setAttribute("color",new ue(s,3))}function fm(o){const e=Zd(o),t=new Ta(1,2),n=t.attributes.position,i=[];for(let r=0;r<7;r++){const a=new E(e()-.5,e()*.6-.2,e()-.5).normalize();i.push([a,.62+e()*.3])}const s=new E;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);for(const[a,l]of i){const c=s.dot(a)-l;c>0&&s.addScaledVector(a,-c)}s.y*=.7,n.setXYZ(r,s.x,s.y,s.z)}return t.computeVertexNormals(),Ec(t,[.36,.34,.32],[.55,.52,.48]),t}function VA(){const o=[],e=(n,i,s)=>{n.translate(0,i,0),Ec(n,s,s.map(r=>r*1.15)),o.push(n)},t=[.6,.57,.52];return e(new wt(.42,.5,.25,6),.12,t),e(new wt(.14,.18,.9,8),.7,t),e(new wt(.38,.3,.16,6),1.22,t),e(new qt(.42,.36,.42),1.48,[.3,.27,.24]),e(new Ss(.62,.42,6),1.88,t),e(new Zn(.1,8,6),2.12,t),pg(o.map(n=>n.index?n.toNonIndexed():n))}class HA{constructor(e,t,n){this.obstacles=[];const i=t,s=Zd(42),r=new At({vertexColors:!0,roughness:.9}),a=(M,T,S)=>{if(Math.hypot(M,T)<an+4||vo(M,T)[0]<3.5+S||Math.hypot(M-$e.x,T-$e.z)<$e.r+2+S||i.h(M,T)<ai+.6)return!1;for(const b of this.obstacles)if(Math.hypot(b.x-M,b.z-T)<b.r+S+.6)return!1;return!0},l=new _e,c=new ct,h=new E,u=new E,d=new E(0,1,0),f=[pu(1),pu(2),pu(3)],p=[[],[],[]];for(let M=0,T=0;M<2e4&&T<n.trees;M++){const S=s()*Math.PI*2,w=an+6+Math.sqrt(s())*(175-an),b=Math.sin(S)*w,R=Math.cos(S)*w,D=i.splatAt(b,R,3);if(i.slope(b,R)>.35||s()>.08+D*.9)continue;const F=.75+s()*.55;a(b,R,.5*F)&&(this.obstacles.push({x:b,z:R,r:.45*F}),p[T%3].push([b,i.h(b,R)-.2,R,F,s()*6.28]),T++)}f.forEach((M,T)=>{const S=new Wi(M,r,p[T].length);p[T].forEach(([w,b,R,D,U],F)=>{c.setFromAxisAngle(d,U),l.compose(u.set(w,b,R),c,h.set(D,D*(.9+.2*(F*.37%1)),D)),S.setMatrixAt(F,l)}),S.castShadow=!0,S.receiveShadow=!0,e.add(S)}),this.treeCount=p.reduce((M,T)=>M+T.length,0);const v=[fm(5),fm(9)],g=[[],[]];for(let M=0,T=0;M<8e3&&T<n.rocks;M++){const S=s()*Math.PI*2,w=an+4+Math.sqrt(s())*150,b=Math.sin(S)*w,R=Math.cos(S)*w,D=i.slope(b,R),U=Math.hypot(b-$e.x,R-$e.z);if(s()>.15+D*1.5+(U<$e.r+6?.5:0))continue;const F=.4+s()*s()*2.2;a(b,R,F)&&(this.obstacles.push({x:b,z:R,r:F*.85}),g[T%2].push([b,i.h(b,R)-F*.25,R,F,s()*6.28]),T++)}v.forEach((M,T)=>{const S=new Wi(M,r,g[T].length);g[T].forEach(([w,b,R,D,U],F)=>{c.setFromAxisAngle(d,U),l.compose(u.set(w,b,R),c,h.set(D,D,D)),S.setMatrixAt(F,l)}),S.castShadow=!0,S.receiveShadow=!0,e.add(S)});const m=VA(),y=[];let _=6;for(let M=0;M<ri.length-1;M++){const[T,S]=ri[M],[w,b]=ri[M+1],R=Math.hypot(w-T,b-S),D=-(b-S)/R,U=(w-T)/R;for(;_<R;_+=11){const F=y.length%2?1:-1,V=T+(w-T)*_/R+D*3.1*F,B=S+(b-S)*_/R+U*3.1*F;Math.hypot(V,B)<an+2||(y.push([V,i.h(V,B)-.05,B]),this.obstacles.push({x:V,z:B,r:.5}))}_-=R}const x=new Wi(m,r,y.length);y.forEach(([M,T,S],w)=>{l.compose(u.set(M,T,S),c.identity(),h.set(1,1,1)),x.setMatrixAt(w,l)}),x.castShadow=!0,e.add(x),this.glowMat=new At({color:16767392,emissive:16747062,emissiveIntensity:2.6});const A=new Wi(new qt(.3,.24,.44),this.glowMat,y.length*2);y.forEach(([M,T,S],w)=>{l.compose(u.set(M,T+1.48,S),c.identity(),h.set(1,1,1)),A.setMatrixAt(w*2,l),l.compose(u.set(M,T+1.48,S),c.setFromAxisAngle(d,Math.PI/2),h.set(1,1,1)),A.setMatrixAt(w*2+1,l)}),e.add(A),this.lanterns=y,this._pavilion(e,i)}_pavilion(e,t){const n=ri[ri.length-1],i=new X($e.x-n[0],$e.z-n[1]).normalize(),s=n[0]+i.x*3.5,r=n[1]+i.y*3.5,a=Math.max(t.h(s,r),ai+.5),l=new At({color:9314072,roughness:.55}),c=new At({color:1840402,roughness:.7}),h=new At({color:5913384,roughness:.8}),u=new Yt;u.position.set(s,a,r),u.rotation.y=Math.atan2(i.x,i.y);const d=new Te(new qt(5,.3,5),h);d.position.y=.15,d.receiveShadow=d.castShadow=!0,u.add(d);for(const[x,A]of[[-2.1,-2.1],[2.1,-2.1],[-2.1,2.1],[2.1,2.1]]){const M=new Te(new wt(.14,.16,3.2,10),l);M.position.set(x,1.9,A),M.castShadow=!0,u.add(M);const T=new Te(new wt(.25,.3,2.4,10),h);T.position.set(x,-.9,A),u.add(T)}const f=new Ss(4.1,1.5,4,1,!1,Math.PI/4),p=new Te(f,c);p.position.y=4.3,p.castShadow=!0,u.add(p);const v=new Te(new qt(5.9,.12,5.9),c);v.position.y=3.58,v.castShadow=!0,u.add(v);const g=new Te(new Zn(.18,10,8),l);g.position.y=5.1,u.add(g);const m=new Te(new qt(4.7,.25,4.7),l);m.position.y=3.4,u.add(m);const y=new Te(new qt(1.6,.2,7),h);y.position.set(0,.2,6),y.castShadow=y.receiveShadow=!0,u.add(y);for(const x of[3.5,6,8.5])for(const A of[-.7,.7]){const M=new Te(new wt(.1,.1,2.6,8),h);M.position.set(A,-1.1,x),u.add(M)}e.add(u),u.updateMatrixWorld(!0);const _=(x,A)=>new E(x,0,A).applyMatrix4(u.matrixWorld);this.decks=[{o:u,hx:2.5,hz:2.5,cz:0,y:a+.3},{o:u,hx:.8,hz:3.5,cz:6,y:a+.3}];for(const[x,A]of[[-2.1,-2.1],[2.1,-2.1],[-2.1,2.1],[2.1,2.1]]){const M=_(x,A);this.obstacles.push({x:M.x,z:M.z,r:.3})}this.pavilion=u}deckAt(e,t){let n=-1/0;for(const i of this.decks||[]){const s=i.o.worldToLocal(new E(e,0,t));Math.abs(s.x)<=i.hx&&Math.abs(s.z-i.cz)<=i.hz&&(n=Math.max(n,i.y))}return n}}const mu="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jd=`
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
`,GA=`
${jd}
uniform float uZ; varying vec2 vUv;
void main(){
  vec3 p = vec3(vUv, uZ);
  float pf = 0.0, a = 1.0, s = 0.0;
  for (int o = 0; o < 5; o++) { float P = 4.0 * pow(2.0, float(o)); pf += a * perlin(p * P, P); s += a; a *= 0.5; }
  pf /= s;
  float w1 = worleyFbm(p, 4.0), w2 = worleyFbm(p, 8.0), w3 = worleyFbm(p, 16.0);
  float pw = clamp(remap(pf, w1 - 1.0, 1.0, 0.0, 1.0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w1, w2, w3);
}`,WA=`
${jd}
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
}`,XA=`
precision highp sampler3D;
${jd}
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
}`;class qA{constructor(e,{width:t=1024,height:n=256,steps:i=64,tilesX:s=8,tilesY:r=4,perFrame:a=4}={}){this.renderer=e;const l=64;this.noise=new v0(l,l,l,{depthBuffer:!1}),Object.assign(this.noise.texture,{wrapS:jt,wrapT:jt,wrapR:jt,minFilter:tt,magFilter:tt,generateMipmaps:!1});const c=new bi(new nt({vertexShader:mu,fragmentShader:GA,uniforms:{uZ:{value:0}}})),h=e.getRenderTarget();for(let d=0;d<l;d++)c.material.uniforms.uZ.value=(d+.5)/l,e.setRenderTarget(this.noise,d),c.render(e);c.material.dispose(),this.weather=new Mt(512,512,{depthBuffer:!1,wrapS:jt,wrapT:jt,minFilter:tt,magFilter:tt});const u=new bi(new nt({vertexShader:mu,fragmentShader:WA}));e.setRenderTarget(this.weather),u.render(e),u.material.dispose(),e.setRenderTarget(h),this.pano=new Mt(t,n,{type:Pn,depthBuffer:!1,wrapS:jt,wrapT:Jt,minFilter:tt,magFilter:tt}),this.u={tNoise:{value:this.noise.texture},tWeather:{value:this.weather.texture},tAtmoSky:Mn.u.tAtmoSky,uCoverage:{value:.4},uType:{value:.5},uBase:{value:1.5},uTop:{value:3.4},uDensity:{value:1},uSoft:{value:0},uSteps:{value:i},uTime:{value:0},uHaze:{value:32},uFlash:{value:0},uWind:{value:new X},uLightDir:{value:new E(0,1,0)},uLightCol:{value:new Q(1,1,1)},uAmbTop:{value:new Q(.1,.12,.16)},uAmbBot:{value:new Q(.05,.05,.06)}},this.q=new bi(new nt({vertexShader:mu,fragmentShader:XA,uniforms:this.u})),this.tiles=[];for(let d=0;d<r;d++)for(let f=0;f<s;f++)this.tiles.push([f,d]);this.order=this.tiles.map((d,f)=>f*11%this.tiles.length),this.tw=t/s,this.th=n/r,this.next=0,this.perFrame=a,Mn.u.tAtmoClouds.value=this.pano.texture,this.full()}_tile(e){const t=this.renderer,[n,i]=this.tiles[this.order[e]];t.setScissor(n*this.tw,i*this.th,this.tw,this.th),this.q.render(t)}step(e=this.perFrame){const t=this.renderer,n=t.getRenderTarget(),i=t.getScissorTest();t.setRenderTarget(this.pano),t.setScissorTest(!0);for(let s=0;s<e;s++)this._tile(this.next),this.next=(this.next+1)%this.tiles.length;t.setScissorTest(i),t.setRenderTarget(n)}full(){this.step(this.tiles.length)}}const YA=`
${Xd}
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
}`,$A=`
${Xd}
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
}`;class KA{constructor(e,t){this.renderer=e;const n="vec3 atmoFogColor0(vec3 d){ return atmoDome(vec3(d.x, 0.015, d.z)) * uFogLight * uFogTint; }";this.u={uSunDisc:{value:60},uMoonPhase:{value:0},uStars:{value:0},uTime:{value:0}},this.material=new nt({side:en,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{...Mn.u,...this.u},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:YA.replace("void main(){",`${n}
void main(){`)}),this.mesh=new Te(new Zn(100,64,32),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.mesh.onBeforeRender=(s,r,a)=>this.mesh.position.copy(a.position),t.add(this.mesh),this.probeRT=new Mt(4,1,{type:cn,depthBuffer:!1}),this.probe=new bi(new nt({uniforms:{...Mn.u},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:$A})),this.probeData=new Float32Array(16),this.measured={sky:new Q(.3,.35,.45),horizon:new Q(.3,.3,.3),sunT:1,moonT:1,ready:!1},this._busy=!1,this.envScene=new uo;const i=new Te(new Zn(50,48,24),this.material);i.frustumCulled=!1,this.envScene.add(i),this.pmrem=new pa(e),this.envRT=null}measure(e=!1){if(this._busy)return;const t=this.renderer,n=t.getRenderTarget();t.setRenderTarget(this.probeRT),this.probe.render(t),t.setRenderTarget(n);const i=s=>{this.measured.sky.setRGB(s[0],s[1],s[2]),this.measured.horizon.setRGB(s[4],s[5],s[6]),this.measured.sunT=s[8],this.measured.moonT=s[9],this.measured.ready=!0};if(e||!t.readRenderTargetPixelsAsync){t.readRenderTargetPixels(this.probeRT,0,0,4,1,this.probeData),i(this.probeData);return}this._busy=!0,t.readRenderTargetPixelsAsync(this.probeRT,0,0,4,1,this.probeData).then(s=>{i(s),this._busy=!1},()=>{this._busy=!1})}rebuildEnv(e){const t=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,100),e.environment=this.envRT.texture,t&&t.dispose()}}const ir={clair:{label:"Clair",cov:.34,type:.55,base:1.5,top:3.8,dens:1,soft:0,mie:1,fog:1/9e3,falloff:1/160,rain:0,storm:0,wind:2.5,tint:[1,1,1]},nuageux:{label:"Nuageux",cov:.58,type:.75,base:1.3,top:4.4,dens:1.15,soft:.2,mie:1.4,fog:1/6500,falloff:1/150,rain:0,storm:0,wind:4.5,tint:[1,1,1]},couvert:{label:"Couvert",cov:.96,type:.15,base:.9,top:2.5,dens:1.5,soft:.6,mie:2.2,fog:1/2600,falloff:1/140,rain:0,storm:0,wind:5.5,tint:[.98,1,1.02]},pluie:{label:"Pluie",cov:1,type:.22,base:.6,top:2.8,dens:2,soft:.8,mie:3,fog:1/1100,falloff:1/110,rain:1,storm:0,wind:7,tint:[.95,.99,1.04]},orage:{label:"Orage",cov:1,type:1,base:.55,top:7.5,dens:2.6,soft:.4,mie:3,fog:1/900,falloff:1/110,rain:1.6,storm:1,wind:12,tint:[.92,.97,1.06]},brouillard:{label:"Brouillard",cov:.8,type:.08,base:.45,top:1.5,dens:1.2,soft:1,mie:4,fog:1/110,falloff:1/28,rain:0,storm:0,wind:1.2,tint:[1,1,1]}},Ul=["clair","nuageux","couvert","pluie","orage","brouillard"],ZA=new Set(["fog","falloff","mie"]),Sg={low:{cloudW:512,cloudH:128,cloudSteps:36,tiles:2,skyW:192,skyH:96,rain:2500},medium:{cloudW:768,cloudH:192,cloudSteps:48,tiles:3,skyW:256,skyH:128,rain:5e3},high:{cloudW:1024,cloudH:256,cloudSteps:64,tiles:4,skyW:256,skyH:128,rain:9e3}};class jA{constructor(e,t,{quality:n=Sg.high,sun:i,hemi:s,hour:r=17.4,weather:a="clair"}={}){this.renderer=e,this.scene=t,this.q=n,this.atmo=new uA(e,{skyW:n.skyW,skyH:n.skyH}),this.clouds=new qA(e,{width:n.cloudW,height:n.cloudH,steps:n.cloudSteps,perFrame:n.tiles}),this.sky=new KA(e,t),this.sun=i,this.hemi=s,this.hour=r,this.speed=0,this.name=a,this.cur={...ir[a]},this.from={...this.cur},this.to=ir[a],this.blend=1,this.time=0,this.wet=0,this.windOff=new X,this.dirs={sun:new E,moon:new E},this.exposure=1,this.listeners=[],this.flash=0,this.nextStrike=6,this.strikes=[],this.rain=new JA(t,n.rain),this.bolt=new QA(t),this._envClock=0,this._probeClock=0,this._lastEnvKey="",this.update(0,new E,!0)}set(e){!ir[e]||e===this.name||(this.name=e,this.from={...this.cur},this.to=ir[e],this.blend=0)}next(){const e=Ul.indexOf(this.name);return this.set(Ul[(e+1)%Ul.length]),this.name}on(e){this.listeners.push(e)}_mix(e){const t=e*e*(3-2*e),n=this.from,i=this.to,s=this.cur;for(const r of Object.keys(i))typeof i[r]=="number"?s[r]=ZA.has(r)?Math.exp(Math.log(n[r])+(Math.log(i[r])-Math.log(n[r]))*t):n[r]+(i[r]-n[r])*t:Array.isArray(i[r])&&(s[r]=i[r].map((a,l)=>n[r][l]+(a-n[r][l])*t))}update(e,t,n=!1){this.time+=e,this.hour=(this.hour+e*this.speed+24)%24,this.blend<1?(this.blend=Math.min(1,this.blend+e/8),this._mix(this.blend)):n&&this._mix(1);const i=this.cur,s=Mn.u,{sun:r,moon:a}=dA(this.hour,this.dirs),l=Xn.smoothstep(-r.y,.02,.2),c=.014*Math.max(0,a.y+.05)*l;this.atmo.update(r,a,c,i.mie);const h=i.wind;this.windOff.x+=e*h*.001*.9,this.windOff.y+=e*h*.001*.45,s.uWindVec.value.set(.9,.45).multiplyScalar(h);const u=this.clouds.u;u.uCoverage.value=i.cov,u.uType.value=i.type,u.uBase.value=i.base,u.uTop.value=i.top,u.uDensity.value=i.dens,u.uSoft.value=i.soft,u.uTime.value=this.time,u.uWind.value.copy(this.windOff);const d=r.y>-.08?r:a,f=r.y>-.08?1:.014,p=lm(d,i.base,i.mie);u.uLightDir.value.copy(d),u.uLightCol.value.setRGB(p[0]*f,p[1]*f,p[2]*f).multiplyScalar(Xn.smoothstep(d.y,-.08,.02));const v=this.sky.measured,g=s.uSkyScale.value;u.uAmbTop.value.copy(v.sky).multiplyScalar(1.1/(Math.PI*g)),u.uAmbBot.value.copy(v.horizon).multiplyScalar(.55/g),u.uFlash.value=this.flash,n?this.clouds.full():this.clouds.step(),s.uFogDensity.value=i.fog,s.uFogFalloff.value=i.falloff,s.uFogY0.value=0,s.uFogLight.value=1,s.uFogTint.value.setRGB(...i.tint),s.uNight.value=l,s.uFlash.value=this.flash,s.uEnvTime.value=this.time,this.sky.u.uStars.value=l*1.5,this.sky.u.uTime.value=this.time,this._probeClock-=e,(n||this._probeClock<=0)&&(this.sky.measure(n),this._probeClock=.2);const m=g,y=lm(r,.25,i.mie),_=Xn.smoothstep(r.y,-.02,.03),x=Xn.lerp(1,v.sunT,.92),A=Xn.lerp(1,v.moonT,.9),M=this.sun;r.y>-.02?(M.color.setRGB(y[0],y[1],y[2]),M.intensity=m*_*x,M.userData.dir=r):(M.color.setRGB(.62,.72,1),M.intensity=m*.016*Xn.smoothstep(a.y,0,.15)*A,M.userData.dir=a),M.position.copy(t).addScaledVector(M.userData.dir,40),M.target.position.copy(t),this.hemi.color.copy(v.sky).multiplyScalar(1/Math.PI),this.hemi.groundColor.copy(v.horizon).multiplyScalar(.35),this.hemi.intensity=Math.PI;const T=D=>.2126*D.r+.7152*D.g+.0722*D.b,S=(T(M.color)*M.intensity*Math.max(.25,M.userData.dir.y)+T(v.sky))/Math.PI,w=Xn.clamp(.42/Math.max(1e-4,S)**.82,.5,9);this.exposure=n?w:this.exposure+(w-this.exposure)*Math.min(1,e*1.5);const b=i.rain;if(this.wet=Xn.clamp(this.wet+(b>.1?e/25:-e/90),0,1),n&&(this.wet=b>.1?1:0),s.uWet.value=this.wet,s.uRain.value=b,this.rain.update(e,this.rainCenter||t,b,s.uWindVec.value,this.time),this.flash=Math.max(0,this.flash-e*5.5),i.storm>.5&&(this.nextStrike-=e,this.nextStrike<=0)){this.nextStrike=5+Math.random()*14;const D=Math.random()*Math.PI*2,U=600+Math.random()*2200,F=new E(t.x+Math.cos(D)*U,0,t.z+Math.sin(D)*U);this.bolt.strike(F,i.base*1e3),this.flash=1.4*(1-U/3400)+.2;for(const V of this.listeners)V({type:"lightning",distance:U})}this.bolt.update(e),this._envClock-=e;const R=`${this.hour*4|0}|${this.name}|${this.blend<1?this.blend*6|0:"x"}`;(n||this._envClock<=0&&R!==this._lastEnvKey)&&(this.sky.rebuildEnv(this.scene),this._lastEnvKey=R,this._envClock=.5)}}class JA{constructor(e,t){const n=new Ra;n.setAttribute("position",new ue([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new Float32Array(t*4);for(let r=0;r<t;r++)i[r*4]=Math.random(),i[r*4+1]=Math.random(),i[r*4+2]=Math.random(),i[r*4+3]=Math.random();n.setAttribute("aSeed",new li(i,4)),n.instanceCount=t,this.u={uTime:{value:0},uCenter:{value:new E},uWind:{value:new X},uAmount:{value:0}};const s=new nt({uniforms:{...Kn.clone(ce.fog),...Mn.u,...this.u},transparent:!0,depthWrite:!1,fog:!0,vertexShader:`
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
        }`});this.mesh=new Te(n,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}update(e,t,n,i,s){this.u.uTime.value=s,this.u.uCenter.value.set(t.x,t.y+5,t.z),this.u.uWind.value.copy(i),this.u.uAmount.value=n,this.mesh.visible=n>.01}}class QA{constructor(e){this.max=600;const t=new Ue;t.setAttribute("position",new ue(new Float32Array(this.max*6*3),3)),this.mat=new hn({color:new Q(3,3.4,5),transparent:!0,opacity:0,blending:_s,depthWrite:!1,side:Ut,fog:!1}),this.mesh=new Te(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.life=0}strike(e,t){const n=[],i=(s,r,a,l)=>{if(a===0){n.push([s,r,l]);return}const c=s.clone().lerp(r,.5),h=s.distanceTo(r);if(c.x+=(Math.random()-.5)*h*.35,c.z+=(Math.random()-.5)*h*.35,c.y+=(Math.random()-.5)*h*.1,i(s,c,a-1,l),i(c,r,a-1,l),Math.random()<.09&&a>2){const u=c.clone().add(new E((Math.random()-.5)*h,-h*.6,(Math.random()-.5)*h));i(c,u,a-2,l*.5)}};i(new E(e.x,t,e.z),new E(e.x+(Math.random()-.5)*200,0,e.z+(Math.random()-.5)*200),7,4+Math.random()*3),this.segs=n.slice(0,this.max),this.life=.45,this.mesh.visible=!0}update(e,t){if(this.life<=0){this.mesh.visible=!1;return}this.life-=e;const n=this.life>.3?1:this.life>.2?.25:this.life>.12?.9:.3;this.mat.opacity=Math.max(0,n);const i=this.mesh.geometry.attributes.position,s=this.camPos||new E,r=new E,a=new E,l=new E;let c=0;for(const[h,u,d]of this.segs){a.subVectors(u,h),l.subVectors(h,s),r.crossVectors(a,l).normalize().multiplyScalar(d);const f=[h.clone().add(r),h.clone().sub(r),u.clone().add(r),u.clone().sub(r)];for(const p of[0,1,2,1,3,2])i.setXYZ(c++,f[p].x,f[p].y,f[p].z)}for(;c<i.count;c++)i.setXYZ(c,0,0,0);i.needsUpdate=!0}}const zo=new E(-.42,.2,.88).normalize(),Ot=Yd,pm=2.5;function mm(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}class Jd{static async build(e,t,n){const i=await kA(t,n.texSize);return new Jd(e,t,n,i)}constructor(e,t,n,i){this.scene=e,this.renderer=t,this._focus=new E,this.time=0,this.preset=n,this.forest=!!n.forest,this.forest&&aA();const s=new nt({side:en,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:zo},time:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec3 vDir; uniform vec3 sunDir; uniform float time;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*noise(p); p*=2.03; a*=0.5; } return s; }
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.2, 1.0);
          vec3 zenith = vec3(0.045, 0.07, 0.19);
          vec3 mid = vec3(0.33, 0.2, 0.36);
          vec3 horizon = vec3(1.0, 0.44, 0.18);
          vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, h));
          col = mix(col, zenith, smoothstep(0.12, 0.75, h));
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += vec3(1.6, 0.62, 0.22) * pow(sd, 8.0) * 0.3;
          col += vec3(1.5, 0.8, 0.35) * pow(sd, 140.0);
          col += vec3(9.0, 5.5, 2.6) * smoothstep(0.9993, 0.99975, sd);
          // high cirrus catching the last light
          vec2 uv = d.xz / (abs(d.y) + 0.22);
          float c = fbm(uv * vec2(1.1, 2.6) + vec2(time * 0.004, 0.0));
          c = smoothstep(0.52, 0.86, c) * smoothstep(0.02, 0.3, h);
          vec3 cloudCol = mix(vec3(0.5, 0.2, 0.3), vec3(1.9, 0.82, 0.4), pow(sd, 2.0) * 0.8 + 0.12);
          col = mix(col, cloudCol, c * 0.55);
          // first stars
          vec2 sp = d.xz / (d.y + 0.6) * 90.0;
          float st = step(0.9965, hash(floor(sp))) * smoothstep(0.35, 0.8, h);
          col += vec3(0.8, 0.85, 1.0) * st * 0.7;
          col = mix(col, vec3(0.12, 0.085, 0.11), smoothstep(0.0, -0.08, d.y));
          gl_FragColor = vec4(col, 1.0);
        }`});if(this.skyMat=s,!this.forest){const l=new Te(new Zn(2800,48,24),s);l.frustumCulled=!1,e.add(l);const c=new uo;c.add(new Te(new Zn(50,32,16),s));const h=new pa(t);e.environment=h.fromScene(c,.02).texture,e.environmentIntensity=.85,h.dispose()}e.fog=new Ma(7030352,n.fog);const r=new fa(16756848,4.2);r.castShadow=!0,r.shadow.mapSize.set(n.shadow,n.shadow);const a=r.shadow.camera;if(a.left=-9,a.right=9,a.top=9,a.bottom=-9,a.near=1,a.far=80,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,r.shadow.radius=5,e.add(r,r.target),this.sun=r,this.hemi=new Id(8228832,4861732,1.15),e.add(this.hemi),this.forest)this.weather=new jA(t,e,{quality:n.sky,sun:r,hemi:this.hemi,hour:n.hour??17.4,weather:n.weather||"clair"}),e.environmentIntensity=1;else{const l=new fa(9085183,1.5);l.position.set(5,6,-8),e.add(l)}if(this._ground(t),this._props(),this._petals(),this.forest&&(n.forestDensity=gm,n.trees=0,r.shadow.camera.left=r.shadow.camera.bottom=-18,r.shadow.camera.right=r.shadow.camera.top=18,r.shadow.camera.far=120,r.shadow.camera.updateProjectionMatrix()),this.terrain=new vA(t,i,n),e.add(this.terrain.group),this.grass=new BA(this.terrain,n,zo),e.add(this.grass.mesh),this.water=this.forest?new FA(this.terrain,{x:$e.x,z:$e.z,r:$e.r,y:ai},{reflect:n.name!=="low",scale:n.name==="high"?.5:.35}):new zA(this.terrain,zo),e.add(this.water.mesh),this.scatter=new HA(e,this.terrain,n),this.forest){const l=this.terrain,c=this.scatter.obstacles,h={density:gm,edge:nT,height:(u,d)=>Math.abs(u)<199&&Math.abs(d)<199?l.h(u,d):Dl(u,d),slope:(u,d)=>l.slope(u,d),blocked:(u,d,f)=>{const p=Math.hypot(u,d);if(p<an+3+f||p<200&&vo(u,d)[0]<2.6+f||Math.hypot(u-$e.x,d-$e.z)<$e.r+1.5+f)return!0;if(p<200){for(const v of c)if(Math.abs(v.x-u)<6&&Math.abs(v.z-d)<6&&Math.hypot(v.x-u,v.z-d)<v.r+f+.3)return!0}return!1}};this.forestMesh=new UA(t,e,l,h,wg[n.name||"high"]),this.scatter.obstacles.push(...this.forestMesh.obstacles)}this.sunDir=zo,this.waterY=ai,this.pond=$e,this._prev=new E;for(const l of[-1,1])this.scatter.obstacles.push({x:l*3.5,z:Ot+1.2,r:.55});this.dummies=[new vu(e,0,7.5),new vu(e,-5.2,4.8),new vu(e,5.2,4.8)]}_ground(e){const n=2*Ot/2048,i=mm(7),s=document.createElement("canvas");s.width=s.height=2048;const r=document.createElement("canvas");r.width=r.height=2048;const a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle="#6f675f",a.fillRect(0,0,2048,2048),l.fillStyle="#808080",l.fillRect(0,0,2048,2048);const c=1.5/n,h=.75/n;for(let x=0,A=0;x<2048;x+=h,A++)for(let M=-(A%2)*c*.5;M<2048;M+=c){const T=.78+i()*.34,S=i()*14;a.fillStyle=`rgb(${108*T+S|0},${101*T+S*.5|0},${95*T|0})`,a.fillRect(M+2,x+2,c-4,h-4);const w=118+i()*26|0;l.fillStyle=`rgb(${w},${w},${w})`,l.fillRect(M+3,x+3,c-6,h-6)}for(let x=0;x<26e3;x++){const A=i()*2048,M=i()*2048,T=i()*.1,S=1+i()*3;a.fillStyle=i()>.5?`rgba(20,16,14,${T})`:`rgba(210,200,185,${T*.7})`,a.fillRect(A,M,S,S),l.fillStyle=`rgba(${i()>.5?40:200},128,128,${T})`,l.fillRect(A,M,S,S)}for(let x=0;x<90;x++){const A=i()*2048,M=i()*2048,T=40+i()*190,S=a.createRadialGradient(A,M,0,A,M,T);S.addColorStop(0,`rgba(30,24,22,${.1+i()*.14})`),S.addColorStop(1,"rgba(30,24,22,0)"),a.fillStyle=S,a.fillRect(A-T,M-T,T*2,T*2)}const u=2048/2,d=(x,A,M,T)=>{a.strokeStyle=M,a.lineWidth=A,a.beginPath(),a.arc(u,u,x,0,Math.PI*2),a.stroke(),l.strokeStyle=T,l.lineWidth=A,l.beginPath(),l.arc(u,u,x,0,Math.PI*2),l.stroke()};d(9.5/n,.34/n,"rgba(38,28,26,0.85)","#5a5a5a"),d(9.5/n,.07/n,"rgba(196,128,72,0.9)","#a0a0a0"),d(3.1/n,.2/n,"rgba(38,28,26,0.8)","#5a5a5a"),d(3.1/n,.05/n,"rgba(196,128,72,0.9)","#a0a0a0"),a.fillStyle="rgba(34,24,22,0.82)",l.fillStyle="#606060";const f=(x,A,M,T)=>{for(const S of[a,l])S.beginPath(),S.ellipse(u+x/n,u+A/n,M/n,T/n,0,0,Math.PI*2),S.fill()};f(0,.35,1,.82),f(-1.05,-.62,.36,.48),f(-.36,-1.08,.38,.5),f(.36,-1.08,.38,.5),f(1.05,-.62,.36,.48);const p=(x,A)=>{const M=new T0(x);return M.anisotropy=e.capabilities.getMaxAnisotropy(),A&&(M.colorSpace=Tt),M},v=new At({map:p(s,!0),bumpMap:p(r,!1),bumpScale:1.6,roughness:.82,metalness:0});this.forest&&(v.onBeforeCompile=x=>{Object.assign(x.uniforms,Mn.u),x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.22, uWet);`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 1.0 - 0.38 * uWet;`)},v.customProgramCacheKey=()=>"arena-wet");const g=new Te(new bs(Ot,96),v);g.rotation.x=-Math.PI/2,g.receiveShadow=!0,this.scene.add(g);const m=pm/Ot+.02,y=new Te(new wt(Ot+.45,Ot+.6,.36,96,1,!0,m,Math.PI*2-2*m),new At({color:5064001,roughness:.9,side:Ut}));y.position.y=0,y.receiveShadow=!0,y.castShadow=!0;const _=new Te(new fo(Ot,Ot+.45,96,1,Math.PI*1.5+m,Math.PI*2-2*m),new At({color:5919051,roughness:.85}));_.rotation.x=-Math.PI/2,_.position.y=.18,_.receiveShadow=!0,this.scene.add(y,_)}_props(){const e=new At({color:3810072,roughness:.75}),t=new At({color:9314072,roughness:.55}),n=new At({color:1577231,roughness:.6}),i=new At({color:16767392,emissive:16747062,emissiveIntensity:3.2,roughness:.9});this.lanternMat=i,this.lanternLights=[];const s=10;for(let u=0;u<s;u++){const d=u/s*Math.PI*2+Math.PI/s;if(Math.abs(iT(d))<.4)continue;const f=new Yt;f.position.set(Math.sin(d)*(Ot+.2),0,Math.cos(d)*(Ot+.2)),f.rotation.y=d;const p=new Te(new wt(.11,.14,3.4,10),e);p.position.y=1.7,p.castShadow=!0;const v=new Te(new qt(.1,.1,1),e);v.position.set(0,3.25,-.4);const g=new Te(new Ss(.34,.2,6),n);g.position.set(0,2.93,-.8);const m=new Te(new wt(.2,.17,.5,6),i);m.position.set(0,2.58,-.8);const y=new Te(new wt(.2,.2,.05,6),n);if(y.position.set(0,2.31,-.8),f.add(p,v,g,m,y),this.scene.add(f),u%2===0){const _=new ah(16751176,26,15,1.8);_.position.set(Math.sin(d)*(Ot-.6),2.5,Math.cos(d)*(Ot-.6)),this.scene.add(_),this.lanternLights.push(_)}}const r=new Yt;r.position.set(0,0,Ot+1.2);for(const u of[-1,1]){const d=new Te(new wt(.3,.36,7,16),t);d.position.set(u*3.4,3.5,0),d.rotation.z=-u*.035,d.castShadow=!0;const f=new Te(new wt(.46,.5,.6,16),n);f.position.set(u*3.5,.3,0),r.add(d,f)}const a=new Te(new qt(9.6,.42,.6),t);a.position.y=7;const l=new Te(new qt(10.6,.26,.9),n);l.position.y=7.36;const c=new Te(new qt(8,.34,.42),t);c.position.y=5.7;const h=new Te(new qt(.5,.95,.3),n);h.position.y=6.35;for(const u of[a,l,c])u.castShadow=!0;r.add(a,l,c,h),this.scene.add(r)}_petals(){const t=mm(11),n=new vr(.075,.05),i=new At({color:16758728,emissive:16743062,emissiveIntensity:.35,side:Ut,roughness:.8}),s=new Wi(n,i,260);s.frustumCulled=!1,this.petals={mesh:s,data:[]};for(let r=0;r<260;r++)this.petals.data.push({x:(t()-.5)*44,y:t()*12,z:(t()-.5)*44,p:t()*6.28,s:.5+t(),w:.6+t()*.8});this.scene.add(s),this._m=new _e,this._e=new In,this._q=new ct,this._s=new E(1,1,1),this._p=new E}update(e,t,n){this.time+=t,this.skyMat.uniforms.time.value=this.time;let i=1;if(this.weather){this.weather.bolt.camPos=this.camera?this.camera.position:n,this.weather.rainCenter=this.camera?this.camera.position:null,this.weather.update(t,this._focus.set(n.x,0,n.z)),this.renderer.toneMappingExposure=this.weather.exposure*(this.exposureBias??1),i=.25+.75*Math.max(this.weather.cur.cov*.6,eT()),this.forestMesh&&this.camera&&(this.forestMesh.setLight(this.sun,this.hemi,this.camera),this.forestMesh.update(this.camera)),this.water.setSun&&this.water.setSun(this.sun);const l=this.grass.uniforms,c=this.sun.userData.dir;c&&l.uSun.value.copy(c),l.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI*1.3),l.uSky.value.copy(this.hemi.color).multiplyScalar(this.hemi.intensity/Math.PI)}else this.sun.target.position.set(n.x,0,n.z),this.sun.position.copy(this.sun.target.position).addScaledVector(zo,40);const s=.92+.08*Math.sin(this.time*9)*Math.sin(this.time*5.3+1);this.lanternMat.emissiveIntensity=3.2*s*i,this.lanternLights.forEach((l,c)=>{l.intensity=26*i*(.9+.1*Math.sin(this.time*7+c*2.1))});const r=this.petals,a=this.time;for(let l=0;l<r.data.length;l++){const c=r.data[l];c.y-=e*.42*c.w,c.x+=e*(.55+.3*Math.sin(a*.7+c.p)),c.z+=e*.22*Math.cos(a*.5+c.p),c.y<.02&&(c.y=9+l%7,c.x=n.x+l*37%44-26,c.z=n.z+l*53%44-22),this._e.set(a*c.s+c.p,a*.7*c.s,Math.sin(a*1.3+c.p)*1.2),this._q.setFromEuler(this._e),this._p.set(c.x+Math.sin(a*1.1+c.p)*.35,c.y,c.z),this._m.compose(this._p,this._q,this._s),r.mesh.setMatrixAt(l,this._m)}r.mesh.instanceMatrix.needsUpdate=!0;for(const l of this.dummies)l.update(e);this.grass.update(this.time,n,n),this.water.update(this.time),this.scatter.glowMat.emissiveIntensity=2.6*s*i}groundAt(e,t){return Math.hypot(e,t)<Ot+.35?0:Math.max(this.terrain.h(e,t),this.scatter.deckAt(e,t))}walkable(e,t){const n=Math.hypot(e,t);return n>fA?!1:n<Ot+1||this.scatter.deckAt(e,t)>-1/0?!0:this.terrain.h(e,t)<ai+.15?!1:this.terrain.slope(e,t)<.2}confine(e,t=.7){const n=this._prev;this._init||(n.copy(e),this._init=!0);const i=Math.hypot(e.x,e.z),s=Math.hypot(n.x,n.z),r=Math.abs(e.x)<pm-.4&&e.z>0,a=Ot-t,l=Ot+.75;r||(s<=Ot&&i>a?(e.x*=a/i,e.z*=a/i):s>Ot&&i<l&&(e.x*=l/i,e.z*=l/i));for(const c of this.dummies){const h=e.x-c.x,u=e.z-c.z,d=Math.hypot(h,u),f=.95;d<f&&d>1e-4&&(e.x=c.x+h/d*f,e.z=c.z+u/d*f)}if(i>Ot-1){for(const c of this.scatter.obstacles){const h=e.x-c.x,u=e.z-c.z,d=Math.hypot(h,u),f=c.r+.42;d<f&&d>1e-4&&(e.x=c.x+h/d*f,e.z=c.z+u/d*f)}this.walkable(e.x,e.z)||(this.walkable(e.x,n.z)?e.z=n.z:this.walkable(n.x,e.z)?e.x=n.x:(e.x=n.x,e.z=n.z))}n.copy(e)}}const eT=()=>Mn.u.uNight.value,El=(o,e)=>{let t=o*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function gu(o,e){const t=Math.floor(o),n=Math.floor(e),i=o-t,s=e-n,r=i*i*(3-2*i),a=s*s*(3-2*s),l=El(t,n),c=El(t+1,n),h=El(t,n+1),u=El(t+1,n+1);return l+(c-l)*r+(h-l)*a+(l-c-h+u)*r*a}const tT=(o,e)=>gu(o,e)*.55+gu(o*2.1+5.2,e*2.1+1.3)*.3+gu(o*4.3+9.1,e*4.3+7.7)*.15,Zr=(o,e,t)=>{const n=Math.min(1,Math.max(0,(t-o)/(e-o)));return n*n*(3-2*n)};function gm(o,e){const t=Math.hypot(o,e);let n=.95;return n*=Zr(.28,.42,tT(o/75+3,e/75-2)),n*=Zr(an+3,an+11,t),t<220&&(n*=Zr(3,9,vo(o,e)[0])),n*=Zr($e.r+2,$e.r+9,Math.hypot(o-$e.x,e-$e.z)),n}function nT(o,e){const t=Math.hypot(o,e),n=Math.hypot(o-$e.x,e-$e.z),i=(s,r,a)=>Zr(r-2,r,s)*(1-Zr(a,a+3,s));return Math.max(i(t,an+4,an+14),t<220?i(vo(o,e)[0],3,11):0,i(n,$e.r+2,$e.r+12))}const iT=o=>Math.atan2(Math.sin(o),Math.cos(o));class vu{constructor(e,t,n){this.x=t,this.z=n,this.radius=.52,this.height=2.5,this.lastHitId=-1,this.tx={x:0,v:0},this.tz={x:0,v:0},this.spin={x:0,v:0},this.flash=0,this.hits=0;const i=new Yt;i.position.set(t,0,n),this.pivot=new Yt,i.add(this.pivot);const s=new At({color:4861212,roughness:.8});this.straw=new At({color:12096596,roughness:.95,emissive:16756832,emissiveIntensity:0});const r=new At({color:10167323,roughness:.7}),a=(c,h,u,d,f,p=this.pivot)=>{const v=new Te(c,h);return v.position.set(u,d,f),v.castShadow=!0,v.receiveShadow=!0,p.add(v),v};a(new wt(.62,.7,.16,20),s,0,.08,0,i),a(new wt(.11,.13,2.3,12),s,0,1.15,0),a(new wt(.4,.34,1.1,18),this.straw,0,1.35,0),a(new Zn(.33,18,14),this.straw,0,2.3,0);const l=a(new wt(.075,.075,1.9,10),s,0,1.72,0);l.rotation.z=Math.PI/2;for(const c of[-1,1])a(new wt(.13,.13,.42,12),this.straw,c*.82,1.72,0).rotation.z=Math.PI/2;for(const c of[.95,1.75,2.02]){const h=a(new Ca(c>2?.2:.39,.035,8,24),r,0,c,0);h.rotation.x=Math.PI/2}e.add(i),this.group=i}hit(e,t){this.tz.v+=e.x*-5.5*t*.5,this.tx.v+=e.z*5.5*t*.5,this.spin.v+=(e.x*.6-e.z*.4)*7*t,this.flash=1,this.hits++}update(e){const n=Math.max(1,Math.ceil(e/.008)),i=e/n;for(let s=0;s<n;s++){for(const r of[this.tx,this.tz])r.v+=(-150*r.x-5.5*r.v)*i,r.x+=r.v*i;this.spin.v+=(-60*this.spin.x-4*this.spin.v)*i,this.spin.x+=this.spin.v*i}this.pivot.rotation.set(this.tx.x*.28,this.spin.x*.15,this.tz.x*.28),this.flash=Math.max(0,this.flash-e*7),this.straw.emissiveIntensity=this.flash*.3}}const vm=new E;class sT{constructor(e){this.camera=e,this.yaw=Math.PI,this.pitch=.16,this.dist=7.6,this.target=new E(0,1.5,0),this.tv=new E,this.fov={x:40,v:0},this.trauma=0,this.t=0,this.orbit=!1,this.lead=new E}get heading(){return this.yaw+Math.PI}recenter(e){this.yaw+=Math.atan2(Math.sin(e-Math.PI-this.yaw),Math.cos(e-Math.PI-this.yaw)),this.pitch=.16}rotate(e,t){this.yaw-=e,this.pitch=Wn(this.pitch+t,-.22,1.25)}zoom(e){this.dist=Wn(this.dist*(1+e),3.2,16)}shake(e){this.trauma=Math.min(1,this.trauma+e)}kick(e){this.fov.v+=e}update(e,t,n,i){this.t+=e,this.orbit&&(this.yaw+=e*.3),this.lead.x=js(this.lead.x,n.x*.16,.25,e),this.lead.z=js(this.lead.z,n.z*.16,.25,e);const s=this.ground?this.ground(t.x,t.z):0;vm.set(t.x+this.lead.x,1.45+s+(t.y-s)*.6,t.z+this.lead.z),Gr(this.target,this.tv,vm,.085,e),us(this.fov,40+i*7,.18,e);const r=Math.cos(this.pitch),a=this.camera;a.position.set(this.target.x+Math.sin(this.yaw)*r*this.dist,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+Math.cos(this.yaw)*r*this.dist);const l=this.ground?this.ground(a.position.x,a.position.z):0;a.position.y<l+.45&&(a.position.y=l+.45),a.lookAt(this.target),this.trauma=Math.max(0,this.trauma-e*1.9);const c=this.trauma*this.trauma,h=this.t;c>1e-4&&(a.position.x+=c*.14*Math.sin(h*61.3)*Math.sin(h*17.1+1),a.position.y+=c*.14*Math.sin(h*53.7+2)*Math.sin(h*23.3),a.rotation.z+=c*.035*Math.sin(h*47.9+4),a.rotation.x+=c*.02*Math.sin(h*71.3+1.3)),Math.abs(a.fov-this.fov.x)>.01&&(a.fov=this.fov.x,a.updateProjectionMatrix())}}const Zt={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,SELECT:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},xu=.18;function xm(o,e,t){const n=Math.hypot(o,e);if(n<xu)return t.set(0,0);const i=Math.min(1,(n-xu)/(.95-xu))/n;return t.set(o*i,e*i)}class rT{constructor(e){this.canvas=e,this.down=new Set,this.pressed=[],this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.dragging=!1,this.move=new X,this.virtual=null,this.onFirstGesture=null,this.pad={connected:!1,id:"",index:-1,move:new X,look:new X,buttons:[],sprintLatch:!1},this.onPadChange=null,this.lastDevice="keys",addEventListener("gamepaddisconnected",()=>this.updatePad()),addEventListener("keydown",t=>{t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t.code)&&t.preventDefault(),t.repeat||(this.pressed.push(t.code),this._gesture(),this.lastDevice="keys"),this.down.add(t.code))}),addEventListener("keyup",t=>this.down.delete(t.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("mousedown",t=>{if(this._gesture(),document.pointerLockElement!==e){e.requestPointerLock?.()?.catch?.(()=>{}),this.dragging=!0;return}this.pressed.push(`Mouse${t.button}`)}),addEventListener("mouseup",()=>{this.dragging=!1}),addEventListener("mousemove",t=>{(document.pointerLockElement===e||this.dragging)&&(this.mouseDX+=t.movementX,this.mouseDY+=t.movementY)}),e.addEventListener("wheel",t=>{this.wheel+=Math.sign(t.deltaY),t.preventDefault()},{passive:!1}),e.addEventListener("contextmenu",t=>t.preventDefault())}_gesture(){this.onFirstGesture&&this.onFirstGesture()}get locked(){return document.pointerLockElement===this.canvas}held(e){return this.down.has(e)}updatePad(){const e=this.pad;let t=null;for(const i of navigator.getGamepads?.()??[])if(i&&i.connected&&i.buttons.length>=10){t=i;break}if(!t){e.connected&&(e.connected=!1,e.index=-1,e.move.set(0,0),e.look.set(0,0),e.buttons.length=0,e.sprintLatch=!1,this.onPadChange?.(e));return}(!e.connected||e.index!==t.index)&&(e.connected=!0,e.index=t.index,e.id=t.id,e.buttons.length=0,this.onPadChange?.(e)),e.gamepad=t,xm(t.axes[0]??0,t.axes[1]??0,e.move),xm(t.axes[2]??0,t.axes[3]??0,e.look);let n=e.move.lengthSq()>0||e.look.lengthSq()>0;for(let i=0;i<t.buttons.length;i++){const s=t.buttons[i],r=s.pressed||s.value>.5;r&&!e.buttons[i]&&(this.pressed.push(`Pad${i}`),this._gesture()),e.buttons[i]=r,n||=r}n&&(this.lastDevice="pad"),e.move.lengthSq()<.09&&(e.sprintLatch=!1)}padHeld(e){return!!this.pad.buttons[e]}rumble(e,t){if(this.lastDevice!=="pad")return;const n=this.pad.gamepad?.vibrationActuator;try{n?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*.6)})?.catch?.(()=>{})}catch{}}moveVector(e){let t=0,n=0;this.virtual?(t=this.virtual.y,n=this.virtual.x):(t=(this.held("KeyW")?1:0)-(this.held("KeyS")?1:0),n=(this.held("KeyD")?1:0)-(this.held("KeyA")?1:0),t-=this.pad.move.y,n+=this.pad.move.x);const i=Math.hypot(t,n);i>1&&(t/=i,n/=i);const s=Math.sin(e),r=Math.cos(e);return this.move.set(s*t-r*n,r*t+s*n)}poll(){const e=this.pressed;return this.pressed=[],e}}const _m=.2,_u=40,Vo=4,qs=8,Ys=new E,Cl=new E;function ym(o,e,t,n,i,s){const r=s*s,a=r*s;for(const l of["x","y","z"])o[l]=.5*(2*t[l]+(-e[l]+n[l])*s+(2*e[l]-5*t[l]+4*n[l]-i[l])*r+(-e[l]+3*t[l]-3*n[l]+i[l])*a);return o}class oT{constructor(e){this.samples=[];const t=_u*Vo*(qs+1);this.pos=new Float32Array(t*3),this.aux=new Float32Array(t*2);const n=new Ue;n.setAttribute("position",new Qe(this.pos,3).setUsage(qi)),n.setAttribute("aux",new Qe(this.aux,2).setUsage(qi));const i=[],s=qs+1;for(let r=0;r<_u*Vo-1;r++)for(let a=0;a<qs;a++){const l=r*s+a;i.push(l,l+1,l+s,l+1,l+s+1,l+s)}n.setIndex(i),this.mat=new nt({transparent:!0,depthWrite:!1,side:Ut,blending:_s,fog:!1,uniforms:{tint:{value:new Q(1,.5,.16)},gain:{value:1}},vertexShader:"attribute vec2 aux; varying vec2 vAux; void main(){ vAux = aux; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`
        varying vec2 vAux; uniform vec3 tint; uniform float gain;
        void main(){
          float age = clamp(vAux.x, 0.0, 1.0), side = clamp(vAux.y, 0.0, 1.0);
          float fade = pow(1.0 - age, 1.7);
          float edge = smoothstep(0.0, 0.3, side) * (0.2 + 0.8 * side * side);
          float core = pow(side, 6.0) * (1.0 - age);
          vec3 col = mix(tint, vec3(1.0, 0.93, 0.78), core) * (1.2 + 2.6 * core);
          gl_FragColor = vec4(col * fade * edge * gain, 1.0);
        }`}),this.mesh=new Te(n,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh),this.enabled=!0}update(e,t,n,i){const s=this.samples;for(const c of s)c.age+=e;for(;s.length&&s[s.length-1].age>_m;)s.pop();i&&this.enabled&&(s.length&&s[0].age>.07&&(s.length=0),s.unshift({b:t.clone(),t:n.clone(),age:0}),s.length>_u&&s.pop());const r=s.length;if(r<2){this.mesh.geometry.setDrawRange(0,0);return}let a=0;for(let c=0;c<r-1;c++){const h=s[Math.max(0,c-1)],u=s[c],d=s[c+1],f=s[Math.min(r-1,c+2)],p=c===r-2?Vo+1:Vo;for(let v=0;v<p;v++){const g=v/Vo;ym(Ys,h.b,u.b,d.b,f.b,g),ym(Cl,h.t,u.t,d.t,f.t,g);const m=(u.age+(d.age-u.age)*g)/_m;for(let y=0;y<=qs;y++,a++){const _=y/qs;this.pos[a*3]=Ys.x+(Cl.x-Ys.x)*_,this.pos[a*3+1]=Ys.y+(Cl.y-Ys.y)*_,this.pos[a*3+2]=Ys.z+(Cl.z-Ys.z)*_,this.aux[a*2]=m,this.aux[a*2+1]=_}}}const l=this.mesh.geometry;l.attributes.position.needsUpdate=!0,l.attributes.aux.needsUpdate=!0,l.setDrawRange(0,(a/(qs+1)-1)*qs*6)}}class Mm{constructor(e,t,n){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.items=[];const i=new Ue;i.setAttribute("position",new Qe(this.p,3).setUsage(qi)),i.setAttribute("color4",new Qe(this.c,4).setUsage(qi)),i.setAttribute("size",new Qe(this.s,1).setUsage(qi)),this.mat=new nt({transparent:!0,depthWrite:!1,fog:!1,blending:n?_s:gs,uniforms:{scale:{value:600}},vertexShader:`attribute vec4 color4; attribute float size; uniform float scale; varying vec4 vC;
        void main(){ vC = color4; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec4 vC; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, ${n?"0.0":"0.15"}, d); gl_FragColor = vec4(vC.rgb, vC.a * a); }`}),this.points=new Yc(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?6:4,e.add(this.points)}emit(e){this.items.length<this.max&&this.items.push({age:0,drag:1,grav:0,grow:0,...e})}update(e){const t=this.items;let n=0;for(let s=0;s<t.length;s++){const r=t[s];if(r.age+=e,r.age>=r.life)continue;const a=Math.exp(-r.drag*e);r.vx*=a,r.vy=r.vy*a-r.grav*e,r.vz*=a,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<.02&&r.grav>0&&(r.y=.02,r.vy*=-.35,r.vx*=.6,r.vz*=.6);const l=r.age/r.life;this.p[n*3]=r.x,this.p[n*3+1]=r.y,this.p[n*3+2]=r.z,this.c[n*4]=r.r,this.c[n*4+1]=r.g,this.c[n*4+2]=r.b,this.c[n*4+3]=r.a*(r.fadeIn?Math.min(1,l/r.fadeIn):1)*(1-l)*(1-l),this.s[n]=r.size*(1+r.grow*l),t[n++]=r}t.length=n;const i=this.points.geometry;i.attributes.position.needsUpdate=i.attributes.color4.needsUpdate=i.attributes.size.needsUpdate=!0,i.setDrawRange(0,n)}}class aT{constructor(e){this.sparks=new Mm(e,700,!0),this.dust=new Mm(e,400,!1),this.rings=[];const t=new fo(.86,1,64);for(let n=0;n<4;n++){const i=new Te(t,new hn({color:16756848,transparent:!0,opacity:0,blending:_s,depthWrite:!1,side:Ut,fog:!1}));i.rotation.x=-Math.PI/2,i.visible=!1,i.renderOrder=5,e.add(i),this.rings.push({m:i,age:1,life:1,size:1})}}setViewport(e,t){const n=e/(2*Math.tan(t*Math.PI/360));this.sparks.mat.uniforms.scale.value=n,this.dust.mat.uniforms.scale.value=n}hitBurst(e,t,n){const i=18+n*12;for(let s=0;s<i;s++){const r=3+Math.random()*9*(.6+n*.3),a=Math.random()*6.283,l=(Math.random()-.3)*1.6;this.sparks.emit({x:e.x,y:e.y,z:e.z,vx:t.x*r*.55+Math.cos(a)*Math.cos(l)*r*.6,vy:Math.sin(l)*r*.6+2,vz:t.z*r*.55+Math.sin(a)*Math.cos(l)*r*.6,life:.25+Math.random()*.4,size:.035+Math.random()*.05,r:3.2,g:1.5+Math.random(),b:.45,a:1,grav:16,drag:2.2})}for(let s=0;s<10+n*5;s++){const r=Math.random()*6.283,a=1.5+Math.random()*4;this.dust.emit({x:e.x,y:e.y,z:e.z,vx:t.x*3+Math.cos(r)*a,vy:1.5+Math.random()*4,vz:t.z*3+Math.sin(r)*a,life:.7+Math.random()*.6,size:.04+Math.random()*.04,r:.72,g:.58,b:.33,a:1,grav:14,drag:1.2})}this.sparks.emit({x:e.x,y:e.y,z:e.z,vx:0,vy:0,vz:0,life:.12,size:1.2+n*.5,r:2.4,g:1.5,b:.8,a:.9})}dustPuff(e,t=1,n=1){const i=Math.round(5*t);for(let s=0;s<i;s++){const r=Math.random()*6.283,a=(.4+Math.random()*1.6)*n;this.dust.emit({x:e.x+Math.cos(r)*.15*n,y:.06+Math.random()*.1,z:e.z+Math.sin(r)*.15*n,vx:Math.cos(r)*a,vy:.25+Math.random()*.7,vz:Math.sin(r)*a,life:.6+Math.random()*.7,size:.22+Math.random()*.25,grow:2.4,r:.62,g:.52,b:.45,a:.2,drag:2.6,fadeIn:.12})}}shockwave(e,t=3,n=16756848){const i=this.rings.reduce((s,r)=>s.age/s.life>r.age/r.life?s:r);i.age=0,i.life=.45,i.size=t,i.m.position.set(e.x,.05,e.z),i.m.material.color.set(n),i.m.visible=!0}update(e){this.sparks.update(e),this.dust.update(e);for(const t of this.rings){if(!t.m.visible)continue;t.age+=e;const n=t.age/t.life;if(n>=1){t.m.visible=!1;continue}const i=1-Math.pow(1-n,3);t.m.scale.setScalar(.3+i*t.size),t.m.material.opacity=(1-n)*(1-n)*1.6}}}const Ag={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Qd extends go{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Kn.clone(e.uniforms),this.material=new nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bm extends go{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class lT extends go{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cT{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new X);this._width=n.width,this._height=n.height,t=new Mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qd(Ag),this.copyPass.material.blending=xi,this.clock=new Fd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bm!==void 0&&(r instanceof bm?n=!0:r instanceof lT&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new X);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hT extends go{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const uT={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class lo extends go{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new X(e.x,e.y):new X(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(s,r,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Mt(s,r,{type:Pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Mt(s,r,{type:Pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const a=uT;this.highPassUniforms=Kn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new X(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ag;this.copyUniforms=Kn.clone(h.uniforms),this.blendMaterial=new nt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_s,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new hn,this.fsQuad=new bi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new X(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=lo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=lo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new X(.5,.5)},direction:{value:new X(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}lo.BlurDirectionX=new X(1,0);lo.BlurDirectionY=new X(0,1);const dT={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class fT extends go{constructor(){super();const e=dT;this.uniforms=Kn.clone(e.uniforms),this.material=new Sd({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$u?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ku?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ju&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const pT={uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},uNear:{value:.1},uFar:{value:3200},uRes:{value:new X(1,1)},uDpr:{value:1},uTime:{value:0},uFocus:{value:new X(.5,.55)},uSpeed:{value:0},uFlash:{value:0},uRed:{value:0},uExposure:{value:5},uColor:{value:1},uProjInv:{value:new _e},uCamWorld:{value:new _e},uWaterY:{value:-1e9},uPond:{value:new E(0,0,0)},uSunUV:{value:new X(-9,-9)},uCamPos:{value:new E}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    #include <packing>
    uniform sampler2D tDiffuse, tNormal, tDepth;
    uniform float uNear, uFar, uDpr, uTime, uSpeed, uFlash, uRed, uExposure, uColor;
    uniform vec2 uRes, uFocus, uSunUV;
    uniform mat4 uProjInv, uCamWorld; uniform float uWaterY; uniform vec3 uPond, uCamPos;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float viewZ(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
    vec3 nrm(vec2 uv){ return texture2D(tNormal, uv).xyz * 2.0 - 1.0; }
    // ink coverage of an anti-aliased band: d = distance to the line centre (px), w = half width (px)
    float band(float d, float w){ return 1.0 - smoothstep(w - 0.7, w + 0.7, d); }

    // hatching: hand-length strokes along direction a, spacing s px, broken by small gaps; wob = hand tremor
    float hatch(vec2 p, float a, float s, float w, float seed){
      vec2 dir = vec2(cos(a), sin(a)), nor = vec2(-dir.y, dir.x);
      float along = dot(p, dir), across = dot(p, nor);
      float row = floor(across / s);
      across += (vnoise(vec2(along * 0.035, row * 3.1 + seed)) - 0.5) * s * 0.35;   // tremor
      float d = abs(fract(across / s) - 0.5) * s;
      float len = 26.0 * uDpr + hash(vec2(row, seed)) * 30.0 * uDpr;                // a stroke is 26 to 56 px long
      float k = fract((along + hash(vec2(row + 7.0, seed)) * 97.0) / len);
      float gap = smoothstep(0.0, 0.06, k) * (1.0 - smoothstep(0.9, 0.96, k));       // small gaps between strokes
      float taper = 0.55 + 0.45 * sin(3.14159 * k);                                  // pressure: thin at both ends
      return band(d, w * taper) * gap;
    }

    void main(){
      vec2 px = vUv * uRes, e = vec2(1.0) / uRes;
      // the colour image is read a little blurred: a tone covers a shape, it does not copy every texture speck
      vec3 hdr = texture2D(tDiffuse, vUv).rgb * 0.2;
      for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398; vec2 o = vec2(cos(a), sin(a)) * (i % 2 == 0 ? 3.5 : 2.0) * uDpr * e; hdr += texture2D(tDiffuse, vUv + o).rgb * 0.1; }
      // the colour image only says how dark a place is: a soft film curve, brightened (dusk would read all black)
      vec3 c = 1.0 - exp(-hdr * uExposure);
      float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
      L = pow(L, 0.72);
      float z = viewZ(vUv);
      float far = smoothstep(60.0, 200.0, z);
      bool sky = texture2D(tDepth, vUv).x > 0.99999;

      // ---------------- lines: depth jumps (silhouettes) and normal folds (inner lines)
      float ink = 0.0;
      float r1 = 1.0 * uDpr;
      float dz = 0.0, dn = 0.0;
      vec3 n0 = nrm(vUv);
      for (int i = 0; i < 4; i++) {
        vec2 o = (i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1)) * r1 * e;
        float zn = viewZ(vUv + o);
        dz = max(dz, (zn - z) / max(z, 0.1));                 // only the near side of a jump is inked: one line, not two
        dn = max(dn, 1.0 - dot(n0, nrm(vUv + o)));
      }
      float silhouette = smoothstep(0.035, 0.09, dz);
      // the outline is heavier: look again at twice the distance for a big jump
      float dz2 = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = (i == 0 ? vec2(1.4, 1.4) : i == 1 ? vec2(-1.4, 1.4) : i == 2 ? vec2(1.4, -1.4) : vec2(-1.4, -1.4)) * r1 * e;
        dz2 = max(dz2, (viewZ(vUv + o) - z) / max(z, 0.1));
      }
      silhouette = max(silhouette, smoothstep(0.25, 0.6, dz2) * (1.0 - far));
      float inner = smoothstep(0.32, 0.6, dn) * (1.0 - smoothstep(25.0, 70.0, z)) * 0.85;
      ink = max(silhouette * (1.0 - far * 0.6), inner);
      if (sky) ink = 0.0;

      // ---------------- water: the paddies of the example read as still water because they get their OWN screen,
      // horizontal line tone; here the pond is found by casting the pixel's ray onto the water plane (the pre-pass has no water)
      vec4 ndc = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
      vec4 vp = uProjInv * ndc; vec3 rd = normalize((uCamWorld * vec4(vp.xyz / vp.w, 0.0)).xyz);
      vec3 ro = uCamPos;
      float tw = (uWaterY - ro.y) / rd.y;
      vec3 hit = ro + rd * tw;
      bool isWater = rd.y < 0.0 && tw > 0.0 && tw < z / max(1e-3, dot(rd, (uCamWorld * vec4(0.0, 0.0, -1.0, 0.0)).xyz)) && length(hit.xz - uPond.xy) < uPond.z;

      // ---------------- tones from darkness: paper, dots, hatching, solid black
      float D = 1.0 - L;
      // dot screentone, 45°, fixed to the sheet (a fine screen, as the example's 60 lpi)
      // the 45° lattice lands on whole pixels ((n, n) steps): an unsnapped screen beats against the pixel grid into moiré bands
      float cell = max(3.0, floor(3.0 * uDpr + 0.5)) * 1.41421356;
      vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * px / cell;
      vec2 f = fract(q) - 0.5;
      // flat screens, as a tone artist lays them: paper, light, mid, dark, then black (few levels, crisp edges between them)
      float level = 0.13 * smoothstep(0.33, 0.35, D) + 0.15 * smoothstep(0.52, 0.54, D) + 0.17 * smoothstep(0.68, 0.70, D);
      float rad = sqrt(level / 3.14159) * 1.02;
      float dots = 1.0 - smoothstep(rad - 0.06, rad + 0.06, length(f));
      dots *= step(0.02, level);
      // hatching only in the darkest shade (the example hatches a few lines of its darkest forest), solid black for the
      // few things that hold the eye: dark silhouettes (trees, the panda's fur) close by
      float s = max(4.0, floor(4.0 * uDpr + 0.5)) * 1.41421356, w = 0.5 * uDpr;
      float h1 = hatch(px, 0.785, s, w, 1.0) * 0.0;   // (no hatching: the example keeps it to a few lines, our flat screens and blacks read better)
      float near = 1.0 - smoothstep(18.0, 40.0, z);
      // dark things in front of the mist are black silhouettes (the example's pines and house walls); far ones stay tone
      float black = smoothstep(mix(0.79, 0.74, near), mix(0.83, 0.78, near), D) * (1.0 - far);
      float tone = max(dots, max(h1, black));
      // distance and mist: far ranges in flat, lighter tones that fade toward paper (mountains of the example)
      float mist = smoothstep(40.0, 900.0, z);
      tone = mix(tone, dots * 0.92, far) * (1.0 - mist * 0.55);
      // the sky: a dot gradient, darkest at the top, opening to paper around the sun; the sun itself bare paper with a hairline
      if (sky) {
        float g = clamp(0.32 - 0.3 * (1.0 - vUv.y) * 1.6, 0.03, 0.32);
        float dsun = length((vUv - uSunUV) * vec2(uRes.x / uRes.y, 1.0));
        g *= pow(clamp((dsun - 0.05) / 0.4, 0.0, 1.0), 0.7);
        float lvl = clamp(g + smoothstep(0.55, 0.75, D) * 0.14, 0.0, 0.45);       // clouds one step darker
        float rs = sqrt(lvl / 3.14159) * 1.02;
        tone = (1.0 - smoothstep(rs - 0.06, rs + 0.06, length(f))) * step(0.01, lvl);
        ink = max(ink, band(abs(dsun - 0.045) * uRes.y, 0.45 * uDpr) * step(-9.0, uSunUV.x));
      }
      // water: horizontal line tone by the reflected light, the brightest glints scraped to paper
      if (isWater) {
        float lw = max(3.0, floor(3.0 * uDpr + 0.5));
        float lvlW = 0.25 * smoothstep(0.3, 0.32, D) + 0.2 * smoothstep(0.5, 0.52, D) + 0.2 * smoothstep(0.68, 0.7, D);
        float ly = abs(fract(px.y / lw) - 0.5) * lw;
        tone = band(ly, lvlW * lw * 0.5) * (1.0 - smoothstep(0.82, 0.92, L)) * (1.0 - mist * 0.4);
        ink *= 0.5;
      }
      // black clothes and fur: their folds are drawn in WHITE lines (the walker's haori in the example)
      float onBlack = black * (1.0 - far);
      float whiteFold = onBlack * smoothstep(0.25, 0.5, dn) * (1.0 - silhouette);

      // ---------------- effects: focus / speed lines toward the action, flash
      vec2 rel = (vUv - uFocus) * vec2(uRes.x / uRes.y, 1.0);
      float ang = atan(rel.y, rel.x), rr = length(rel);
      float rays = 180.0, id = floor((ang + 3.14159) / 6.28318 * rays);
      float pick = step(0.45, hash(vec2(id, floor(uTime * 12.0))));              // redrawn on twos: 12 drawings a second
      float centre = mix(0.62, 0.3, uFlash);
      float ray = band(abs(fract((ang + 3.14159) / 6.28318 * rays) - 0.5) * 6.28318 / rays * rr * uRes.y, (0.5 + 1.6 * smoothstep(centre, 1.1, rr)) * uDpr);
      float lines = ray * pick * smoothstep(centre, centre + 0.25, rr + hash(vec2(id, 3.0)) * 0.12) * max(uSpeed, uFlash);
      tone = max(tone * (1.0 - uFlash * 0.85), lines);

      float cover = max(ink, tone);
      cover = mix(cover, 0.0, whiteFold);
      // paper with a little tooth; ink is not quite black
      vec3 paper = vec3(0.953, 0.933, 0.886) * (0.97 + 0.03 * vnoise(px * 0.45));
      vec3 inkCol = vec3(0.07, 0.06, 0.065);
      // one spot colour (the torii, the pavilion, lacquer): printed as a flat red under the ink
      float red = uRed * smoothstep(0.35, 0.6, c.r - max(c.g, c.b)) * smoothstep(0.08, 0.2, c.r) * (1.0 - far);
      paper = mix(paper, vec3(0.86, 0.2, 0.16), red * 0.85);
      vec3 col = mix(paper, inkCol, cover * (1.0 - red * 0.6));
      // colour edition (the owner's reference is a colour illustration): flat colours laid under the ink, as a colour manga page.
      // The hue comes from the scene, white-balanced against the dusk light so grass stays green and lacquer red; the value is
      // flattened into a few steps; the screentone is printed in a darker shade of the same colour; lines and solid blacks stay ink.
      if (uColor > 0.5) {
        vec3 wb = c / vec3(1.0, 0.9, 0.8);
        float mx = max(wb.r, max(wb.g, wb.b));
        vec3 hue = wb / max(mx, 1e-3);
        float g0 = dot(hue, vec3(0.3333));
        hue = clamp(mix(vec3(g0), hue, 1.1), 0.0, 1.0);
        // dusk shadows are blue-lit: printed violet they look wrong; pull magenta back toward a cool grey-green
        float mag = max(0.0, min(hue.r, hue.b) - hue.g);
        hue.g += mag * 0.85; hue.r -= mag * 0.25;
        float Lc = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float v = 0.62 + 0.38 * smoothstep(0.08, 0.45, pow(Lc, 0.72));   // flats stay light: the dots carry the shade
        if (sky) {
          vec3 top = vec3(0.34, 0.5, 0.78), low = vec3(0.98, 0.78, 0.55);
          hue = mix(low, top, smoothstep(0.35, 1.0, vUv.y));
          v = 1.0;
        }
        if (isWater) { hue = mix(hue, vec3(0.42, 0.62, 0.72), 0.6); }
        vec3 flatC = paper * mix(vec3(1.0), hue, mix(0.5, 0.3, mist)) * v;
        vec3 shade = flatC * vec3(0.42, 0.42, 0.5);
        float blk = (sky || isWater) ? 0.0 : black * (1.0 - far) * (1.0 - mist * 0.55);
        float dotOnly = clamp(tone - blk, 0.0, 1.0);
        col = mix(flatC, shade, dotOnly * (1.0 - whiteFold));
        col = mix(col, inkCol, max(ink, max(blk, lines)) * (1.0 - whiteFold));
      }
      // the panel: a ruled border inside a white gutter
      vec2 bpx = min(px, uRes - px);
      float gut = 10.0 * uDpr, bw = 2.6 * uDpr;
      float edgeD = min(bpx.x, bpx.y);
      col = mix(col, vec3(0.953, 0.933, 0.886), 1.0 - smoothstep(gut - 0.5, gut + 0.5, edgeD));
      col = mix(col, inkCol, band(abs(edgeD - gut - bw * 0.5), bw * 0.5));
      // the output pass only encodes sRGB: write linear values
      gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0);
    }`},wm={light:["バシッ","ビシッ","パシッ"],heavy:["ドンッ","ズバッ","ガツッ"],slam:["ドゴォン!!","ズドン!!"],jump:["シュッ","ヒュッ"],land:["ドッ","ズン"],spin:["ブォン","ザンッ"]};class mT{constructor(e,t,n,i=[]){this.renderer=e,this.scene=t,this.camera=n,this.hide=i,this.enabled=!1,this.normalMat=new Ad;const s=e.getDrawingBufferSize(new X);this.rt=new Mt(s.x,s.y,{depthTexture:new Kc(s.x,s.y),type:$n}),this.pass=new Qd(pT),this.pass.uniforms.tNormal.value=this.rt.texture,this.pass.uniforms.tDepth.value=this.rt.depthTexture,this.pass.enabled=!1,this.speed=0,this.flash=0,this._v=new E,this.layer=document.createElement("div"),this.layer.className="manga-sfx",document.body.appendChild(this.layer),this.n=0}setSize(e,t,n){this.rt.setSize(Math.round(e*n),Math.round(t*n)),this.pass.uniforms.uRes.value.set(Math.round(e*n),Math.round(t*n)),this.pass.uniforms.uDpr.value=n}set(e){this.enabled=e,this.pass.enabled=e,document.body.classList.toggle("manga",e)}prepass(){if(!this.enabled)return;const e=this.renderer,t=this.scene,n=e.shadowMap.autoUpdate,i=this.hide.map(s=>s.visible);this.hide.forEach(s=>{s.visible=!1}),e.shadowMap.autoUpdate=!1,t.overrideMaterial=this.normalMat,e.setRenderTarget(this.rt),e.clear(),e.render(t,this.camera),e.setRenderTarget(null),t.overrideMaterial=null,e.shadowMap.autoUpdate=n,this.hide.forEach((s,r)=>{s.visible=i[r]})}update(e,t,n,i){const s=this.pass.uniforms;s.uTime.value=t,s.uNear.value=this.camera.near,s.uFar.value=this.camera.far,s.uProjInv.value.copy(this.camera.projectionMatrixInverse),s.uCamPos.value.copy(this.camera.position),s.uCamWorld.value.copy(this.camera.matrixWorld),this.sunDir&&(this._v.copy(this.sunDir).multiplyScalar(2e3).add(this.camera.position).project(this.camera),s.uSunUV.value.set(this._v.z<1?this._v.x*.5+.5:-99,this._v.z<1?this._v.y*.5+.5:-99)),this._v.copy(n).project(this.camera),s.uFocus.value.set(this._v.x*.5+.5,this._v.y*.5+.5),this.speed+=(i-this.speed)*Math.min(1,e*6),s.uSpeed.value=this.speed,this.flash=Math.max(0,this.flash-e*4.5),s.uFlash.value=this.flash}impact(e){this.flash=Math.min(1,this.flash+e)}word(e,t,n=1){if(!this.enabled)return;const i=wm[e]||wm.light,s=i[this.n++%i.length];if(this._v.copy(t).project(this.camera),this._v.z>1)return;const r=document.createElement("div");r.className="manga-word",r.textContent=s,r.style.left=`${(this._v.x*.5+.5)*100}%`,r.style.top=`${(-this._v.y*.5+.5)*100}%`,r.style.setProperty("--rot",`${(Math.random()-.5)*24}deg`),r.style.setProperty("--size",`${(34+26*n).toFixed(0)}px`),this.layer.appendChild(r),setTimeout(()=>r.remove(),750)}}const gT={uniforms:{tDiffuse:{value:null},time:{value:0},aberration:{value:0},vignette:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time, aberration, vignette, flash; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      vec2 off = c * (0.0025 + aberration * 0.02) * r2 * 4.0;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(1.0, smoothstep(0.95, 0.2, sqrt(r2)), 0.55 * vignette);
      col += flash * vec3(1.0, 0.85, 0.7) * 0.25;
      col *= 1.0 + (hash(vUv * 900.0 + time) - 0.5) * 0.05;
      gl_FragColor = vec4(col, 1.0);
    }`};class vT{constructor(e,t,n){this.renderer=e;const i=e.getDrawingBufferSize(new X),s=new Mt(i.x,i.y,{type:Pn,samples:4});this.composer=new cT(e,s),this.composer.addPass(new hT(t,n)),this.bloom=new lo(new X(i.x,i.y),.34,.65,1),this.composer.addPass(this.bloom),this.grade=new Qd(gT),this.composer.addPass(this.grade),this.manga=new mT(e,t,n),this.composer.addPass(this.manga.pass),this.composer.addPass(new fT),this.enabled=!0,this.scene=t,this.camera=n}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.manga.setSize(e,t,n)}setManga(e){this.manga.set(e),this.bloom.enabled=!e,this.grade.enabled=!e,this.petals&&(this.petals.visible=!e),e?(this._tm=this.renderer.toneMapping,this.renderer.toneMapping=_i):this._tm!==void 0&&(this.renderer.toneMapping=this._tm)}render(e,t){const n=this.grade.uniforms;n.time.value=t%100,n.aberration.value=Math.max(0,n.aberration.value-e*3),n.flash.value=Math.max(0,n.flash.value-e*6),this.manga.enabled&&this.manga.prepass(),this.enabled||this.manga.enabled?this.composer.render(e):this.renderer.render(this.scene,this.camera)}punch(e){this.manga.impact(e*2.2);const t=this.grade.uniforms;t.aberration.value=Math.min(1,t.aberration.value+e),t.flash.value=Math.min(1,t.flash.value+e*.6)}}class xT{constructor(){this.ctx=null,this.muted=!1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,e);const t=this.noise.getChannelData(0);for(let n=0;n<e;n++)t[n]=Math.random()*2-1}catch{this.ctx=null}}_noise(e,t,n,i,s,r,a=0){if(!this.ctx||this.muted)return;const l=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noise,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type=t,h.Q.value=s,h.frequency.setValueAtTime(n,l),h.frequency.exponentialRampToValueAtTime(Math.max(30,i),l+e);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(r,l+e*.25),u.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(u).connect(this.master),c.start(l,Math.random()),c.stop(l+e+.05)}_tone(e,t,n,i,s="sine"){if(!this.ctx||this.muted)return;const r=this.ctx.currentTime,a=this.ctx.createOscillator();a.type=s,a.frequency.setValueAtTime(t,r),a.frequency.exponentialRampToValueAtTime(Math.max(20,n),r+e);const l=this.ctx.createGain();l.gain.setValueAtTime(i,r),l.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(l).connect(this.master),a.start(r),a.stop(r+e+.05)}swing(e=1){this._noise(.22+e*.04,"bandpass",500+e*150,2600,1.4,.32)}hit(e=1){this._noise(.12,"highpass",1800,600,.7,.5),this._tone(.16+e*.04,190,55,.6),this._noise(.2,"bandpass",900,250,.9,.35)}slam(e=1){this._tone(.45,110,30,.9),this._noise(.4,"lowpass",900,90,.6,.55)}step(e=1){this._noise(.07,"lowpass",700+e*60,180,.8,.1+Math.min(.12,e*.02))}sheath(e){this._noise(.28,"bandpass",e?1800:5200,e?6e3:1500,6,.16,.2)}jump(){this._noise(.16,"bandpass",380,1300,1,.16)}land(e=1){this._tone(.2,120,45,.35+e*.4),this._noise(.18,"lowpass",600,120,.7,.25+e*.25)}}const Tg=[["KeyW KeyA KeyS KeyD","Se déplacer"],["ShiftLeft","Sprint","Maj"],["KeyC","Marcher (maintenir)"],["Space","Sauter","Espace"],["Mouse0|KeyJ","Combo léger ×3","Clic G"],["Mouse2|KeyK","Frappe lourde","Clic D"],["KeyE","Attaque tournoyante"],["KeyF","Saut vrillé"],["KeyR","Test : mise au sol"],["Digit1 Digit6","Emotes","1 … 6"],["KeyT","Ralenti ×0.2"],["KeyX","Rengainer / dégainer"],["KeyG","Changer d’arme"],["KeyH","Masquer l’interface"]];new URLSearchParams(location.search).get("decor")==="foret"&&Tg.push(["KeyB","Météo suivante"],["KeyN","Heure suivante"],["KeyV","Le temps passe"]);const _T=[["L","Se déplacer (analogique)"],["R","Caméra · clic : recentrer"],["A","Sauter"],["X","Combo léger ×3"],["Y","Frappe lourde"],["B","Attaque tournoyante"],["RB","Saut vrillé"],["LB","Rengainer / dégainer"],["RT|L3","Sprint"],["LT","Marcher"],["▲|▶|▼","Emotes"],["◀","Changer d’arme"],["Start","Pause"],["Select","Ralenti ×0.2"]];class yT{constructor(e){this.root=e,e.innerHTML=`
      <div class="brand"><span class="mark">熊</span><div><h1>Panda Fighter</h1><p>Labo d’animation</p></div></div>
      <div class="state"><span class="chip" data-k="state"></span><span class="clip" data-k="clip"></span><div class="bar"><i data-k="bar"></i></div></div>
      <div class="combo" data-k="combo"><b></b><span>coups</span></div>
      <div class="help"><h2>Contrôles</h2><dl></dl><p class="hint" data-k="hint">Clique dans la scène pour capturer la souris · Échap pour la libérer</p></div>
      <div class="slow" data-k="slow">RALENTI</div>
      <div class="dmg" data-k="dmg"></div>`;const t=document.body.dataset.home;if(t){const n=document.createElement("a");n.className="home",n.href=t,n.textContent="◂ Accueil",e.querySelector(".brand").after(n)}this.el=Object.fromEntries([...e.querySelectorAll("[data-k]")].map(n=>[n.dataset.k,n])),this._buildHelp({}),navigator.keyboard?.getLayoutMap?.().then(n=>this._buildHelp(Object.fromEntries(n))).catch(()=>{}),this.comboN=0,this.comboT=0,this.map={},this.pad=!1}setPad(e,t=""){this.pad=e;const n=/xbox|xinput/i.test(t)?"Xbox":/dualsense|dualshock|playstation|054c/i.test(t)?"PlayStation":/switch|pro controller|057e/i.test(t)?"Switch":"";this.root.querySelector(".help h2").textContent=e?`Manette${n?" "+n:""}`:"Contrôles",this.root.querySelector(".help").classList.toggle("pad",e),this._buildHelp(this.map)}_buildHelp(e){if(this.map=e,this.pad){this.root.querySelector(".help dl").innerHTML=_T.map(([i,s])=>`<dt>${i.split("|").map(r=>`<kbd class="pad-${r.length===1&&"ABXY".includes(r)?r:"k"}">${r}</kbd>`).join("")}</dt><dd>${s}</dd>`).join("");return}const t=i=>{if(i.startsWith("Mouse"))return i==="Mouse0"?"Clic G":"Clic D";const s=e[i];return s&&s.length===1?s.toUpperCase():i.replace(/^Key|^Digit/,"")},n=this.root.querySelector(".help dl");n.innerHTML=Tg.map(([i,s,r])=>`<dt>${(r&&!i.includes("|")?[r]:i.split("|").flatMap((l,c)=>c===0&&r?[r]:l.split(" ").map(t))).map(l=>`<kbd>${l}</kbd>`).join("")}</dt><dd>${s}</dd>`).join("")}hit(e){this.comboN+=e,this.comboT=2.2;const t=this.el.combo;t.querySelector("b").textContent=this.comboN,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop","on")}update(e,t,n,i){const s={loco:"Locomotion",jumpStart:"Impulsion",air:"En l’air",land:"Réception",action:"Attaque",emote:"Emote",down:"Au sol",viewer:"Lecture clip"};this.el.state.textContent=s[t.state]||t.state,this.el.state.dataset.s=t.state;const r=t.debug;this.el.clip.textContent=`${r.clip.replace(/_/g," ").trim()} · ${t.speed.toFixed(1)} m/s`;const a=t.bank.clips[r.clip];this.el.bar.style.width=`${Math.min(100,(t.state==="loco"?r.t:r.t/(a?.duration||1))*100)}%`,this.el.slow.classList.toggle("on",n),this.el.hint.style.display=i?"none":"",this.comboT>0&&(this.comboT-=e,this.comboT<=0&&(this.comboN=0,this.el.combo.classList.remove("on")))}}class MT{constructor(e){this.sfx=e,this.ready=!1,this.birdClock=2,this.dripClock=0,this.cricketClock=0}_init(){const e=this.sfx.ctx;if(!e)return!1;this.ctx=e;const t=e.sampleRate,n=(r,a)=>{const l=e.createBuffer(2,t*r,t);for(let c=0;c<2;c++)a(l.getChannelData(c));return l};this.white=n(3,r=>{for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1}),this.pink=n(4,r=>{let a=0,l=0,c=0,h=0,u=0,d=0,f=0;for(let p=0;p<r.length;p++){const v=Math.random()*2-1;a=.99886*a+v*.0555179,l=.99332*l+v*.0750759,c=.969*c+v*.153852,h=.8665*h+v*.3104856,u=.55*u+v*.5329522,d=-.7616*d-v*.016898,r[p]=(a+l+c+h+u+d+f+v*.5362)*.11,f=v*.115926}}),this.brown=n(5,r=>{let a=0;for(let l=0;l<r.length;l++)a=(a+.02*(Math.random()*2-1))/1.02,r[l]=a*3.5}),this.out=e.createGain(),this.out.gain.value=0,this.out.connect(this.sfx.master);const i=r=>{const a=e.createBufferSource();return a.buffer=r,a.loop=!0,a.start(0,Math.random()*r.duration),a},s=(r,a,l,c)=>{const h=i(r),u=e.createBiquadFilter(),d=e.createGain();return u.type=a,u.frequency.value=l,u.Q.value=c,d.gain.value=0,h.connect(u).connect(d).connect(this.out),{flt:u,g:d}};return this.wind=s(this.pink,"bandpass",420,.8),this.gust=s(this.brown,"lowpass",220,.5),this.leaves=s(this.white,"highpass",3200,.6),this.rainHiss=s(this.white,"highpass",1400,.4),this.rainBody=s(this.pink,"lowpass",900,.5),this.ready=!0,!0}_chirp(e){const t=this.ctx,n=t.currentTime,i=t.createStereoPanner(),s=t.createGain();i.pan.value=Math.random()*1.6-.8,s.gain.value=0,i.connect(this.out),s.connect(i);const r=Math.random(),a=r<.4?2:r<.75?5+(Math.random()*4|0):3,l=2200+Math.random()*1800,c=.05+Math.random()*.06;let h=n;for(let u=0;u<a;u++){const d=t.createOscillator(),f=t.createOscillator(),p=t.createGain(),v=r<.4?.18:.07+Math.random()*.05,g=r<.4?l*(u?.8:1):l*(1+(Math.random()-.5)*.4),m=g*(r<.75?1.25:.7);d.frequency.setValueAtTime(g,h),d.frequency.exponentialRampToValueAtTime(m,h+v),f.frequency.setValueAtTime(g*2,h),f.frequency.exponentialRampToValueAtTime(m*2,h+v),p.gain.setValueAtTime(1e-4,h),p.gain.exponentialRampToValueAtTime(c,h+v*.2),p.gain.exponentialRampToValueAtTime(1e-4,h+v);const y=t.createGain();y.gain.value=.25,d.connect(p),f.connect(y).connect(p),p.connect(s),d.start(h),f.start(h),d.stop(h+v+.02),f.stop(h+v+.02),h+=v+.03+Math.random()*.05}s.gain.setValueAtTime(e,n)}_cricket(e){const t=this.ctx,n=t.currentTime,i=t.createOscillator(),s=t.createGain(),r=t.createStereoPanner();i.frequency.value=4300+Math.random()*600,r.pan.value=Math.random()*1.6-.8,s.gain.value=0;for(let a=0;a<3;a++){const l=n+a*.06;s.gain.setValueAtTime(0,l),s.gain.linearRampToValueAtTime(.018*e,l+.012),s.gain.linearRampToValueAtTime(0,l+.04)}i.connect(s).connect(r).connect(this.out),i.start(n),i.stop(n+.25)}_drip(){const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain(),s=e.createStereoPanner(),r=900+Math.random()*1500;n.frequency.setValueAtTime(r,t),n.frequency.exponentialRampToValueAtTime(r*1.8,t+.05),i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.05,t+.005),i.gain.exponentialRampToValueAtTime(1e-4,t+.08),s.pan.value=Math.random()*1.8-.9,n.connect(i).connect(s).connect(this.out),n.start(t),n.stop(t+.1)}thunder(e){if(!this.ready||this.sfx.muted)return;const t=this.ctx,n=t.currentTime+e/343,i=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();i.buffer=this.brown,s.type="lowpass",s.frequency.setValueAtTime(180+2400*Math.exp(-e/700),n),s.frequency.exponentialRampToValueAtTime(70,n+5);const a=.9*Math.exp(-e/2500)+.15;r.gain.setValueAtTime(1e-4,n);let l=n;for(let c=0;c<4+(Math.random()*3|0);c++)r.gain.exponentialRampToValueAtTime(a*(1-c*.12),l+.08+Math.random()*.2),l+=.5+Math.random()*.9,r.gain.exponentialRampToValueAtTime(a*.25,l);r.gain.exponentialRampToValueAtTime(1e-4,l+2.5),i.connect(s).connect(r).connect(this.out),i.start(n,Math.random()*2),i.stop(l+3)}update(e,t,n=1){if(!this.ready&&!this._init())return;const i=this.ctx,s=i.currentTime,r=t.cur,a=(d,f,p=.25)=>d.setTargetAtTime(f,s,p);a(this.out.gain,this.sfx.muted?0:1,.5);const l=Math.min(1.3,r.wind/10),c=.6+.4*Math.sin(t.time*.37)*Math.sin(t.time*.23+1);a(this.wind.g.gain,.05+.3*l*c),a(this.wind.flt.frequency,260+420*c*l),a(this.gust.g.gain,.25*l*l*c),a(this.leaves.g.gain,(.012+.06*l*c)*n),a(this.rainHiss.g.gain,.16*r.rain),a(this.rainBody.g.gain,.22*r.rain);const h=Math.max(0,Math.min(1,(t.hour<12?5.5-t.hour:t.hour-18.5)/1.5)),u=(1-h)*(1-Math.min(1,r.rain*2))*(1-r.storm);if(this.birdClock-=e,this.birdClock<=0&&(this.birdClock=1.5+Math.random()*5/Math.max(.2,u),u>.15&&!this.sfx.muted&&this._chirp(u)),this.cricketClock-=e,this.cricketClock<=0){this.cricketClock=.4+Math.random()*.9;const d=h*(1-r.rain);d>.1&&!this.sfx.muted&&this._cricket(d)}this.dripClock-=e,this.dripClock<=0&&(this.dripClock=.05+Math.random()*.4/Math.max(.05,r.rain+t.wet*.3),(r.rain>.1||t.wet>.5)&&!this.sfx.muted&&this._drip())}}const oi=new URLSearchParams(location.search),dh=oi.has("test"),bT=oi.has("demo"),wT=oi.get("style")==="manga",Eg={low:{terrainStep:2,grass:9e3,grassSize:34,trees:150,rocks:60,shadow:1024,pixelRatio:1,texSize:256,fog:.0024},medium:{terrainStep:1.5,grass:22e3,grassSize:44,trees:260,rocks:100,shadow:2048,pixelRatio:1.5,texSize:512,fog:.0019},high:{terrainStep:1,grass:48e3,grassSize:54,trees:380,rocks:140,shadow:2048,pixelRatio:1.75,texSize:512,fog:.0016}},Cc=Eg[oi.get("preset")]?oi.get("preset"):matchMedia("(pointer: coarse)").matches?"medium":"high",ms={...Eg[Cc]},Cg=oi.get("decor")==="foret";Cg&&(ms.forest=!0,ms.sky=Sg[Cc],ms.hour=oi.has("heure")?+oi.get("heure"):16.9,ms.weather=ir[oi.get("meteo")]?oi.get("meteo"):"clair",ms.name=Cc);const Rg=document.getElementById("view"),Pg=document.getElementById("loading"),Ln=new fg({canvas:Rg,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:dh});Ln.shadowMap.enabled=!0;Ln.shadowMap.type=Yu;Ln.toneMapping=Cg?Dc:Lc;Ln.toneMappingExposure=1.05;const ji=new uo,Cn=new Bt(40,1,.1,3200),ST=new jw,AT=Pg.querySelector("i"),Rl=[0,0,0],yu=(o,e)=>ST.loadAsync(`./models/${o}.glb`,t=>{t.total&&(Rl[e]=t.loaded/t.total,AT.style.width=`${((Rl[0]*.8+Rl[1]*.1+Rl[2]*.1)*100).toFixed(0)}%`)}),[Ig,Lg,Dg]=await Promise.all([yu("panda",0),yu("sword",1),yu("fan",2)]),TT=Ln.capabilities.getMaxAnisotropy();for(const o of[Ig,Lg,Dg])o.scene.traverse(e=>{if(e.isMesh){e.castShadow=!0;for(const t of["map","normalMap","metalnessMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=TT)}});const xt=await Jd.build(ji,Ln,ms);xt.camera=Cn;const he=new KS(Ig);he.ground=(o,e)=>xt.groundAt(o,e);ji.add(he.root);he.pos.set(0,0,-1.5);function Ug(o,e,{scale:t,grip:n,across:i=.1,drop:s=.035}){const r=o.parent,a=new E,l=new E;o.getWorldPosition(a),r.getWorldPosition(l);const c=a.clone().sub(l).setY(0).normalize(),h=new E(0,0,1),u=new E().crossVectors(c,h),d=new Yt,f=a.clone().addScaledVector(c,i).add(new E(0,-s,0)),p=new _e().makeBasis(c,h,u);return d.quaternion.setFromRotationMatrix(p),d.scale.setScalar(t),d.position.copy(f).sub(new E(0,n,0).multiplyScalar(t).applyQuaternion(d.quaternion)),d.add(e),ji.add(d),d.updateMatrixWorld(!0),o.attach(d),d}he.root.updateMatrixWorld(!0);const wi=Ug(he.B.RightHand,Lg.scene,{scale:.8,grip:-.74}),Si=Ug(he.B.LeftHand,Dg.scene,{scale:.34,grip:-.5}),Dt=(o,e,t)=>new E(o,e,t);he.addWeapon(he.B.RightHand,wi,[Dt(0,-.2,0),Dt(0,.15,0),Dt(0,.5,0),Dt(.1,.8,0),Dt(0,.94,0)]);he.addWeapon(he.B.LeftHand,Si,[Dt(0,.1,0),Dt(0,.52,0),Dt(-.85,.2,0),Dt(.85,.2,0),Dt(-.55,.45,0),Dt(.55,.45,0)]);const Sm={sword:[new E(0,-.42,0),new E(0,.94,0)],fan:[new E(0,-.35,0),new E(0,.55,0)]};let jr=0;function Fg(o){jr=o%4,wi.visible=jr<2,Si.visible=jr===0||jr===2}function Ng(o,e,t,n,i,s,r){o.userData.grip={parent:o.parent,p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()};const a=n.clone().normalize(),l=i.clone().normalize(),c=new E().crossVectors(a,l),h=new ct().setFromRotationMatrix(new _e().makeBasis(c,a,l)),u=t.clone().sub(s.clone().multiplyScalar(r).applyQuaternion(h)),d=new _e().compose(u,h,new E(r,r,r));e.updateWorldMatrix(!0,!1);const f=new _e().copy(e.matrixWorld).invert().multiply(d),p={parent:e,p:new E,q:new ct,s:new E};f.decompose(p.p,p.q,p.s),o.userData.holster=p,o.userData.holstered=!1}function Pl(o,e){if(o.userData.holstered===e)return;const t=e?o.userData.holster:o.userData.grip;o.updateWorldMatrix(!0,!1),t.parent.updateWorldMatrix(!0,!1);const n=new _e().copy(t.parent.matrixWorld).invert().multiply(o.matrixWorld),i=new E,s=new ct;n.decompose(i,s,new E),t.parent.add(o),o.position.copy(i),o.quaternion.copy(s),o.scale.copy(t.s),o.userData.blend={p0:i,q0:s,t,u:0},o.userData.holstered=e}function Am(o,e){const t=o.userData.blend;if(!t)return;t.u=Math.min(1,t.u+e/.17);const n=t.u*t.u*(3-2*t.u);o.position.lerpVectors(t.p0,t.t.p,n),o.quaternion.slerpQuaternions(t.q0,t.t.q,n),t.u>=1&&(o.userData.blend=null)}he.bank.applyPose(he.carry);he.root.updateMatrixWorld(!0);const Mu=he.B.Spine2.getWorldPosition(new E),bu=he.B.Spine.getWorldPosition(new E);Ng(wi,he.B.Spine2,Dt(Mu.x,Mu.y-.02,Mu.z-.42),Dt(.84,-.54,0),Dt(0,0,-1),Dt(0,0,0),.8);Ng(Si,he.B.Spine,Dt(bu.x,bu.y-.02,bu.z-.37),Dt(-.25,1,0),Dt(0,0,-1),Dt(0,-.5,0),.34);he.bank.applyPose(he.bank.rest);const ET=new Set(Object.values(wc).map(o=>o.clip)),ga={state:"hand",t:0,reachIn:.26,reachOut:.3,manual:!1},Tm=(o,e,t,n)=>{const i={upper:he.B[`${o}Arm`],lower:he.B[`${o}ForeArm`],hand:he.B[`${o}Hand`],target:new E,w:0,side:e,socket:t,gripLocal:n};return he.reaches.push(i),i},CT=[Tm("Right",-1,wi,Dt(0,-.74,0)),Tm("Left",1,Si,Dt(0,-.5,0))],RT=new _e;function PT(o,e){const t=ga;he.state==="action"&&t.state!=="hand"?(Pl(wi,!1),Pl(Si,!1),t.state="hand",t.manual=!1):t.state==="hand"&&e?(t.state="toBack",t.t=0,t.swapped=!1,On.sheath(!1)):t.state==="back"&&!e&&(t.state="toHand",t.t=0,t.swapped=!1,On.sheath(!0));let n=0;if(t.state==="toBack"||t.state==="toHand"){t.t+=o;const i=t.t/t.reachIn,s=(t.t-t.reachIn)/t.reachOut;if(n=i<1?i*i*(3-2*i):1-Math.min(1,s)*Math.min(1,s)*(3-2*Math.min(1,s)),i>=1&&!t.swapped){t.swapped=!0;const r=t.state==="toBack";Pl(wi,r),Pl(Si,r)}s>=1&&(t.state=t.state==="toBack"?"back":"hand")}for(const i of CT){if(i.w=i.socket.visible?n:0,i.w<=0)continue;const s=i.socket.userData.holster;s.parent.updateWorldMatrix(!0,!1),i.target.copy(i.gripLocal).applyMatrix4(RT.compose(s.p,s.q,s.s)).applyMatrix4(s.parent.matrixWorld)}Am(wi,o),Am(Si,o)}const Xt=new sT(Cn);Xt.ground=(o,e)=>xt.groundAt(o,e);const rt=new rT(Rg),ef=new oT(ji),Bi=new aT(ji),_t=new vT(Ln,ji,Cn);_t.manga.hide=[xt.grass.mesh,xt.water.mesh];_t.petals=xt.petals.mesh;_t.manga.sunDir=xt.sunDir;_t.manga.pass.uniforms.uWaterY.value=xt.waterY;_t.manga.pass.uniforms.uPond.value.set(xt.pond.x,xt.pond.z,xt.pond.r+6);const On=new xT,tf=new yT(document.getElementById("ui"));rt.onFirstGesture=()=>On.unlock();const nf=new rg(he.bank.armature);nf.visible=!1;ji.add(nf);const dt={manga:wT,clip:"—",timeScale:1,paused:!1,slow:!1,trail:!0,post:!0,skeleton:!1,orbit:!1,bloom:.38,exposure:1.05},bn=new Vd({title:"Labo d’animation"}),Og=bn.addFolder("Lecteur de clips"),IT=Object.keys(he.bank.clips).sort();Og.add(dt,"clip",["—",...IT]).name("Clip brut").onChange(o=>he.viewClip(o==="—"?null:o));Og.add({stop:()=>{dt.clip="—",he.viewClip(null),bn.controllersRecursive().forEach(o=>o.updateDisplay())}},"stop").name("Revenir au jeu");const fh=bn.addFolder("Temps");fh.add(dt,"timeScale",.05,1.5,.05).name("Vitesse");fh.add(dt,"paused").name("Pause").listen();fh.add({step:()=>{dt.paused=!0,Wu=!0}},"step").name("Image suivante");fh.add(he,"attackSpeed",.5,1.6,.05).name("Vitesse d’attaque");const Mr=bn.addFolder("Couches procédurales");Mr.add(he.opts,"inertialize").name("Inertialisation");Mr.add(he.opts,"footIK").name("IK + verrouillage des pieds");Mr.add(he.opts,"lean").name("Inclinaison (banking)");Mr.add(he.opts,"lookAt").name("Regard (tête/buste)");Mr.add(he.opts,"overlap").name("Overlap du buste");Mr.add(he.opts,"squash").name("Squash & stretch");Mr.add(dt,"trail").name("Traînée de lame").onChange(o=>{ef.enabled=o});const xo=bn.addFolder("Rendu");xo.add(dt,"post").name("Post-traitement").onChange(o=>{_t.enabled=o});bn.add(dt,"manga").name("Style manga (Y)").onChange(o=>_t.setManga(o));const Pa={couleur:oi.get("manga")!=="nb"};_t.manga.pass.uniforms.uColor.value=Pa.couleur?1:0;bn.add(Pa,"couleur").name("Manga en couleurs").onChange(o=>{_t.manga.pass.uniforms.uColor.value=o?1:0});const Ji=document.createElement("button");Ji.id="styleBtn";Ji.type="button";const sf=()=>dt.manga?Pa.couleur?"Style : manga couleur":"Style : manga N&B":"Style : normal",wu=(o,e)=>{dt.manga=o,Pa.couleur=e,_t.manga.pass.uniforms.uColor.value=e?1:0,_t.setManga(o),Ji.textContent=sf(),bn.controllersRecursive().forEach(t=>t.updateDisplay())};Ji.addEventListener("pointerdown",o=>o.stopPropagation());Ji.addEventListener("click",o=>{o.stopPropagation(),o.preventDefault(),dt.manga?Pa.couleur?wu(!0,!1):wu(!1,!0):wu(!0,!0)});Ji.textContent=sf();document.body.appendChild(Ji);const ea=[["Aube",6],["Matin",9],["Midi",12.5],["Après-midi",15.3],["Soir",16.9],["Crépuscule",17.75],["Nuit",22]];let Rc=null;const It=xt.weather,xs={meteo:It?It.name:"clair",heure:It?It.hour:17.4,defile:!1},Hu={};function kg(o){let e=ea[0],t=99;for(const n of ea){const i=Math.min(Math.abs(o-n[1]),24-Math.abs(o-n[1]));i<t&&(t=i,e=n)}return e[0]}function lr(){It&&(Hu.meteo.textContent=`Météo : ${ir[It.name].label}`,Hu.heure.textContent=`Heure : ${kg(It.hour)}`,xs.meteo=It.name,xs.heure=It.hour,bn.controllersRecursive().forEach(o=>o.updateDisplay()))}const Bg=()=>{It.next(),lr()},zg=()=>{let o=ea.findIndex(e=>e[0]===kg(It.hour));It.hour=ea[(o+1)%ea.length][1],lr()};if(It){Rc=new MT(On),It.on(t=>{t.type==="lightning"&&Rc.thunder(t.distance)});const o=document.createElement("div");o.id="envBar";for(const[t,n]of[["meteo",Bg],["heure",zg]]){const i=document.createElement("button");i.type="button",i.className="envBtn",i.addEventListener("pointerdown",s=>s.stopPropagation()),i.addEventListener("click",s=>{s.stopPropagation(),s.preventDefault(),n()}),Hu[t]=i,o.appendChild(i)}o.appendChild(Ji),document.body.appendChild(o);const e=bn.addFolder("Météo et heure");e.add(xs,"meteo",Object.fromEntries(Ul.map(t=>[ir[t].label,t]))).name("Météo (B)").onChange(t=>{It.set(t),lr()}),e.add(xs,"heure",0,24,.05).name("Heure (N)").onChange(t=>{It.hour=t,lr()}),e.add(xs,"defile").name("Le temps passe (V)").onChange(t=>{It.speed=t?1/30:0}),lr()}xo.add(dt,"bloom",0,1.2,.01).name("Bloom").onChange(o=>{_t.bloom.strength=o});xo.add(dt,"exposure",.5,1.8,.01).name("Exposition").onChange(o=>{xt.weather?xt.exposureBias=o/1.05:Ln.toneMappingExposure=o});xo.add(dt,"skeleton").name("Squelette").onChange(o=>{nf.visible=o});xo.add(dt,"orbit").name("Caméra en orbite").onChange(o=>{Xt.orbit=o});xo.close();innerWidth<900&&bn.close();let Gu=0,Wu=!1,Su=0;const Fl=new E,ds=new E,Em=new E,Au=new E,kt=new E,Ni=new E,Xu=new E,Ho={move:new X,sprint:!1,walk:!1,jumpHeld:!1,lookTarget:Xu,aim:LT};function LT(o,e){let t=null,n=1e9;for(const i of xt.dummies){const s=i.x-o.pos.x,r=i.z-o.pos.z,a=Math.hypot(s,r);if(a>6.5)continue;const l=Math.atan2(s,r),c=Math.abs(Math.atan2(Math.sin(l-e),Math.cos(l-e)));if(c>1.05)continue;const h=c*3+a*.4;h<n&&(n=h,t={yaw:l,dist:a})}return t}const Hn={Space:()=>he.press("jump"),KeyJ:()=>he.press("light"),Mouse0:()=>he.press("light"),KeyK:()=>he.press("heavy"),Mouse2:()=>he.press("heavy"),KeyE:()=>he.press("spin"),KeyL:()=>he.press("spin"),KeyF:()=>he.press("leap"),KeyR:()=>he.knockDown(),KeyT:()=>{dt.slow=!dt.slow},KeyP:()=>{dt.paused=!dt.paused},KeyG:()=>Fg(jr+1),KeyX:()=>{ga.manual=!ga.manual},KeyH:()=>{const o=document.getElementById("ui").classList.toggle("hidden");bn.domElement.style.display=o?"none":""},KeyM:()=>{On.muted=!On.muted},KeyB:()=>{It&&Bg()},KeyN:()=>{It&&zg()},KeyV:()=>{It&&(xs.defile=!xs.defile,It.speed=xs.defile?1/30:0,lr())},KeyY:()=>{dt.manga=!dt.manga,_t.setManga(dt.manga),Ji.textContent=sf(),bn.controllersRecursive().forEach(o=>o.updateDisplay())}},Nl=o=>{dt.clip!=="—"&&(dt.clip="—",bn.controllersRecursive().forEach(e=>e.updateDisplay())),he.playEmote(o)};Object.assign(Hn,{[`Pad${Zt.A}`]:Hn.Space,[`Pad${Zt.X}`]:Hn.KeyJ,[`Pad${Zt.Y}`]:Hn.KeyK,[`Pad${Zt.B}`]:Hn.KeyE,[`Pad${Zt.RB}`]:Hn.KeyF,[`Pad${Zt.LB}`]:Hn.KeyX,[`Pad${Zt.L3}`]:()=>{rt.pad.sprintLatch=!rt.pad.sprintLatch},[`Pad${Zt.R3}`]:()=>Xt.recenter(he.yaw),[`Pad${Zt.START}`]:Hn.KeyP,[`Pad${Zt.SELECT}`]:Hn.KeyT,[`Pad${Zt.UP}`]:()=>Nl("cheer"),[`Pad${Zt.RIGHT}`]:()=>Nl("dance"),[`Pad${Zt.DOWN}`]:()=>Nl("sit"),[`Pad${Zt.LEFT}`]:Hn.KeyG});rt.onPadChange=o=>tf.setPad(o.connected,o.id);Object.keys(xg).forEach((o,e)=>{Hn[`Digit${e+1}`]=()=>Nl(o)});function DT(){const o=wi.visible||!Si.visible,e=o?wi:Si,t=o?Sm.sword:Sm.fan;e.updateWorldMatrix(!0,!1),Fl.copy(t[0]).applyMatrix4(e.matrixWorld),ds.copy(t[1]).applyMatrix4(e.matrixWorld)}function Cm(o,e,t,n,i){o.lastHitId=he.hitId,o.hit(t,n),Bi.hitBurst(e,t,n),Gu=Math.min(.15,.05+.028*n),Xt.shake(.22+i*.5),Xt.kick(-14*n),_t.punch(.16*n),_t.manga.word(n>=2.5?"slam":n>=1.6?"heavy":"light",e,Math.min(1.5,n/2)),On.hit(n),rt.rumble(.35+.22*n,70+45*n),tf.hit(1)}function rf(o){Su+=o,rt.updatePad();for(const l of rt.poll())Hn[l]?.();Xt.rotate(rt.mouseDX*.0026,rt.mouseDY*.0021);const e=rt.pad.look;(e.x||e.y)&&Xt.rotate(e.x*Math.abs(e.x)*o*3.4,e.y*Math.abs(e.y)*o*2),rt.mouseDX=rt.mouseDY=0,rt.wheel&&(Xt.zoom(rt.wheel*.1),rt.wheel=0);const t=(rt.held("ArrowRight")?1:0)-(rt.held("ArrowLeft")?1:0),n=(rt.held("ArrowUp")?1:0)-(rt.held("ArrowDown")?1:0);(t||n)&&Xt.rotate(t*o*2.2,n*o*1.2);let i=o*dt.timeScale*(dt.slow?.2:1);dt.paused&&(i=Wu?1/60:0,Wu=!1),Gu>0&&(Gu-=o,i*=.03);const s=rt.virtual;Ho.move.copy(rt.moveVector(Xt.heading)),Ho.sprint=s?!!s.sprint:rt.held("ShiftLeft")||rt.held("ShiftRight")||rt.padHeld(Zt.RT)||rt.pad.sprintLatch,Ho.walk=s?!!s.walk:rt.held("KeyC")||rt.padHeld(Zt.LT),Ho.jumpHeld=s?!!s.jump:rt.held("Space")||rt.padHeld(Zt.A);let r=null,a=9;for(const l of xt.dummies){const c=Math.hypot(l.x-he.pos.x,l.z-he.pos.z);c<a&&(a=c,r=l)}if(r?Xu.set(r.x,1.9,r.z):Xu.set(he.pos.x+Math.sin(Xt.heading)*12,1.7-Math.sin(Xt.pitch)*6,he.pos.z+Math.cos(Xt.heading)*12),Em.copy(Fl),Au.copy(ds),PT(i,ga.manual||he.state==="emote"||he.state==="viewer"&&!ET.has(he.viewer.clip.name)),he.update(i,Ho),xt.confine(he.pos),he.settle(i),he.root.updateMatrixWorld(!0),DT(),ef.update(i,Fl,ds,he.hitActive&&jr!==3),he.hitActive&&i>0){const l=he.move;for(const c of xt.dummies){if(c.lastHitId===he.hitId)continue;let h=!1;for(let d=0;d<2&&!h;d++)for(const f of[.1,.4,.7,1])if(kt.copy(Em).lerp(Au,f).lerp(Ni.copy(Fl).lerp(ds,f),d===0?1:.5),kt.y>.25&&kt.y<c.height+.2&&Math.hypot(kt.x-c.x,kt.z-c.z)<c.radius+.14){h=!0;break}if(!h)continue;Ni.copy(ds).sub(Au).setY(0),Ni.lengthSq()<1e-6&&Ni.set(c.x-he.pos.x,0,c.z-he.pos.z),Ni.normalize();const u=Math.atan2(kt.x-c.x,kt.z-c.z);kt.set(c.x+Math.sin(u)*.4,Math.min(Math.max(kt.y,.9),2.3),c.z+Math.cos(u)*.4),Cm(c,kt,Ni,l.power,l.shake)}}for(const l of he.events)if(l.type==="step")On.step(l.speed),l.speed>3.4&&Bi.dustPuff(l.pos,.5,.6);else if(l.type==="jump")_t.manga.word("jump",l.pos,.6),On.jump(),Bi.dustPuff(l.pos,1.2,1);else if(l.type==="land")l.power>.35&&_t.manga.word("land",l.pos,l.power),On.land(l.power),l.power>.35&&rt.rumble(l.power*.5,90),Bi.dustPuff(l.pos,1.5+l.power*3,1+l.power),Xt.shake(l.power*.3);else if(l.type==="swing")On.swing(l.power);else if(l.type==="slam"){kt.copy(ds).setY(xt.groundAt(ds.x,ds.z)),Bi.shockwave(kt,2.2+l.power*.7),Bi.dustPuff(kt,5,2.6),Xt.shake(.3+l.power*.15),Xt.kick(-10*l.power),On.slam(l.power),_t.manga.word("slam",kt,1.5),_t.manga.impact(1),rt.rumble(.5+l.power*.15,160);for(const c of xt.dummies)c.lastHitId===he.hitId||Math.hypot(c.x-kt.x,c.z-kt.z)>2.4||(Ni.set(c.x-kt.x,0,c.z-kt.z).normalize(),Cm(c,new E(c.x,1.2,c.z).addScaledVector(Ni,-.4),Ni,l.power*.7,.6))}he.events.length=0,xt.update(i,o,he.pos),Rc&&(Rc.update(o,xt.weather,1),It.speed>0&&Math.random()<o&&lr()),Bi.update(i),Xt.update(o,he.pos,he.vel,ps((he.speed-_n.runSpeed)/(_n.sprintSpeed-_n.runSpeed))),Bi.setViewport(Ln.domElement.height,Cn.fov),tf.update(o,he,dt.slow||dt.timeScale<.5,rt.locked||rt.pad.connected),_t.manga.update(o,Su,kt.copy(he.pos).setY(he.pos.y+1.2),ps((he.speed-_n.runSpeed)/(_n.sprintSpeed-_n.runSpeed))*.55+(he.state==="action"?.35:0)),_t.render(o,Su)}function Vg(){const o=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,dh?1:ms.pixelRatio);Ln.setPixelRatio(t),Ln.setSize(o,e,!1),Cn.aspect=o/e,Cn.updateProjectionMatrix(),_t.setSize(o,e,t)}addEventListener("resize",Vg);Vg();Fg(0);const _o={SHEATH:ga,player:he,world:xt,rig:Xt,input:rt,post:_t,trail:ef,particles:Bi,sfx:On,gui:bn,S:dt,MOVES:wc,THREE:Zw,scene:ji,camera:Cn,renderer:Ln,sword:wi,fan:Si,manual:dh,step(o=1,e=1/60){for(let t=0;t<o;t++)rf(e)}};window.lab=_o;let Rm=performance.now();Ln.setAnimationLoop(o=>{const e=Math.min(.05,(o-Rm)/1e3);Rm=o,_o.manual||rf(e)});const Pc=[[0,[-9,3.2,-9],[0,1.4,0]],[5,[8,4.5,-10],[0,1.2,2]],[10,[6,6,24],[0,2,8]],[15,[-10,9,48],[3,-2,70]],[20,[-24,6,96],[-6,-6,112]],[25,[10,30,150],[0,0,40]],[30,[-60,60,120],[0,4,0]]],UT=new jc(Pc.map(o=>new E(...o[1]))),FT=new jc(Pc.map(o=>new E(...o[2]))),Hg=Pc[Pc.length-1][0];function of(o){const e=Math.min(1,Math.max(0,o/Hg));xt.time=o,xt.update(0,0,he.pos),xt.grass.update(o,Cn.position,he.pos),xt.water.update(o),Cn.position.copy(UT.getPoint(e)),Cn.lookAt(FT.getPoint(e)),Cn.fov=40,Cn.updateProjectionMatrix(),Cn.updateMatrixWorld(),_t.manga.update(1,o,kt.copy(he.pos).setY(he.pos.y+1.2),0),_t.render(1/60,o)}window.renderAt=of;_o.renderAt=of;_o.preset={name:Cc,...ms};_o.world=xt;_t.setManga(!0);_t.render(1/60,0);_t.setManga(dt.manga);await Ln.compileAsync(ji,Cn);rf(1/60);if(bT){_o.manual=!0;let o=performance.now();const e=()=>{of((performance.now()-o)/1e3%Hg),requestAnimationFrame(e)};dh||e()}Pg.classList.add("done");document.title="Panda Fighter — Labo d’animation";window.__ready=!0;
