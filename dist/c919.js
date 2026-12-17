/* C919 Interactive Airframe Study — procedural Three.js viewer. Built from src/. */
(()=>{var os={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tf=0,Zh=1,nf=2;var Kh=1,Ll=2,yi=3,Ni=0,qt=1,ht=2,ki=0,Ui=1,Qt=2,Jh=3,jh=4,sf=5,ts=100,rf=101,of=102,af=103,lf=104,cf=200,hf=201,uf=202,df=203,ja=204,Qa=205,ff=206,pf=207,mf=208,gf=209,_f=210,yf=211,xf=212,vf=213,Mf=214,Dl=0,Nl=1,Ul=2,Es=3,Fl=4,Ol=5,Bl=6,kl=7,Hl=0,bf=1,Sf=2,Hi=0,Ef=1,Tf=2,wf=3,zl=4,Af=5,Rf=6,Cf=7;var Qh=300,Fs=301,Os=302,Vl=303,Gl=304,Yo=306,el=1e3,Ht=1001,tl=1002,yn=1003,Pf=1004;var qo=1005;var ni=1006,Wl=1007;var ls=1008;var ai=1009,eu=1010,tu=1011,Ur=1012,Xl=1013,cs=1014,li=1015,Fr=1016,Yl=1017,ql=1018,Or=1020,nu=35902,iu=35899,su=1021,ru=1022,Vn=1023,Sr=1026,Br=1027,$l=1028,Zl=1029,ou=1030,Kl=1031;var Jl=1033,$o=33776,Zo=33777,Ko=33778,Jo=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,_c=37820,yc=37821,xc=36492,vc=36494,Mc=36495,bc=36283,Sc=36284,Ec=36285,Tc=36286;var go=2300,nl=2301,Ja=2302,Fh=2400,Oh=2401,Bh=2402;var If=3200,Lf=3201;var wc=0,Df=1,zi="",Xt="srgb",Ts="srgb-linear",_o="linear",xt="srgb";var bs=7680;var kh=519,Nf=512,Uf=513,Ff=514,au=515,Of=516,Bf=517,kf=518,Hf=519,il=35044;var lu="300 es",ti=2e3,yo=2001;var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,uo=Math.PI/180,Er=180/Math.PI;function ui(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function cu(n,e){return(n%e+e)%e}function Zm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Km(n,e,t){return n!==e?(t-n)/(e-n):0}function fo(n,e,t){return(1-t)*n+t*e}function Jm(n,e,t,i){return fo(n,e,1-Math.exp(-t*i))}function jm(n,e=1){return e-Math.abs(cu(n,e*2)-e)}function Qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function e0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function t0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function n0(n,e){return n+Math.random()*(e-n)}function i0(n){return n*(.5-Math.random())}function s0(n){n!==void 0&&(_d=n);let e=_d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r0(n){return n*uo}function o0(n){return n*Er}function a0(n){return(n&n-1)===0&&n!==0}function l0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function c0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function h0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bs={DEG2RAD:uo,RAD2DEG:Er,generateUUID:ui,clamp:Je,euclideanModulo:cu,mapLinear:Zm,inverseLerp:Km,lerp:fo,damp:Jm,pingpong:jm,smoothstep:Qm,smootherstep:e0,randInt:t0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:o0,isPowerOfTwo:a0,ceilPowerOfTwo:l0,floorPowerOfTwo:c0,setQuaternionFromProperEuler:h0,normalize:_t,denormalize:ei},te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*_,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let A=Math.sqrt(b),w=Math.atan2(A,m*y);g=Math.sin(g*w)/A,a=Math.sin(a*w)/A}let x=a*y;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+_*x,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new T,yd=new Bn,je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],y=s[1],b=s[4],x=s[7],A=s[2],w=s[5],P=s[8];return r[0]=o*_+a*y+l*A,r[3]=o*g+a*b+l*w,r[6]=o*m+a*x+l*P,r[1]=c*_+h*y+u*A,r[4]=c*g+h*b+u*w,r[7]=c*m+h*x+u*P,r[2]=d*_+f*y+p*A,r[5]=d*g+f*b+p*w,r[8]=d*m+f*x+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ch.makeScale(e,t)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new je;function hu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){let n=xo("canvas");return n.style.display="block",n}var xd={};function Tr(n){n in xd||(xd[n]=!0,console.warn(n))}function Vf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){let n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:e,whitePoint:i,transfer:_o,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var ct=u0();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=xo("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,uh=new T,mn=class n extends di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ht,s=Ht,r=ni,o=ls,a=Vn,l=ai,c=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ui(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case Ht:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case Ht:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Qh;mn.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(f+1)/2,A=(m+1)/2,w=(h+d)/4,P=(u+_)/4,D=(p+g)/4;return b>x&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=P/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=D/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=P/r,s=D/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new mn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vo=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Sa.subVectors(this.max,Qr),or.subVectors(e.a,Qr),ar.subVectors(e.b,Qr),lr.subVectors(e.c,Qr),Zi.subVectors(ar,or),Ki.subVectors(lr,ar),ys.subVectors(or,lr);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-ys.z,ys.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,ys.z,0,-ys.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-ys.y,ys.x,0];return!dh(t,or,ar,lr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,or,ar,lr,Sa))?!1:(Ea.crossVectors(Zi,Ki),t=[Ea.x,Ea.y,Ea.z],dh(t,or,ar,lr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new T,new T,new T,new T,new T,new T,new T,new T],Jn=new T,ba=new pi,or=new T,ar=new T,lr=new T,Zi=new T,Ki=new T,ys=new T,Qr=new T,Sa=new T,Ea=new T,xs=new T;function dh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xs.fromArray(n,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var p0=new pi,eo=new T,fh=new T,mi=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(fh)),this.expandByPoint(eo.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ri=new T,ph=new T,Ta=new T,Ji=new T,mh=new T,wa=new T,gh=new T,Fi=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ph.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Ji.dot(this.direction),l=-Ji.dot(Ta),c=Ji.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(Ta,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){mh.subVectors(t,e),wa.subVectors(i,e),gh.crossVectors(mh,wa);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let l=a*this.direction.dot(wa.crossVectors(Ji,wa));if(l<0)return null;let c=a*this.direction.dot(mh.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(gh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,g)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ji.crossVectors(i,Tn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ji.crossVectors(i,Tn)),ji.normalize(),Aa.crossVectors(Tn,ji),s[0]=ji.x,s[4]=Aa.x,s[8]=Tn.x,s[1]=ji.y,s[5]=Aa.y,s[9]=Tn.y,s[2]=ji.z,s[6]=Aa.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],y=i[3],b=i[7],x=i[11],A=i[15],w=s[0],P=s[4],D=s[8],S=s[12],M=s[1],L=s[5],k=s[9],I=s[13],z=s[2],F=s[6],H=s[10],J=s[14],U=s[3],W=s[7],q=s[11],re=s[15];return r[0]=o*w+a*M+l*z+c*U,r[4]=o*P+a*L+l*F+c*W,r[8]=o*D+a*k+l*H+c*q,r[12]=o*S+a*I+l*J+c*re,r[1]=h*w+u*M+d*z+f*U,r[5]=h*P+u*L+d*F+f*W,r[9]=h*D+u*k+d*H+f*q,r[13]=h*S+u*I+d*J+f*re,r[2]=p*w+_*M+g*z+m*U,r[6]=p*P+_*L+g*F+m*W,r[10]=p*D+_*k+g*H+m*q,r[14]=p*S+_*I+g*J+m*re,r[3]=y*w+b*M+x*z+A*U,r[7]=y*P+b*L+x*F+A*W,r[11]=y*D+b*k+x*H+A*q,r[15]=y*S+b*I+x*J+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=u*g*c-_*d*c+_*l*f-a*g*f-u*l*m+a*d*m,b=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,x=h*_*c-p*u*c+p*a*f-o*_*f-h*a*m+o*u*m,A=p*u*l-h*_*l-p*a*d+o*_*d+h*a*g-o*u*g,w=t*y+i*b+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=y*P,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*m-i*d*m)*P,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*m+i*l*m)*P,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*P,e[4]=b*P,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*P,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*P,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*P,e[8]=x*P,e[9]=(p*u*r-h*_*r-p*i*f+t*_*f+h*i*m-t*u*m)*P,e[10]=(o*_*r-p*a*r+p*i*c-t*_*c-o*i*m+t*a*m)*P,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*P,e[12]=A*P,e[13]=(h*_*s-p*u*s+p*i*d-t*_*d-h*i*g+t*u*g)*P,e[14]=(p*a*s-o*_*s-p*i*l+t*_*l+o*i*g-t*a*g)*P,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,y=l*c,b=l*h,x=l*u,A=i.x,w=i.y,P=i.z;return s[0]=(1-(_+m))*A,s[1]=(f+x)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+b)*P,s[9]=(g-y)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ti)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===yo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ti)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===yo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new T,jn=new mt,m0=new T(0,0,0),g0=new T(1,1,1),ji=new T,Aa=new T,Tn=new T,bd=new mt,Sd=new Bn,kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_0=0,Ed=new T,hr=new Bn,Ci=new mt,Ra=new T,to=new T,y0=new T,x0=new Bn,Td=new T(1,0,0),wd=new T(0,1,0),Ad=new T(0,0,1),Rd={type:"added"},v0={type:"removed"},ur={type:"childadded",child:null},_h={type:"childremoved",child:null},ft=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new kn,i=new Bn,s=new T(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new je}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(to,Ra,this.up):Ci.lookAt(Ra,to,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ci),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ft.DEFAULT_UP=new T(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new T,Pi=new T,yh=new T,Ii=new T,dr=new T,fr=new T,Cd=new T,xh=new T,vh=new T,Mh=new T,bh=new yt,Sh=new yt,Eh=new yt,Li=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),Pi.subVectors(i,t),yh.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Pi),l=Qn.dot(yh),c=Pi.dot(Pi),h=Pi.dot(yh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return bh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,i),Eh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Pi.subVectors(e,t),Qn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Qn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),fr.subVectors(r,i),xh.subVectors(e,i);let l=dr.dot(xh),c=fr.dot(xh);if(l<=0&&c<=0)return t.copy(i);vh.subVectors(e,s);let h=dr.dot(vh),u=fr.dot(vh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(dr,o);Mh.subVectors(e,r);let f=dr.dot(Mh),p=fr.dot(Mh);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(fr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Cd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Cd,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(dr,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=cu(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=Gf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return ct.workingToColorSpace(an.copy(this),e),Math.round(Je(an.r*255,0,255))*65536+Math.round(Je(an.g*255,0,255))*256+Math.round(Je(an.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Xt){ct.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ca);let i=fo(Qi.h,Ca.h,t),s=fo(Qi.s,Ca.s,t),r=fo(Qi.l,Ca.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ve;Ve.NAMES=Gf;var M0=0,Hn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ui,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new T,Pa=new te,b0=0,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=il,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}};var Mo=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bo=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ne=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},S0=0,On=new mt,wh=new ft,pr=new T,wn=new pi,no=new pi,jt=new T,tt=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?bo:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(wn.min,no.min),wn.expandByPoint(jt),jt.addVectors(wn.max,no.max),wn.expandByPoint(jt)):(wn.expandByPoint(no.min),wn.expandByPoint(no.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),jt.add(pr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new T,l[D]=new T;let c=new T,h=new T,u=new T,d=new te,f=new te,p=new te,_=new T,g=new T;function m(D,S,M){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(L),a[D].add(_),a[S].add(_),a[M].add(_),l[D].add(g),l[S].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,S=y.length;D<S;++D){let M=y[D],L=M.start,k=M.count;for(let I=L,z=L+k;I<z;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new T,x=new T,A=new T,w=new T;function P(D){A.fromBufferAttribute(s,D),w.copy(A);let S=a[D];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(w,S);let L=x.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,L)}for(let D=0,S=y.length;D<S;++D){let M=y[D],L=M.start,k=M.count;for(let I=L,z=L+k;I<z;I+=3)P(e.getX(I+0)),P(e.getX(I+1)),P(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new mt,vs=new Fi,Ia=new mi,Id=new T,La=new T,Da=new T,Na=new T,Ah=new T,Ua=new T,Ld=new T,Fa=new T,He=class extends ft{constructor(e=new tt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ah.fromBufferAttribute(u,e),o?Ua.addScaledVector(Ah,h):Ua.addScaledVector(Ah.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Ia.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ia,Id)===null||vs.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,A=b;x<A;x+=3){let w=a.getX(x),P=a.getX(x+1),D=a.getX(x+2);s=Oa(this,m,e,i,c,h,u,w,P,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);s=Oa(this,o,e,i,c,h,u,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,A=b;x<A;x+=3){let w=x,P=x+1,D=x+2;s=Oa(this,m,e,i,c,h,u,w,P,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,b=g+1,x=g+2;s=Oa(this,o,e,i,c,h,u,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function E0(n,e,t,i,s,r,o,a){let l;if(e.side===qt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ni,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:n}}function Oa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,La),n.getVertexPosition(l,Da),n.getVertexPosition(c,Na);let h=E0(n,e,t,i,La,Da,Na,Ld);if(h){let u=new T;Li.getBarycoord(Ld,La,Da,Na,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new te)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new te)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};Li.getNormal(La,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}var Mt=class n extends tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function p(_,g,m,y,b,x,A,w,P,D,S){let M=x/P,L=A/D,k=x/2,I=A/2,z=w/2,F=P+1,H=D+1,J=0,U=0,W=new T;for(let q=0;q<H;q++){let re=q*L-I;for(let ue=0;ue<F;ue++){let xe=ue*M-k;W[_]=xe*y,W[g]=re*b,W[m]=z,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(ue/P),u.push(1-q/D),J+=1}}for(let q=0;q<D;q++)for(let re=0;re<P;re++){let ue=d+re+F*q,xe=d+re+F*(q+1),Me=d+(re+1)+F*(q+1),ze=d+(re+1)+F*q;l.push(ue,xe,ze),l.push(xe,Me,ze),U+=6}a.addGroup(f,U,S),f+=U,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let s in i)e[s]=i[s]}return e}function T0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Wf={clone:ks,merge:ln},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},So=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new T,Dd=new te,Nd=new te,nn=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,al=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new nn(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new nn(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new nn(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new nn(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new nn(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Eo=class extends mn{constructor(e=[],t=Fs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ki});r.uniforms.tEquirect.value=t;let o=new He(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=ni),new al(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},et=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var To=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new T,wo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ii=class extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_r,io=new T,yr=new T,xr=new T,vr=new te,so=new te,Xf=new mt,Ba=new T,ro=new T,ka=new T,Ud=new te,Rh=new te,Fd=new te,gi=class extends ft{constructor(e=new ii){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cl(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new wo(i,3,0,!1)),_r.setAttribute("uv",new wo(i,2,3,!1))}this.geometry=_r,this.material=e,this.center=new te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ha(Ba.set(-.5,-.5,0),xr,o,yr,s,r),Ha(ro.set(.5,-.5,0),xr,o,yr,s,r),Ha(ka.set(.5,.5,0),xr,o,yr,s,r),Ud.set(0,0),Rh.set(1,0),Fd.set(1,1);let a=e.ray.intersectTriangle(Ba,ro,ka,!1,io);if(a===null&&(Ha(ro.set(-.5,.5,0),xr,o,yr,s,r),Rh.set(0,1),a=e.ray.intersectTriangle(Ba,ka,ro,!1,io),a===null))return;let l=e.ray.origin.distanceTo(io);l<e.near||l>e.far||t.push({distance:l,point:io.clone(),uv:Li.getInterpolation(io,Ba,ro,ka,Ud,Rh,Fd,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ha(n,e,t,i,s,r){vr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(so.x=r*vr.x-s*vr.y,so.y=s*vr.x+r*vr.y):so.copy(vr),n.copy(e),n.x+=so.x,n.y+=so.y,n.applyMatrix4(Xf)}var hl=class extends mn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=class extends zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new mt,Od=new mt,za=[],Bd=new pi,C0=new mt,oo=new He,ao=new mi,si=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),Bd.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),ao.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Od.multiplyMatrices(i,Mr),oo.matrixWorld=Od,oo.raycast(e,za);for(let o=0,a=za.length;o<a;o++){let l=za[o];l.instanceId=r,l.object=this,t.push(l)}za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hl(new Float32Array(s*this.count),s,this.count,$l,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new T,P0=new T,I0=new je,Yt=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ch.subVectors(i,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I0.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new mi,L0=new te(.5,.5),Va=new T,Cr=class{constructor(e=new Yt,t=new Yt,i=new Yt,s=new Yt,r=new Yt,o=new Yt){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],b=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,m-p,A-y).normalize(),s[1].setComponents(c+o,f+h,m+p,A+y).normalize(),s[2].setComponents(c+a,f+u,m+_,A+b).normalize(),s[3].setComponents(c-a,f-u,m-_,A-b).normalize(),i)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,A-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,A-x).normalize(),t===ti)s[5].setComponents(c+l,f+d,m+g,A+x).normalize();else if(t===yo)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=L0.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ri=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new T,dl=new T,kd=new mt,lo=new Fi,Ga=new mi,Ph=new T,Hd=new T,As=class extends ft{constructor(e=new tt,t=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ul.fromBufferAttribute(t,s-1),dl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ul.distanceTo(dl);e.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;kd.copy(s).invert(),lo.copy(e.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),y=h.getX(_+1),b=Wa(this,e,lo,l,m,y,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Wa(this,e,lo,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){let m=Wa(this,e,lo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Wa(this,e,lo,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ul.fromBufferAttribute(a,s),dl.fromBufferAttribute(a,r),t.distanceSqToSegment(ul,dl,Ph,Hd)>i)return;Ph.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ph);if(!(c<e.near||c>e.far))return{distance:c,point:Hd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var zd=new T,Vd=new T,Oi=class extends As{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zd.fromBufferAttribute(t,s),Vd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zd.distanceTo(Vd);e.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends As{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ns=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new mt,Hh=new Fi,Xa=new mi,Ya=new T,Rs=class extends ft{constructor(e=new tt,t=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Gd.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);Ya.fromBufferAttribute(u,g),Wd(Ya,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Ya.fromBufferAttribute(u,p),Wd(Ya,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(n,e,t,i,s,r,o){let a=Hh.distanceSqToPoint(n);if(a<t){let l=new T;Hh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends mn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Co=class extends mn{constructor(e,t,i=cs,s,r,o,a=yn,l=yn,c,h=Sr,u=1){if(h!==Sr&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Io=class n extends tt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=i*2+r,_=s+1,g=new T,m=new T;for(let y=0;y<=p;y++){let b=0,x=0,A=0,w=0;if(y<=i){let S=y/i,M=S*Math.PI/2;x=-h-e*Math.cos(M),A=e*Math.sin(M),w=-e*Math.cos(M),b=S*u}else if(y<=i+r){let S=(y-i)/r;x=-h+S*t,A=e,w=0,b=u+S*d}else{let S=(y-i-r)/i,M=S*Math.PI/2;x=h+e*Math.sin(M),A=e*Math.cos(M),w=e*Math.sin(M),b=u+d+S*u}let P=Math.max(0,Math.min(1,b/f)),D=0;y===0?D=.5/s:y===p&&(D=-.5/s);for(let S=0;S<=s;S++){let M=S/s,L=M*Math.PI*2,k=Math.sin(L),I=Math.cos(L);m.x=-A*I,m.y=x,m.z=A*k,a.push(m.x,m.y,m.z),g.set(-A*I,w,A*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+D,P)}if(y>0){let S=(y-1)*_;for(let M=0;M<s;M++){let L=S+M,k=S+M+1,I=y*_+M,z=y*_+M+1;o.push(L,k,I),o.push(k,z,I)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},An=class n extends tt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new T,h=new te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function y(){let x=new T,A=new T,w=0,P=(t-e)/i;for(let D=0;D<=r;D++){let S=[],M=D/r,L=M*(t-e)+e;for(let k=0;k<=s;k++){let I=k/s,z=I*l+a,F=Math.sin(z),H=Math.cos(z);A.x=L*F,A.y=-M*i+g,A.z=L*H,u.push(A.x,A.y,A.z),x.set(F,P,H).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-M),S.push(p++)}_.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let M=_[S][D],L=_[S+1][D],k=_[S+1][D+1],I=_[S][D+1];(e>0||S!==0)&&(h.push(M,L,I),w+=3),(t>0||S!==r-1)&&(h.push(L,k,I),w+=3)}c.addGroup(m,w,0),m+=w}function b(x){let A=p,w=new te,P=new T,D=0,S=x===!0?e:t,M=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let L=p;for(let k=0;k<=s;k++){let z=k/s*l+a,F=Math.cos(z),H=Math.sin(z);P.x=S*H,P.y=g*M,P.z=S*F,u.push(P.x,P.y,P.z),d.push(0,M,0),w.x=F*.5+.5,w.y=H*.5*M+.5,f.push(w.x,w.y),p++}for(let k=0;k<s;k++){let I=A+k,z=L+k;x===!0?h.push(z,z+1,I):h.push(z+1,z,I),D+=3}c.addGroup(m,D,x===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ps=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new te:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new T,s=[],r=[],o=[],a=new T,l=new mt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pr=class extends Rn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new te){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Pr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var qa=new T,Ih=new du,Lh=new du,Dh=new du,pl=class extends Rn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new T){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qa.subVectors(s[0],s[1]).add(s[0]),c=qa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ih.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Lh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),Dh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Dh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ih.calc(l),Lh.calc(l),Dh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function D0(n,e){let t=1-n;return t*t*e}function N0(n,e){return 2*(1-n)*n*e}function U0(n,e){return n*n*e}function po(n,e,t,i){return D0(n,e)+N0(n,t)+U0(n,i)}function F0(n,e){let t=1-n;return t*t*t*e}function O0(n,e){let t=1-n;return 3*t*t*n*e}function B0(n,e){return 3*(1-n)*n*n*e}function k0(n,e){return n*n*n*e}function mo(n,e,t,i,s){return F0(n,e)+O0(n,t)+B0(n,i)+k0(n,s)}var Lo=class extends Rn{constructor(e=new te,t=new te,i=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Rn{constructor(e=new T,t=new T,i=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new T){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y),mo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends Rn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Rn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Rn{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Rn{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Xd(a,l.x,c.x,h.x,u.x),Xd(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this}},zh=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:pl,CubicBezierCurve:Lo,CubicBezierCurve3:ml,EllipseCurve:Pr,LineCurve:Do,LineCurve3:gl,QuadraticBezierCurve:No,QuadraticBezierCurve3:_l,SplineCurve:Uo}),yl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new zh[s.type]().fromJSON(s))}return this}},Is=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Do(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new No(this.currentPoint.clone(),new te(e,t),new te(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Lo(this.currentPoint.clone(),new te(e,t),new te(i,s),new te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Pr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_i=class extends Is{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Is().fromJSON(s))}return this}};function H0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Yf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=X0(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Fo(r,o,t,a,l,c,0),o}function Yf(n,e,t,i,s){let r;if(s===ng(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Yd(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Yd(o/i|0,n[o],n[o+1],r);return r&&Ir(r,r.next)&&(Bo(r),r=r.next),r}function Ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ir(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&K0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?V0(n,i,s,r):z0(n)){e.push(l.i,n.i,c.i),Bo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=G0(Ls(n),e),Fo(n,e,t,i,s,r,2)):o===2&&W0(n,e,t,i,s,r):Fo(Ls(n),e,t,i,s,r,1);break}}}function z0(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ho(s,a,r,l,o,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V0(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),m=Vh(f,p,e,t,i),y=Vh(_,g,e,t,i),b=n.prevZ,x=n.nextZ;for(;b&&b.z>=m&&x&&x.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&ho(a,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ho(a,h,l,u,c,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&ho(a,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ho(a,h,l,u,c,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function G0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ir(i,s)&&$f(i,t,t.next,s)&&Oo(i,s)&&Oo(s,i)&&(e.push(i.i,t.i,s.i),Bo(t),Bo(t.next),t=n=s),t=t.next}while(t!==n);return Ls(t)}function W0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Q0(o,a)){let l=Zf(o,a);o=Ls(o,o.next),l=Ls(l,l.next),Fo(o,e,t,i,s,r,0),Fo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function X0(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Yf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(j0(c))}s.sort(Y0);for(let r=0;r<s.length;r++)t=q0(s[r],t);return t}function Y0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function q0(n,e){let t=$0(n,e);if(!t)return e;let i=Zf(t,n);return Ls(i,i.next),Ls(t,t.next)}function $0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Ir(n,t))return t;do{if(Ir(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&qf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Oo(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Z0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Z0(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function K0(n,e,t,i){let s=n;do s.z===0&&(s.z=Vh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,J0(s)}function J0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Vh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function j0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ho(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&qf(n,e,t,i,s,r,o,a)}function Q0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!eg(n,e)&&(Oo(n,e)&&Oo(e,n)&&tg(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Ir(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ir(n,e){return n.x===e.x&&n.y===e.y}function $f(n,e,t,i){let s=Za(Ft(n,e,t)),r=Za(Ft(n,e,i)),o=Za(Ft(t,i,n)),a=Za(Ft(t,i,e));return!!(s!==r&&o!==a||s===0&&$a(n,t,e)||r===0&&$a(n,i,e)||o===0&&$a(t,n,i)||a===0&&$a(t,e,i))}function $a(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Za(n){return n>0?1:n<0?-1:0}function eg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oo(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function tg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zf(n,e){let t=Gh(n.i,n.x,n.y),i=Gh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Yd(n,e,t,i){let s=Gh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wh=class{static triangulate(e,t,i=2){return H0(e,t,i)}},Ss=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];qd(e),$d(i,e);let o=e.length;t.forEach(qd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,$d(i,t[l]);let a=Wh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $d(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Bi=class n extends tt{constructor(e=new _i([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ig,b,x=!1,A,w,P,D;m&&(b=m.getSpacedPoints(h),x=!0,d=!1,A=m.computeFrenetFrames(h,!1),w=new T,P=new T,D=new T),d||(g=0,f=0,p=0,_=0);let S=a.extractPoints(c),M=S.shape,L=S.holes;if(!Ss.isClockWise(M)){M=M.reverse();for(let le=0,ne=L.length;le<ne;le++){let B=L[le];Ss.isClockWise(B)&&(L[le]=B.reverse())}}function I(le){let B=10000000000000001e-36,Y=le[0];for(let j=1;j<=le.length;j++){let se=j%le.length,ge=le[se],$e=ge.x-Y.x,Ge=ge.y-Y.y,C=$e*$e+Ge*Ge,v=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(Y.x),Math.abs(Y.y)),X=B*v*v;if(C<=X){le.splice(se,1),j--;continue}Y=ge}}I(M),L.forEach(I);let z=L.length,F=M;for(let le=0;le<z;le++){let ne=L[le];M=M.concat(ne)}function H(le,ne,B){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ne,B)}let J=M.length;function U(le,ne,B){let Y,j,se,ge=le.x-ne.x,$e=le.y-ne.y,Ge=B.x-le.x,C=B.y-le.y,v=ge*ge+$e*$e,X=ge*C-$e*Ge;if(Math.abs(X)>Number.EPSILON){let $=Math.sqrt(v),oe=Math.sqrt(Ge*Ge+C*C),Q=ne.x-$e/$,Ce=ne.y+ge/$,_e=B.x-C/oe,Ie=B.y+Ge/oe,Le=((_e-Q)*C-(Ie-Ce)*Ge)/(ge*C-$e*Ge);Y=Q+ge*Le-le.x,j=Ce+$e*Le-le.y;let de=Y*Y+j*j;if(de<=2)return new te(Y,j);se=Math.sqrt(de/2)}else{let $=!1;ge>Number.EPSILON?Ge>Number.EPSILON&&($=!0):ge<-Number.EPSILON?Ge<-Number.EPSILON&&($=!0):Math.sign($e)===Math.sign(C)&&($=!0),$?(Y=-$e,j=ge,se=Math.sqrt(v)):(Y=ge,j=$e,se=Math.sqrt(v/2))}return new te(Y/se,j/se)}let W=[];for(let le=0,ne=F.length,B=ne-1,Y=le+1;le<ne;le++,B++,Y++)B===ne&&(B=0),Y===ne&&(Y=0),W[le]=U(F[le],F[B],F[Y]);let q=[],re,ue=W.concat();for(let le=0,ne=z;le<ne;le++){let B=L[le];re=[];for(let Y=0,j=B.length,se=j-1,ge=Y+1;Y<j;Y++,se++,ge++)se===j&&(se=0),ge===j&&(ge=0),re[Y]=U(B[Y],B[se],B[ge]);q.push(re),ue=ue.concat(re)}let xe;if(g===0)xe=Ss.triangulateShape(F,L);else{let le=[],ne=[];for(let B=0;B<g;B++){let Y=B/g,j=f*Math.cos(Y*Math.PI/2),se=p*Math.sin(Y*Math.PI/2)+_;for(let ge=0,$e=F.length;ge<$e;ge++){let Ge=H(F[ge],W[ge],se);Re(Ge.x,Ge.y,-j),Y===0&&le.push(Ge)}for(let ge=0,$e=z;ge<$e;ge++){let Ge=L[ge];re=q[ge];let C=[];for(let v=0,X=Ge.length;v<X;v++){let $=H(Ge[v],re[v],se);Re($.x,$.y,-j),Y===0&&C.push($)}Y===0&&ne.push(C)}}xe=Ss.triangulateShape(le,ne)}let Me=xe.length,ze=p+_;for(let le=0;le<J;le++){let ne=d?H(M[le],ue[le],ze):M[le];x?(P.copy(A.normals[0]).multiplyScalar(ne.x),w.copy(A.binormals[0]).multiplyScalar(ne.y),D.copy(b[0]).add(P).add(w),Re(D.x,D.y,D.z)):Re(ne.x,ne.y,0)}for(let le=1;le<=h;le++)for(let ne=0;ne<J;ne++){let B=d?H(M[ne],ue[ne],ze):M[ne];x?(P.copy(A.normals[le]).multiplyScalar(B.x),w.copy(A.binormals[le]).multiplyScalar(B.y),D.copy(b[le]).add(P).add(w),Re(D.x,D.y,D.z)):Re(B.x,B.y,u/h*le)}for(let le=g-1;le>=0;le--){let ne=le/g,B=f*Math.cos(ne*Math.PI/2),Y=p*Math.sin(ne*Math.PI/2)+_;for(let j=0,se=F.length;j<se;j++){let ge=H(F[j],W[j],Y);Re(ge.x,ge.y,u+B)}for(let j=0,se=L.length;j<se;j++){let ge=L[j];re=q[j];for(let $e=0,Ge=ge.length;$e<Ge;$e++){let C=H(ge[$e],re[$e],Y);x?Re(C.x,C.y+b[h-1].y,b[h-1].x+B):Re(C.x,C.y,u+B)}}}ee(),ie();function ee(){let le=s.length/3;if(d){let ne=0,B=J*ne;for(let Y=0;Y<Me;Y++){let j=xe[Y];Te(j[2]+B,j[1]+B,j[0]+B)}ne=h+g*2,B=J*ne;for(let Y=0;Y<Me;Y++){let j=xe[Y];Te(j[0]+B,j[1]+B,j[2]+B)}}else{for(let ne=0;ne<Me;ne++){let B=xe[ne];Te(B[2],B[1],B[0])}for(let ne=0;ne<Me;ne++){let B=xe[ne];Te(B[0]+J*h,B[1]+J*h,B[2]+J*h)}}i.addGroup(le,s.length/3-le,0)}function ie(){let le=s.length/3,ne=0;he(F,ne),ne+=F.length;for(let B=0,Y=L.length;B<Y;B++){let j=L[B];he(j,ne),ne+=j.length}i.addGroup(le,s.length/3-le,1)}function he(le,ne){let B=le.length;for(;--B>=0;){let Y=B,j=B-1;j<0&&(j=le.length-1);for(let se=0,ge=h+g*2;se<ge;se++){let $e=J*se,Ge=J*(se+1),C=ne+Y+$e,v=ne+j+$e,X=ne+j+Ge,$=ne+Y+Ge;Ke(C,v,X,$)}}}function Re(le,ne,B){l.push(le),l.push(ne),l.push(B)}function Te(le,ne,B){ut(le),ut(ne),ut(B);let Y=s.length/3,j=y.generateTopUV(i,s,Y-3,Y-2,Y-1);N(j[0]),N(j[1]),N(j[2])}function Ke(le,ne,B,Y){ut(le),ut(ne),ut(Y),ut(ne),ut(B),ut(Y);let j=s.length/3,se=y.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);N(se[0]),N(se[1]),N(se[3]),N(se[1]),N(se[2]),N(se[3])}function ut(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function N(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return sg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zh[s.type]().fromJSON(s)),new n(i,e.options)}},ig={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new te(r,o),new te(a,l),new te(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new te(o,1-l),new te(c,1-u),new te(d,1-p),new te(_,1-m)]:[new te(a,1-l),new te(h,1-u),new te(f,1-p),new te(g,1-m)]}};function sg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var is=class n extends tt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new T,d=new te,f=new T,p=new T,_=new T,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let b=i+y*h*s,x=Math.sin(b),A=Math.cos(b);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*A,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);let P=l[3*w+0]*x,D=l[3*w+1],S=l[3*w+0]*A;c.push(P,D,S)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let x=b+y*e.length,A=x,w=x+e.length,P=x+e.length+1,D=x+1;r.push(A,w,D),r.push(P,D,w)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var oi=class n extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let b=0;b<c;b++){let x=b*u-r;p.push(x,-y,0),_.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let b=y+c*m,x=y+c*(m+1),A=y+1+c*(m+1),w=y+1+c*m;f.push(b,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lr=class n extends tt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new T,p=new te;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let y=m+g,b=y,x=y+i+1,A=y+i+2,w=y+1;a.push(b,x,w),a.push(x,A,w)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zn=class n extends tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new T,d=new T,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let y=[],b=m/i,x=0;m===0&&o===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-b),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let b=h[m][y+1],x=h[m][y],A=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&f.push(b,x,w),(m!==i-1||l<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bt=class n extends tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let _=p/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ko=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new T,r=new T;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,_=d+f;p<_;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),y=a.getX(p+(g+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,y),Zd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Zd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Zd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Fe=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends Fe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ho=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xl=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ds=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Ds{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,a=2*t-i;break;case Bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=e,l=2*i-t;break;case Bh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+y*o[c+A]+b*o[l+A]+x*o[u+A];return r}},bl=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sl=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=nl;var ss=class extends Pn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=go;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};El.prototype.ValueTypeName="color";var Tl=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Tl.prototype.ValueTypeName="number";var wl=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},zo=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Pn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=go;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kf=new Rl,Cl=class{constructor(e){this.manager=e!==void 0?e:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vo=class extends Dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nh=new mt,Kd=new T,Jd=new T,Pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var jd=new mt,co=new T,Uh=new T,Xh=class extends Pl{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),co.setFromMatrixPosition(e.matrixWorld),i.position.copy(co),Uh.copy(i.position),Uh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Uh),i.updateMatrixWorld(),s.makeTranslation(-co.x,-co.y,-co.z),jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd,i.coordinateSystem,i.reversedDepth)}},Ns=class extends Dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Go=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Pl{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Il=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fu="\\[\\]\\.:\\/",og=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",ag="[^"+fu.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",pu),cg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),dg=new RegExp("^"+lg+cg+hg+ug+"$"),fg=["material","materials","bones","map"],qh=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){let t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=qh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var Qd=new mt,Wo=class{constructor(e,t,i=0,s=1/0){this.ray=new Fi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,i=[]){return $h(e,this,i,t),i.sort(ef),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$h(e[s],this,i,t);return i.sort(ef),i}};function ef(n,e){return n.distance-e.distance}function $h(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$h(r[o],e,t,!0)}}var Nr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xo=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function mu(n,e,t,i){let s=pg(i);switch(t){case su:return n*e;case $l:return n*e/s.components*s.byteLength;case Zl:return n*e/s.components*s.byteLength;case ou:return n*e*2/s.components*s.byteLength;case Kl:return n*e*2/s.components*s.byteLength;case ru:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case Jl:return n*e*4/s.components*s.byteLength;case $o:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(n){switch(n){case ai:case eu:return{byteLength:1,components:1};case Ur:case tu:case Fr:return{byteLength:2,components:1};case Yl:case ql:return{byteLength:2,components:4};case cs:case Xl:case li:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s_=`#ifdef USE_GRADIENTMAP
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
}`,r_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l_=`uniform bool receiveShadow;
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
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p_=`PhysicalMaterial material;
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
#endif`,m_=`struct PhysicalMaterial {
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
}`,g_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w_=`#if defined( USE_POINTS_UV )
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
#endif`,A_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`#ifdef USE_MORPHTARGETS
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
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,By=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Vy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:_g,alphahash_pars_fragment:yg,alphamap_fragment:xg,alphamap_pars_fragment:vg,alphatest_fragment:Mg,alphatest_pars_fragment:bg,aomap_fragment:Sg,aomap_pars_fragment:Eg,batching_pars_vertex:Tg,batching_vertex:wg,begin_vertex:Ag,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Pg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:kg,common:Hg,cube_uv_reflection_fragment:zg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:Yg,colorspace_fragment:qg,colorspace_pars_fragment:$g,envmap_fragment:Zg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Jg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:c_,envmap_vertex:Qg,fog_vertex:e_,fog_pars_vertex:t_,fog_fragment:n_,fog_pars_fragment:i_,gradientmap_pars_fragment:s_,lightmap_pars_fragment:r_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:a_,lights_pars_begin:l_,lights_toon_fragment:h_,lights_toon_pars_fragment:u_,lights_phong_fragment:d_,lights_phong_pars_fragment:f_,lights_physical_fragment:p_,lights_physical_pars_fragment:m_,lights_fragment_begin:g_,lights_fragment_maps:__,lights_fragment_end:y_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:v_,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:b_,map_fragment:S_,map_pars_fragment:E_,map_particle_fragment:T_,map_particle_pars_fragment:w_,metalnessmap_fragment:A_,metalnessmap_pars_fragment:R_,morphinstance_vertex:C_,morphcolor_vertex:P_,morphnormal_vertex:I_,morphtarget_pars_vertex:L_,morphtarget_vertex:D_,normal_fragment_begin:N_,normal_fragment_maps:U_,normal_pars_fragment:F_,normal_pars_vertex:O_,normal_vertex:B_,normalmap_pars_fragment:k_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:z_,clearcoat_pars_fragment:V_,iridescence_pars_fragment:G_,opaque_fragment:W_,packing:X_,premultiplied_alpha_fragment:Y_,project_vertex:q_,dithering_fragment:$_,dithering_pars_fragment:Z_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:Q_,shadowmap_vertex:ey,shadowmask_pars_fragment:ty,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:oy,specularmap_pars_fragment:ay,tonemapping_fragment:ly,tonemapping_pars_fragment:cy,transmission_fragment:hy,transmission_pars_fragment:uy,uv_pars_fragment:dy,uv_pars_vertex:fy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:_y,backgroundCube_vert:yy,backgroundCube_frag:xy,cube_vert:vy,cube_frag:My,depth_vert:by,depth_frag:Sy,distanceRGBA_vert:Ey,distanceRGBA_frag:Ty,equirect_vert:wy,equirect_frag:Ay,linedashed_vert:Ry,linedashed_frag:Cy,meshbasic_vert:Py,meshbasic_frag:Iy,meshlambert_vert:Ly,meshlambert_frag:Dy,meshmatcap_vert:Ny,meshmatcap_frag:Uy,meshnormal_vert:Fy,meshnormal_frag:Oy,meshphong_vert:By,meshphong_frag:ky,meshphysical_vert:Hy,meshphysical_frag:zy,meshtoon_vert:Vy,meshtoon_frag:Gy,points_vert:Wy,points_frag:Xy,shadow_vert:Yy,shadow_frag:qy,sprite_vert:$y,sprite_frag:Zy},ve={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xi={basic:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:ln([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:ln([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:ln([ve.points,ve.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:ln([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:ln([ve.common,ve.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:ln([ve.sprite,ve.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:ln([ve.common,ve.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:ln([ve.lights,ve.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};xi.physical={uniforms:ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ac={r:0,b:0,g:0},Hs=new kn,Ky=new mt;function Jy(n,e,t,i,s,r,o){let a=new Ve(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function _(b){let x=!1,A=p(b);A===null?m(a,l):A&&A.isColor&&(m(A,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){let A=p(x);A&&(A.isCubeTexture||A.mapping===Yo)?(h===void 0&&(h=new He(new Mt(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ks(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(x.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(Hs)),h.material.toneMapped=ct.getTransfer(A.colorSpace)!==xt,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new He(new oi(2,2),new xn({name:"BackgroundMaterial",uniforms:ks(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(A.colorSpace)!==xt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,x){b.getRGB(Ac,uu(n)),i.buffers.color.setClear(Ac.r,Ac.g,Ac.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:_,addToRenderList:g,dispose:y}}function jy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,L,k,I,z){let F=!1,H=u(I,k,L);r!==H&&(r=H,c(r.object)),F=f(M,I,k,z),F&&p(M,I,k,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(M,L,k,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,L,k){let I=k.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let F=z[L.id];F===void 0&&(F={},z[L.id]=F);let H=F[I];return H===void 0&&(H=d(l()),F[I]=H),H}function d(M){let L=[],k=[],I=[];for(let z=0;z<t;z++)L[z]=0,k[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:I,object:M,attributes:{},index:null}}function f(M,L,k,I){let z=r.attributes,F=L.attributes,H=0,J=k.getAttributes();for(let U in J)if(J[U].location>=0){let q=z[U],re=F[U];if(re===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(M,L,k,I){let z={},F=L.attributes,H=0,J=k.getAttributes();for(let U in J)if(J[U].location>=0){let q=F[U];q===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),z[U]=re,H++}r.attributes=z,r.attributesNum=H,r.index=I}function _(){let M=r.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let k=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;k[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),z[M]!==L&&(n.vertexAttribDivisor(M,L),z[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let k=0,I=L.length;k<I;k++)L[k]!==M[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function b(M,L,k,I,z,F,H){H===!0?n.vertexAttribIPointer(M,L,k,z,F):n.vertexAttribPointer(M,L,k,I,z,F)}function x(M,L,k,I){_();let z=I.attributes,F=k.getAttributes(),H=L.defaultAttributeValues;for(let J in F){let U=F[J];if(U.location>=0){let W=z[J];if(W===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let q=W.normalized,re=W.itemSize,ue=e.get(W);if(ue===void 0)continue;let xe=ue.buffer,Me=ue.type,ze=ue.bytesPerElement,ee=Me===n.INT||Me===n.UNSIGNED_INT||W.gpuType===Xl;if(W.isInterleavedBufferAttribute){let ie=W.data,he=ie.stride,Re=W.offset;if(ie.isInstancedInterleavedBuffer){for(let Te=0;Te<U.locationSize;Te++)m(U.location+Te,ie.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Te=0;Te<U.locationSize;Te++)g(U.location+Te);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Te=0;Te<U.locationSize;Te++)b(U.location+Te,re/U.locationSize,Me,q,he*ze,(Re+re/U.locationSize*Te)*ze,ee)}else{if(W.isInstancedBufferAttribute){for(let ie=0;ie<U.locationSize;ie++)m(U.location+ie,W.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<U.locationSize;ie++)g(U.location+ie);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ie=0;ie<U.locationSize;ie++)b(U.location+ie,re/U.locationSize,Me,q,re*ze,re/U.locationSize*ie*ze,ee)}}else if(H!==void 0){let q=H[J];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(U.location,q);break;case 3:n.vertexAttrib3fv(U.location,q);break;case 4:n.vertexAttrib4fv(U.location,q);break;default:n.vertexAttrib1fv(U.location,q)}}}}y()}function A(){D();for(let M in i){let L=i[M];for(let k in L){let I=L[k];for(let z in I)h(I[z].object),delete I[z];delete L[k]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let k in L){let I=L[k];for(let z in I)h(I[z].object),delete I[z];delete L[k]}delete i[M.id]}function P(M){for(let L in i){let k=i[L];if(k[M.id]===void 0)continue;let I=k[M.id];for(let z in I)h(I[z].object),delete I[z];delete k[M.id]}}function D(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Qy(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ex(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Vn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===Fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ai&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==li&&!D)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function tx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Yt,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,b=y*4,x=m.clippingState||null;l.value=x,x=h(p,d,b,f);for(let A=0;A!==b;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,x=f;b!==_;++b,x+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function nx(n){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=Fs:a===Gl&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vl||a===Gl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ll(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Hr=4,Jf=[.125,.215,.35,.446,.526,.582],Gs=20,gu=new Go,jf=new Ve,_u=null,yu=0,xu=0,vu=!1,Vs=(1+Math.sqrt(5))/2,kr=1/Vs,Qf=[new T(-Vs,kr,0),new T(Vs,kr,0),new T(-kr,0,Vs),new T(kr,0,Vs),new T(0,Vs,-kr),new T(0,Vs,kr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],ix=new T,Vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ix}=r;_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_u,yu,xu),this._renderer.xr.enabled=vu,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Fr,format:Vn,colorSpace:Ts,depthBuffer:!1},s=ep(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,i,s,r){let l=new nn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jf),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Ct({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new He(new Mt,_),m=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,m=!0):(_.color.copy(jf),m=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let A=this._cubeSize;Rc(s,x*A,b>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Rc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,gu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qf[(s-r-1)%Qf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let m=[],y=0;for(let P=0;P<Gs;++P){let D=P/_,S=Math.exp(-D*D/2);m.push(S),P===0?y+=S:P<g&&(y+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let x=this._sizeLods[s],A=3*x*(s>b-Hr?s-b+Hr:0),w=4*(this._cubeSize-x);Rc(t,A,w,3*x,2*x),l.setRenderTarget(t),l.render(u,gu)}};function sx(n){let e=[],t=[],i=[],s=n,r=n-Hr+1+Jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Hr?l=Jf[o-n+Hr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*f),b=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let w=0;w<f;w++){let P=w%3*2/3-1,D=w>2?0:-1,S=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];y.set(S,_*p*w),b.set(d,g*p*w);let M=[w,w,w,w,w,w];x.set(M,m*p*w)}let A=new tt;A.setAttribute("position",new zt(y,_)),A.setAttribute("uv",new zt(b,g)),A.setAttribute("faceIndex",new zt(x,m)),e.push(A),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ep(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=Yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function rx(n,e,t){let i=new Float32Array(Gs),s=new T(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function tp(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function np(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Pu(){return`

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
	`}function ox(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vl||l===Gl,h=l===Fs||l===Os;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Vr(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Vr(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ax(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lx(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let b=0,x=y.length;b<x;b+=3){let A=y[b+0],w=y[b+1],P=y[b+2];d.push(A,w,w,P,P,A)}}else if(p!==void 0){let y=p.array;_=p.version;for(let b=0,x=y.length/3-1;b<x;b+=3){let A=b+0,w=b+1,P=b+2;d.push(A,w,w,P,P,A)}}else return;let g=new(hu(d)?bo:Mo)(d,1);g.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),t.update(f,i,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function u(d,f,p,_){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*_[y];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let x=a.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*A*4*u),P=new vo(w,x,A,u);P.type=li,P.needsUpdate=!0;let D=b*4;for(let M=0;M<u;M++){let L=g[M],k=m[M],I=y[M],z=x*A*4*M;for(let F=0;F<L.count;F++){let H=F*D;f===!0&&(s.fromBufferAttribute(L,F),w[z+H+0]=s.x,w[z+H+1]=s.y,w[z+H+2]=s.z,w[z+H+3]=0),p===!0&&(s.fromBufferAttribute(k,F),w[z+H+4]=s.x,w[z+H+5]=s.y,w[z+H+6]=s.z,w[z+H+7]=0),_===!0&&(s.fromBufferAttribute(I,F),w[z+H+8]=s.x,w[z+H+9]=s.y,w[z+H+10]=s.z,w[z+H+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new te(x,A)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Mp=new mn,ip=new Co(1,1),bp=new vo,Sp=new ol,Ep=new Eo,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function Gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ic(n,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),Zt(t,i)}}function yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),Zt(t,i)}}function xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),Zt(t,i)}}function vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ip.compareFunction=au,r=ip):r=Mp,t.setTexture2D(e||r,s)}function Cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sp,s)}function Px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ep,s)}function Ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bp,s)}function Lx(n){switch(n){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return _x;case 35675:return yx;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return Tx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Dx(n,e){n.uniform1fv(this.addr,e)}function Nx(n,e){let t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ux(n,e){let t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function Fx(n,e){let t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ox(n,e){let t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bx(n,e){let t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kx(n,e){let t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hx(n,e){n.uniform1iv(this.addr,e)}function zx(n,e){n.uniform2iv(this.addr,e)}function Vx(n,e){n.uniform3iv(this.addr,e)}function Gx(n,e){n.uniform4iv(this.addr,e)}function Wx(n,e){n.uniform1uiv(this.addr,e)}function Xx(n,e){n.uniform2uiv(this.addr,e)}function Yx(n,e){n.uniform3uiv(this.addr,e)}function qx(n,e){n.uniform4uiv(this.addr,e)}function $x(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Mp,r[o])}function Zx(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sp,r[o])}function Kx(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ep,r[o])}function Jx(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bp,r[o])}function jx(n){switch(n){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return kx;case 5124:case 35670:return Hx;case 35667:case 35671:return zx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return Xx;case 36295:return Yx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}},Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function cp(n,e){n.seq.push(e),n.map[e.id]=e}function Qx(n,e,t){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),o=Mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(t,c===void 0?new bu(a,n,e):new Su(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Eu(a),cp(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ev=37297,tv=0;function nv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var up=new je;function iv(n){ct._getMatrix(up,ct.workingColorSpace,n);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case _o:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nv(n.getShaderSource(e),a)}else return r}function sv(n,e){let t=iv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rv(n,e){let t;switch(e){case Ef:t="Linear";break;case Tf:t="Reinhard";break;case wf:t="Cineon";break;case zl:t="ACESFilmic";break;case Rf:t="AgX";break;case Cf:t="Neutral";break;case Af:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new T;function ov(){ct.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function lv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function jo(n){return n!==""}function fp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(hv,dv)}var uv=new Map;function dv(n,e){let t=nt[e];if(t===void 0){let i=uv.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(fv,pv)}function pv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function gv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case Yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _v(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Os&&(e="ENVMAP_MODE_REFRACTION"),e}function yv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hl:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case Sf:e="ENVMAP_BLENDING_ADD";break}return e}function xv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mv(t),c=gv(t),h=_v(t),u=yv(t),d=xv(t),f=av(t),p=lv(r),_=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(g=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=Tu(o),o=fp(o,t),o=pp(o,t),a=Tu(a),a=fp(a,t),a=pp(a,t),o=mp(o),a=mp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+g+o,x=y+m+a,A=hp(s,s.VERTEX_SHADER,b),w=hp(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(w)||"",F=k.trim(),H=I.trim(),J=z.trim(),U=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,w);else{let q=dp(s,A,"vertex"),re=dp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+q+`
`+re)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||J==="")&&(W=!1);W&&(L.diagnostics={runnable:U,programLog:F,vertexShader:{log:H,prefix:g},fragmentShader:{log:J,prefix:m}})}s.deleteShader(A),s.deleteShader(w),D=new zr(s,_),S=cv(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,ev)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var Mv=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Au(e),t.set(e,i)),i}},Au=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function bv(n,e,t,i,s,r,o){let a=new Ar,l=new wu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,k,I){let z=k.fog,F=I.geometry,H=S.isMeshStandardMaterial?k.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),U=J&&J.mapping===Yo?J.image.height:null,W=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=q!==void 0?q.length:0,ue=0;F.morphAttributes.position!==void 0&&(ue=1),F.morphAttributes.normal!==void 0&&(ue=2),F.morphAttributes.color!==void 0&&(ue=3);let xe,Me,ze,ee;if(W){let pt=xi[W];xe=pt.vertexShader,Me=pt.fragmentShader}else xe=S.vertexShader,Me=S.fragmentShader,l.update(S),ze=l.getVertexShaderID(S),ee=l.getFragmentShaderID(S);let ie=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Re=I.isInstancedMesh===!0,Te=I.isBatchedMesh===!0,Ke=!!S.map,ut=!!S.matcap,N=!!J,le=!!S.aoMap,ne=!!S.lightMap,B=!!S.bumpMap,Y=!!S.normalMap,j=!!S.displacementMap,se=!!S.emissiveMap,ge=!!S.metalnessMap,$e=!!S.roughnessMap,Ge=S.anisotropy>0,C=S.clearcoat>0,v=S.dispersion>0,X=S.iridescence>0,$=S.sheen>0,oe=S.transmission>0,Q=Ge&&!!S.anisotropyMap,Ce=C&&!!S.clearcoatMap,_e=C&&!!S.clearcoatNormalMap,Ie=C&&!!S.clearcoatRoughnessMap,Le=X&&!!S.iridescenceMap,de=X&&!!S.iridescenceThicknessMap,Ee=$&&!!S.sheenColorMap,Xe=$&&!!S.sheenRoughnessMap,Ue=!!S.specularMap,be=!!S.specularColorMap,Qe=!!S.specularIntensityMap,O=oe&&!!S.transmissionMap,me=oe&&!!S.thicknessMap,ye=!!S.gradientMap,Ae=!!S.alphaMap,fe=S.alphaTest>0,ae=!!S.alphaHash,De=!!S.extensions,Ze=Hi;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let Rt={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:xe,fragmentShader:Me,defines:S.defines,customVertexShaderID:ze,customFragmentShaderID:ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Te,batchingColor:Te&&I._colorsTexture!==null,instancing:Re,instancingColor:Re&&I.instanceColor!==null,instancingMorph:Re&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ts,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:ut,envMap:N,envMapMode:N&&J.mapping,envMapCubeUVHeight:U,aoMap:le,lightMap:ne,bumpMap:B,normalMap:Y,displacementMap:d&&j,emissiveMap:se,normalMapObjectSpace:Y&&S.normalMapType===Df,normalMapTangentSpace:Y&&S.normalMapType===wc,metalnessMap:ge,roughnessMap:$e,anisotropy:Ge,anisotropyMap:Q,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ie,dispersion:v,iridescence:X,iridescenceMap:Le,iridescenceThicknessMap:de,sheen:$,sheenColorMap:Ee,sheenRoughnessMap:Xe,specularMap:Ue,specularColorMap:be,specularIntensityMap:Qe,transmission:oe,transmissionMap:O,thicknessMap:me,gradientMap:ye,opaque:S.transparent===!1&&S.blending===Ui&&S.alphaToCoverage===!1,alphaMap:Ae,alphaTest:fe,alphaHash:ae,combine:S.combine,mapUv:Ke&&_(S.map.channel),aoMapUv:le&&_(S.aoMap.channel),lightMapUv:ne&&_(S.lightMap.channel),bumpMapUv:B&&_(S.bumpMap.channel),normalMapUv:Y&&_(S.normalMap.channel),displacementMapUv:j&&_(S.displacementMap.channel),emissiveMapUv:se&&_(S.emissiveMap.channel),metalnessMapUv:ge&&_(S.metalnessMap.channel),roughnessMapUv:$e&&_(S.roughnessMap.channel),anisotropyMapUv:Q&&_(S.anisotropyMap.channel),clearcoatMapUv:Ce&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:_e&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&_(S.sheenRoughnessMap.channel),specularMapUv:Ue&&_(S.specularMap.channel),specularColorMapUv:be&&_(S.specularColorMap.channel),specularIntensityMapUv:Qe&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:me&&_(S.thicknessMap.channel),alphaMapUv:Ae&&_(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Y||Ge),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ke||Ae),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ht,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=p[S.type],L;if(M){let k=xi[M];L=Wf.clone(k.uniforms)}else L=S.uniforms;return L}function A(S,M){let L;for(let k=0,I=h.length;k<I;k++){let z=h[k];if(z.cacheKey===M){L=z,++L.usedTimes;break}}return L===void 0&&(L=new vv(n,M,S,r),h.push(L)),L}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:D}}function Sv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _p(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,p,_,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Ev),i.length>1&&i.sort(d||_p),s.length>1&&s.sort(d||_p)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new yp,n.set(i,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ve};break;case"SpotLight":t={position:new T,direction:new T,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rv=0;function Cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Pv(n){let e=new wv,t=Av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);let s=new T,r=new mt,o=new mt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,y=0,b=0,x=0,A=0,w=0,P=0;c.sort(Cv);for(let S=0,M=c.length;S<M;S++){let L=c[S],k=L.color,I=L.intensity,z=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*I,u+=k.g*I,d+=k.b*I;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],I);P++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,U=t.get(L);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=L.shadow.matrix,y++}i.directional[f]=H,f++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(I),H.distance=z,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[_]=H;let J=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,J.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=J.matrix,L.castShadow){let U=t.get(L);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=F,x++}_++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(k).multiplyScalar(I),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=H,g++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let J=L.shadow,U=t.get(L);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,U.shadowCameraNear=J.camera.near,U.shadowCameraFar=J.camera.far,i.pointShadow[p]=U,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=L.shadow.matrix,b++}i.point[p]=H,p++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(I),H.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[m]=H,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==y||D.numPointShadows!==b||D.numSpotShadows!==x||D.numSpotMaps!==A||D.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=P,D.directionalLength=f,D.pointLength=p,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=y,D.numPointShadows=b,D.numSpotShadows=x,D.numSpotMaps=A,D.numLightProbes=P,i.version=Rv++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let b=c[m];if(b.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(b.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function xp(n){let e=new Pv(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Iv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new xp(n),e.set(s,[a])):r>=o.length?(a=new xp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`;function Nv(n,e,t){let i=new Cr,s=new te,r=new te,o=new yt,a=new xl({depthPacking:Lf}),l=new vl,c={},h=t.maxTextureSize,u={[Ni]:qt,[qt]:Ni,[ht]:ht},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new tt;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let m=this.type;this.render=function(w,P,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ki),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=m!==yi&&this.type===yi,z=m===yi&&this.type!==yi;for(let F=0,H=w.length;F<H;F++){let J=w[F],U=J.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||I===!0||z===!0){let re=this.type!==yi?{minFilter:yn,magFilter:yn}:{};U.map!==null&&U.map.dispose(),U.map=new fi(s.x,s.y,re),U.map.texture.name=J.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let q=U.getViewportCount();for(let re=0;re<q;re++){let ue=U.getViewport(re);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),k.viewport(o),U.updateMatrices(J,re),i=U.getFrustum(),x(P,D,U.camera,J,this.type)}U.isPointLightShadow!==!0&&this.type===yi&&y(U,D),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,L)};function y(w,P){let D=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(P,null,D,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(P,null,D,f,_,null)}function b(w,P,D,S){let M=null,L=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=M.uuid,I=P.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let F=z[I];F===void 0&&(F=M.clone(),z[I]=F,P.addEventListener("dispose",A)),M=F}if(M.visible=P.visible,M.wireframe=P.wireframe,S===yi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=n.properties.get(M);k.light=D}return M}function x(w,P,D,S,M){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===yi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let I=e.update(w),z=w.material;if(Array.isArray(z)){let F=I.groups;for(let H=0,J=F.length;H<J;H++){let U=F[H],W=z[U.materialIndex];if(W&&W.visible){let q=b(w,W,S,M);w.onBeforeShadow(n,w,P,D,I,q,U),n.renderBufferDirect(D,null,I,q,w,U),w.onAfterShadow(n,w,P,D,I,q,U)}}}else if(z.visible){let F=b(w,z,S,M);w.onBeforeShadow(n,w,P,D,I,F,null),n.renderBufferDirect(D,null,I,F,w,null),w.onAfterShadow(n,w,P,D,I,F,null)}}let k=w.children;for(let I=0,z=k.length;I<z;I++)x(k[I],P,D,S,M)}function A(w){w.target.removeEventListener("dispose",A);for(let D in c){let S=c[D],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Uv={[Dl]:Nl,[Ul]:Bl,[Fl]:kl,[Es]:Ol,[Nl]:Dl,[Bl]:Ul,[kl]:Fl,[Ol]:Es};function Fv(n,e){function t(){let O=!1,me=new yt,ye=null,Ae=new yt(0,0,0,0);return{setMask:function(fe){ye!==fe&&!O&&(n.colorMask(fe,fe,fe,fe),ye=fe)},setLocked:function(fe){O=fe},setClear:function(fe,ae,De,Ze,Rt){Rt===!0&&(fe*=Ze,ae*=Ze,De*=Ze),me.set(fe,ae,De,Ze),Ae.equals(me)===!1&&(n.clearColor(fe,ae,De,Ze),Ae.copy(me))},reset:function(){O=!1,ye=null,Ae.set(-1,0,0,0)}}}function i(){let O=!1,me=!1,ye=null,Ae=null,fe=null;return{setReversed:function(ae){if(me!==ae){let De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),me=ae;let Ze=fe;fe=null,this.setClear(Ze)}},getReversed:function(){return me},setTest:function(ae){ae?ie(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(ae){ye!==ae&&!O&&(n.depthMask(ae),ye=ae)},setFunc:function(ae){if(me&&(ae=Uv[ae]),Ae!==ae){switch(ae){case Dl:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ae}},setLocked:function(ae){O=ae},setClear:function(ae){fe!==ae&&(me&&(ae=1-ae),n.clearDepth(ae),fe=ae)},reset:function(){O=!1,ye=null,Ae=null,fe=null,me=!1}}}function s(){let O=!1,me=null,ye=null,Ae=null,fe=null,ae=null,De=null,Ze=null,Rt=null;return{setTest:function(pt){O||(pt?ie(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(pt){me!==pt&&!O&&(n.stencilMask(pt),me=pt)},setFunc:function(pt,wi,hi){(ye!==pt||Ae!==wi||fe!==hi)&&(n.stencilFunc(pt,wi,hi),ye=pt,Ae=wi,fe=hi)},setOp:function(pt,wi,hi){(ae!==pt||De!==wi||Ze!==hi)&&(n.stencilOp(pt,wi,hi),ae=pt,De=wi,Ze=hi)},setLocked:function(pt){O=pt},setClear:function(pt){Rt!==pt&&(n.clearStencil(pt),Rt=pt)},reset:function(){O=!1,me=null,ye=null,Ae=null,fe=null,ae=null,De=null,Ze=null,Rt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,b=null,x=null,A=null,w=null,P=new Ve(0,0,0),D=0,S=!1,M=null,L=null,k=null,I=null,z=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=J>=1):U.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=J>=2);let W=null,q={},re=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),xe=new yt().fromArray(re),Me=new yt().fromArray(ue);function ze(O,me,ye,Ae){let fe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(O,ae),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ye;De++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(me+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ae}let ee={};ee[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Es),B(!1),Y(Zh),ie(n.CULL_FACE),le(ki);function ie(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function he(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Re(O,me){return u[O]!==me?(n.bindFramebuffer(O,me),u[O]=me,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Te(O,me){let ye=f,Ae=!1;if(O){ye=d.get(me),ye===void 0&&(ye=[],d.set(me,ye));let fe=O.textures;if(ye.length!==fe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,De=fe.length;ae<De;ae++)ye[ae]=n.COLOR_ATTACHMENT0+ae;ye.length=fe.length,Ae=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ye)}function Ke(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let ut={[ts]:n.FUNC_ADD,[rf]:n.FUNC_SUBTRACT,[of]:n.FUNC_REVERSE_SUBTRACT};ut[af]=n.MIN,ut[lf]=n.MAX;let N={[cf]:n.ZERO,[hf]:n.ONE,[uf]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[_f]:n.SRC_ALPHA_SATURATE,[mf]:n.DST_COLOR,[ff]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[gf]:n.ONE_MINUS_DST_COLOR,[pf]:n.ONE_MINUS_DST_ALPHA,[yf]:n.CONSTANT_COLOR,[xf]:n.ONE_MINUS_CONSTANT_COLOR,[vf]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function le(O,me,ye,Ae,fe,ae,De,Ze,Rt,pt){if(O===ki){_===!0&&(he(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),O!==sf){if(O!==g||pt!==S){if((m!==ts||x!==ts)&&(n.blendEquation(n.FUNC_ADD),m=ts,x=ts),pt)switch(O){case Ui:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qt:n.blendFunc(n.ONE,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,b=null,A=null,w=null,P.set(0,0,0),D=0,g=O,S=pt}return}fe=fe||me,ae=ae||ye,De=De||Ae,(me!==m||fe!==x)&&(n.blendEquationSeparate(ut[me],ut[fe]),m=me,x=fe),(ye!==y||Ae!==b||ae!==A||De!==w)&&(n.blendFuncSeparate(N[ye],N[Ae],N[ae],N[De]),y=ye,b=Ae,A=ae,w=De),(Ze.equals(P)===!1||Rt!==D)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Rt),P.copy(Ze),D=Rt),g=O,S=!1}function ne(O,me){O.side===ht?he(n.CULL_FACE):ie(n.CULL_FACE);let ye=O.side===qt;me&&(ye=!ye),B(ye),O.blending===Ui&&O.transparent===!1?le(ki):le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ae=O.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),se(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function B(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function Y(O){O!==tf?(ie(n.CULL_FACE),O!==L&&(O===Zh?n.cullFace(n.BACK):O===nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),L=O}function j(O){O!==k&&(H&&n.lineWidth(O),k=O)}function se(O,me,ye){O?(ie(n.POLYGON_OFFSET_FILL),(I!==me||z!==ye)&&(n.polygonOffset(me,ye),I=me,z=ye)):he(n.POLYGON_OFFSET_FILL)}function ge(O){O?ie(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function $e(O){O===void 0&&(O=n.TEXTURE0+F-1),W!==O&&(n.activeTexture(O),W=O)}function Ge(O,me,ye){ye===void 0&&(W===null?ye=n.TEXTURE0+F-1:ye=W);let Ae=q[ye];Ae===void 0&&(Ae={type:void 0,texture:void 0},q[ye]=Ae),(Ae.type!==O||Ae.texture!==me)&&(W!==ye&&(n.activeTexture(ye),W=ye),n.bindTexture(O,me||ee[O]),Ae.type=O,Ae.texture=me)}function C(){let O=q[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(O){xe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),xe.copy(O))}function Xe(O){Me.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Me.copy(O))}function Ue(O,me){let ye=c.get(me);ye===void 0&&(ye=new WeakMap,c.set(me,ye));let Ae=ye.get(O);Ae===void 0&&(Ae=n.getUniformBlockIndex(me,O.name),ye.set(O,Ae))}function be(O,me){let Ae=c.get(me).get(O);l.get(me)!==Ae&&(n.uniformBlockBinding(me,Ae,O.__bindingPointIndex),l.set(me,Ae))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,q={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,b=null,x=null,A=null,w=null,P=new Ve(0,0,0),D=0,S=!1,M=null,L=null,k=null,I=null,z=null,xe.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:he,bindFramebuffer:Re,drawBuffers:Te,useProgram:Ke,setBlending:le,setMaterial:ne,setFlipSided:B,setCullFace:Y,setLineWidth:j,setPolygonOffset:se,setScissorTest:ge,activeTexture:$e,bindTexture:Ge,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:X,texImage2D:Le,texImage3D:de,updateUBOMapping:Ue,uniformBlockBinding:be,texStorage2D:_e,texStorage3D:Ie,texSubImage2D:$,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ce,scissor:Ee,viewport:Xe,reset:Qe}}function Ov(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,v){return f?new OffscreenCanvas(C,v):xo("canvas")}function _(C,v,X){let $=1,oe=Ge(C);if((oe.width>X||oe.height>X)&&($=X/Math.max(oe.width,oe.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor($*oe.width),Ce=Math.floor($*oe.height);u===void 0&&(u=p(Q,Ce));let _e=v?p(Q,Ce):u;return _e.width=Q,_e.height=Ce,_e.getContext("2d").drawImage(C,0,0,Q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Ce+")."),_e}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,v,X,$,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=v;if(v===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8)),v===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),v===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8)),v===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let Ce=oe?_o:ct.getTransfer($);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=Ce===xt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(C,v){let X;return C?v===null||v===cs||v===Or?X=n.DEPTH24_STENCIL8:v===li?X=n.DEPTH32F_STENCIL8:v===Ur&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===cs||v===Or?X=n.DEPTH_COMPONENT24:v===li?X=n.DEPTH_COMPONENT32F:v===Ur&&(X=n.DEPTH_COMPONENT16),X}function A(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==ni?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function w(C){let v=C.target;v.removeEventListener("dispose",w),D(v),v.isVideoTexture&&h.delete(v)}function P(C){let v=C.target;v.removeEventListener("dispose",P),M(v)}function D(C){let v=i.get(C);if(v.__webglInit===void 0)return;let X=C.source,$=d.get(X);if($){let oe=$[v.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(C),Object.keys($).length===0&&d.delete(X)}i.remove(C)}function S(C){let v=i.get(C);n.deleteTexture(v.__webglTexture);let X=C.source,$=d.get(X);delete $[v.__cacheKey],o.memory.textures--}function M(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let oe=0;oe<v.__webglFramebuffer[$].length;oe++)n.deleteFramebuffer(v.__webglFramebuffer[$][oe]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=C.textures;for(let $=0,oe=X.length;$<oe;$++){let Q=i.get(X[$]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[$])}i.remove(C)}let L=0;function k(){L=0}function I(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function z(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function F(C,v){let X=i.get(C);if(C.isVideoTexture&&ge(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,C,v);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+v)}function H(C,v){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ee(X,C,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+v)}function J(C,v){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ee(X,C,v);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+v)}function U(C,v){let X=i.get(C);if(C.version>0&&X.__version!==C.version){ie(X,C,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+v)}let W={[el]:n.REPEAT,[Ht]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},q={[yn]:n.NEAREST,[Pf]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},re={[Nf]:n.NEVER,[Hf]:n.ALWAYS,[Uf]:n.LESS,[au]:n.LEQUAL,[Ff]:n.EQUAL,[kf]:n.GEQUAL,[Of]:n.GREATER,[Bf]:n.NOTEQUAL};function ue(C,v){if(v.type===li&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ni||v.magFilter===Wl||v.magFilter===qo||v.magFilter===ls||v.minFilter===ni||v.minFilter===Wl||v.minFilter===qo||v.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,W[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,W[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,W[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,q[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,q[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===yn||v.minFilter!==qo&&v.minFilter!==ls||v.type===li&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function xe(C,v){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",w));let $=v.source,oe=d.get($);oe===void 0&&(oe={},d.set($,oe));let Q=z(v);if(Q!==C.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[Q].usedTimes++;let Ce=oe[C.__cacheKey];Ce!==void 0&&(oe[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(v)),C.__cacheKey=Q,C.__webglTexture=oe[Q].texture}return X}function Me(C,v,X){return Math.floor(Math.floor(C/X)/v)}function ze(C,v,X,$){let Q=C.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,X,$,v.data);else{Q.sort((de,Ee)=>de.start-Ee.start);let Ce=0;for(let de=1;de<Q.length;de++){let Ee=Q[Ce],Xe=Q[de],Ue=Ee.start+Ee.count,be=Me(Xe.start,v.width,4),Qe=Me(Ee.start,v.width,4);Xe.start<=Ue+1&&be===Qe&&Me(Xe.start+Xe.count-1,v.width,4)===be?Ee.count=Math.max(Ee.count,Xe.start+Xe.count-Ee.start):(++Ce,Q[Ce]=Xe)}Q.length=Ce+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let de=0,Ee=Q.length;de<Ee;de++){let Xe=Q[de],Ue=Math.floor(Xe.start/4),be=Math.ceil(Xe.count/4),Qe=Ue%v.width,O=Math.floor(Ue/v.width),me=be,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Qe,O,me,ye,X,$,v.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function ee(C,v,X){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);let oe=xe(C,v),Q=v.source;t.bindTexture($,C.__webglTexture,n.TEXTURE0+X);let Ce=i.get(Q);if(Q.version!==Ce.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let _e=ct.getPrimaries(ct.workingColorSpace),Ie=v.colorSpace===zi?null:ct.getPrimaries(v.colorSpace),Le=v.colorSpace===zi||_e===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let de=_(v.image,!1,s.maxTextureSize);de=$e(v,de);let Ee=r.convert(v.format,v.colorSpace),Xe=r.convert(v.type),Ue=b(v.internalFormat,Ee,Xe,v.colorSpace,v.isVideoTexture);ue($,v);let be,Qe=v.mipmaps,O=v.isVideoTexture!==!0,me=Ce.__version===void 0||oe===!0,ye=Q.dataReady,Ae=A(v,de);if(v.isDepthTexture)Ue=x(v.format===Br,v.type),me&&(O?t.texStorage2D(n.TEXTURE_2D,1,Ue,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ue,de.width,de.height,0,Ee,Xe,null));else if(v.isDataTexture)if(Qe.length>0){O&&me&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,Qe[0].width,Qe[0].height);for(let fe=0,ae=Qe.length;fe<ae;fe++)be=Qe[fe],O?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,Ee,Xe,be.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,be.width,be.height,0,Ee,Xe,be.data);v.generateMipmaps=!1}else O?(me&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,de.width,de.height),ye&&ze(v,de,Ee,Xe)):t.texImage2D(n.TEXTURE_2D,0,Ue,de.width,de.height,0,Ee,Xe,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,Qe[0].width,Qe[0].height,de.depth);for(let fe=0,ae=Qe.length;fe<ae;fe++)if(be=Qe[fe],v.format!==Vn)if(Ee!==null)if(O){if(ye)if(v.layerUpdates.size>0){let De=mu(be.width,be.height,v.format,v.type);for(let Ze of v.layerUpdates){let Rt=be.data.subarray(Ze*De/be.data.BYTES_PER_ELEMENT,(Ze+1)*De/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ze,be.width,be.height,1,Ee,Rt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,de.depth,Ee,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,be.width,be.height,de.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,de.depth,Ee,Xe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,be.width,be.height,de.depth,0,Ee,Xe,be.data)}else{O&&me&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,Qe[0].width,Qe[0].height);for(let fe=0,ae=Qe.length;fe<ae;fe++)be=Qe[fe],v.format!==Vn?Ee!==null?O?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,Ee,be.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ue,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,Ee,Xe,be.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,be.width,be.height,0,Ee,Xe,be.data)}else if(v.isDataArrayTexture)if(O){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,de.width,de.height,de.depth),ye)if(v.layerUpdates.size>0){let fe=mu(de.width,de.height,v.format,v.type);for(let ae of v.layerUpdates){let De=de.data.subarray(ae*fe/de.data.BYTES_PER_ELEMENT,(ae+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,de.width,de.height,1,Ee,Xe,De)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,Xe,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,Ee,Xe,de.data);else if(v.isData3DTexture)O?(me&&t.texStorage3D(n.TEXTURE_3D,Ae,Ue,de.width,de.height,de.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,Xe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,Ee,Xe,de.data);else if(v.isFramebufferTexture){if(me)if(O)t.texStorage2D(n.TEXTURE_2D,Ae,Ue,de.width,de.height);else{let fe=de.width,ae=de.height;for(let De=0;De<Ae;De++)t.texImage2D(n.TEXTURE_2D,De,Ue,fe,ae,0,Ee,Xe,null),fe>>=1,ae>>=1}}else if(Qe.length>0){if(O&&me){let fe=Ge(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,fe.width,fe.height)}for(let fe=0,ae=Qe.length;fe<ae;fe++)be=Qe[fe],O?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ee,Xe,be):t.texImage2D(n.TEXTURE_2D,fe,Ue,Ee,Xe,be);v.generateMipmaps=!1}else if(O){if(me){let fe=Ge(de);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,fe.width,fe.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Xe,de)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Ee,Xe,de);g(v)&&m($),Ce.__version=Q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ie(C,v,X){if(v.image.length!==6)return;let $=xe(C,v),oe=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let Q=i.get(oe);if(oe.version!==Q.__version||$===!0){t.activeTexture(n.TEXTURE0+X);let Ce=ct.getPrimaries(ct.workingColorSpace),_e=v.colorSpace===zi?null:ct.getPrimaries(v.colorSpace),Ie=v.colorSpace===zi||Ce===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Le=v.isCompressedTexture||v.image[0].isCompressedTexture,de=v.image[0]&&v.image[0].isDataTexture,Ee=[];for(let ae=0;ae<6;ae++)!Le&&!de?Ee[ae]=_(v.image[ae],!0,s.maxCubemapSize):Ee[ae]=de?v.image[ae].image:v.image[ae],Ee[ae]=$e(v,Ee[ae]);let Xe=Ee[0],Ue=r.convert(v.format,v.colorSpace),be=r.convert(v.type),Qe=b(v.internalFormat,Ue,be,v.colorSpace),O=v.isVideoTexture!==!0,me=Q.__version===void 0||$===!0,ye=oe.dataReady,Ae=A(v,Xe);ue(n.TEXTURE_CUBE_MAP,v);let fe;if(Le){O&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Qe,Xe.width,Xe.height);for(let ae=0;ae<6;ae++){fe=Ee[ae].mipmaps;for(let De=0;De<fe.length;De++){let Ze=fe[De];v.format!==Vn?Ue!==null?O?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ze.width,Ze.height,Ue,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Qe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ze.width,Ze.height,Ue,be,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Qe,Ze.width,Ze.height,0,Ue,be,Ze.data)}}}else{if(fe=v.mipmaps,O&&me){fe.length>0&&Ae++;let ae=Ge(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Qe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(de){O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee[ae].width,Ee[ae].height,Ue,be,Ee[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Qe,Ee[ae].width,Ee[ae].height,0,Ue,be,Ee[ae].data);for(let De=0;De<fe.length;De++){let Rt=fe[De].image[ae].image;O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Rt.width,Rt.height,Ue,be,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Qe,Rt.width,Rt.height,0,Ue,be,Rt.data)}}else{O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ue,be,Ee[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Qe,Ue,be,Ee[ae]);for(let De=0;De<fe.length;De++){let Ze=fe[De];O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Ue,be,Ze.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Qe,Ue,be,Ze.image[ae])}}}g(v)&&m(n.TEXTURE_CUBE_MAP),Q.__version=oe.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function he(C,v,X,$,oe,Q){let Ce=r.convert(X.format,X.colorSpace),_e=r.convert(X.type),Ie=b(X.internalFormat,Ce,_e,X.colorSpace),Le=i.get(v),de=i.get(X);if(de.__renderTarget=v,!Le.__hasExternalTextures){let Ee=Math.max(1,v.width>>Q),Xe=Math.max(1,v.height>>Q);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ie,Ee,Xe,v.depth,0,Ce,_e,null):t.texImage2D(oe,Q,Ie,Ee,Xe,0,Ce,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,oe,de.__webglTexture,0,j(v)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,oe,de.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(C,v,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let $=v.depthTexture,oe=$&&$.isDepthTexture?$.type:null,Q=x(v.stencilBuffer,oe),Ce=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=j(v);se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Q,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,C)}else{let $=v.textures;for(let oe=0;oe<$.length;oe++){let Q=$[oe],Ce=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Ie=b(Q.internalFormat,Ce,_e,Q.colorSpace),Le=j(v);X&&se(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ie,v.width,v.height):se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Ie,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),F(v.depthTexture,0);let oe=$.__webglTexture,Q=j(v);if(v.depthTexture.format===Sr)se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(v.depthTexture.format===Br)se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ke(C){let v=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",oe)};$.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=$}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?Te(v.__webglFramebuffer[0],C):Te(v.__webglFramebuffer,C)}else if(X){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),Re(v.__webglDepthbuffer[$],C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Q)}}else{let $=C.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Re(v.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(C,v,X){let $=i.get(C);v!==void 0&&he($.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ke(C)}function N(C){let v=C.texture,X=i.get(C),$=i.get(v);C.addEventListener("dispose",P);let oe=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[_e]=[];for(let Ie=0;Ie<v.mipmaps.length;Ie++)X.__webglFramebuffer[_e][Ie]=n.createFramebuffer()}else X.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let _e=0;_e<v.mipmaps.length;_e++)X.__webglFramebuffer[_e]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let _e=0,Ie=oe.length;_e<Ie;_e++){let Le=i.get(oe[_e]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _e=0;_e<oe.length;_e++){let Ie=oe[_e];X.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[_e]);let Le=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),Ee=b(Ie.internalFormat,Le,de,Ie.colorSpace,C.isXRRenderTarget===!0),Xe=j(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,X.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ue(n.TEXTURE_CUBE_MAP,v);for(let _e=0;_e<6;_e++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ie=0;Ie<v.mipmaps.length;Ie++)he(X.__webglFramebuffer[_e][Ie],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie);else he(X.__webglFramebuffer[_e],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(v)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let _e=0,Ie=oe.length;_e<Ie;_e++){let Le=oe[_e],de=i.get(Le),Ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),ue(Ee,Le),he(X.__webglFramebuffer,C,Le,n.COLOR_ATTACHMENT0+_e,Ee,0),g(Le)&&m(Ee)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,$.__webglTexture),ue(_e,v),v.mipmaps&&v.mipmaps.length>0)for(let Ie=0;Ie<v.mipmaps.length;Ie++)he(X.__webglFramebuffer[Ie],C,v,n.COLOR_ATTACHMENT0,_e,Ie);else he(X.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,_e,0);g(v)&&m(_e),t.unbindTexture()}C.depthBuffer&&Ke(C)}function le(C){let v=C.textures;for(let X=0,$=v.length;X<$;X++){let oe=v[X];if(g(oe)){let Q=y(C),Ce=i.get(oe).__webglTexture;t.bindTexture(Q,Ce),m(Q),t.unbindTexture()}}}let ne=[],B=[];function Y(C){if(C.samples>0){if(se(C)===!1){let v=C.textures,X=C.width,$=C.height,oe=n.COLOR_BUFFER_BIT,Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(C),_e=v.length>1;if(_e)for(let Le=0;Le<v.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Ie=C.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<v.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let de=i.get(v[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,X,$,0,0,X,$,oe,n.NEAREST),l===!0&&(ne.length=0,B.length=0,ne.push(n.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(Q),B.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<v.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let de=i.get(v[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function j(C){return Math.min(s.maxSamples,C.samples)}function se(C){let v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ge(C){let v=o.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function $e(C,v){let X=C.colorSpace,$=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Ts&&X!==zi&&(ct.getTransfer(X)===xt?($!==Vn||oe!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=k,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=U,this.rebindTextures=ut,this.setupRenderTarget=N,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=he,this.useMultisampledRTT=se}function Bv(n,e){function t(i,s=zi){let r,o=ct.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===tu)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Fr)return n.HALF_FLOAT;if(i===su)return n.ALPHA;if(i===ru)return n.RGB;if(i===Vn)return n.RGBA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Br)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===ou)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===$o||i===Zo||i===Ko||i===Jo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===_c||i===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===vc||i===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Sc||i===Ec||i===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:kv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends di{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Ru,m={},y=t.getContextAttributes(),b=null,x=null,A=[],w=[],P=new te,D=null,S=new nn;S.viewport=new yt;let M=new nn;M.viewport=new yt;let L=[S,M],k=new Il,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ie=A[ee];return ie===void 0&&(ie=new Rr,A[ee]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let ie=A[ee];return ie===void 0&&(ie=new Rr,A[ee]=ie),ie.getGripSpace()},this.getHand=function(ee){let ie=A[ee];return ie===void 0&&(ie=new Rr,A[ee]=ie),ie.getHandSpace()};function F(ee){let ie=w.indexOf(ee.inputSource);if(ie===-1)return;let he=A[ie];he!==void 0&&(he.update(ee.inputSource,ee.frame,c||o),he.dispatchEvent({type:ee.type,data:ee.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let ee=0;ee<A.length;ee++){let ie=w[ee];ie!==null&&(w[ee]=null,A[ee].disconnect(ie))}I=null,z=null,g.reset();for(let ee in m)delete m[ee];e.setRenderTarget(b),f=null,d=null,u=null,s=null,x=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Re=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?Br:Sr,Re=y.stencil?Or:cs);let Ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fi(d.textureWidth,d.textureHeight,{format:Vn,type:ai,depthTexture:new Co(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new fi(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(ee){for(let ie=0;ie<ee.removed.length;ie++){let he=ee.removed[ie],Re=w.indexOf(he);Re>=0&&(w[Re]=null,A[Re].disconnect(he))}for(let ie=0;ie<ee.added.length;ie++){let he=ee.added[ie],Re=w.indexOf(he);if(Re===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=w.length){w.push(he),Re=Ke;break}else if(w[Ke]===null){w[Ke]=he,Re=Ke;break}if(Re===-1)break}let Te=A[Re];Te&&Te.connect(he)}}let U=new T,W=new T;function q(ee,ie,he){U.setFromMatrixPosition(ie.matrixWorld),W.setFromMatrixPosition(he.matrixWorld);let Re=U.distanceTo(W),Te=ie.projectionMatrix.elements,Ke=he.projectionMatrix.elements,ut=Te[14]/(Te[10]-1),N=Te[14]/(Te[10]+1),le=(Te[9]+1)/Te[5],ne=(Te[9]-1)/Te[5],B=(Te[8]-1)/Te[0],Y=(Ke[8]+1)/Ke[0],j=ut*B,se=ut*Y,ge=Re/(-B+Y),$e=ge*-B;if(ie.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX($e),ee.translateZ(ge),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Te[10]===-1)ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ge=ut+ge,C=N+ge,v=j-$e,X=se+(Re-$e),$=le*N/C*Ge,oe=ne*N/C*Ge;ee.projectionMatrix.makePerspective(v,X,$,oe,Ge,C),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function re(ee,ie){ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ie=ee.near,he=ee.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(he=g.depthFar)),k.near=M.near=S.near=ie,k.far=M.far=S.far=he,(I!==k.near||z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,z=k.far),k.layers.mask=ee.layers.mask|6,S.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let Re=ee.parent,Te=k.cameras;re(k,Re);for(let Ke=0;Ke<Te.length;Ke++)re(Te[Ke],Re);Te.length===2?q(k,S,M):k.projectionMatrix.copy(S.projectionMatrix),ue(ee,k,Re)};function ue(ee,ie,he){he===null?ee.matrix.copy(ie.matrixWorld):(ee.matrix.copy(he.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Er*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ee){return m[ee]};let xe=null;function Me(ee,ie){if(h=ie.getViewerPose(c||o),p=ie,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Re=!1;he.length!==k.cameras.length&&(k.cameras.length=0,Re=!0);for(let N=0;N<he.length;N++){let le=he[N],ne=null;if(f!==null)ne=f.getViewport(le);else{let Y=u.getViewSubImage(d,le);ne=Y.viewport,N===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let B=L[N];B===void 0&&(B=new nn,B.layers.enable(N),B.viewport=new yt,L[N]=B),B.matrix.fromArray(le.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(le.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ne.x,ne.y,ne.width,ne.height),N===0&&(k.matrix.copy(B.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Re===!0&&k.cameras.push(B)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let N=u.getDepthInformation(he[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<he.length;N++){let le=he[N].camera;if(le){let ne=m[le];ne||(ne=new Po,m[le]=ne);let B=u.getCameraImage(le);ne.sourceTexture=B}}}}for(let he=0;he<A.length;he++){let Re=w[he],Te=A[he];Re!==null&&Te!==void 0&&Te.update(Re,ie,c||o)}xe&&xe(ee,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null}let ze=new vp;ze.setAnimationLoop(Me),this.setAnimationLoop=function(ee){xe=ee},this.dispose=function(){}}},zs=new kn,zv=new mt;function Vv(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,uu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,x=y.envMapRotation;b&&(g.envMap.value=b,zs.copy(x),zs.x*=-1,zs.y*=-1,zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(zs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let x=b.program;i.uniformBlockBinding(y,x)}function c(y,b){let x=s[y.id];x===void 0&&(p(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let b=u();y.__bindingPointIndex=b;let x=n.createBuffer(),A=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],x=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,P=x.length;w<P;w++){let D=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,M=D.length;S<M;S++){let L=D[S];if(f(L,w,S,A)===!0){let k=L.__offset,I=Array.isArray(L.value)?L.value:[L.value],z=0;for(let F=0;F<I.length;F++){let H=I[F],J=_(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+z,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,b,x,A){let w=y.value,P=b+"_"+x;if(A[P]===void 0)return typeof w=="number"||typeof w=="boolean"?A[P]=w:A[P]=w.clone(),!0;{let D=A[P];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[P]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function p(y){let b=y.uniforms,x=0,A=16;for(let P=0,D=b.length;P<D;P++){let S=Array.isArray(b[P])?b[P]:[b[P]];for(let M=0,L=S.length;M<L;M++){let k=S[M],I=Array.isArray(k.value)?k.value:[k.value];for(let z=0,F=I.length;z<F;z++){let H=I[z],J=_(H),U=x%A,W=U%J.boundary,q=U+W;x+=W,q!==0&&A-q<J.storage&&(x+=A-q),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=J.storage}}}let w=x%A;return w>0&&(x+=A-w),y.__size=x,y.__cache={},this}function _(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Pc=class{constructor(e={}){let{canvas:t=zf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Xt;let w=0,P=0,D=null,S=-1,M=null,L=new yt,k=new yt,I=null,z=new Ve(0),F=0,H=t.width,J=t.height,U=1,W=null,q=null,re=new yt(0,0,H,J),ue=new yt(0,0,H,J),xe=!1,Me=new Cr,ze=!1,ee=!1,ie=new mt,he=new T,Re=new yt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function ut(){return D===null?U:1}let N=i;function le(E,V){return t.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",fe,!1),N===null){let V="webgl2";if(N=le(V,E),N===null)throw le(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ne,B,Y,j,se,ge,$e,Ge,C,v,X,$,oe,Q,Ce,_e,Ie,Le,de,Ee,Xe,Ue,be,Qe;function O(){ne=new ax(N),ne.init(),Ue=new Bv(N,ne),B=new ex(N,ne,e,Ue),Y=new Fv(N,ne),B.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),j=new hx(N),se=new Sv,ge=new Ov(N,ne,Y,se,B,Ue,j),$e=new nx(x),Ge=new ox(x),C=new gg(N),be=new jy(N,C),v=new lx(N,C,j,be),X=new dx(N,v,C,j),de=new ux(N,B,ge),_e=new tx(se),$=new bv(x,$e,Ge,ne,B,be,_e),oe=new Vv(x,se),Q=new Tv,Ce=new Iv(ne),Le=new Jy(x,$e,Ge,Y,X,f,l),Ie=new Nv(x,X,B),Qe=new Gv(N,j,B,Y),Ee=new Qy(N,ne,j),Xe=new cx(N,ne,j),j.programs=$.programs,x.capabilities=B,x.extensions=ne,x.properties=se,x.renderLists=Q,x.shadowMap=Ie,x.state=Y,x.info=j}O();let me=new Cu(x,N);this.xr=me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(H,J,!1))},this.getSize=function(E){return E.set(H,J)},this.setSize=function(E,V,Z=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,J=V,t.width=Math.floor(E*U),t.height=Math.floor(V*U),Z===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(H*U,J*U).floor()},this.setDrawingBufferSize=function(E,V,Z){H=E,J=V,U=Z,t.width=Math.floor(E*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,V,Z,K){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,V,Z,K),Y.viewport(L.copy(re).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,V,Z,K){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,V,Z,K),Y.scissor(k.copy(ue).multiplyScalar(U).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){Y.setScissorTest(xe=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){q=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,Z=!0){let K=0;if(E){let G=!1;if(D!==null){let pe=D.texture.format;G=pe===Jl||pe===Kl||pe===Zl}if(G){let pe=D.texture.type,Se=pe===ai||pe===cs||pe===Ur||pe===Or||pe===Yl||pe===ql,Pe=Le.getClearColor(),we=Le.getClearAlpha(),We=Pe.r,Ye=Pe.g,Oe=Pe.b;Se?(p[0]=We,p[1]=Ye,p[2]=Oe,p[3]=we,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=We,_[1]=Ye,_[2]=Oe,_[3]=we,N.clearBufferiv(N.COLOR,0,_))}else K|=N.COLOR_BUFFER_BIT}V&&(K|=N.DEPTH_BUFFER_BIT),Z&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),Q.dispose(),Ce.dispose(),se.dispose(),$e.dispose(),Ge.dispose(),X.dispose(),be.dispose(),Qe.dispose(),$.dispose(),me.dispose(),me.removeEventListener("sessionstart",hi),me.removeEventListener("sessionend",ud),gs.stop()};function ye(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=j.autoReset,V=Ie.enabled,Z=Ie.autoUpdate,K=Ie.needsUpdate,G=Ie.type;O(),j.autoReset=E,Ie.enabled=V,Ie.autoUpdate=Z,Ie.needsUpdate=K,Ie.type=G}function fe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ae(E){let V=E.target;V.removeEventListener("dispose",ae),De(V)}function De(E){Ze(E),se.remove(E)}function Ze(E){let V=se.get(E).programs;V!==void 0&&(V.forEach(function(Z){$.releaseProgram(Z)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Z,K,G,pe){V===null&&(V=Te);let Se=G.isMesh&&G.matrixWorld.determinant()<0,Pe=Gm(E,V,Z,K,G);Y.setMaterial(K,Se);let we=Z.index,We=1;if(K.wireframe===!0){if(we=v.getWireframeAttribute(Z),we===void 0)return;We=2}let Ye=Z.drawRange,Oe=Z.attributes.position,ot=Ye.start*We,vt=(Ye.start+Ye.count)*We;pe!==null&&(ot=Math.max(ot,pe.start*We),vt=Math.min(vt,(pe.start+pe.count)*We)),we!==null?(ot=Math.max(ot,0),vt=Math.min(vt,we.count)):Oe!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,Oe.count));let kt=vt-ot;if(kt<0||kt===1/0)return;be.setup(G,K,Pe,Z,we);let Pt,Tt=Ee;if(we!==null&&(Pt=C.get(we),Tt=Xe,Tt.setIndex(Pt)),G.isMesh)K.wireframe===!0?(Y.setLineWidth(K.wireframeLinewidth*ut()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(G.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),Y.setLineWidth(ke*ut()),G.isLineSegments?Tt.setMode(N.LINES):G.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else G.isPoints?Tt.setMode(N.POINTS):G.isSprite&&Tt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Tt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,Nt=G._multiDrawCounts,dt=G._multiDrawCount,Sn=we?C.get(we).bytesPerElement:1,sr=se.get(K).currentProgram.getUniforms();for(let En=0;En<dt;En++)sr.setValue(N,"_gl_DrawID",En),Tt.render(ke[En]/Sn,Nt[En])}else if(G.isInstancedMesh)Tt.renderInstances(ot,kt,G.count);else if(Z.isInstancedBufferGeometry){let ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,ke);Tt.renderInstances(ot,kt,Nt)}else Tt.render(ot,kt)};function Rt(E,V,Z){E.transparent===!0&&E.side===ht&&E.forceSinglePass===!1?(E.side=qt,E.needsUpdate=!0,Ma(E,V,Z),E.side=Ni,E.needsUpdate=!0,Ma(E,V,Z),E.side=ht):Ma(E,V,Z)}this.compile=function(E,V,Z=null){Z===null&&(Z=E),m=Ce.get(Z),m.init(V),b.push(m),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),E!==Z&&E.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let K=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Pe=pe[Se];Rt(Pe,Z,G),K.add(Pe)}else Rt(pe,Z,G),K.add(pe)}),m=b.pop(),K},this.compileAsync=function(E,V,Z=null){let K=this.compile(E,V,Z);return new Promise(G=>{function pe(){if(K.forEach(function(Se){se.get(Se).currentProgram.isReady()&&K.delete(Se)}),K.size===0){G(E);return}setTimeout(pe,10)}ne.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let pt=null;function wi(E){pt&&pt(E)}function hi(){gs.stop()}function ud(){gs.start()}let gs=new vp;gs.setAnimationLoop(wi),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(E){pt=E,me.setAnimationLoop(E),E===null?gs.stop():gs.start()},me.addEventListener("sessionstart",hi),me.addEventListener("sessionend",ud),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(V),V=me.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,V,D),m=Ce.get(E,b.length),m.init(V),b.push(m),ie.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Me.setFromProjectionMatrix(ie,ti,V.reversedDepth),ee=this.localClippingEnabled,ze=_e.init(this.clippingPlanes,ee),g=Q.get(E,y.length),g.init(),y.push(g),me.enabled===!0&&me.isPresenting===!0){let pe=x.xr.getDepthSensingMesh();pe!==null&&oh(pe,V,-1/0,x.sortObjects)}oh(E,V,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(W,q),Ke=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ke&&Le.addToRenderList(g,E),this.info.render.frame++,ze===!0&&_e.beginShadows();let Z=m.state.shadowsArray;Ie.render(Z,E,V),ze===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,G=g.transmissive;if(m.setupLights(),V.isArrayCamera){let pe=V.cameras;if(G.length>0)for(let Se=0,Pe=pe.length;Se<Pe;Se++){let we=pe[Se];fd(K,G,E,we)}Ke&&Le.render(E);for(let Se=0,Pe=pe.length;Se<Pe;Se++){let we=pe[Se];dd(g,E,we,we.viewport)}}else G.length>0&&fd(K,G,E,V),Ke&&Le.render(E),dd(g,E,V);D!==null&&P===0&&(ge.updateMultisampleRenderTarget(D),ge.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(x,E,V),be.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],ze===!0&&_e.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function oh(E,V,Z,K){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Me.intersectsSprite(E)){K&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);let Se=X.update(E),Pe=E.material;Pe.visible&&g.push(E,Se,Pe,Z,Re.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Me.intersectsObject(E))){let Se=X.update(E),Pe=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Re.copy(Se.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(Pe)){let we=Se.groups;for(let We=0,Ye=we.length;We<Ye;We++){let Oe=we[We],ot=Pe[Oe.materialIndex];ot&&ot.visible&&g.push(E,Se,ot,Z,Re.z,Oe)}}else Pe.visible&&g.push(E,Se,Pe,Z,Re.z,null)}}let pe=E.children;for(let Se=0,Pe=pe.length;Se<Pe;Se++)oh(pe[Se],V,Z,K)}function dd(E,V,Z,K){let G=E.opaque,pe=E.transmissive,Se=E.transparent;m.setupLightsView(Z),ze===!0&&_e.setGlobalState(x.clippingPlanes,Z),K&&Y.viewport(L.copy(K)),G.length>0&&va(G,V,Z),pe.length>0&&va(pe,V,Z),Se.length>0&&va(Se,V,Z),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function fd(E,V,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new fi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Fr:ai,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let pe=m.state.transmissionRenderTarget[K.id],Se=K.viewport||L;pe.setSize(Se.z*x.transmissionResolutionScale,Se.w*x.transmissionResolutionScale);let Pe=x.getRenderTarget(),we=x.getActiveCubeFace(),We=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(z),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Ke&&Le.render(Z);let Ye=x.toneMapping;x.toneMapping=Hi;let Oe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ze===!0&&_e.setGlobalState(x.clippingPlanes,K),va(E,Z,K),ge.updateMultisampleRenderTarget(pe),ge.updateRenderTargetMipmap(pe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let vt=0,kt=V.length;vt<kt;vt++){let Pt=V[vt],Tt=Pt.object,ke=Pt.geometry,Nt=Pt.material,dt=Pt.group;if(Nt.side===ht&&Tt.layers.test(K.layers)){let Sn=Nt.side;Nt.side=qt,Nt.needsUpdate=!0,pd(Tt,Z,K,ke,Nt,dt),Nt.side=Sn,Nt.needsUpdate=!0,ot=!0}}ot===!0&&(ge.updateMultisampleRenderTarget(pe),ge.updateRenderTargetMipmap(pe))}x.setRenderTarget(Pe,we,We),x.setClearColor(z,F),Oe!==void 0&&(K.viewport=Oe),x.toneMapping=Ye}function va(E,V,Z){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,pe=E.length;G<pe;G++){let Se=E[G],Pe=Se.object,we=Se.geometry,We=Se.group,Ye=Se.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),Pe.layers.test(Z.layers)&&pd(Pe,V,Z,we,Ye,We)}}function pd(E,V,Z,K,G,pe){E.onBeforeRender(x,V,Z,K,G,pe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(x,V,Z,K,E,pe),G.transparent===!0&&G.side===ht&&G.forceSinglePass===!1?(G.side=qt,G.needsUpdate=!0,x.renderBufferDirect(Z,V,K,G,E,pe),G.side=Ni,G.needsUpdate=!0,x.renderBufferDirect(Z,V,K,G,E,pe),G.side=ht):x.renderBufferDirect(Z,V,K,G,E,pe),E.onAfterRender(x,V,Z,K,G,pe)}function Ma(E,V,Z){V.isScene!==!0&&(V=Te);let K=se.get(E),G=m.state.lights,pe=m.state.shadowsArray,Se=G.state.version,Pe=$.getParameters(E,G.state,pe,V,Z),we=$.getProgramCacheKey(Pe),We=K.programs;K.environment=E.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(E.isMeshStandardMaterial?Ge:$e).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",ae),We=new Map,K.programs=We);let Ye=We.get(we);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Se)return gd(E,Pe),Ye}else Pe.uniforms=$.getUniforms(E),E.onBeforeCompile(Pe,x),Ye=$.acquireProgram(Pe,we),We.set(we,Ye),K.uniforms=Pe.uniforms;let Oe=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=_e.uniform),gd(E,Pe),K.needsLights=Xm(E),K.lightsStateVersion=Se,K.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function md(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=zr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function gd(E,V){let Z=se.get(E);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Gm(E,V,Z,K,G){V.isScene!==!0&&(V=Te),ge.resetTextureUnits();let pe=V.fog,Se=K.isMeshStandardMaterial?V.environment:null,Pe=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ts,we=(K.isMeshStandardMaterial?Ge:$e).get(K.envMap||Se),We=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,vt=!!Z.morphAttributes.color,kt=Hi;K.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(kt=x.toneMapping);let Pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tt=Pt!==void 0?Pt.length:0,ke=se.get(K),Nt=m.state.lights;if(ze===!0&&(ee===!0||E!==M)){let fn=E===M&&K.id===S;_e.setState(K,E,fn)}let dt=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Nt.state.version||ke.outputColorSpace!==Pe||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==we||K.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==_e.numPlanes||ke.numIntersection!==_e.numIntersection)||ke.vertexAlphas!==We||ke.vertexTangents!==Ye||ke.morphTargets!==Oe||ke.morphNormals!==ot||ke.morphColors!==vt||ke.toneMapping!==kt||ke.morphTargetsCount!==Tt)&&(dt=!0):(dt=!0,ke.__version=K.version);let Sn=ke.currentProgram;dt===!0&&(Sn=Ma(K,V,G));let sr=!1,En=!1,jr=!1,Ut=Sn.getUniforms(),Un=ke.uniforms;if(Y.useProgram(Sn.program)&&(sr=!0,En=!0,jr=!0),K.id!==S&&(S=K.id,En=!0),sr||M!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(N,"projectionMatrix",E.projectionMatrix),Ut.setValue(N,"viewMatrix",E.matrixWorldInverse);let _n=Ut.map.cameraPosition;_n!==void 0&&_n.setValue(N,he.setFromMatrixPosition(E.matrixWorld)),B.logarithmicDepthBuffer&&Ut.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ut.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,En=!0,jr=!0)}if(G.isSkinnedMesh){Ut.setOptional(N,G,"bindMatrix"),Ut.setOptional(N,G,"bindMatrixInverse");let fn=G.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ut.setValue(N,"boneTexture",fn.boneTexture,ge))}G.isBatchedMesh&&(Ut.setOptional(N,G,"batchingTexture"),Ut.setValue(N,"batchingTexture",G._matricesTexture,ge),Ut.setOptional(N,G,"batchingIdTexture"),Ut.setValue(N,"batchingIdTexture",G._indirectTexture,ge),Ut.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Ut.setValue(N,"batchingColorTexture",G._colorsTexture,ge));let Fn=Z.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&de.update(G,Z,Sn),(En||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,Ut.setValue(N,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Un.envMap.value=we,Un.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Un.envMapIntensity.value=V.environmentIntensity),En&&(Ut.setValue(N,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Wm(Un,jr),pe&&K.fog===!0&&oe.refreshFogUniforms(Un,pe),oe.refreshMaterialUniforms(Un,K,U,J,m.state.transmissionRenderTarget[E.id]),zr.upload(N,md(ke),Un,ge)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(zr.upload(N,md(ke),Un,ge),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ut.setValue(N,"center",G.center),Ut.setValue(N,"modelViewMatrix",G.modelViewMatrix),Ut.setValue(N,"normalMatrix",G.normalMatrix),Ut.setValue(N,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let fn=K.uniformsGroups;for(let _n=0,ah=fn.length;_n<ah;_n++){let _s=fn[_n];Qe.update(_s,Sn),Qe.bind(_s,Sn)}}return Sn}function Wm(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Xm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,V,Z){let K=se.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=V,se.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let Z=se.get(E);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Ym=N.createFramebuffer();this.setRenderTarget=function(E,V=0,Z=0){D=E,w=V,P=Z;let K=!0,G=null,pe=!1,Se=!1;if(E){let we=se.get(E);if(we.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(we.__webglFramebuffer===void 0)ge.setupRenderTarget(E);else if(we.__hasExternalTextures)ge.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(we.__boundDepthTexture!==Oe){if(Oe!==null&&se.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(E)}}let We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Se=!0);let Ye=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?G=Ye[V][Z]:G=Ye[V],pe=!0):E.samples>0&&ge.useMultisampledRTT(E)===!1?G=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[Z]:G=Ye,L.copy(E.viewport),k.copy(E.scissor),I=E.scissorTest}else L.copy(re).multiplyScalar(U).floor(),k.copy(ue).multiplyScalar(U).floor(),I=xe;if(Z!==0&&(G=Ym),Y.bindFramebuffer(N.FRAMEBUFFER,G)&&K&&Y.drawBuffers(E,G),Y.viewport(L),Y.scissor(k),Y.setScissorTest(I),pe){let we=se.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,Z)}else if(Se){let we=V;for(let We=0;We<E.textures.length;We++){let Ye=se.get(E.textures[We]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+We,Ye.__webglTexture,Z,we)}}else if(E!==null&&Z!==0){let we=se.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(E,V,Z,K,G,pe,Se,Pe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we){Y.bindFramebuffer(N.FRAMEBUFFER,we);try{let We=E.textures[Pe],Ye=We.format,Oe=We.type;if(!B.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-K&&Z>=0&&Z<=E.height-G&&(E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe),N.readPixels(V,Z,K,G,Ue.convert(Ye),Ue.convert(Oe),pe))}finally{let We=D!==null?se.get(D).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,V,Z,K,G,pe,Se,Pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we)if(V>=0&&V<=E.width-K&&Z>=0&&Z<=E.height-G){Y.bindFramebuffer(N.FRAMEBUFFER,we);let We=E.textures[Pe],Ye=We.format,Oe=We.type;if(!B.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ot),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe),N.readPixels(V,Z,K,G,Ue.convert(Ye),Ue.convert(Oe),0);let vt=D!==null?se.get(D).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,vt);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vf(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ot),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.deleteBuffer(ot),N.deleteSync(kt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,Z=0){let K=Math.pow(2,-Z),G=Math.floor(E.image.width*K),pe=Math.floor(E.image.height*K),Se=V!==null?V.x:0,Pe=V!==null?V.y:0;ge.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Se,Pe,G,pe),Y.unbindTexture()};let qm=N.createFramebuffer(),$m=N.createFramebuffer();this.copyTextureToTexture=function(E,V,Z=null,K=null,G=0,pe=null){pe===null&&(G!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=G,G=0):pe=0);let Se,Pe,we,We,Ye,Oe,ot,vt,kt,Pt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(Z!==null)Se=Z.max.x-Z.min.x,Pe=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,We=Z.min.x,Ye=Z.min.y,Oe=Z.isBox3?Z.min.z:0;else{let Fn=Math.pow(2,-G);Se=Math.floor(Pt.width*Fn),Pe=Math.floor(Pt.height*Fn),E.isDataArrayTexture?we=Pt.depth:E.isData3DTexture?we=Math.floor(Pt.depth*Fn):we=1,We=0,Ye=0,Oe=0}K!==null?(ot=K.x,vt=K.y,kt=K.z):(ot=0,vt=0,kt=0);let Tt=Ue.convert(V.format),ke=Ue.convert(V.type),Nt;V.isData3DTexture?(ge.setTexture3D(V,0),Nt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ge.setTexture2DArray(V,0),Nt=N.TEXTURE_2D_ARRAY):(ge.setTexture2D(V,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let dt=N.getParameter(N.UNPACK_ROW_LENGTH),Sn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),sr=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),jr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe);let Ut=E.isDataArrayTexture||E.isData3DTexture,Un=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Fn=se.get(E),fn=se.get(V),_n=se.get(Fn.__renderTarget),ah=se.get(fn.__renderTarget);Y.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,ah.__webglFramebuffer);for(let _s=0;_s<we;_s++)Ut&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,se.get(E).__webglTexture,G,Oe+_s),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,se.get(V).__webglTexture,pe,kt+_s)),N.blitFramebuffer(We,Ye,Se,Pe,ot,vt,Se,Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||se.has(E)){let Fn=se.get(E),fn=se.get(V);Y.bindFramebuffer(N.READ_FRAMEBUFFER,qm),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,$m);for(let _n=0;_n<we;_n++)Ut?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fn.__webglTexture,G,Oe+_n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fn.__webglTexture,G),Un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,pe,kt+_n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,pe),G!==0?N.blitFramebuffer(We,Ye,Se,Pe,ot,vt,Se,Pe,N.COLOR_BUFFER_BIT,N.NEAREST):Un?N.copyTexSubImage3D(Nt,pe,ot,vt,kt+_n,We,Ye,Se,Pe):N.copyTexSubImage2D(Nt,pe,ot,vt,We,Ye,Se,Pe);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Nt,pe,ot,vt,kt,Se,Pe,we,Tt,ke,Pt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,pe,ot,vt,kt,Se,Pe,we,Tt,Pt.data):N.texSubImage3D(Nt,pe,ot,vt,kt,Se,Pe,we,Tt,ke,Pt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,ot,vt,Se,Pe,Tt,ke,Pt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,ot,vt,Pt.width,Pt.height,Tt,Pt.data):N.texSubImage2D(N.TEXTURE_2D,pe,ot,vt,Se,Pe,Tt,ke,Pt);N.pixelStorei(N.UNPACK_ROW_LENGTH,dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Sn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,sr),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,jr),pe===0&&V.generateMipmaps&&N.generateMipmap(Nt),Y.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ge.setTextureCube(E,0):E.isData3DTexture?ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ge.setTexture2DArray(E,0):ge.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){w=0,P=0,D=null,Y.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Tp={type:"change"},Lu={type:"start"},Ap={type:"end"},Lc=new Fi,wp=new Yt,Wv=Math.cos(70*Bs.DEG2RAD),Kt=new T,vn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Iu=1e-6,Dc=class extends Xo{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Bn,this._lastTargetPosition=new T,this._quat=new Bn().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new T,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new T,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yv.bind(this),this._onPointerDown=Xv.bind(this),this._onPointerUp=qv.bind(this),this._onContextMenu=e1.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Jv.bind(this),this._onTouchStart=jv.bind(this),this._onTouchMove=Qv.bind(this),this._onMouseDown=$v.bind(this),this._onMouseMove=Zv.bind(this),this._interceptControlDown=t1.bind(this),this._interceptControlUp=n1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tp),this.update(),this.state=St.NONE}update(e=null){let t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Kt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lc.origin.copy(this.object.position),Lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lc.direction))<Wv?this.object.lookAt(this.target):(wp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lc.intersectPlane(wp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Iu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Iu||this._lastTargetPosition.distanceToSquared(this.target)>Iu?(this.dispatchEvent(Tp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Kt.copy(s).sub(this.target);let r=Kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Xv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Yv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function qv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ap),this.state=St.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $v(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=St.DOLLY;break;case os.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}break;case os.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Lu)}function Zv(n){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Kv(n){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(n.preventDefault(),this.dispatchEvent(Lu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ap))}function Jv(n){this.enabled!==!1&&this._handleKeyDown(n)}function jv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=St.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=St.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Lu)}function Qv(n){switch(this._trackPointer(n),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=St.NONE}}function e1(n){this.enabled!==!1&&n.preventDefault()}function t1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nc=class extends ws{constructor(){super();let e=new Mt;e.deleteAttribute("uv");let t=new Fe({side:qt}),i=new Fe,s=new Ns(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new He(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new si(e,i,6),a=new ft;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new He(e,Wr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new He(e,Wr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new He(e,Wr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new He(e,Wr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new He(e,Wr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new He(e,Wr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Wr(n){return new Ho({color:0,emissive:16777215,emissiveIntensity:n})}var Rp=[{value:"38.90",unit:"m",label:"Overall length",zh:"机长"},{value:"35.80",unit:"m",label:"Wingspan",zh:"翼展"},{value:"11.95",unit:"m",label:"Tail height",zh:"全机高"},{value:"4,075–5,555",unit:"km",label:"Range · STD / ER",zh:"航程"}],vi=[{id:"comac",index:"01",name:"COMAC Prototype",zh:"商飞原型",note:"B-001A · 2017",accent:"#13a592",swatch:"linear-gradient(135deg,#0f8c83 0%,#0b6f9d 46%,#eef4f5 47%,#eef4f5 100%)"},{id:"chinaEastern",index:"02",name:"China Eastern",zh:"中国东方航空",note:"B-919A · 2022",accent:"#2f6fb5",swatch:"linear-gradient(135deg,#d32236 0%,#d32236 21%,#1f5194 22%,#1f5194 43%,#f3f6f7 44%,#f3f6f7 100%)"},{id:"brocade",index:"03",name:"Cloud Brocade",zh:"云锦",note:"Concept livery",accent:"#e2b36a",swatch:"linear-gradient(135deg,#09263d 0%,#0e4d62 45%,#e3b369 46%,#e3b369 60%,#12364e 61%,#09263d 100%)"}],Uc=[{id:"overview",label:"Overview",zh:"全景",key:"1",icon:"overview",pos:[51.5,17.8,50.4],target:[.5,4.3,0]},{id:"profile",label:"Profile",zh:"侧视",key:"2",icon:"profile",pos:[.5,6.8,87.5],target:[0,4.6,0]},{id:"planform",label:"Planform",zh:"俯视",key:"3",icon:"planform",pos:[.07,79,.07],target:[0,4,0]},{id:"nose",label:"Flight deck",zh:"机头",key:"4",icon:"nose",pos:[29.5,8.2,14],target:[12,4.8,0]},{id:"tail",label:"Empennage",zh:"尾翼",key:"5",icon:"tail",pos:[-35,12.5,24],target:[-11.5,5.8,0]},{id:"low",label:"Gear view",zh:"起落架",key:"6",icon:"low",pos:[34,4.7,27.5],target:[4.2,3.4,0]}],Mi=[{id:"leap",num:"01",short:"LEAP-1C",kicker:"PROPULSION · 动力",title:"LEAP-1C turbofan",zh:"LEAP-1C 涡轮风扇发动机",body:"Two CFM LEAP-1C high-bypass engines hang beneath the C919’s wings. Each turns a 78-inch fan inside a 2.5 m-diameter, 5.2 m-long integrated nacelle and is rated to 31,000 lbf take-off thrust — modern propulsion at the heart of the aircraft’s efficiency story.",facts:["31,000 lbf · max thrust","78 in fan","2 × underwing"],anchor:[5.4,2.85,7.05],view:{pos:[24.5,7.6,21.5],target:[5.2,2.85,5.7]}},{id:"winglet",num:"02",short:"Winglet",kicker:"AERODYNAMICS · 气动",title:"Blended winglet",zh:"融合式翼梢小翼",body:"A blended tip curls smoothly up and out of the supercritical wing, softening the tip vortex. It is lower and more gently canted than the A320neo’s sharklet, and takes the span to 35.80 m from tip to tip.",facts:["35.80 m span","Supercritical wing","Blended tip"],anchor:[-2.75,4.95,17.2],view:{pos:[-13.5,9.4,32.5],target:[-2.8,4.9,17]}},{id:"cockpit",num:"03",short:"Flight deck",kicker:"FLIGHT DECK · 驾驶舱",title:"Quiet-dark flight deck",zh:"静暗驾驶舱",body:"The modern flight deck pairs integrated sidestick controllers with five 15.4-inch high-resolution displays. A considered “quiet-dark” design is intended to keep pilot workload low.",facts:["5 × 15.4 in displays","Sidestick","Quiet-dark design"],anchor:[16.8,5.2,1.02],view:{pos:[30.5,8.4,13.5],target:[15.6,4.75,0]}},{id:"gear",num:"04",short:"Landing gear",kicker:"UNDERCARRIAGE · 起落架",title:"Retractable tricycle gear",zh:"可收放前三点式起落架",body:"A twin-wheel nose unit and four-wheel main bogies carry the C919 on the ground. COMAC’s public dimensions list a 7.62 m main-wheel track and a 13.47 m wheelbase.",facts:["7.62 m main track","13.47 m wheelbase","Retractable tricycle"],anchor:[14.17,.8,.56],view:{pos:[27.5,4.9,21],target:[7.2,2.25,0]}},{id:"cabin",num:"05",short:"Cabin",kicker:"PASSENGER CABIN · 客舱",title:"Single-aisle, six abreast",zh:"单通道 3-3 客舱",body:"The C919 is offered with 158–192 seats across several layouts, typically six abreast in economy. Standard-range and extended-range versions are designed for 4,075 km and 5,555 km respectively.",facts:["158–192 seats","3–3 economy","4,075–5,555 km"],anchor:[9.55,4.82,1.85],view:{pos:[24,8.7,20],target:[8.6,4.5,.8]}},{id:"wing",num:"06",short:"Main wing",kicker:"HIGH-LIFT SYSTEM · 机翼",title:"Supercritical main wing",zh:"超临界机翼",body:"A low-drag supercritical airfoil, swept 25° at the quarter chord and about 129 m² in area, works with leading-edge slats and trailing-edge flaps. A trailing-edge kink just outboard of each engine deepens the inboard wing for the main gear and flaps.",facts:["129 m² wing","25° sweep","Supercritical airfoil"],anchor:[2.35,4.05,9],view:{pos:[18,11.8,25],target:[1,4.1,6]}}],Cp=[{label:"COMAC · C919 Ramp Servicing Operations Information (RSOI)",url:"http://www.comac.cc/fujian/c919rsoi.pdf"},{label:"COMAC · C919 Aeroplane Characteristics for Airport Planning (ACAP)",url:"http://www.comac.cc/fujian/c919acap_cn.pdf"},{label:"CFM International · The LEAP engine family",url:"https://www.cfmaeroengines.com/leap"},{label:"COMAC · C919 Airport Operations Guide",url:"http://www.comac.cc/fujian/C919zhinan.pdf"}],bi=[{id:"fan",num:"01",short:"Fan",title:"Fan & spinner",zh:"风扇与整流锥",body:"Wide-chord fan blades pull air into the engine. Most of that air bypasses the core to make thrust; the remainder is swallowed by the compressor. The spinner’s spiral gives the rotation a visible reference.",facts:["78 in · fan diameter","Bypass ratio ≈ 11:1","20 blades on this model"]},{id:"booster",num:"02",short:"Booster",title:"Booster / LP compressor",zh:"增压级 / 低压压气机",body:"Three booster stages give the core air its first pressure rise. They turn with the fan on the low-pressure spool, driven from the rear by the low-pressure turbine.",facts:["3 stages","LP spool","Feeds the HP compressor"]},{id:"hpc",num:"03",short:"HP comp",title:"High-pressure compressor",zh:"高压压气机",body:"Alternating rotor and stator rows squeeze the core air further, raising its pressure and temperature before combustion. The HPC has its own high-pressure spool and turns faster than the fan.",facts:["7 rows shown","HP spool","Driven by the HPT"]},{id:"combustor",num:"04",short:"Combustor",title:"Annular combustor",zh:"环形燃烧室",body:"Fuel nozzles spray atomised fuel into the annular chamber, where it burns continuously. The hot gas leaving the combustor is the energy source for both turbines — and, through them, the fan and compressors.",facts:["16 fuel nozzles","Continuous combustion","Hottest gas path"]},{id:"hpt",num:"05",short:"HP turb",title:"High-pressure turbine",zh:"高压涡轮",body:"The first turbine stages sit immediately behind the combustor and extract energy from the hottest gas. Through the outer HP shaft they drive the high-pressure compressor at the front of the core.",facts:["2 stages shown","HP spool","Turns the HPC"]},{id:"lpt",num:"06",short:"LP turb",title:"Low-pressure turbine",zh:"低压涡轮",body:"A larger multi-stage turbine takes the remaining energy from the gas and turns the inner LP shaft. That shaft runs all the way forward to drive the booster and the big fan.",facts:["4 stages shown","LP spool","Drives fan + booster"]},{id:"exhaust",num:"07",short:"Exhaust",title:"Exhaust & bypass duct",zh:"尾喷管与涵道",body:"Core gas leaves through the central exhaust nozzle, while the fan air that bypassed the core leaves around it. The combination of both streams produces the engine’s thrust.",facts:["Core nozzle + plug","Bypass stream","Two-stream exhaust"]}],ea=[{id:"c158",label:"158",name:"158 · two-class",business:{rows:2,pitch:38},economy:{rows:25,pitch:32}},{id:"c164",label:"164",name:"164 · two-class (China Eastern)",business:{rows:2,pitch:41},economy:{rows:26,pitch:30}},{id:"c168",label:"168",name:"168 · single-class",business:null,economy:{rows:28,pitch:32}},{id:"c174",label:"174",name:"174 · single-class",business:null,economy:{rows:29,pitch:30}}],hs="c164",Gn=[{id:"layout",group:"cabin",num:"C1",short:"Layout",kicker:"CABIN · 客舱布局",title:"Cabin layout",zh:"客舱座位布局",body:"",facts:[],anchor:[1,4.95,0],view:{pos:[-9.5,31,15.5],target:[1.4,3.4,0]}},{id:"front",group:"cabin",num:"C2",short:"Forward",kicker:"FORWARD CABIN · 前舱",title:"Forward galley & business",zh:"前厨房与公务舱",body:"Behind the flight-deck door are the forward galley on the right, a lavatory on the left and the L1/R1 doors. In two-class layouts business class follows, 2-2 with wide armrests; China Eastern’s cradle-style seats recline to about 120°.",facts:["2-2 business","38–41 in pitch","Galley + lavatory"],anchor:[14.05,4.55,-1.1],view:{pos:[7.4,8.6,5.8],target:[12.4,3.4,0]}},{id:"economy",group:"cabin",num:"C3",short:"Economy",kicker:"MAIN CABIN · 经济舱",title:"Six-abreast economy",zh:"3-3 经济舱",body:"Six abreast, 3-3, either side of one aisle. The cabin is about 3.9 m wide and 2.25 m high, and COMAC used the extra width to make the middle seat about 18.5 in (47 cm) wide — half an inch more than on other single-aisles.",facts:["3-3 seating","18.5 in middle seat","30–32 in pitch"],anchor:[5.4,4.3,1.55],view:{pos:[-1.6,8.2,4.8],target:[5,3.4,0]}},{id:"exits",group:"cabin",num:"C4",short:"Exits",kicker:"DOORS & EXITS · 舱门与应急出口",title:"Doors & overwing exits",zh:"登机门与翼上应急出口",body:"Two floor-level doors on each side — L1/R1 forward and L2/R2 aft, each with an evacuation slide — and two upward-hinging overwing emergency exits per side over the wing box. The rows beside the overwing exits are spaced wider to keep the escape path clear.",facts:["4 doors","4 overwing exits","Slides at doors"],anchor:[.7,4.45,1.85],view:{pos:[.7,8.4,-5.4],target:[.7,3.5,1.3]}},{id:"aft",group:"cabin",num:"C5",short:"Aft",kicker:"AFT CABIN · 后舱",title:"Aft galley & lavatories",zh:"后厨房与洗手间",body:"The aft galley runs across the narrowing tail ahead of the rear pressure bulkhead, with two lavatories just forward of the L2/R2 doors. With the forward one, the cabin has three lavatories.",facts:["3 lavatories","Aft galley","L2 / R2 doors"],anchor:[-11.55,4.65,1.1],view:{pos:[-5.8,8.6,4.8],target:[-12,3.4,0]}},{id:"deck",group:"deck",num:"F1",short:"Flight deck",kicker:"FLIGHT DECK · 驾驶舱",title:"Two-crew flight deck",zh:"双人制驾驶舱",body:"Two pilots sit behind four large windshield panes — two broad windshields and one side window each — instead of the usual six. The deck is light grey with cream leather seats; fly-by-wire controls, integrated side-sticks, five 15.4-inch displays and a “quiet-dark” philosophy keep it uncluttered, and an observer seat folds down behind.",facts:["2 crew + observer","4-pane windshield","Fly-by-wire"],anchor:[15.9,4.95,.62],view:{pos:[15.3,5.16,0],target:[17.7,4.62,0]}},{id:"panel",group:"deck",num:"F2",short:"Displays",kicker:"MAIN PANEL · 主仪表板",title:"Five displays in a T",zh:"5 块显示器 T 型布局",body:"Five 15.4-inch LCDs form a T. Each pilot has a primary flight display outboard and a navigation display inboard; the fifth, low in the centre, shows systems pages and electronic checklists. Any screen can take over another’s format. Between the inner screens sit the standby instrument and the landing-gear lever.",facts:["5 × 15.4 in LCD","T layout","Standby + gear lever"],anchor:[17.24,4.5,-.66],view:{pos:[16.25,4.82,-.3],target:[17.3,4.22,-.1]}},{id:"glareshield",group:"deck",num:"F3",short:"Glareshield",kicker:"GLARESHIELD · 遮光板",title:"Glareshield & HUD",zh:"遮光板与平视显示器",body:"Along the glareshield: the flight control panel for autopilot and autothrust (speed, heading, altitude, vertical speed) in the centre, an EFIS control panel for each pilot, and master warning and caution lights at each end. Above each seat, a head-up display combiner can fold down in front of the pilot.",facts:["Flight control panel","EFIS panels","Head-up display"],anchor:[17.2,4.68,0],view:{pos:[16.25,4.85,.32],target:[17.25,4.6,-.1]}},{id:"overhead",group:"deck",num:"F4",short:"Overhead",kicker:"OVERHEAD PANEL · 顶板",title:"Forward & aft overhead",zh:"前顶板与后顶板",body:"Flight-control, navigation-source, air-conditioning, electrical, wiper, lighting, windshield and wing anti-ice, APU-start and engine-start switches live overhead. In the “quiet-dark” scheme nothing is lit when every system is normal.",facts:["Forward + aft panel","Quiet-dark","APU / engine start"],anchor:[16.2,5.55,.25],view:{pos:[16.85,4.6,-.38],target:[16.05,5.65,.05]}},{id:"pedestal",group:"deck",num:"F5",short:"Pedestal",kicker:"CENTRE PEDESTAL · 中央操纵台",title:"Centre pedestal",zh:"中央操纵台",body:"The forward pedestal carries the two thrust levers, the speedbrake and flap levers and the radio and communication panels. Further aft are the parking brake, cockpit-door lock and ram-air turbine switches.",facts:["2 thrust levers","Flaps · speedbrake","Park brake · RAT"],anchor:[16.55,4.32,0],view:{pos:[15.95,5.05,-.5],target:[16.55,4.15,0]}},{id:"sidestick",group:"deck",num:"F6",short:"Side-stick",kicker:"SIDE CONSOLES · 侧操纵台",title:"Side-sticks & EFB",zh:"侧杆与电子飞行包",body:"An integrated side-stick on each outboard console flies the aircraft through the fly-by-wire system, with the nose-wheel steering tiller beside it. An electronic flight bag on each side console holds charts and performance data, and a fold-out table sits in front of each pilot.",facts:["Side-stick × 2","Steering tiller","EFB"],anchor:[16.72,4.42,-1],view:{pos:[15.95,4.95,-.25],target:[16.75,4.25,-.98]}}];var ta=new T;function Wn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ta.copy(e),ta[i]=0,ta.normalize();let c=.5*o/(o+a),h=1-ta.angleTo(n)/l;return Math.sign(ta[t])===1?h*c:a/(o+a)+c+c*(1-h)}var na=class n extends Mt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new T,c=new T,h=new T(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new T,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[y+0]=Wn(_,c,"z","y",r,i),f[y+1]=1-Wn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-Wn(_,c,"z","y",r,i),f[y+1]=1-Wn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-Wn(_,c,"x","z",r,e),f[y+1]=Wn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[y+0]=1-Wn(_,c,"x","z",r,e),f[y+1]=1-Wn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[y+0]=1-Wn(_,c,"x","y",r,e),f[y+1]=1-Wn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=Wn(_,c,"x","y",r,e),f[y+1]=1-Wn(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Xs=3.32,Ip=3.5,Si=15.05,aa=-14.78,Ws=.0254,ia={x:13.45,w:.98},i1={x:-13.45,w:.84},Pp=[{x:2.05,w:.52},{x:-.65,w:.52}],sa={x0:-12.02,x1:-11.04},Xr={x0:-14.72,x1:-13.96},ra=new ft;function sn(n,e){let t=new He(n,e);return t.castShadow=!1,t.receiveShadow=!1,t.userData.noOcclude=!0,t}function Et(n,e,[t,i,s],[r,o,a],l=0,c=0){let h=sn(new Mt(t,i,s),e);return h.position.set(r,o,a),h.rotation.set(0,c,l),n.add(h),h}function us(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let r=new Cs(i);return r.colorSpace=Xt,r.anisotropy=4,r}function Lp(){let n=(e,t=.7,i=.05,s={})=>new Fe({color:e,roughness:t,metalness:i,...s});return{carpet:n(3425886,.95,0,{emissive:791840,emissiveIntensity:.4}),aisleCarpet:n(5203588,.95,0,{emissive:1055786,emissiveIntensity:.4}),seatY:n(2576783,.82,0,{emissive:728893,emissiveIntensity:.45}),seatJ:n(8084037,.55,.05,{emissive:2759184,emissiveIntensity:.35}),headrest:n(15525590,.8,0,{emissive:3157026,emissiveIntensity:.3}),seatFrame:n(9344927,.42,.6),armrest:n(3883336,.6,.2),galley:n(13883354,.34,.55,{emissive:2106408,emissiveIntensity:.3}),galleyPanel:n(15658730,.6,.05,{emissive:2763304,emissiveIntensity:.3}),trolley:n(11449787,.4,.6),lav:n(15921644,.55,.02,{emissive:2894632,emissiveIntensity:.3}),lavDoor:n(13223096,.6,.02),partition:n(15065560,.7,.02,{emissive:2696991,emissiveIntensity:.3}),curtain:n(2241615,.9,0),exitStrip:new Ct({color:15775045,toneMapped:!1}),doorStrip:new Ct({color:14702415,toneMapped:!1}),deckFloor:n(3817284,.95,.02),panel:n(2040615,.6,.25),coaming:n(1448220,.95,.05),panelLight:n(3818315,.58,.25),console:n(3094077,.6,.22),pilotSeat:n(4014922,.72,.05,{emissive:1119255,emissiveIntensity:.4}),seatCream:n(14273716,.6,.02,{emissive:3025442,emissiveIntensity:.35}),pilotSheep:n(13223615,.98,0,{emissive:2631466,emissiveIntensity:.3}),consoleLight:n(10331047,.6,.22,{emissive:1382426,emissiveIntensity:.3}),metal:n(10134699,.35,.8),black:n(1119255,.5,.2),grip:n(1711393,.65,.1),warning:new Ct({color:16726832,toneMapped:!1}),caution:new Ct({color:16756768,toneMapped:!1}),hudGlass:new Cn({color:10479816,roughness:.05,metalness:0,transmission:0,transparent:!0,opacity:.22,side:ht,depthWrite:!1})}}var Du=class{constructor(){this.parts=new Map}add(e,t,i,s){this.parts.has(e)||this.parts.set(e,{geo:t,mat:i,matrices:[]}),this.parts.get(e).matrices.push(s.clone())}build(e){for(let{geo:t,mat:i,matrices:s}of this.parts.values()){let r=new si(t,i,s.length);s.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=!1,r.receiveShadow=!1,r.userData.noOcclude=!0,e.add(r)}}};function oa(n,e,t,i=0){return ra.position.set(n,e,t),ra.rotation.set(0,0,i),ra.scale.set(1,1,1),ra.updateMatrix(),ra.matrix}var Oc={economy:{depth:.46,cushionY:.43,cushionT:.1,backH:.74,backT:.08,tilt:.2,arm:.05},business:{depth:.56,cushionY:.44,cushionT:.14,backH:.86,backT:.12,tilt:.24,arm:.12}};function s1(){let n=new Map;return(e,t)=>(n.has(e)||n.set(e,t()),n.get(e))}function r1(n,e,t,i,s,r,o,a){let l=Oc[i],c=Xs,h=i==="business"?t.seatJ:t.seatY,u=o+l.arm,d=[o+l.arm/2],f=[];for(let y of r){let b=u+y/2;f.push(b),u+=y+l.arm,d.push(u-l.arm/2)}let p=a;for(let y=0;y<r.length;y++){let b=r[y],x=p*f[y],A=`${i}-${b.toFixed(3)}`,w=e(`c-${A}`,()=>new Mt(l.depth,l.cushionT,b));n.add(`c-${A}`,w,h,oa(s,c+l.cushionY,x));let P=e(`b-${A}`,()=>new Mt(l.backT,l.backH,b)),D=s-l.depth/2,S=c+l.cushionY+l.cushionT/2;n.add(`b-${A}`,P,h,oa(D-Math.sin(l.tilt)*l.backH*.5-l.backT/2,S+Math.cos(l.tilt)*l.backH*.5,x,l.tilt));let M=e(`h-${A}`,()=>new Mt(l.backT+.012,.2,b*.84));n.add(`h-${A}`,M,t.headrest,oa(D-Math.sin(l.tilt)*(l.backH-.12)-l.backT/2+.004,S+Math.cos(l.tilt)*(l.backH-.12),x,l.tilt))}let _=e(`arm-${i}`,()=>new Mt(l.depth*.9,.05,l.arm*(i==="business"?.9:1)));for(let y of d)n.add(`arm-${i}`,_,t.armrest,oa(s-.02,c+.64,p*y));let g=d[d.length-1]-d[0],m=e(`leg-${i}-${g.toFixed(2)}`,()=>new Mt(l.depth*.7,.05,g));return n.add(`leg-${i}-${g.toFixed(2)}`,m,t.seatFrame,oa(s,c+.2,p*(d[0]+g/2))),d[d.length-1]}function Dp(n,e,t){let i=new et;i.name=`cabin-layout-${e.id}`;let s=Xs,r=new Du,o=s1(),a=(A,w=s+.64)=>t(A,w)-.08,l=[],c=0;{let A=[];for(let M=Si;M>=aa;M-=.25)A.push(M);A.push(aa);let w=[],P=[];A.forEach((M,L)=>{let k=t(M,s+.02)-.03;if(w.push(M,s,-k,M,s,k),L>0){let I=(L-1)*2;P.push(I,I+1,I+2,I+1,I+3,I+2)}});let D=new tt;D.setAttribute("position",new Ne(w,3)),D.setIndex(P),D.computeVertexNormals();let S=sn(D,n.carpet);S.name="cabin-floor",i.add(S),D.attributes.normal.getY(0)<0&&(D.setIndex(P.map((M,L)=>P[L-L%3+[0,2,1][L%3]])),D.computeVertexNormals())}let h=ia.x+ia.w/2+.04,u=Si-.04;{let A=-Math.min(a((h+u)/2,s+1),1.75),w=-.42,P=Math.abs(A-w),D=u-h;Et(i,n.galleyPanel,[D,2,P],[(h+u)/2,s+1,(A+w)/2]),Et(i,n.galley,[.02,.06,P-.06],[h-.005,s+1.02,(A+w)/2]);for(let M=0;M<2;M++){let L=w-.24-M*.42;Math.abs(L)>Math.abs(A)-.2||Et(i,n.trolley,[.03,.95,.36],[h-.012,s+.5,L])}for(let M=0;M<3;M++){let L=w-.2-M*.38;Math.abs(L)>Math.abs(A)-.15||Et(i,n.galley,[.025,.32,.32],[h-.01,s+1.45,L])}let S=Math.min(a((h+u)/2,s+1),1.6);Et(i,n.lav,[D,2,S-.42],[(h+u)/2,s+1,(S+.42)/2]),Et(i,n.lavDoor,[.02,1.8,.56],[h-.005,s+.92,.42+.34])}let d=[18*Ws,18.5*Ws,18*Ws],f=[21*Ws,21*Ws],p=ia.x-ia.w/2-.22,_=1,g=(A,w)=>{let P=Oc[A],D=A==="business"?f:d,S=D.reduce((k,I)=>k+I,0)+P.arm*(D.length+1),M=A==="business"?.33:.25,L=a(w-.25)-(M+S);L<0&&(M=Math.max(.19,M+L));for(let k of[1,-1])r1(r,o,n,A,w,D,M,k);l.push({num:_,kind:A,x:w}),_+=1,c+=D.length*2};if(e.business){let A=e.business.pitch*Ws,w=Oc.business.depth;for(let D=0;D<e.business.rows;D++)g("business",p-w/2),p-=A;let P=p+A-w-.32;for(let D of[1,-1]){let S=Math.min(a(P),1.8);Et(i,n.partition,[.05,1.25,S-.42],[P,s+.63,D*((S+.42)/2)])}p=P-.12,_=31}let m=e.economy.pitch*Ws,y=Oc.economy.depth,b=.36;for(let A=0;A<e.economy.rows;A++){let w=p-y/2;for(let P of Pp){let D=P.x+.18,S=P.x-.18,M=w+y/2,L=w-y/2-b;M>S&&L<D&&(w=S-y/2)}g("economy",w),p=w+y/2-m}let x=l[l.length-1].x-y/2-b;for(let A of Pp)for(let w of[1,-1]){let P=a(A.x,s+.05);Et(i,n.exitStrip,[.05,.006,P-.25],[A.x,s+.006,w*((P+.25)/2)])}for(let A of[ia,i1])for(let w of[1,-1]){let P=a(A.x,s+.05);Et(i,n.doorStrip,[A.w,.006,.05],[A.x,s+.006,w*(P-.04)])}for(let A of[1,-1]){let w=(sa.x0+sa.x1)/2,P=Math.min(a(w,s+1),1.65),D=Et(i,n.lav,[sa.x1-sa.x0,2,P-.4],[w,s+1,A*((P+.4)/2)]);D.name="aft-lavatory",Et(i,n.lavDoor,[.02,1.8,.52],[sa.x1+.005,s+.92,A*(.4+.34)])}{let A=(Xr.x0+Xr.x1)/2,w=t(A,s+.9)-.12;Et(i,n.galleyPanel,[Xr.x1-Xr.x0,1.85,w*2],[A,s+.93,0]),Et(i,n.galley,[.02,.06,w*2-.1],[Xr.x1+.005,s+1,0]);for(let P=-2;P<=2;P++)Math.abs(P*.4)>w-.25||Et(i,n.trolley,[.03,.95,.34],[Xr.x1+.012,s+.5,P*.4])}return r.build(i),i.userData.seatCount=c,i.userData.rows=l,i.userData.lastRowBack=x,i}function Nu(n,e,t,i,s,r,{floor:o,top:a,door:l=null,thickness:c=.06}){let h=new _i,u=40,d=[];for(let p=0;p<=u;p++){let _=o+(a-o)*p/u;d.push([t(e,_)-.04,_])}h.moveTo(-d[0][0],o);for(let[p,_]of d)h.lineTo(p,_);for(let p=d.length-1;p>=0;p--)h.lineTo(-d[p][0],d[p][1]);if(h.closePath(),l){let p=new Is;p.moveTo(-l.w/2,o+.001),p.lineTo(l.w/2,o+.001),p.lineTo(l.w/2,o+l.h),p.lineTo(-l.w/2,o+l.h),p.closePath(),h.holes.push(p)}let f=new Bi(h,{depth:c,bevelEnabled:!1});return f.rotateY(Math.PI/2),f.translate(e-c/2,0,0),sn(f,n)}function Bc(n,e,t){n.fillStyle="#05080b",n.fillRect(0,0,e,t)}function o1(){return us(512,320,(n,e,t)=>{Bc(n,e,t);let i=e*.5,s=t*.5;n.save(),n.beginPath(),n.rect(e*.22,t*.12,e*.56,t*.76),n.clip(),n.translate(i,s+10),n.rotate(-.08),n.fillStyle="#2b78c8",n.fillRect(-400,-400,800,400),n.fillStyle="#7a4b25",n.fillRect(-400,0,800,400),n.strokeStyle="#ffffff",n.lineWidth=2,n.beginPath(),n.moveTo(-400,0),n.lineTo(400,0);for(let r of[-40,-20,20,40])n.moveTo(-30,r),n.lineTo(30,r);n.stroke(),n.restore(),n.strokeStyle="#ffd400",n.lineWidth=5,n.beginPath(),n.moveTo(i-70,s),n.lineTo(i-25,s),n.moveTo(i+25,s),n.lineTo(i+70,s),n.stroke(),n.strokeStyle="#33e05a",n.lineWidth=3,n.beginPath(),n.moveTo(i-60,s-6),n.lineTo(i+60,s-6),n.moveTo(i+4,s-70),n.lineTo(i+4,s+60),n.stroke();for(let[r,o,a]of[[e*.04,"SPD","250"],[e*.82,"ALT","12000"]]){n.fillStyle="#39434c",n.fillRect(r,t*.12,e*.14,t*.76),n.strokeStyle="#ffffff",n.lineWidth=1.5,n.font="16px Arial",n.fillStyle="#ffffff";for(let l=-3;l<=3;l++){let c=s+l*34;n.beginPath(),n.moveTo(r+(o==="SPD"?e*.12:0),c),n.lineTo(r+(o==="SPD"?e*.14:e*.02),c),n.stroke()}n.fillStyle="#000",n.fillRect(r+4,s-16,e*.14-8,32),n.strokeStyle="#ffd400",n.strokeRect(r+4,s-16,e*.14-8,32),n.fillStyle="#ffffff",n.font="bold 22px Arial",n.textAlign="center",n.fillText(a,r+e*.07,s+8)}n.fillStyle="#0b1117",n.fillRect(0,0,e,t*.1),n.font="bold 18px Arial",n.textAlign="center",n.fillStyle="#33e05a",["SPD","HDG","ALT","AP1"].forEach((r,o)=>n.fillText(r,e*(.14+o*.24),t*.075)),n.fillStyle="#d7dde2",n.font="18px Arial",n.fillText("270",i,t*.97)})}function a1(){return us(512,320,(n,e,t)=>{Bc(n,e,t);let i=e*.5,s=t*.93;n.strokeStyle="#e6ecef",n.lineWidth=2,n.beginPath(),n.arc(i,s,t*.78,Math.PI*1.18,Math.PI*1.82),n.stroke(),n.setLineDash([6,8]),n.beginPath(),n.arc(i,s,t*.4,Math.PI*1.18,Math.PI*1.82),n.stroke(),n.setLineDash([]);for(let r=1.2;r<=1.81;r+=.05){let o=t*.78;n.beginPath(),n.moveTo(i+Math.cos(r*Math.PI)*o,s+Math.sin(r*Math.PI)*o),n.lineTo(i+Math.cos(r*Math.PI)*(o-10),s+Math.sin(r*Math.PI)*(o-10)),n.stroke()}n.strokeStyle="#ff3cf2",n.lineWidth=3,n.beginPath(),n.moveTo(i,s-10),n.lineTo(i+40,s-120),n.lineTo(i+10,s-220),n.stroke(),n.fillStyle="#ffffff",n.font="14px Arial";for(let[r,o,a]of[[i+40,s-120,"PD201"],[i+10,s-220,"SASAN"]])n.strokeStyle="#ffffff",n.strokeRect(r-5,o-5,10,10),n.fillText(a,r+10,o+4);n.fillStyle="rgba(54,214,90,0.55)",n.beginPath(),n.ellipse(i-120,s-150,38,18,-.4,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,214,0,0.55)",n.beginPath(),n.ellipse(i-118,s-152,16,8,-.4,0,Math.PI*2),n.fill(),n.strokeStyle="#ffd400",n.lineWidth=3,n.beginPath(),n.moveTo(i,s-22),n.lineTo(i,s+4),n.moveTo(i-14,s-12),n.lineTo(i+14,s-12),n.stroke(),n.fillStyle="#33e05a",n.font="bold 16px Arial",n.textAlign="left",n.fillText("GS 412  TAS 428",12,22),n.textAlign="right",n.fillText("ARC 40",e-12,22)})}function l1(){return us(512,320,(n,e,t)=>{Bc(n,e,t),n.lineWidth=3;let i=(s,r,o,a,l)=>{n.strokeStyle="#d6dde2",n.beginPath(),n.arc(s,r,o,Math.PI*.8,Math.PI*2.05),n.stroke(),n.strokeStyle="#ff3b30",n.beginPath(),n.arc(s,r,o,Math.PI*1.95,Math.PI*2.05),n.stroke();let c=Math.PI*(.8+1.25*a);n.strokeStyle="#33e05a",n.beginPath(),n.moveTo(s,r),n.lineTo(s+Math.cos(c)*o,r+Math.sin(c)*o),n.stroke(),n.fillStyle="#33e05a",n.font="bold 18px Arial",n.textAlign="center",n.fillText((a*100).toFixed(1),s+o*.15,r+o*.62),n.fillStyle="#9fb0bb",n.font="14px Arial",n.fillText(l,s,r-o-8)};i(e*.17,t*.3,44,.82,"N1"),i(e*.43,t*.3,44,.82,"N1"),i(e*.17,t*.72,34,.55,"EGT"),i(e*.43,t*.72,34,.56,"EGT"),n.textAlign="left",n.font="bold 16px Arial",n.fillStyle="#33e05a",n.fillText("FOB 14 200 KG",e*.62,t*.18),n.fillStyle="#d6dde2",n.font="15px Arial",["FLAP 0","GEAR UP","CAB ALT 6400 FT","CKPT DOOR LOCKED"].forEach((s,r)=>n.fillText(s,e*.62,t*(.36+r*.12))),n.strokeStyle="#3b4650",n.lineWidth=1,n.strokeRect(e*.6,t*.08,e*.37,t*.84)})}function c1(){return us(512,320,(n,e,t)=>{Bc(n,e,t),n.fillStyle="#9fb0bb",n.font="bold 18px Arial",n.textAlign="center",n.fillText("HYDRAULIC",e/2,30),n.lineWidth=4,[["SYS 1","#33e05a"],["SYS 2","#33e05a"],["SYS 3","#33e05a"]].forEach(([s,r],o)=>{let a=e*(.22+o*.28);n.strokeStyle=r,n.beginPath(),n.moveTo(a,70),n.lineTo(a,250),n.stroke(),n.fillStyle=r,n.font="bold 18px Arial",n.fillText(s,a,60),n.fillText("3000",a,280),n.strokeRect(a-26,130,52,40)}),n.fillStyle="#d6dde2",n.font="14px Arial",n.fillText("ELEC · HYD · FUEL · ECS · DOORS · CHECKLIST",e/2,t-10)})}function h1(){return us(256,180,(n,e,t)=>{n.fillStyle="#f3f1ea",n.fillRect(0,0,e,t),n.strokeStyle="#2d5d9a",n.lineWidth=3,n.beginPath(),n.moveTo(30,t-30),n.lineTo(e-40,40),n.stroke(),n.strokeStyle="#b44",n.lineWidth=1;for(let i=0;i<6;i++)n.beginPath(),n.arc(e*.6,t*.45,12+i*12,0,Math.PI*2),n.stroke();n.fillStyle="#1b2733",n.font="bold 13px Arial",n.fillText("ZSPD  RWY 35L",10,18)})}function u1(){return us(512,900,(n,e,t)=>{n.fillStyle="#2a2e32",n.fillRect(0,0,e,t);let i=(()=>{let o=7;return()=>(o=(o*9301+49297)%233280)/233280})(),s=13,r=t/s;for(let o=0;o<s;o++){let a=o*r;n.strokeStyle="#4b5258",n.lineWidth=2,n.strokeRect(6,a+5,e-12,r-10);for(let h of[e/3,2*e/3])n.beginPath(),n.moveTo(h,a+5),n.lineTo(h,a+r-5),n.stroke();let l=9,c=(e-12)/l;for(let h=0;h<l;h++){let u=6+h*c+c/2,d=a+r/2+4,f=i();if(o<2&&f<.45){let p=f<.12?"#ff4136":f<.3?"#ffb020":"#f4f1e8";n.fillStyle="#121518",n.fillRect(u-c*.36,d-r*.26,c*.72,r*.42),n.fillStyle=p,n.fillRect(u-c*.3,d-r*.2,c*.6,r*.14)}else f<.32?(n.fillStyle="#111417",n.fillRect(u-c*.34,d-r*.24,c*.68,r*.4),n.strokeStyle="#8d969c",n.lineWidth=1.5,n.strokeRect(u-c*.34,d-r*.24,c*.68,r*.4)):f<.75?(n.fillStyle="#c8cdd0",n.beginPath(),n.arc(u,d-2,c*.17,0,Math.PI*2),n.fill(),n.fillStyle="#e8ecee",n.fillRect(u-1.5,d-2-c*.3,3,c*.3)):(n.fillStyle="#16191c",n.beginPath(),n.arc(u,d-2,c*.2,0,Math.PI*2),n.fill(),n.strokeStyle="#e8ecee",n.lineWidth=2,n.beginPath(),n.moveTo(u,d-2),n.lineTo(u+c*.15,d-2-c*.12),n.stroke());n.fillStyle="rgba(232,236,238,0.55)",n.fillRect(u-c*.25,d+r*.24,c*.5,2)}}})}function Fc({w:n=256,h:e=256,head:t="",rows:i=5,cols:s=6,bg:r="#b9bec1"}={}){return us(n,e,o=>{o.fillStyle=r,o.fillRect(0,0,n,e);let a=10;t&&(o.fillStyle="#0b0f12",o.fillRect(12,a,n-24,40),o.fillStyle="#ffb347",o.font="bold 22px monospace",o.fillText(t,20,a+28),a+=52);let l=(n-20)/s,c=(e-a-10)/i;for(let h=0;h<i;h++)for(let u=0;u<s;u++)o.fillStyle="#1b1f23",o.fillRect(10+u*l+3,a+h*c+3,l-6,c-6),o.fillStyle="rgba(235,238,240,0.7)",o.fillRect(10+u*l+l*.3,a+h*c+c*.45,l*.4,2)})}function d1(){return us(1024,128,(n,e,t)=>{n.fillStyle="#2c3135",n.fillRect(0,0,e,t);let i=[["SPD","250",.12],["HDG","270",.32],["ALT","12000",.58],["V/S","+1500",.82]];for(let[s,r,o]of i){let a=o*e;n.fillStyle="#0a0f12",n.fillRect(a-70,16,140,44),n.fillStyle="#ffb347",n.font="bold 34px monospace",n.textAlign="center",n.fillText(r,a,50),n.fillStyle="#d9e0e4",n.font="bold 18px Arial",n.fillText(s,a,84),n.fillStyle="#c8cfd4",n.beginPath(),n.arc(a,108,13,0,Math.PI*2),n.fill()}for(let s of[.22,.45,.7,.93])for(let r of[22,66])n.fillStyle="#15191c",n.fillRect(s*e-26,r,52,32),n.fillStyle="#d9e0e4",n.fillRect(s*e-14,r+20,28,3),n.fillStyle="#33e05a",n.fillRect(s*e-12,r+5,24,4)})}function wt(n,e,[t,i,s],[r,o,a],l=0,c=.03){let h=sn(new na(t,i,s,3,Math.min(c,t/2.01,i/2.01,s/2.01)),e);return h.position.set(r,o,a),h.rotation.z=l,n.add(h),h}function Yr(n,e,t,i,s,r){let o=sn(new oi(t,i),new Ct({map:e,toneMapped:!1}));return o.position.copy(s),o.lookAt(r),n.add(o),o}function f1(n,e,t,i){let s=Ip,r=Math.sign(i)||1;for(let c of[-.17,.17])Et(n,e.metal,[.62,.03,.04],[t+.02,s+.015,i+c]);wt(n,e.black,[.4,.3,.34],[t,s+.18,i],0,.04),wt(n,e.seatCream,[.54,.12,.54],[t,s+.38,i],0,.05),wt(n,e.pilotSheep,[.48,.07,.46],[t+.01,s+.46,i],0,.035);let o=.2,a=c=>t-.27-Math.sin(o)*c,l=c=>s+.44+Math.cos(o)*c;wt(n,e.seatCream,[.15,.82,.52],[a(.41),l(.41),i],o,.06),wt(n,e.pilotSheep,[.05,.6,.38],[a(.38)+.085,l(.38),i],o,.025);for(let c of[-.24,.24])wt(n,e.seatCream,[.2,.62,.08],[a(.36)+.05,l(.36),i+c],o,.035);wt(n,e.seatCream,[.17,.26,.4],[a(.95)+.02,l(.95),i],o,.06);for(let c of[-.31,.31])Et(n,e.black,[.04,.26,.04],[t-.16,s+.58,i+c]),wt(n,e.seatCream,[.42,.07,.09],[t-.02,s+.72,i+c],0,.03)}function Np(n,e){let t=new et;t.name="flight-deck";let i=Ip,s={};{let U=[],W=[],q=0;for(let ue=Si;ue<=17.76;ue+=.12){let xe=e(ue,i+.02)-.03;if(U.push(ue,i,xe,ue,i,-xe),q>0){let Me=(q-1)*2;W.push(Me,Me+1,Me+2,Me+1,Me+3,Me+2)}q+=1}let re=new tt;re.setAttribute("position",new Ne(U,3)),re.setIndex(W),re.computeVertexNormals(),re.attributes.normal.getY(0)<0&&(re.setIndex(W.map((ue,xe)=>W[xe-xe%3+[0,2,1][xe%3]])),re.computeVertexNormals()),t.add(sn(re,n.deckFloor)),Et(t,n.deckFloor,[.04,i-Xs,1.2],[Si,(i+Xs)/2,0])}let r=16.22;for(let U of[1,-1]){let W=U*.53;f1(t,n,r,W);for(let q of[-.12,.12])wt(t,n.black,[.05,.24,.1],[17.1,i+.2,W+q],-.35,.02)}let o=new Io(.032,.12,4,12);for(let U of[1,-1]){let ue=i+.66,xe=Math.min(e((15.7+17.08)/2,ue)-.04,1.64);wt(t,n.consoleLight,[17.08-15.7,ue-i,xe-.9],[(15.7+17.08)/2,(ue+i)/2,U*((.9+xe)/2)],0,.03);for(let[N,le]of[[16,.42],[16.48,.34]])Yr(t,Fc({w:256,h:128,rows:2,cols:5,bg:"#2b3035"}),xe-.9-.1,le,new T(N,ue+.003,U*((.9+xe)/2)),new T(N,ue+1,U*((.9+xe)/2))).rotateZ(Math.PI/2);let Me=16.82,ze=U*1.07;wt(t,n.black,[.16,.03,.14],[Me,ue+.015,ze],0,.012);let ee=sn(new Ot(.045,.06,.06,16),n.black);ee.position.set(Me,ue+.05,ze),t.add(ee);let ie=sn(o,n.grip);ie.position.set(Me+.035,ue+.16,ze),ie.rotation.set(U*.12,0,-.32),t.add(ie),Et(t,n.warning,[.025,.012,.02],[Me+.08,ue+.245,ze]),U<0&&(s.sidestick=new T(Me,ue+.24,ze));let he=sn(new bt(.055,.013,8,22),n.black);he.rotation.x=Math.PI/2,he.position.set(16.5,ue+.035,U*1.14),t.add(he);let Re=Math.min(e(16.95,i+1)-.1,1.5),Te=new T(16.95,i+.98,U*Re),Ke=new T(16.25,i+1.25,U*.55),ut=sn(new na(.3,.22,.025,2,.012),n.black);ut.position.copy(Te),ut.lookAt(Ke),t.add(ut),Yr(t,h1(),.27,.19,Te.clone().addScaledVector(Ke.clone().sub(Te).normalize(),.014),Ke),Et(t,n.black,[.03,.03,.12],[16.95,i+.84,U*(Re-.05)]),wt(t,n.consoleLight,[.38,.025,.26],[16.6,i+.69,U*(.9+.14)],0,.01)}let a=.2,l=17.32,c=i+.4,h=i+1.12,u=(c+h)/2,d=h-c,p=wt(t,n.panel,[.08,d,2.42],[l,u,0],-a,.025);p.name="main-instrument-panel";let _=new T(Math.sin(a),Math.cos(a),0),g=new T(-Math.cos(a),Math.sin(a),0),m=new T(l,u,0).addScaledVector(g,.042),y=(U,W,q=.002)=>m.clone().addScaledVector(_,U).addScaledVector(g,q).add(new T(0,0,W)),b=.4,x=.265,A={pfd:o1(),nd:a1(),eicas:l1(),sys:c1()},w=[],P=(U,W,q,re=b,ue=x)=>{let xe=sn(new oi(re+.03,ue+.03),n.black);xe.position.copy(W),xe.lookAt(W.clone().add(q)),t.add(xe);let Me=sn(new oi(re,ue),new Ct({map:A[U],toneMapped:!1}));return Me.position.copy(W).addScaledVector(q,.003),Me.lookAt(Me.position.clone().add(q)),Me.name=`display-${U}`,t.add(Me),w.push(Me),Me},D=.14;for(let[U,W]of[["pfd",-.92],["eicas",-.5],["nd",.5],["pfd",.92]])P(U,y(D,W),g);s.panel=y(D+x/2+.04,-.92),P("pfd",y(D+.04,0,.004),g,.13,.1).name="display-standby";let S=y(-.08,.13,.01);Et(t,n.black,[.02,.16,.06],S.toArray(),-a);let M=sn(new Ot(.035,.035,.035,18),n.metal);M.position.copy(y(-.05,.13,.08)),M.rotation.z=Math.PI/2-a,t.add(M);for(let U of[-1.17,1.17]){let W=sn(new An(.035,24),n.black);W.position.copy(y(D,U,.004)),W.lookAt(W.position.clone().add(g)),t.add(W)}let L=.5,k=new T(-Math.cos(L),Math.sin(L),0),I=new T(17.18,i+.6,0);wt(t,n.panel,[.36,.07,.72],[17.2,i+.57,0],-(Math.PI/2-L),.02),P("sys",I.clone().addScaledVector(k,.04),k).name="display-lower-centre";let z=Fc({w:192,h:256,rows:6,cols:4,bg:"#2b3035"});for(let U of[1,-1])Yr(t,z,.12,.17,I.clone().addScaledVector(k,.042).add(new T(0,0,U*.28)),I.clone().addScaledVector(k,1).add(new T(0,0,U*.28)));let F=h+.025;wt(t,n.panel,[.46,.08,2.1],[l+.08,F+.025,0],0,.035);let H=new T(l-.165,F,0);wt(t,n.panelLight,[.05,.12,.8],[l-.13,F,0],0,.015),Yr(t,d1(),.76,.1,H,H.clone().add(new T(-1,0,0)));let J=Fc({w:320,h:96,rows:2,cols:7,bg:"#2c3135"});for(let U of[1,-1]){let W=U*.63;wt(t,n.panelLight,[.05,.11,.38],[l-.13,F,W],0,.015);let q=new T(l-.165,F,W);Yr(t,J,.34,.09,q,q.clone().add(new T(-1,0,0))),Et(t,n.warning,[.02,.038,.07],[l-.16,F+.02,U*.93]),Et(t,n.caution,[.02,.038,.07],[l-.16,F-.025,U*.93])}s.glareshield=new T(l-.15,F+.09,0);{let U=F+.06,W=[];for(let Me=l-.05;Me<=18.36;Me+=.06)W.push(Me);let q=new _i,re=Me=>Math.max(.05,e(Me,U)-.015);q.moveTo(W[0],-re(W[0]));for(let Me of W)q.lineTo(Me,-re(Me));for(let Me=W.length-1;Me>=0;Me--)q.lineTo(W[Me],re(W[Me]));q.closePath();let ue=new Bi(q,{depth:.06,bevelEnabled:!1});ue.rotateX(Math.PI/2),ue.translate(0,U,0);let xe=sn(ue,n.coaming);xe.name="glareshield-coaming",t.add(xe)}for(let U of[1,-1]){let W=U*.53,q=sn(new oi(.2,.15),n.hudGlass);q.position.set(16.55,i+1.86,W),q.lookAt(new T(16.3,i+1.2,W)),t.add(q),wt(t,n.panelLight,[.26,.12,.22],[16.3,i+2,W],0,.03).name="hud-projector"}{let ue=Math.hypot(1.3200000000000003,-.4399999999999995),xe=Math.atan2(5.4-5.84,17.02-15.7),Me=wt(t,n.consoleLight,[ue+.06,.09,1.02],[(15.7+17.02)/2,(5.84+5.4)/2,0],xe,.03);Me.name="overhead-panel";let ze=new T(Math.sin(xe),-Math.cos(xe),0),ee=Me.position.clone().addScaledVector(ze,.047),ie=sn(new oi(.9,ue-.04),new Ct({map:u1(),toneMapped:!1}));ie.position.copy(ee),ie.lookAt(ee.clone().add(ze)),ie.rotateZ(Math.PI),t.add(ie),s.overhead=ee.clone().addScaledVector(ze,.08)}{let q=i+.7;wt(t,n.consoleLight,[17.05-15.82,q-i,.48],[(15.82+17.05)/2,(q+i)/2,0],0,.03);let re=[[15.98,"MKB"],[16.28,"118.350"]];for(let[ue,xe]of re)Yr(t,Fc({w:256,h:220,head:xe,rows:3,cols:6}),.4,.27,new T(ue,q+.004,0),new T(ue,q+1,0)).rotateZ(Math.PI/2);wt(t,n.consoleLight,[.36,.06,.3],[16.74,q+.03,0],0,.02),Et(t,n.black,[.24,.005,.02],[16.72,q+.062,-.065]),Et(t,n.black,[.24,.005,.02],[16.72,q+.062,.065]);for(let ue of[-.065,.065]){let xe=Et(t,n.metal,[.03,.18,.025],[16.7,q+.13,ue],.3);xe.name="thrust-lever",wt(t,n.black,[.065,.045,.1],[16.67,q+.22,ue],.3,.018)}Et(t,n.metal,[.02,.13,.02],[16.55,q+.08,.19],.2),wt(t,n.black,[.07,.035,.07],[16.53,q+.15,.19],0,.012),Et(t,n.metal,[.02,.13,.02],[16.55,q+.08,-.19],.2),wt(t,n.seatCream,[.06,.05,.08],[16.53,q+.15,-.19],0,.012),wt(t,n.black,[.06,.05,.08],[15.88,q+.03,-.15],0,.01),Et(t,n.warning,[.04,.02,.05],[15.88,q+.012,.15]),s.pedestal=new T(16.6,q+.28,0)}return wt(t,n.seatCream,[.09,.5,.46],[Si+.1,i+.78,.62],0,.04),wt(t,n.seatCream,[.12,.42,.42],[Si+.1,i+1.3,.62],0,.05),t.userData.anchors=s,t.userData.screens=w,t}var cn=4096,At=1024,rt=38.9,p1=2.02,ps=cn/rt,Vi=1/(Math.PI*p1),la=At*.5,qs='Bahnschrift, "DIN Alternate", "Segoe UI", "Helvetica Neue", Arial, sans-serif';var Ys='"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',Fu='"Cascadia Mono", "SFMono-Regular", Consolas, monospace',kc=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),fs=(n,e,t)=>n+(e-n)*t;function Bu(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Gi(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Wi(n,{anisotropy:e=8,srgb:t=!0,flipY:i=!0}={}){let s=new Cs(n);return t&&(s.colorSpace=Xt),s.anisotropy=e,s.flipY=i,s.needsUpdate=!0,s}var Gt=n=>(n+rt/2)/rt*cn,Bt=(n,e)=>(.5+n*e*.5)*At;function Xn(n,e,t,i,s,r){let o=Math.max(0,Math.min(r,Math.abs(i)/2,Math.abs(s)/2));n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function Ou(n,e,t){let i=e.length,s=(r,o)=>{let a=Math.hypot(r,o)||1;return[r/a,o/a]};n.beginPath();for(let r=0;r<i;r++){let o=e[r],a=e[(r-1+i)%i],l=e[(r+1)%i],c=s(a.x-o.x,a.y-o.y),h=s(l.x-o.x,l.y-o.y),u=Math.min(t,Math.hypot(a.x-o.x,a.y-o.y)*.45),d=Math.min(t,Math.hypot(l.x-o.x,l.y-o.y)*.45),f={x:o.x+c[0]*u,y:o.y+c[1]*u},p={x:o.x+h[0]*d,y:o.y+h[1]*d};r===0?n.moveTo(f.x,f.y):n.lineTo(f.x,f.y),n.quadraticCurveTo(o.x,o.y,p.x,p.y)}n.closePath()}function Yn(n,e,t,i,s,r,o,a=72){n.beginPath();for(let l=0;l<=a;l++){let c=fs(t,i,l/a),h=kc(s(c)),u=Gt(c),d=Bt(e,h);l===0?n.moveTo(u,d):n.lineTo(u,d)}for(let l=a;l>=0;l--){let c=fs(t,i,l/a),h=kc(r(c));n.lineTo(Gt(c),Bt(e,h))}n.closePath(),n.fillStyle=o,n.fill()}function In(n,e,t,i){let s=n.createLinearGradient(Gt(e),0,Gt(t),0);return i.forEach(([r,o])=>s.addColorStop(r,o)),s}function gn(n,e,t,i,s,r,o={}){let{fill:a="#0b2d48",weight:l=700,style:c="normal",family:h=qs,letterSpacing:u=0,align:d="center",baseline:f="middle",alpha:p=1,stroke:_=null,lineWidth:g=0}=o,m=Gt(i),y=Bt(e,s),b=r*ps;n.save(),n.translate(m,y),e<0&&n.scale(-1,-1),n.globalAlpha*=p,n.font=`${c} ${l} ${b}px ${h}`,n.textAlign=d,n.textBaseline=f,"letterSpacing"in n&&(n.letterSpacing=`${u*b}px`),_&&(n.strokeStyle=_,n.lineWidth=g||Math.max(1,b*.035),n.lineJoin="round",n.strokeText(t,0,0)),n.fillStyle=a,n.fillText(t,0,0),n.restore()}function Fp(n,e,t,i=10){return{x:Gt(e[0]),y:Bt(t,e[1]),r:i}}function Op(n){let e=n.createLinearGradient(0,0,0,At);e.addColorStop(0,"#d4dfe4"),e.addColorStop(.07,"#e8eef0"),e.addColorStop(.2,"#f6f9f9"),e.addColorStop(.5,"#fbfcfb"),e.addColorStop(.8,"#f6f9f9"),e.addColorStop(.93,"#e8eef0"),e.addColorStop(1,"#d4dfe4"),n.fillStyle=e,n.fillRect(0,0,cn,At)}function m1(n){let e=n.createLinearGradient(0,0,0,At);e.addColorStop(0,"#062b3c"),e.addColorStop(.07,"#0a4256"),e.addColorStop(.22,"#0d5267"),e.addColorStop(.5,"#071f35"),e.addColorStop(.78,"#0d5267"),e.addColorStop(.93,"#0a4256"),e.addColorStop(1,"#062b3c"),n.fillStyle=e,n.fillRect(0,0,cn,At)}function g1(n){Op(n);let e=s=>.975-.6*Math.pow(kc((13.4-s)/32.85),1.34),t=3.8,i=s=>.975-.77*Math.pow(kc((t-s)/(t+rt/2)),1.05);for(let s of[-1,1])Yn(n,s,-rt/2,t,i,()=>1,In(n,t,-rt/2,[[0,"rgba(12,168,150,0)"],[.1,"rgba(11,171,151,0.92)"],[.56,"rgba(6,157,136,0.97)"],[1,"rgba(5,118,108,0.98)"]]),88),Yn(n,s,-rt/2,13.4,e,()=>1,In(n,13.4,-rt/2,[[0,"rgba(16,175,200,0)"],[.035,"rgba(13,177,199,0.95)"],[.42,"rgba(8,132,178,0.98)"],[.76,"rgba(8,87,145,0.99)"],[1,"rgba(7,61,115,1)"]]),92),Yn(n,s,-rt/2,12.2,r=>e(r)-.012,r=>e(r)+.0015,In(n,12.2,-rt/2,[[0,"rgba(179,241,237,0)"],[.06,"rgba(179,241,237,0.75)"],[.26,"rgba(179,241,237,0.96)"],[1,"rgba(217,252,248,0.96)"]]),92),Yn(n,s,-rt/2,-1.5,r=>i(r)+.034,r=>i(r)+.048,In(n,-1.5,-rt/2,[[0,"rgba(255,255,255,0)"],[.25,"rgba(186,255,243,0.16)"],[1,"rgba(186,255,243,0.05)"]]),48),gn(n,s,"C919",10.9,.3,1.16,{fill:"#0a2e4d",weight:800,style:"italic",letterSpacing:.01}),gn(n,s,"中国商飞",13.45,.305,.355,{fill:"#104b72",weight:600,family:Ys,letterSpacing:.13}),gn(n,s,"COMAC",13.45,.352,.21,{fill:"#0d7d95",weight:600,letterSpacing:.42,family:qs}),gn(n,s,"B-001A",-12.9,.398,.25,{fill:"#0c3658",weight:600,letterSpacing:.12,alpha:.92})}function _1(n){Op(n);for(let e of[-1,1]){let t=r=>.511+.005*Math.sin((r+19.45)*.17);Yn(n,e,-9.8,15.7,t,r=>t(r)+.0048,(r=>In(n,-9.8,15.7,[[0,"rgba(30,79,146,0)"],[.14,`rgba(30,79,146,${r})`],[.78,`rgba(30,79,146,${r})`],[1,"rgba(30,79,146,0)"]]))(.9),70);let s=In(n,-8.5,15.2,[[0,"rgba(208,31,51,0)"],[.15,"rgba(208,31,51,0.9)"],[.78,"rgba(208,31,51,0.9)"],[1,"rgba(208,31,51,0)"]]);Yn(n,e,-8.5,15.2,r=>t(r)+.0095,r=>t(r)+.0127,s,70),gn(n,e,"中國東方航空",11.35,.29,.58,{fill:"#cf2034",weight:700,family:Ys,letterSpacing:.07}),gn(n,e,"CHINA EASTERN",11.35,.386,.34,{fill:"#1b4b94",weight:700,letterSpacing:.105,family:qs}),gn(n,e,"C919",16.55,.505,.275,{fill:"#162b39",weight:700,style:"italic",alpha:.9}),gn(n,e,"COMAC C919",-10.7,.328,.29,{fill:"#1a3c5d",weight:600,letterSpacing:.08}),gn(n,e,"B-919A",-12.95,.402,.27,{fill:"#142c3c",weight:600,letterSpacing:.12})}}function y1(n){m1(n);let e=a=>.765+.1*Math.sin((a+6)*.14)-.0125*(a+5),t=a=>.021+.022*(.5+.5*Math.sin(a*.233+1.1)),i=a=>.84+.085*Math.sin(a*.13+.6),s=a=>.633+.074*Math.sin(a*.2+.9)+.0036*(a+5),r=Bu(919),o=Array.from({length:150},()=>({x:fs(-18.9,18.9,r()),f:fs(.35,.965,r()),r:fs(.8,2.6,r()),a:fs(.14,.55,r())}));for(let a of[-1,1]){Yn(n,a,-rt/2,rt/2,i,c=>i(c)+.135+.035*Math.sin(c*.31+.2),In(n,-rt/2,rt/2,[[0,"rgba(39,158,176,0.16)"],[.3,"rgba(39,170,188,0.35)"],[.62,"rgba(45,190,204,0.5)"],[.9,"rgba(39,158,176,0.12)"],[1,"rgba(39,158,176,0)"]]),110);for(let c=0;c<5;c++){let h=u=>.845+c*.022+.019*Math.sin(u*.26+c*.72);Yn(n,a,-rt/2,rt/2,h,u=>h(u)+.0032,In(n,-rt/2,rt/2,[[0,"rgba(236,194,126,0)"],[.28,`rgba(236,194,126,${.28-c*.035})`],[.66,`rgba(236,194,126,${.32-c*.04})`],[1,"rgba(236,194,126,0)"]]),100)}Yn(n,a,-rt/2,rt/2,s,c=>s(c)+.012+.006*Math.sin(c*.4),In(n,-rt/2,rt/2,[[0,"rgba(225,105,83,0)"],[.15,"rgba(229,111,86,0.72)"],[.7,"rgba(229,111,86,0.8)"],[1,"rgba(229,111,86,0)"]]),100),Yn(n,a,-rt/2,rt/2,e,c=>e(c)+t(c),In(n,-rt/2,rt/2,[[0,"rgba(184,127,67,0)"],[.06,"rgba(214,157,89,0.82)"],[.32,"#efc98b"],[.56,"#e4b46e"],[.82,"#f2cf93"],[.97,"rgba(228,180,110,0)"],[1,"rgba(228,180,110,0)"]]),120),Yn(n,a,-rt/2,rt/2,c=>e(c)-.031,c=>e(c)-.024,In(n,-rt/2,rt/2,[[0,"rgba(240,204,148,0)"],[.12,"rgba(240,204,148,0.58)"],[.85,"rgba(240,204,148,0.58)"],[1,"rgba(240,204,148,0)"]]),110),Yn(n,a,-rt/2,rt/2,c=>e(c)+t(c)*.36,c=>e(c)+t(c)*.44,In(n,-rt/2,rt/2,[[0,"rgba(255,245,212,0)"],[.25,"rgba(255,247,219,0.36)"],[.8,"rgba(255,247,219,0.34)"],[1,"rgba(255,245,212,0)"]]),110);for(let c of o)n.globalAlpha=c.a*(a===-1?.85:1),n.fillStyle="#f0cf97",n.beginPath(),n.arc(Gt(c.x),Bt(a,c.f),c.r,0,Math.PI*2),n.fill();n.globalAlpha=1;let l=In(n,7.2,14,[[0,"#f8e7c4"],[.45,"#f4d8a6"],[1,"#e8bd7b"]]);gn(n,a,"C919",10.7,.295,1.16,{fill:l,weight:700,style:"italic",letterSpacing:.015}),gn(n,a,"云锦",13.38,.3,.52,{fill:"#f2d6a3",weight:600,family:Ys,letterSpacing:.2}),gn(n,a,"YUNJIN  ·  CONCEPT",13.38,.36,.18,{fill:"rgba(238,207,158,0.78)",weight:500,letterSpacing:.23,family:qs}),gn(n,a,"B-919Y",-12.9,.39,.25,{fill:"#f1d4a0",weight:600,letterSpacing:.12,alpha:.9})}}function x1(n,e){let t=e==="brocade"?.42:.26,i=n.createLinearGradient(0,0,0,At*.105);i.addColorStop(0,`rgba(2,15,23,${t})`),i.addColorStop(1,"rgba(2,15,23,0)"),n.fillStyle=i,n.fillRect(0,0,cn,At*.105),i=n.createLinearGradient(0,At,0,At*.895),i.addColorStop(0,`rgba(2,15,23,${t})`),i.addColorStop(1,"rgba(2,15,23,0)"),n.fillStyle=i,n.fillRect(0,At*.895,cn,At*.105),i=n.createLinearGradient(0,0,cn*.105,0),i.addColorStop(0,"rgba(3,18,28,0.28)"),i.addColorStop(.45,"rgba(3,18,28,0.1)"),i.addColorStop(1,"rgba(3,18,28,0)"),n.fillStyle=i,n.fillRect(0,0,cn*.105,At),i=n.createLinearGradient(cn,0,cn*.92,0),i.addColorStop(0,"rgba(3,18,28,0.14)"),i.addColorStop(1,"rgba(3,18,28,0)"),n.fillStyle=i,n.fillRect(cn*.92,0,cn*.08,At),i=n.createLinearGradient(0,At*.34,0,At*.66),i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.5,e==="brocade"?"rgba(190,240,255,0.055)":"rgba(255,255,255,0.11)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,At*.34,cn,At*.32)}function Bp(n){return n==="brocade"?{stroke:"rgba(236,204,150,0.55)",fill:"rgba(255,255,255,0.035)",handle:"rgba(245,213,166,0.9)",window:"#0a1420",seam:"rgba(188,226,234,0.10)"}:{stroke:"rgba(29,55,72,0.48)",fill:"rgba(255,255,255,0.10)",handle:"rgba(27,49,63,0.82)",window:"#132735",seam:"rgba(19,48,64,0.11)"}}function v1(n,e){let t=Bp(e);n.save(),n.lineWidth=1.5,n.strokeStyle=t.seam;for(let i of[-1,1]){for(let s of[-16,-10.8,-6.7,-3.4,4.6,8.25,12,15.25,16.1])n.beginPath(),n.moveTo(Gt(s),Bt(i,.12)),n.lineTo(Gt(s),Bt(i,.92)),n.stroke();n.beginPath();for(let s=0;s<=40;s++){let r=fs(-18.6,18.6,s/40),o=.79+.008*Math.sin(r*.35),a=Gt(r),l=Bt(i,o);s===0?n.moveTo(a,l):n.lineTo(a,l)}n.stroke()}n.restore()}function M1(n){n.save(),n.fillStyle="#071116";for(let[e,t]of[[14.17,.95],[.7,2.35]]){let i=Gt(e-t/2),s=t*ps;n.fillRect(i,0,s,At*.058),n.fillRect(i,At*.942,s,At*.058)}n.restore()}function b1(n,e){let i=[[12.66,14.4],[-14.4,-12.66],[1.56,2.55],[-1.15,-.16]],s=.2*ps,r=.305*Vi*la,o=.455,a=e==="brocade";for(let l of[-1,1])for(let c=14.08;c>-12.75;c-=.515){if(i.some(([d,f])=>c>d&&c<f))continue;let h=Gt(c),u=Bt(l,o);if(n.save(),a&&(n.shadowColor="rgba(255,195,105,0.55)",n.shadowBlur=14),Xn(n,h-s/2,u-r/2,s,r,s*.45),a){let d=n.createLinearGradient(0,u-r/2,0,u+r/2);d.addColorStop(0,"#ffe9b7"),d.addColorStop(.5,"#eab768"),d.addColorStop(1,"#8c5a26"),n.fillStyle=d}else{let d=n.createLinearGradient(h-s/2,u-r/2,h+s/2,u+r/2);d.addColorStop(0,"#42576a"),d.addColorStop(.28,"#1d3142"),d.addColorStop(1,"#09131c"),n.fillStyle=d}n.fill(),n.restore(),n.lineWidth=1.5,n.strokeStyle=a?"rgba(248,225,179,0.52)":"rgba(124,148,163,0.52)",n.stroke(),n.save(),n.strokeStyle=a?"rgba(255,248,220,0.5)":"rgba(205,229,242,0.33)",n.lineWidth=Math.max(1,s*.06),n.beginPath(),n.moveTo(h-s*.2,u-r*.23),n.lineTo(h+s*.05,u-r*.26),n.stroke(),n.restore()}}function S1(n,e){let t=Bp(e),i=e==="brocade";for(let s of[-1,1]){for(let r of[{x:13.45,w:.98,h:1.94,kind:"door"},{x:-13.45,w:.84,h:1.96,kind:"door"},{x:2.05,w:.52,h:1.12,kind:"exit"},{x:-.65,w:.52,h:1.12,kind:"exit"}]){let o=r.kind==="door"?.464:.452,a=r.w*ps,l=r.h*Vi*la,c=Gt(r.x),h=Bt(s,o);Xn(n,c-a/2,h-l/2,a,l,r.kind==="door"?11:9),n.fillStyle=t.fill,n.fill(),n.lineWidth=r.kind==="door"?2.4:2,n.strokeStyle=t.stroke,n.stroke(),Xn(n,c-a*.44,h-l*.45,a*.88,l*.9,7),n.lineWidth=1,n.strokeStyle=i?"rgba(243,212,165,0.2)":"rgba(42,68,84,0.2)",n.stroke();let u=r.kind==="door"?.48:.2,d=Bt(s,o-u*Vi),f=a*(r.kind==="door"?.22:.24),p=l*(r.kind==="door"?.115:.13);Xn(n,c-f/2,d-p/2,f,p,f*.42),n.fillStyle=i?"#f4cd8e":t.window,i?(n.save(),n.shadowColor="rgba(255,198,112,0.5)",n.shadowBlur=10,n.fill(),n.restore()):n.fill(),n.lineWidth=1,n.strokeStyle=i?"rgba(255,238,198,0.5)":"rgba(201,225,238,0.34)",n.stroke();let _=Bt(s,o+(r.kind==="door"?.18:.14)*Vi),g=a*(r.kind==="door"?.23:.28);Xn(n,c-a*.3-g/2,_-Math.max(2.5,l*.016),g,Math.max(5,l*.032),3),n.fillStyle=t.handle,n.fill()}for(let r of[{x:9.15,w:1.42,h:1.28},{x:-8.85,w:1.42,h:1.28}]){let o=r.w*ps,a=r.h*Vi*la,l=Gt(r.x),c=Bt(s,.71);Xn(n,l-o/2,c-a/2,o,a,8),n.fillStyle=i?"rgba(5,21,32,0.16)":"rgba(255,255,255,0.06)",n.fill(),n.lineWidth=1.8,n.strokeStyle=i?"rgba(236,204,150,0.35)":"rgba(35,58,73,0.32)",n.stroke();let h=Bt(s,.71+.1*Vi);Xn(n,l+o*.26,h-3,o*.14,6,3),n.fillStyle=t.handle,n.fill()}}}function E1(n,e){let t={comac:{stroke:"rgba(24,42,54,0.82)",dim:"rgba(6,15,22,0.92)"},chinaEastern:{stroke:"rgba(24,42,54,0.82)",dim:"rgba(6,15,22,0.92)"},brocade:{stroke:"rgba(238,208,158,0.8)",dim:"rgba(4,13,22,0.94)"}}[e],i=[{pts:[[17.63,.006],[18.44,.004],[18.16,.245],[17.4,.225]],r:20},{pts:[[17.58,.24],[17.02,.265],[16.12,.298],[16.12,.402],[16.82,.403],[17.58,.37]],r:21}];for(let s of[-1,1]){for(let c of i){let h=c.pts.map(p=>Fp(null,p,s));Ou(n,h,c.r);let u=h.map(p=>p.y),d=h.map(p=>p.x),f=n.createLinearGradient(Math.min(...d),Math.min(...u),Math.max(...d),Math.max(...u));f.addColorStop(0,"#5f8198"),f.addColorStop(.22,"#2d4a5e"),f.addColorStop(.62,"#0e2231"),f.addColorStop(1,"#050e16"),n.fillStyle=f,n.fill(),n.lineWidth=4,n.strokeStyle=t.dim,n.stroke(),n.lineWidth=1.5,n.strokeStyle=t.stroke,n.stroke(),n.save(),Ou(n,h,c.r),n.clip(),n.strokeStyle="rgba(214,240,250,0.22)",n.lineWidth=5,n.beginPath(),n.moveTo(Math.min(...d)+(Math.max(...d)-Math.min(...d))*.2,Math.max(...u)),n.lineTo(Math.min(...d)+(Math.max(...d)-Math.min(...d))*.62,Math.min(...u)),n.stroke(),n.restore()}let r=Gt(18.04),o=Bt(s,.085),a=Gt(17.62),l=Bt(s,.195);n.strokeStyle="rgba(4,10,15,0.8)",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(r,o),n.lineTo(a,l),n.stroke()}}function T1(n,e,t,i=.68){let s=i*ps,r=Bt(1,t);for(let o of[-1,1]){let a=Bt(o,t);n.save(),n.translate(Gt(e)-s/2,a-s/2),Xn(n,0,0,s,s,s*.1),n.fillStyle="#cf2034",n.fill(),n.strokeStyle="rgba(255,236,232,0.6)",n.lineWidth=2,n.stroke(),n.restore(),gn(n,o,"全球首架",e,t-.025*i/.68,.235,{fill:"#fff6ef",weight:700,family:Ys,letterSpacing:.02}),gn(n,o,"THE WORLD’S FIRST C919",e,t+.038*i/.68,.072,{fill:"rgba(255,244,236,0.92)",weight:700,family:qs,letterSpacing:.04})}}var w1=[{x:13.45,w:.98,h:1.94,kind:"door"},{x:-13.45,w:.84,h:1.96,kind:"door"},{x:2.05,w:.52,h:1.12,kind:"exit"},{x:-.65,w:.52,h:1.12,kind:"exit"}];function kp(n=8){let t=Gi(cn*.5,At*.5),i=t.getContext("2d");i.scale(.5,.5);let s=Gt(15.05),r=i.createLinearGradient(0,0,0,At);r.addColorStop(0,"#d8d6d0"),r.addColorStop(.36,"#ecebe6"),r.addColorStop(.5,"#eeede8"),r.addColorStop(.64,"#ecebe6"),r.addColorStop(1,"#d8d6d0"),i.fillStyle=r,i.fillRect(0,0,s,At);for(let f of[-1,1]){let p=Bt(f,.53),_=Bt(f,.62);i.fillStyle="#9aa3a8",i.fillRect(0,Math.min(p,_),s,Math.abs(_-p))}let o=i.createLinearGradient(0,0,0,At);o.addColorStop(0,"#e9eaea"),o.addColorStop(.3,"#d9dcdc"),o.addColorStop(.5,"#c4c8c9"),o.addColorStop(.7,"#d9dcdc"),o.addColorStop(1,"#e9eaea"),i.fillStyle=o,i.fillRect(s,0,cn-s,At);let a=.515,l=[[12.66,14.4],[-14.4,-12.66],[1.56,2.55],[-1.15,-.16]],c=.2*ps,h=.305*Vi*la;for(let f of[-1,1]){for(let p=14.08;p>-12.75;p-=a){if(l.some(([y,b])=>p>y&&p<b))continue;let _=Gt(p),g=Bt(f,.455);Xn(i,_-c*.85,g-h*.72,c*1.7,h*1.44,c*.7),i.fillStyle="#c9c7c0",i.fill(),Xn(i,_-c/2,g-h/2,c,h,c*.45);let m=i.createLinearGradient(0,g-h/2,0,g+h/2);m.addColorStop(0,f>0?"#9fd0ee":"#d9eefa"),m.addColorStop(1,f>0?"#d9eefa":"#9fd0ee"),i.fillStyle=m,i.fill()}for(let p of w1){let _=p.kind==="door"?.464:.452,g=p.w*ps,m=p.h*Vi*la,y=Gt(p.x),b=Bt(f,_);Xn(i,y-g/2,b-m/2,g,m,10),i.fillStyle=p.kind==="door"?"#d4d9dc":"#dfe3e2",i.fill(),i.lineWidth=6,i.strokeStyle=p.kind==="door"?"#c43b3b":"#e0a73a",i.stroke();let x=Bt(f,_-(p.kind==="door"?.48:.2)*Vi);Xn(i,y-c/2,x-h/2,c,h,c*.45),i.fillStyle="#b9def3",i.fill()}}i.save(),i.globalCompositeOperation="destination-out";let u=[[[17.63,.006],[18.44,.004],[18.16,.245],[17.4,.225]],[[17.58,.24],[17.02,.265],[16.12,.298],[16.12,.402],[16.82,.403],[17.58,.37]]];for(let f of[-1,1])for(let p of u)Ou(i,p.map(_=>Fp(null,_,f)),20),i.fillStyle="#000",i.fill();i.restore();let d=Wi(t,{anisotropy:n,srgb:!0});return d.wrapS=Ht,d.wrapT=Ht,d}function Hp(n,e=8){let t=Gi(cn,At),i=t.getContext("2d");n==="comac"?g1(i):n==="chinaEastern"?_1(i):y1(i),x1(i,n),v1(i,n),M1(i),b1(i,n),E1(i,n),S1(i,n),n==="chinaEastern"&&T1(i,14.15,.585,.68);let s=Wi(t,{anisotropy:e,srgb:!0});return s.wrapS=Ht,s.wrapT=Ht,s.anisotropy=e,s}function A1(n,e,t,i,s,r,o=1){n.save(),n.translate(e,t),n.scale(i,i),n.globalAlpha*=o,n.fillStyle=r,n.beginPath(),n.moveTo(-110,28),n.bezierCurveTo(-70,-20,-15,-55,65,-70),n.bezierCurveTo(30,-38,-15,0,-55,44),n.bezierCurveTo(-76,48,-95,40,-110,28),n.closePath(),n.fill(),n.fillStyle=s,n.beginPath(),n.moveTo(-75,42),n.bezierCurveTo(-30,0,30,-35,105,-48),n.bezierCurveTo(58,-11,12,33,-30,64),n.bezierCurveTo(-48,66,-64,56,-75,42),n.closePath(),n.fill(),n.restore()}function R1(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="#1d5298",n.beginPath(),n.moveTo(-.06,.2),n.bezierCurveTo(-.28,-.02,-.54,-.38,-.94,-.52),n.bezierCurveTo(-.66,-.1,-.38,.22,-.04,.42),n.closePath(),n.fill(),n.fillStyle="#d52236",n.beginPath(),n.moveTo(.06,.2),n.bezierCurveTo(.28,-.02,.54,-.38,.94,-.52),n.bezierCurveTo(.66,-.1,.38,.22,.04,.42),n.closePath(),n.fill(),n.fillStyle="#1d5298",n.beginPath(),n.moveTo(-.03,.32),n.bezierCurveTo(-.12,.55,-.32,.72,-.56,.82),n.bezierCurveTo(-.26,.78,-.06,.62,.05,.43),n.closePath(),n.fill(),n.fillStyle="#d52236",n.beginPath(),n.moveTo(.03,.32),n.bezierCurveTo(.12,.55,.32,.72,.56,.82),n.bezierCurveTo(.26,.78,.06,.62,-.05,.43),n.closePath(),n.fill(),n.fillStyle="#f8f8f5",n.beginPath(),n.arc(0,.08,.095,0,Math.PI*2),n.fill(),n.restore()}function Uu(n,e,t,i,s,r=1,o=7){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle=s,n.globalAlpha*=r,n.lineWidth=o/Math.max(i,1),n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(-1.05,.5),n.bezierCurveTo(-1.35,.02,-.88,-.25,-.56,.03),n.bezierCurveTo(-.68,-.48,-.04,-.72,.22,-.34),n.bezierCurveTo(.53,-.78,1.17,-.47,.94,-.05),n.bezierCurveTo(1.44,-.06,1.46,.54,.9,.58),n.bezierCurveTo(.42,.62,.03,.58,-.35,.56),n.stroke(),n.beginPath(),n.arc(.36,.17,.25,Math.PI*.25,Math.PI*1.8),n.stroke(),n.restore()}function ds(n,e,t,i,s,r={}){let{fill:o="#ffffff",weight:a=700,style:l="normal",family:c=qs,spacing:h=0,stroke:u=null,lineWidth:d=0}=r;n.save(),n.font=`${l} ${a} ${s}px ${c}`,n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing=`${h}px`),u&&(n.strokeStyle=u,n.lineWidth=d,n.lineJoin="round",n.strokeText(e,t,i)),n.fillStyle=o,n.fillText(e,t,i),n.restore()}function zp(n,e=8){let s=Gi(768,1024),r=s.getContext("2d");if(r.clearRect(0,0,768,1024),n==="comac")A1(r,384,170,1.02,"#f4fcfa","#a1ded8"),ds(r,"C919",384,500,230,{fill:"#f7fdfb",weight:800,style:"italic",spacing:2}),ds(r,"COMAC",384,664,54,{fill:"rgba(239,253,249,0.94)",weight:600,spacing:15}),ds(r,"中国商飞",384,728,44,{fill:"rgba(236,252,248,0.82)",weight:600,family:Ys,spacing:12}),r.save(),r.globalAlpha=.16,r.strokeStyle="#d6fff7",r.lineWidth=3,r.beginPath(),r.moveTo(70,840),r.bezierCurveTo(240,790,520,790,700,840),r.stroke(),r.restore();else if(n==="chinaEastern")R1(r,384,395,228),ds(r,"中國東方航空",384,688,42,{fill:"#1b4b94",weight:600,family:Ys,spacing:9}),ds(r,"CHINA EASTERN",384,748,43,{fill:"#1f4d91",weight:700,spacing:7}),r.save(),r.strokeStyle="rgba(206,32,52,0.7)",r.lineWidth=4,r.beginPath(),r.moveTo(274,792),r.lineTo(494,792),r.stroke(),r.restore();else{Uu(r,165,785,92,"#e3b369",.34,5),Uu(r,610,800,82,"#e3b369",.26,5),Uu(r,384,185,66,"#f0d39c",.85,4),ds(r,"云锦",384,306,84,{fill:"#f3d9a5",weight:600,family:Ys,spacing:20});let a=r.createLinearGradient(200,0,570,0);a.addColorStop(0,"#f6e3bb"),a.addColorStop(.5,"#edc481"),a.addColorStop(1,"#dca75b"),ds(r,"C919",384,540,220,{fill:a,weight:800,style:"italic",spacing:2}),ds(r,"YUNJIN  ·  C919",384,692,40,{fill:"rgba(240,214,166,0.8)",weight:500,spacing:9}),r.save(),r.strokeStyle="rgba(235,194,128,0.45)",r.lineWidth=3,r.beginPath(),r.moveTo(170,740),r.lineTo(598,740),r.stroke(),r.restore()}let o=Wi(s,{anisotropy:e,srgb:!0});return o.wrapS=Ht,o.wrapT=Ht,o.anisotropy=e,o}function Vp(n=8){let e=Gi(512,128),t=e.getContext("2d");t.clearRect(0,0,512,128),t.font=`700 60px ${qs}`,t.textAlign="center",t.textBaseline="middle","letterSpacing"in t&&(t.letterSpacing="5px"),t.fillStyle="#163244",t.fillText("LEAP-1C",256,57),t.fillStyle="rgba(21,158,151,0.88)",t.fillRect(124,98,264,4);let i=Wi(e,{anisotropy:n,srgb:!0});return i.wrapS=Ht,i.wrapT=Ht,i}function Gp(n=8){let t=Gi(1024,1024),i=t.getContext("2d"),s=i.createRadialGradient(1024*.5,1024*.48,20,1024*.5,1024*.5,1024*.55);s.addColorStop(0,"#1d3d49"),s.addColorStop(.32,"#122f3c"),s.addColorStop(.7,"#0b202b"),s.addColorStop(1,"#06141c"),i.fillStyle=s,i.fillRect(0,0,1024,1024);let r=Bu(190919);for(let a=0;a<1600;a++){let l=r()*1024,c=r()*1024,h=r()*.035;i.fillStyle=r()>.5?`rgba(175,226,231,${h})`:`rgba(0,8,12,${h*1.5})`,i.fillRect(l,c,1+r()*2,1+r()*2)}for(let a of[.22,.34,.47])i.beginPath(),i.arc(1024/2,1024/2,1024*a,0,Math.PI*2),i.strokeStyle="rgba(152,220,219,0.055)",i.lineWidth=2,i.stroke();let o=Wi(t,{anisotropy:n,srgb:!0});return o.wrapS=Ht,o.wrapT=Ht,o}function Up(n,e,t,i,s,r,o=1,a=`500 25px ${Fu}`){n.save(),n.font=a,n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing="4px");let l=[...e].map(u=>n.measureText(u).width+4),h=-l.reduce((u,d)=>u+d,0)/2;[...e].forEach((u,d)=>{let f=l[d],p=h+f/2,_=r+o*p/s,g=t+Math.cos(_)*s,m=i+Math.sin(_)*s;n.save(),n.translate(g,m),n.rotate(_+(o>0?Math.PI/2:-Math.PI/2)),n.fillText(u,0,0),n.restore(),h+=f}),n.restore()}function Wp(n=8){let t=Gi(2048,2048),i=t.getContext("2d"),s=2048/2,r=2048/2,o=2048*.5;i.clearRect(0,0,2048,2048);let a=i.createRadialGradient(s,r,o*.72,s,r,o);a.addColorStop(0,"rgba(90,215,201,0)"),a.addColorStop(.86,"rgba(90,215,201,0.055)"),a.addColorStop(.965,"rgba(90,215,201,0.14)"),a.addColorStop(1,"rgba(90,215,201,0)"),i.fillStyle=a,i.fillRect(0,0,2048,2048);let l="rgba(166,236,227,",c=[[.965,4,.58],[.935,1.5,.32],[.895,1.5,.22],[.78,1.5,.26],[.748,1,.14],[.32,1.5,.22],[.3,1,.12]];for(let[u,d,f]of c)i.beginPath(),i.arc(s,r,o*u,0,Math.PI*2),i.strokeStyle=l+f+")",i.lineWidth=d,i.stroke();i.save(),i.setLineDash([4,14]),i.beginPath(),i.arc(s,r,o*.845,0,Math.PI*2),i.strokeStyle=l+"0.25)",i.lineWidth=2,i.stroke(),i.restore();for(let u=0;u<180;u++){let d=u%15===0,f=u%5===0,p=u/180*Math.PI*2-Math.PI/2,_=o*.967,g=o*(d?.997:f?.987:.978);i.beginPath(),i.moveTo(s+Math.cos(p)*_,r+Math.sin(p)*_),i.lineTo(s+Math.cos(p)*g,r+Math.sin(p)*g),i.strokeStyle=l+(d?"0.68":f?"0.42":"0.22")+")",i.lineWidth=d?4:2,i.stroke()}i.strokeStyle=l+"0.12)",i.lineWidth=2,i.beginPath(),i.moveTo(s-o*.925,r),i.lineTo(s+o*.925,r),i.moveTo(s,r-o*.925),i.lineTo(s,r+o*.925),i.stroke(),i.fillStyle=l+"0.55)",Up(i,"C919  //  INTERACTIVE AIRFRAME STUDY",s,r,o*.872,-Math.PI/2,1),Up(i,"LENGTH 38.90 M   ·   WINGSPAN 35.80 M   ·   HEIGHT 11.95 M   ·   RANGE 4,075–5,555 KM",s,r,o*.889,Math.PI/2,-1,`500 23px ${Fu}`),i.font=`600 28px ${Fu}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=l+"0.62)",i.fillText("NOSE",s+o*.825,r),i.fillText("TAIL",s-o*.825,r),i.fillText("PORT",s,r+o*.825),i.fillText("STBD",s,r-o*.825);for(let u=0;u<36;u++){let d=u/36*Math.PI*2;i.beginPath(),i.moveTo(s+Math.cos(d)*o*.748,r+Math.sin(d)*o*.748),i.lineTo(s+Math.cos(d)*o*.77,r+Math.sin(d)*o*.77),i.strokeStyle=l+"0.26)",i.lineWidth=2,i.stroke()}let h=Wi(t,{anisotropy:n,srgb:!0});return h.wrapS=Ht,h.wrapT=Ht,h}function Hc(){let e=Gi(128,128),t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.15,"rgba(255,255,255,0.9)"),i.addColorStop(.38,"rgba(255,255,255,0.32)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),Wi(e,{srgb:!1,anisotropy:1})}function zc(n=1){let i=Gi(512,256),s=i.getContext("2d"),r=Bu(n*9973+17);s.clearRect(0,0,512,256),s.save(),s.filter="blur(4px)";for(let o=0;o<16;o++){let a=fs(64,448,o/15)+(r()-.5)*20,l=65+r()*38,c=s.createRadialGradient(a,182,0,a,182,l);c.addColorStop(0,"rgba(255,255,255,0.32)"),c.addColorStop(.55,"rgba(250,253,255,0.13)"),c.addColorStop(1,"rgba(255,255,255,0)"),s.save(),s.translate(a,182),s.scale(1.45,.55),s.fillStyle=c,s.beginPath(),s.arc(0,0,l,0,Math.PI*2),s.fill(),s.restore()}for(let o=0;o<24;o++){let a=r(),l=1-Math.pow(Math.abs(a*2-1),1.5),c=95+a*322+(r()-.5)*26,h=(36+r()*40)*(.62+l*.68),u=162-l*(30+r()*65),d=s.createRadialGradient(c-h*.15,u-h*.2,0,c,u,h);d.addColorStop(0,"rgba(255,255,255,0.8)"),d.addColorStop(.42,"rgba(252,254,255,0.46)"),d.addColorStop(.8,"rgba(247,252,255,0.1)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.beginPath(),s.arc(c,u,h,0,Math.PI*2),s.fill()}return s.restore(),Wi(i,{srgb:!0,anisotropy:2})}function Xp(){let e=Gi(256,256),t=e.getContext("2d"),i=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return i.addColorStop(0,"rgba(255,250,236,1)"),i.addColorStop(.12,"rgba(255,241,205,0.9)"),i.addColorStop(.32,"rgba(255,223,166,0.3)"),i.addColorStop(.65,"rgba(255,212,154,0.08)"),i.addColorStop(1,"rgba(255,210,160,0)"),t.fillStyle=i,t.fillRect(0,0,256,256),Wi(e,{srgb:!0,anisotropy:1})}var Wc=rt/2,jp=-19.14,ha=-9.7,C1=-19.8,Qp=5.2,Xc=Wc-Qp,P1=4.06,I1=17.9,qn=16.62,Ks=6.35,em=6.95,Gu=.532,Yp=-.32,tm=1.58,ua=.0875,Zc=2.98,nm=6.3,L1=5.2,D1=11.95,N1=1.25,Yc=.73+N1,qc=6.13;var U1=6.42,hn=14.17,en=.7,F1=3.81,O1=Object.fromEntries(vi.map(n=>[n.id,n])),im={comac:{fin:"#078b78",winglet:"#0d8e84",nacelleAccent:"#0b6f98",fairing:"#e9eef0",finDecalTint:"#ffffff"},chinaEastern:{fin:"#eef2f3",winglet:"#1e4f94",nacelleAccent:"#1b4b8a",fairing:"#edf1f3",finDecalTint:"#ffffff"},brocade:{fin:"#0a2c42",winglet:"#184a61",nacelleAccent:"#bd8c50",fairing:"#0c4c60",finDecalTint:"#ffffff"}},Ei=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),it=(n,e,t)=>n+(e-n)*t;var ku=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,B1=new T(0,1,0),k1=new T,wE=new T;function Be(n,e,{cast:t=!0,receive:i=!0,noOcclude:s=!1}={}){let r=new He(n,e);return r.castShadow=t,r.receiveShadow=i,s&&(r.userData.noOcclude=!0),r}function Hu(n,e,t,i,s=12,r=t){let o=k1.copy(e).sub(n),a=o.length(),l=new Ot(r,t,a,s,1,!1),c=Be(l,i);return c.position.copy(n).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(B1,o.clone().normalize()),c}function tn(n,e,t,i,s,r=12){let o=Hu(e,t,i,s,r);return n.add(o),o}function Zs(n,e,t=56){let i=n.map(([o,a])=>new te(Math.max(o,1e-4),a)),s=new is(i,t);return s.rotateZ(-Math.PI/2),Be(s,e)}function Js(n){let e=2.083,t=1.98,i=P1;if(n>Xc){let s=Ei((n-Xc)/Qp),r=Math.pow(Math.max(0,1-Math.pow(s,2.07)),.62);e*=r,t*=r,i-=.8*s*s}else if(n<ha){let s=Ei((ha-n)/(ha-C1)),r=Math.pow(Math.max(0,1-s),.6);e*=r,t*=r,i+=1.25*Math.pow(s,1.65)}return{ry:e,rz:t,cy:i}}function sm(n){let e=Js(n);return e.cy+e.ry}function rm(n){let e=Js(n);return e.cy-e.ry}function Yi(n,e){let t=Js(n),i=(e-t.cy)/t.ry;return t.rz*Math.sqrt(Math.max(0,1-i*i))}function H1(){let s=[],r=[];for(let l=0;l<=48;l++){let c=l/48,h=it(7.6,-4.35,c),u=c<.3?1-c/.3:(c-.3)/.7,d=c<.3?2.4:1.9,f=Math.pow(Math.max(0,1-Math.pow(u,d)),1/d),p=it(1.25,2.12,f),_=it(.68,1.24,f),g=it(.42,1.02,f);for(let m=0;m<=48;m++){let y=m/48*Math.PI*2,b=Math.cos(y),x=Math.sin(y),A=2/3.2,w=Math.sign(b)*Math.pow(Math.abs(b),A)*p,P=x<0?-Math.pow(-x,A)*_:Math.pow(x,.9)*g;s.push(h,2.78+P,w)}}for(let l=0;l<48;l++)for(let c=0;c<48;c++){let h=l*49+c,u=h+48+1;r.push(h,h+1,u,u,h+1,u+1)}let a=new tt;return a.setAttribute("position",new Ne(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function Vc(n=jp,e=Wc,t=64,i=0){let r=[],o=[],a=[];for(let c=0;c<=t;c++){let h=c/t,u=it(n,e,.5-.5*Math.cos(Math.PI*h)),d=Js(u);for(let f=0;f<=72;f++){let p=-Math.PI+2*Math.PI*f/72;r.push(u,d.cy+(d.ry-i)*Math.cos(p),(d.rz-i)*Math.sin(p)),o.push((u+Wc)/rt,1-(p+Math.PI)/(2*Math.PI))}}for(let c=0;c<t;c++)for(let h=0;h<72;h++){let u=c*73+h,d=(c+1)*73+h,f=u+1,p=d+1;a.push(u,f,d,d,f,p)}let l=new tt;return l.setAttribute("position",new Ne(r,3)),l.setAttribute("uv",new Ne(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function da(n,e){return 5*e*(.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n*n*n-.1036*n*n*n*n)}function Wu(n,e,t=.4){return e===0?0:n<t?e/(t*t)*(2*t*n-n*n):e/((1-t)*(1-t))*(1-2*t+2*t*n-n*n)}var $r=13,qr=(()=>{let n=[];for(let t=0;t<$r;t++)n.push((1-Math.cos(Math.PI*t/($r-1)))/2);let e=[...n];for(let t=$r-2;t>=1;t--)e.push(n[t]);return e})();function zu({z0:n,z1:e,steps:t,evaluate:i,closeStart:s=!0,closeEnd:r=!0}){let o=qr.length,a=[],l=[],c=[],h=[];for(let p=0;p<=t;p++){let _=p/t,g=it(n,e,_),m=i(g,_);h.push(m);let y=qr.length,b=m.z??g,x=m.cant||0,A=Math.cos(x),w=Math.sin(x);for(let P=0;P<y;P++){let D=P<$r?P:y-P,S=qr[D],M=P>=$r,L=Wu(S,m.camber,m.camberPos),k=da(S,m.thickness),I=-(S-.25)*m.chord,z=(M?L-k:L+k)*m.chord,F=Bs.degToRad(m.twist),H=Math.cos(F),J=Math.sin(F),U=I*H-z*J,W=I*J+z*H,q=m.le+(m.xShift||0)-.25*m.chord+U;a.push(q,m.y+W*A,b-W*w),l.push(S,_)}}let u=qr.length;for(let p=0;p<t;p++)for(let _=0;_<u;_++){let g=(_+1)%u,m=p*o+_,y=p*o+g,b=(p+1)*o+_,x=(p+1)*o+g;c.push(m,y,b,b,y,x)}let d=(p,_)=>{let g=h[p],m=p*o,y=a.length/3;a.push(g.le-.5*g.chord+(g.xShift||0),g.y,g.z??it(n,e,p/t)),l.push(.5,p===0?0:1);for(let b=0;b<o;b++){let x=m+b,A=m+(b+1)%o;_?c.push(y,A,x):c.push(y,x,A)}};s&&d(0,!0),r&&d(t,!1);let f=new tt;return f.setAttribute("position",new Ne(a,3)),f.setAttribute("uv",new Ne(l,2)),f.setIndex(c),f.computeVertexNormals(),{geometry:f,sections:h}}var Xu=Math.atan(ua),om=em-Gu*qn,z1=om-tm;function V1(n){if(n<=Ks)return Yp;let e=Ei((n-Ks)/(qn-Ks));return it(Yp,z1,e)}function $c(n){let e=Ei(n/qn),t=em-Gu*n,i=V1(n),s=n<=Ks?it(.148,.118,n/Ks):it(.118,.101,(n-Ks)/(qn-Ks));return{le:t,te:i,chord:t-i,y:Zc+ua*n,xShift:0,cant:Xu,thickness:s,camber:it(.021,.014,e),camberPos:.62,twist:it(3,-1.4,e)}}var am=Bs.degToRad(55),G1=5.47,Xi=(()=>{let n=Xu,e=am,t=I1-qn,i=G1-(Zc+ua*qn),s=Math.sin(e)-Math.sin(n),r=Math.cos(e),o=Math.cos(n)-Math.cos(e),a=Math.sin(e),l=s*a-r*o,c=(t*a-r*i)/l,h=(s*i-o*t)/l,u=c*(e-n);return{radius:c,sail:h,arc:u,length:u+h}})();function W1(n){let e=n*Xi.length,t=Xu,i=Zc+ua*qn,s,r,o;if(e<=Xi.arc)o=t+e/Xi.radius,s=qn+Xi.radius*(Math.sin(o)-Math.sin(t)),r=i+Xi.radius*(Math.cos(t)-Math.cos(o));else{let h=e-Xi.arc;o=am,s=qn+Xi.radius*(Math.sin(o)-Math.sin(t))+h*Math.cos(o),r=i+Xi.radius*(Math.cos(t)-Math.cos(o))+h*Math.sin(o)}let a=e/Xi.length,l=om-Gu*e-.24*e*e,c=tm-1.1*Math.pow(a,1.6);return{z:s,le:l,te:l-c,chord:c,y:r,xShift:0,cant:o,thickness:it(.101,.082,a),camber:it(.014,.004,a),camberPos:it(.62,.5,a),twist:it(-1.4,-2.6,a)}}function Gc(n,e,t=!0,i=.035){let s=$c(n),r=Wu(e,s.camber),o=da(e,s.thickness),a=-(e-.25)*s.chord,l=(t?r+o:r-o)*s.chord,c=Bs.degToRad(s.twist),h=Math.cos(c),u=Math.sin(c),d=a*h-l*u,f=a*u+l*h;return new T(s.le+s.xShift-.25*s.chord+d,s.y+f+(t?i:-i),n)}function qp(n){let e=Ei(n/nm),t=it(-14.02,-17.08,e),i=it(-17.78,-18.5,e);return{le:t,te:i,chord:t-i,y:5.05+.072*n,xShift:0,thickness:it(.1,.085,e),camber:0,twist:0}}function Vu(n){let e=it(L1,D1,n),t=it(-9.95,-14.15,n),i=it(-16.55,-17.4,n);return{y:e,le:t,te:i,chord:t-i,thickness:it(.108,.084,n)}}function X1(n,e,t,i=.025){let s=Vu(n),r=da(Math.abs(e),s.thickness);return new T(s.le-e*s.chord,s.y,t*(r*s.chord+i))}function Y1(){let e=$r,t=qr.length,i=[],s=[],r=[];for(let h=0;h<=28;h++){let u=h/28,d=Vu(u);for(let f=0;f<t;f++){let p=f<e?f:t-f,_=qr[p],g=f>=e,m=da(_,d.thickness);i.push(d.le-_*d.chord,d.y,(g?-1:1)*m*d.chord),s.push(_,u)}}for(let h=0;h<28;h++)for(let u=0;u<t;u++){let d=(u+1)%t,f=h*t+u,p=(h+1)*t+u,_=h*t+d,g=(h+1)*t+d;r.push(f,p,_,p,g,_)}let o=Vu(1),a=i.length/3;i.push(o.le-.5*o.chord,o.y,0),s.push(.5,1);let l=28*t;for(let h=0;h<t;h++)r.push(a,l+(h+1)%t,l+h);let c=new tt;return c.setAttribute("position",new Ne(i,3)),c.setAttribute("uv",new Ne(s,2)),c.setIndex(r),c.computeVertexNormals(),c}function q1(n){let e=[],t=[];for(let l=0;l<=26;l++)e.push(it(.035,.972,l/26));for(let l=0;l<=18;l++)t.push(it(.052,.948,l/18));let i=[],s=[],r=[];for(let l=0;l<e.length;l++)for(let c=0;c<t.length;c++){let h=X1(e[l],t[c],n,.03);i.push(h.x,h.y,h.z);let u=n>0?1-t[c]:t[c];s.push(u,e[l])}let o=t.length;for(let l=0;l<e.length-1;l++)for(let c=0;c<o-1;c++){let h=l*o+c,u=h+1,d=h+o,f=d+1;r.push(h,d,u,u,d,f)}let a=new tt;return a.setAttribute("position",new Ne(i,3)),a.setAttribute("uv",new Ne(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function $1(n){let e={},t={};for(let a of vi)e[a.id]=Hp(a.id,n),t[a.id]=zp(a.id,n);let i=Vp(n),s=Hc(),r=im.comac,o={};return o.fuselageTextures=e,o.finDecalTextures=t,o.nacelleLabelTexture=i,o.glowTexture=s,o.body=new Cn({map:e.comac,color:16777215,roughness:.27,metalness:.06,clearcoat:.82,clearcoatRoughness:.2,envMapIntensity:.95}),o.bodyNose=o.body.clone(),o.bodyTail=o.body.clone(),o.fairing=new Cn({color:r.fairing,roughness:.32,metalness:.08,clearcoat:.8,clearcoatRoughness:.22,envMapIntensity:.9}),o.wing=new Cn({color:12700883,roughness:.34,metalness:.55,clearcoat:.45,clearcoatRoughness:.25,envMapIntensity:1}),o.winglet=new Cn({color:r.winglet,roughness:.3,metalness:.22,clearcoat:.82,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.fin=new Cn({color:r.fin,roughness:.31,metalness:.15,clearcoat:.86,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.finDecal=new Fe({map:t.comac,transparent:!0,depthWrite:!1,roughness:.4,metalness:0,side:ht,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.5}),o.nacelle=new Cn({color:15791092,roughness:.28,metalness:.1,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.nacelleAccent=new Cn({color:r.nacelleAccent,roughness:.3,metalness:.2,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.nacelleLabel=new Fe({map:i,transparent:!0,depthWrite:!1,roughness:.42,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ht}),o.chrome=new Fe({color:14673384,roughness:.12,metalness:1,envMapIntensity:1.2}),o.spiral=new Fe({color:15053918,roughness:.26,metalness:.86,envMapIntensity:1}),o.metal=new Fe({color:9016991,roughness:.32,metalness:.85,envMapIntensity:.95}),o.strut=new Fe({color:6582651,roughness:.38,metalness:.78,envMapIntensity:.9}),o.dark=new Fe({color:725270,roughness:.62,metalness:.35,envMapIntensity:.6}),o.inlet=new Fe({color:659992,roughness:.48,metalness:.55,side:ht,envMapIntensity:.5}),o.fanBlade=new Fe({color:9147804,roughness:.24,metalness:.96,side:ht,envMapIntensity:1.1}),o.fanDark=new Fe({color:2435888,roughness:.55,metalness:.55}),o.heat=new Fe({color:7433061,roughness:.35,metalness:1,side:ht,envMapIntensity:1}),o.rubber=new Fe({color:592653,roughness:.9,metalness:0}),o.hub=new Fe({color:12042696,roughness:.26,metalness:.9,envMapIntensity:1}),o.antenna=new Fe({color:10069163,roughness:.4,metalness:.48}),o.line=new ri({color:2964807,transparent:!0,opacity:.32,depthWrite:!1}),o.pod=new Fe({color:11056316,roughness:.4,metalness:.5}),o.wingRib=new ri({color:7004119,transparent:!0,opacity:.36,blending:Qt,depthWrite:!1}),o.xray=new xn({uniforms:{uColor:{value:new Ve(5627346)},uOpacity:{value:1}},vertexShader:["varying vec3 vN;","varying vec3 vV;","void main() {","  vec4 mv = modelViewMatrix * vec4(position, 1.0);","  vN = normalize(normalMatrix * normal);","  vV = normalize(-mv.xyz);","  gl_Position = projectionMatrix * mv;","}"].join(`
`),fragmentShader:["uniform vec3 uColor;","uniform float uOpacity;","varying vec3 vN;","varying vec3 vV;","void main() {","  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.15);","  float a = (0.035 + f * 0.42) * uOpacity;","  vec3 col = uColor * (0.38 + f * 1.25);","  gl_FragColor = vec4(col, a);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`),transparent:!0,depthWrite:!1,side:ht,blending:Qt}),o}function Z1(n){let e=new et;e.name="cabin-and-structure";let t={frame:new ri({color:6742487,transparent:!0,opacity:.4,blending:Qt,depthWrite:!1,toneMapped:!1}),stringer:new ri({color:4765891,transparent:!0,opacity:.24,blending:Qt,depthWrite:!1,toneMapped:!1}),floor:new Fe({color:2373184,roughness:.82,metalness:.12}),aisle:new Fe({color:3690844,roughness:.75,metalness:.08}),seat:new Fe({color:1921130,roughness:.68,metalness:.02,emissive:732478,emissiveIntensity:.5}),head:new Fe({color:15190938,roughness:.62,metalness:.02,emissive:3943704,emissiveIntensity:.35}),trim:new Fe({color:3097163,roughness:.55,metalness:.28}),bin:new Fe({color:13950168,roughness:.56,metalness:.08,emissive:1911083,emissiveIntensity:.28}),light:new Ct({color:16768422,toneMapped:!1}),screen:new Ct({color:7794918,toneMapped:!1}),screenWarm:new Ct({color:16762743,toneMapped:!1}),dark:new Fe({color:1186851,roughness:.52,metalness:.32}),metal:new Fe({color:9675433,roughness:.38,metalness:.82}),cargo:new Fe({color:11972253,roughness:.68,metalness:.18}),cargoTrim:new Fe({color:7306368,roughness:.5,metalness:.45})};e.userData.materials=t;let i=[];for(let d=-12.8;d<=12.9;d+=1.6)i.push(d);for(let d of i){let f=Js(d),p=[];for(let m=0;m<56;m++){let y=m/56*Math.PI*2;p.push(d,f.cy+f.ry*.975*Math.cos(y),f.rz*.975*Math.sin(y))}let _=new tt;_.setAttribute("position",new Ne(p,3));let g=new Ro(_,t.frame);g.renderOrder=4,g.userData.structure=!0,e.add(g)}for(let d=0;d<12;d++){let f=d/12*Math.PI*2+.26,p=[];for(let m=0;m<=28;m++){let y=it(-13.2,13.2,m/28),b=Js(y);p.push(y,b.cy+b.ry*.972*Math.cos(f),b.rz*.972*Math.sin(f))}let _=new tt;_.setAttribute("position",new Ne(p,3));let g=new As(_,t.stringer);g.renderOrder=3,g.userData.structure=!0,e.add(g)}let s=Xs;for(let d=-12.6;d<=14.2;d+=1.6){let f=Yi(d,s-.1)-.06,p=Be(new Mt(.075,.12,f*2),t.trim,{cast:!1,receive:!1});p.position.set(d,s-.08,0),e.add(p)}let r=Lp();Object.assign(t,{cabin:r});let o=new et;o.name="cabin-slot",e.add(o);let a=Np(r,Yi);e.add(a);let l=Nu(r.partition,Si-.03,Yi,0,0,0,{floor:s,top:5.62,door:{w:.82,h:2.02}});l.name="flight-deck-bulkhead",e.add(l);let c=Nu(r.partition,aa-.04,Yi,0,0,0,{floor:s,top:5.5});c.name="aft-pressure-bulkhead",e.add(c),e.userData.cabinSlot=o,e.userData.deck=a;for(let d of[-1,1]){for(let p=0;p<6;p++){let _=Be(new Mt(3.16,.3,.5),t.bin,{cast:!1,receive:!1});_.position.set(-9.8+p*3.3,5.2,d*1.24),_.userData.ceiling=!0,e.add(_)}let f=Be(new Mt(18.6,.022,.07),t.light,{cast:!1,receive:!1});f.position.set(-1.6,5.045,d*1.24),f.userData.ceiling=!0,e.add(f)}for(let d=0;d<8;d++){let f=Be(new Mt(1.25,.025,.16),t.light,{cast:!1,receive:!1});f.position.set(8.2-d*2.65,5.56,0),f.userData.ceiling=!0,e.add(f)}let h=Be(new Mt(21.5,.05,.34),t.trim,{cast:!1,receive:!1});h.position.set(-.6,5.6,0),h.userData.ceiling=!0,e.add(h);let u=[11.55,9.9,8.25,-2.7,-4.35,-6,-7.65];for(let d of u){let f=Be(new Mt(1.42,1.04,1.08),t.cargo,{cast:!1,receive:!1});f.position.set(d,2.62,0),e.add(f);let p=Be(new Mt(.025,.52,.72),t.cargoTrim,{cast:!1,receive:!1});p.position.set(d+.725,2.62,0),e.add(p)}for(let d of[9.9,-5.2]){let f=Be(new Mt(5.8,.06,1.35),t.trim,{cast:!1,receive:!1});f.position.set(d,2.06,0),e.add(f)}for(let[d,f,p,_]of[[en,2.55,2.8,.72],[hn,2.78,1.35,.62]]){let g=Be(new Mt(p,_,1.7),t.dark,{cast:!1,receive:!1});g.position.set(d,f,0),e.add(g)}return e.traverse(d=>{(d.isMesh||d.isInstancedMesh)&&(d.castShadow=!1,d.receiveShadow=!1,d.userData.noOcclude=!0)}),e}function K1(n){let e=new et;e.name="wing-cluster";let t=zu({z0:.55,z1:qn,steps:40,closeEnd:!1,evaluate:r=>$c(r)}).geometry,i=zu({z0:0,z1:1,steps:22,closeStart:!1,evaluate:r=>W1(r)}).geometry,s={};for(let r of[1,-1]){let o=new et;o.scale.z=r,o.add(Be(t,n.wing)),o.add(Be(i,n.winglet));for(let f of[5.3,8,10.7,13.3]){let p=$c(f,!1),_=Be(new zn(1,18,10),n.pod);_.scale.set(1.45,.14,.165),_.position.set(p.te+.72,p.y-.12,f),o.add(_)}let a=[];for(let f of[.155,.72,.8]){let p=null;for(let _=0;_<=30;_++){let g=it(1.05,15,_/30),m=Gc(g,f,!0,.026);p&&a.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}for(let f of[4.2,7.35,10.6,13.7]){let p=null;for(let _=0;_<=7;_++){let g=it(.17,.8,_/7),m=Gc(f,g,!0,.026);p&&a.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}let l=new tt;l.setAttribute("position",new Ne(a,3));let c=new Oi(l,n.line);c.userData.noOcclude=!0,c.renderOrder=2,o.add(c);let h=[];for(let f of[.2,.34,.66,.78]){let p=null;for(let _=0;_<=32;_++){let g=it(1.2,15.1,_/32),m=Gc(g,f,!0,-.045);p&&h.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}for(let f=3.1;f<=14.4;f+=1.55){let p=null;for(let _=0;_<=9;_++){let g=it(.17,.82,_/9),m=Gc(f,g,!0,-.045);p&&h.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}let u=new tt;u.setAttribute("position",new Ne(h,3));let d=new Oi(u,n.wingRib);d.userData.noOcclude=!0,d.renderOrder=3,o.add(d),e.add(o),s[r>0?"port":"starboard"]=o}return{group:e,port:s.port,starboard:s.starboard}}function J1(n){let e=new et;e.name="empennage";let t=Y1(),i=Be(t,n.fin);i.userData.noOcclude=!1,e.add(i);for(let o of[1,-1]){let a=Be(q1(o),n.finDecal,{cast:!1,receive:!1,noOcclude:!0});a.renderOrder=3,e.add(a)}let s=Be(new zn(1,24,12),n.fin);s.scale.set(1.75,.36,.13),s.position.set(-10.55,6.13,0),s.rotation.z=-.09,e.add(s);let r=zu({z0:.35,z1:nm,steps:18,evaluate:o=>qp(o)}).geometry;for(let o of[1,-1]){let a=new et;a.scale.z=o,a.add(Be(r,n.wing));let l=[];for(let u of[.16,.72]){let d=null;for(let f=0;f<=16;f++){let p=it(.8,6.15,f/16),_=qp(p),g=u,m=(Wu(g,0)+da(g,_.thickness))*_.chord+.024,y=new T(_.le-g*_.chord,_.y+m,p);d&&l.push(d.x,d.y,d.z,y.x,y.y,y.z),d=y}}let c=new tt;c.setAttribute("position",new Ne(l,3));let h=new Oi(c,n.line);h.userData.noOcclude=!0,h.renderOrder=2,a.add(h),e.add(a)}return e}function $p(n,e,t,i=!0){let s=new _i;s.moveTo(-.22,0),s.lineTo(.2,0),s.lineTo(.11,.25),s.lineTo(-.05,.25),s.closePath();let r=new Bi(s,{depth:.035,bevelEnabled:!1,steps:1});r.translate(0,0,-.0175);let o=Be(r,e.antenna),a=i?sm(t)-.015:rm(t)+.015;o.position.set(t,a,0),i||(o.scale.y=-1),n.add(o)}function j1(n,e){for(let i of[10.15,1.55,-7.7])$p(n,e,i,!0);for(let i of[6.95,-2.55])$p(n,e,i,!1);let t=new et;t.name="nose-probes";for(let i of[1,-1]){let s=new T(17.27,3.56,i*(Yi(17.27,3.56)-.015)),r=new T(17.53,3.56,i*(Yi(17.53,3.56)-.015));t.add(Hu(s,r,.018,e.chrome,8));let o=new T(16.55,4,i*(Yi(16.55,4)-.012)),a=new T(16.38,4.02,i*(Yi(16.38,4.02)-.012));t.add(Hu(a,o,.028,e.antenna,6))}return t}var lm=7.37,cm=[[7.37,1.13],[7.29,1.19],[7.12,1.228],[6.75,1.247],[6.2,1.25],[5.5,1.238],[4.95,1.2],[4.55,1.15]],hm=[[4.55,1.15],[4.2,1.095],[3.85,1.03],[3.52,.965]],Zp=3.52,Q1=lm-5.2;function um(n){let e=[...cm,...hm.slice(1)];if(n>=e[0][0])return e[0][1];for(let t=0;t<e.length-1;t++){let i=e[t],s=e[t+1];if(n<=i[0]&&n>=s[0]){let r=(i[0]-n)/(i[0]-s[0]);return it(i[1],s[1],r)}}return e[e.length-1][1]}function eM(n){let e=new et,t=(()=>{let c=[],h=[];for(let f=0;f<=5;f++){let p=f/5,_=it(.235,.94,p),g=it(.14,.25,p),m=.33*p*p,y=.78-.42*p;for(let b=0;b<=5;b++){let A=(b/5-.5)*g,w=.055*Math.sin(Math.PI*(b/5))*Math.sin(Math.PI*p*.9+.35),P=m+A*Math.sin(y)+w,D=A*Math.cos(y);c.push(P,_,D)}}let u=6;for(let f=0;f<5;f++)for(let p=0;p<5;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new tt;return d.setAttribute("position",new Ne(c,3)),d.setIndex(h),d.computeVertexNormals(),d})(),i=18;for(let a=0;a<i;a++){let l=Be(t,n.fanBlade,{receive:!1});l.rotation.x=a/i*Math.PI*2,e.add(l)}let s=new Ps(.235,.62,36,1,!1);s.rotateZ(-Math.PI/2);let r=Be(s,n.chrome);r.position.x=.26,e.add(r);let o=Be(new Ot(.238,.238,.06,32),n.metal);o.rotation.z=-Math.PI/2,o.position.x=-.02,e.add(o);for(let[a,l]of[[.05,0],[.17,1.15],[.29,2.3],[.41,3.45]]){let c=Math.max(.028,.235*((.57-a)/.62)),h=Be(new bt(c,.013,6,22,1.28),n.spiral,{receive:!1});h.rotation.y=Math.PI/2,h.position.x=a;let u=new et;u.rotation.x=l,u.add(h),e.add(u)}return e}function tM(n,e){let s=e*.86,r=.175,o=12,a=3,l=[],c=[],h=[];for(let p=0;p<=o;p++){let _=p/o,g=it(4.98,6.76,_),m=um(g)+.012;for(let y=0;y<=a;y++){let b=y/a,x=s+it(-r,r,b);l.push(g,Math.cos(x)*m,Math.sin(x)*m),c.push(e>0?_:1-_,1-b)}}let u=a+1;for(let p=0;p<o;p++)for(let _=0;_<a;_++){let g=p*u+_,m=g+1,y=g+u,b=y+1;h.push(g,y,m,m,y,b)}let d=new tt;d.setAttribute("position",new Ne(l,3)),d.setAttribute("uv",new Ne(c,2)),d.setIndex(h),d.computeVertexNormals();let f=Be(d,n.nacelleLabel,{cast:!1,receive:!1,noOcclude:!0});return f.renderOrder=3,f}function nM({rIn:n,rOut:e,chordRoot:t,chordTip:i,twistRoot:s=.7,twistTip:r=.34,sweep:o=.12}){let c=[],h=[];for(let f=0;f<=3;f++){let p=f/3,_=it(n,e,p),g=it(t,i,p),m=it(s,r,p);for(let y=0;y<=3;y++){let x=(y/3-.5)*g,A=o*p*p+x*Math.sin(m),w=x*Math.cos(m);c.push(A,_,w)}}let u=4;for(let f=0;f<3;f++)for(let p=0;p<3;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new tt;return d.setAttribute("position",new Ne(c,3)),d.setIndex(h),d.computeVertexNormals(),d}function $s({material:n,x:e,rIn:t,rOut:i,count:s,chordRoot:r,chordTip:o,twistRoot:a,twistTip:l,sweep:c=.1,spin:h=0}){let u=nM({rIn:t,rOut:i,chordRoot:r,chordTip:o,twistRoot:a,twistTip:l,sweep:c}),d=new si(u,n,s),f=new ft;for(let p=0;p<s;p++)f.position.set(e,0,0),f.rotation.set(p/s*Math.PI*2,0,0),f.updateMatrix(),d.setMatrixAt(p,f.matrix);return d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.castShadow=!1,d.receiveShadow=!1,d.userData.noOcclude=!0,h&&(d.userData.spin=h),d}function iM(n){let e=new et;e.name="engine-core";let t=[],i=new Fe({color:10701859,emissive:16741923,emissiveIntensity:2.3,roughness:.45,metalness:.25}),s=new Ct({color:16757855,toneMapped:!1}),r=Zs([[.23,6.28],[.27,6.08],[.3,5.86],[.31,5.64],[.32,5.42],[.34,5.24]],n.metal,36);e.add(r);let o=[[6.12,.24,.6,18,.1,.17,.72],[5.94,.25,.57,20,.09,.15,.7],[5.76,.26,.54,22,.085,.14,.68],[5.58,.27,.51,24,.075,.125,.66],[5.4,.28,.48,26,.07,.115,.64],[5.22,.29,.45,28,.062,.105,.62]];o.forEach(([h,u,d,f,p,_,g],m)=>{let y=$s({material:n.fanBlade,x:h,rIn:u,rOut:d,count:f,chordRoot:p,chordTip:_,twistRoot:g,twistTip:g*.55,sweep:.12,spin:.72});if(e.add(y),t.push(y),m<o.length-1){let b=$s({material:n.fanDark,x:h-.09,rIn:u+.015,rOut:d-.035,count:f+4,chordRoot:p*.9,chordTip:_*.9,twistRoot:-g*.55,twistTip:-g*.3,sweep:-.06});e.add(b)}}),e.add($s({material:n.fanDark,x:5.11,rIn:.31,rOut:.47,count:32,chordRoot:.06,chordTip:.1,twistRoot:-.36,twistTip:-.2,sweep:-.04}));let a=Be(new bt(.41,.105,16,48),i,{cast:!1,receive:!1,noOcclude:!0});a.rotation.y=Math.PI/2,a.position.x=5.01,e.add(a);let l=Be(new bt(.305,.045,12,40),s,{cast:!1,receive:!1,noOcclude:!0});l.rotation.y=Math.PI/2,l.position.x=5.01,e.add(l);for(let h of[5.11,4.91]){let u=Be(new bt(.515,.03,8,48),n.metal,{cast:!1,receive:!1,noOcclude:!0});u.rotation.y=Math.PI/2,u.position.x=h,e.add(u)}for(let h=0;h<12;h++){let u=h/12*Math.PI*2,d=Be(new zn(.055,10,8),n.metal,{cast:!1,receive:!1,noOcclude:!0});d.position.set(5.135,Math.cos(u)*.48,Math.sin(u)*.48),e.add(d)}for(let[h,u,d]of[[4.82,.48,26],[4.65,.51,28]]){let f=$s({material:n.heat,x:h,rIn:.29,rOut:u,count:d,chordRoot:.085,chordTip:.115,twistRoot:.62,twistTip:.3,sweep:-.1,spin:.9});e.add(f),t.push(f)}for(let[h,u,d,f]of[[4.735,.31,.48,30],[4.565,.32,.52,32]])e.add($s({material:n.fanDark,x:h,rIn:u,rOut:d,count:f,chordRoot:.06,chordTip:.09,twistRoot:-.55,twistTip:-.25,sweep:.05}));let c=[[4.41,.5,30,.56],[4.22,.54,32,.56],[4.03,.58,34,.55],[3.84,.62,36,.55]];for(let[h,u,d,f]of c){let p=$s({material:n.heat,x:h,rIn:.34,rOut:u,count:d,chordRoot:.09,chordTip:.13,twistRoot:.64,twistTip:.28,sweep:-.12,spin:f});e.add(p),t.push(p),e.add($s({material:n.fanDark,x:h-.09,rIn:.35,rOut:u-.015,count:d+4,chordRoot:.055,chordTip:.085,twistRoot:-.52,twistTip:-.22,sweep:.045}))}return tn(e,new T(3.72,0,0),new T(6.39,0,0),.05,n.chrome,12),tn(e,new T(4.47,0,0),new T(5.3,0,0),.093,n.metal,14),tn(e,new T(5.3,0,0),new T(5.84,0,0),.17,n.fanDark,16),{group:e,rotors:t}}function Kp(n,e){let t=new et;t.name=`engine-${e>0?"port":"starboard"}`,t.position.set(0,Yc,e*qc);let i=y=>y.map(([b,x])=>[x,b]);t.add(Zs(i(cm),n.nacelle,64)),t.add(Zs(i(hm),n.nacelleAccent,64));let s=[[1.1,7.36],[1.045,7.12],[1.012,6.8],[1,6.36]];t.add(Zs(s,n.inlet,56));let r=Be(new bt(1.118,.052,14,72),n.chrome);r.rotation.y=Math.PI/2,r.position.x=lm+.012,t.add(r);for(let y of[5.93,4.55]){let b=Be(new bt(um(y)+.006,.011,8,64),n.chrome,{cast:!1});b.rotation.y=Math.PI/2,b.position.x=y,t.add(b)}let o=Be(new An(1,48),n.inlet);o.rotation.y=Math.PI/2,o.position.x=6.35,t.add(o);let a=iM(n);t.add(a.group);let l=eM(n);l.position.x=U1,l.scale.set(1,1.05,1.05),t.add(l);let c=Be(new Lr(.63,.955,56),n.inlet);c.rotation.y=Math.PI/2,c.position.x=Zp-.005,t.add(c);let h=[[.66,4.9],[.655,4],[.63,Zp],[.585,3.15],[.52,2.78]];t.add(Zs(h,n.heat,56));let u=[[.4,2.86],[.36,2.62],[.24,2.4],[.03,Q1]];t.add(Zs(u,n.heat,48));let d=Be(new Lr(.4,.52,48),n.inlet);d.rotation.y=Math.PI/2,d.position.x=2.782,t.add(d);let f=Be(new Ot(.66,.66,.05,40),n.fanDark);f.rotation.z=Math.PI/2,f.position.x=4.88,t.add(f),t.add(tM(n,e));let p=Zc+ua*qc-3.765,_=new _i;_.moveTo(6.55,3.22+p),_.lineTo(3.45,3.22+p),_.quadraticCurveTo(2.85,3.34+p,2.18,3.95+p),_.lineTo(3.35,3.99+p),_.lineTo(6.05,4.03+p),_.quadraticCurveTo(6.62,3.78+p,6.94,3.42+p),_.closePath();let g=new Bi(_,{depth:.44,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055,bevelSegments:3,curveSegments:10,steps:1});g.translate(0,0,-.22);let m=Be(g,n.wing);return m.position.set(0,-Yc,0),t.add(m),{group:t,rotor:l,coreRotors:a.rotors}}function sM(n){let e=new et;e.name="propulsion";let t=Kp(n,1),i=Kp(n,-1);return e.add(t.group,i.group),{group:e,rotors:[t.rotor,i.rotor],coreRotors:[...t.coreRotors,...i.coreRotors],parts:[t.group,i.group]}}function dm(n,e,t,i,s,r,o,a,l,c=1){let h=Be(new bt(r,o,18,48),e.rubber);h.position.set(t,i,s),h.scale.z=c,n.add(h);let u=Be(new Ot(a,a,l,32),e.hub);u.rotation.x=Math.PI/2,u.position.set(t,i,s),n.add(u);let d=Be(new Ot(a*.62,a*.62,l+.045,28),e.strut);d.rotation.x=Math.PI/2,d.position.set(t,i,s),n.add(d);let f=Be(new Ot(a*.22,a*.22,l+.085,20),e.chrome);f.rotation.x=Math.PI/2,f.position.set(t,i,s),n.add(f)}function rM(n){let e=new T(hn,2.02,0),t=new et;t.position.copy(e);let i=(a,l,c)=>new T(a-e.x,l-e.y,c-e.z);tn(t,i(hn,2.05,0),i(hn,1.28,0),.1,n.strut,16),tn(t,i(hn,1.33,0),i(hn,.46,0),.065,n.chrome,16),tn(t,i(hn-.58,1.84,.02),i(hn-.02,1.1,.02),.042,n.strut,10),tn(t,i(hn-.58,1.36,.02),i(hn-.18,1.16,.02),.028,n.metal,8);for(let a of[-.095,.095])tn(t,i(hn,.98,a),i(hn+.19,.79,a),.026,n.strut,8),tn(t,i(hn+.19,.79,a),i(hn,.56,a),.026,n.strut,8);tn(t,i(hn,.38,-.33),i(hn,.38,.33),.046,n.metal,14);let s=Be(new Ot(.135,.135,.2,20),n.strut);s.position.set(0,1.42-e.y,0),t.add(s);let r=Be(new Ot(.085,.085,.1,20),n.strut);r.rotation.z=Math.PI/2,r.position.set(.12,1.58-e.y,0),t.add(r);let o=Be(new An(.067,20),n.taxiLight||n.chrome,{cast:!1});o.rotation.y=Math.PI/2,o.position.set(.173,1.58-e.y,0),t.add(o);for(let a of[-.25,.25])dm(t,n,0,.38-e.y,a,.25,.13,.15,.17);return{group:t,mount:e,kind:"nose",side:0}}function Jp(n,e){let t=e*F1,i=new T(en,2.38,t),s=new et;s.position.copy(i);let r=(a,l,c)=>new T(a-i.x,l-i.y,c-i.z);tn(s,r(en,3.25,t),r(en,1.64,t),.142,n.strut,16),tn(s,r(en,1.68,t),r(en,.64,t),.09,n.chrome,16),tn(s,r(en,.6,t-.5),r(en,.6,t+.5),.074,n.strut,14),tn(s,r(en,.6,t-.64),r(en,.6,t+.64),.06,n.metal,14);for(let a of[-.4635,.4635])tn(s,r(en,.6,t+a),r(en,.585,t+a),.085,n.strut,12),dm(s,n,0,.585-i.y,t+a-i.z,.435,.15,.3,.3,1.42);let o=-e;tn(s,r(en-.82,2.44,t+o*.82),r(en,1.47,t+o*.04),.06,n.strut,12),tn(s,r(en-.82,2.44,t+o*.82),r(en-.22,2.13,t+o*.4),.045,n.metal,10),tn(s,r(en-.46,1.94,t+o*.45),r(en,1.56,t+o*.06),.036,n.chrome,10);for(let a of[-.4635,.4635]){let l=Be(new Mt(.16,.22,.08),n.metal);l.position.set(0,.585-i.y+.14,t+a-i.z-e*.14),s.add(l)}return{group:s,mount:i,kind:"main",side:e}}function ca(n,e,t,i,s="nav",r=.65){let o=new Fe({color:1118481,emissive:new Ve(i),emissiveIntensity:.2,roughness:.25,metalness:.1}),a=Be(new zn(.065,16,12),o,{cast:!1,receive:!1,noOcclude:!0});a.position.copy(t),a.renderOrder=4,e.add(a);let l=new ii({map:n.glowTexture,color:i,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1}),c=new gi(l);return c.position.copy(t),c.scale.setScalar(r),c.userData.noOcclude=!0,e.add(c),{mat:o,spriteMat:l,sprite:c,bulb:a,kind:s,baseScale:r}}function oM(n,e){let t=[];t.push(ca(n,e,new T(2.55,sm(2.55)+.06,0),16731198,"beacon",.55)),t.push(ca(n,e,new T(7.7,rm(7.7)-.04,0),16731198,"beacon",.45));let i=$c(qn-.12),s=r=>new T(i.le-.05,i.y+.02,r*(qn-.12));return t.push(ca(n,e,s(1),16729664,"nav",.62)),t.push(ca(n,e,s(-1),4841611,"nav",.62)),t.push(ca(n,e,new T(-19.1,5.55,0),16777215,"strobe",.6)),t}function aM(n){let e=new et;e.name="jet-exhaust-trails",e.visible=!1;let t={uTime:{value:0},uStrength:{value:0}},i=new xn({uniforms:t,vertexShader:["varying vec3 vN;","varying vec3 vV;","varying vec2 vUv;","void main() {","  vec4 mv = modelViewMatrix * vec4(position, 1.0);","  vN = normalize(normalMatrix * normal);","  vV = normalize(-mv.xyz);","  vUv = uv;","  gl_Position = projectionMatrix * mv;","}"].join(`
`),fragmentShader:["uniform float uTime;","uniform float uStrength;","varying vec3 vN;","varying vec3 vV;","varying vec2 vUv;","void main() {","  float along = clamp(vUv.y, 0.0, 1.0);","  float start = smoothstep(0.0, 0.055, along);","  float fade = pow(1.0 - along, 1.7);","  float facing = smoothstep(0.0, 0.62, abs(dot(normalize(vN), normalize(vV))));","  float waves = 0.55 + 0.45 * sin(vUv.x * 52.0 + along * 21.0 - uTime * 5.5 + sin(along * 10.0 + uTime) * 1.2);","  float alpha = start * fade * facing * (0.3 + 0.16 * waves) * uStrength;","  vec3 col = mix(vec3(0.88, 0.95, 1.0), vec3(0.99, 1.0, 1.0), waves);","  gl_FragColor = vec4(col, alpha);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`),transparent:!0,depthWrite:!1,side:ht,blending:Ui}),s=[[.64,3.25],[.8,2],[.92,.4],[1.04,-1.4],[1.24,-3.9],[1.58,-7.2],[2.15,-11.5]];for(let y of[1,-1]){let b=Zs(s,i,44);b.position.set(0,Yc,y*qc+0),b.frustumCulled=!1,e.add(b)}let r=300,o=3.22,a=13,l=new Float32Array(r*3),c=new Float32Array(r*3),h=[],u=37276,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296);for(let y=0;y<r;y++)h.push({side:y%2===0?1:-1,t:d(),speed:it(.26,.48,d()),angle:d()*Math.PI*2,radius:.16+Math.pow(d(),.72)*.7,wobble:d()*Math.PI*2,drift:(d()-.5)*.5});let f=new tt;f.setAttribute("position",new zt(l,3)),f.setAttribute("color",new zt(c,3));let p=new ns({map:n.glowTexture,size:.85,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:Qt,toneMapped:!1,alphaTest:.001}),_=new Rs(f,p);_.name="jet-vapor-particles",_.frustumCulled=!1,e.add(_);let g=[.82,.93,1];function m(y,b,x=0){let A=Ei(x);if(e.visible=A>.012,t.uTime.value=b,t.uStrength.value=A,!!e.visible){for(let w=0;w<r;w++){let P=h[w];P.t=(P.t+y*P.speed*(.66+.55*A))%1;let D=P.t,S=o-D*a,M=P.radius*(1+D*(.32+.42*P.radius))+Math.sin(D*15+P.wobble)*.06*D,L=P.angle+D*.55+Math.sin(D*8+P.wobble)*.15,k=w*3;l[k]=S,l[k+1]=Yc+Math.sin(L)*M+D*.22,l[k+2]=P.side*qc+Math.cos(L)*M+Math.sin(D*6+P.wobble)*.16*D*P.drift;let I=Math.min(1,D/.055)*Math.pow(1-D,1.25)*A,z=.86+.14*Math.sin(b*6.5+P.wobble),F=I*z;c[k]=g[0]*F,c[k+1]=g[1]*F,c[k+2]=g[2]*F}f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0}}return{group:e,update:m,particles:_,plumeMat:i,uniforms:t}}function fm({anisotropy:n=8}={}){let e=$1(n);e.taxiLight=new Fe({color:16773842,emissive:16769954,emissiveIntensity:1.2,roughness:.2});let t=new et;t.name="COMAC C919 · procedural model";let i=new et;i.name="radome-section";let s=Be(Vc(Xc,Wc,32),e.bodyNose);s.name="nose-shell",i.add(s),t.add(i);let r=Be(Vc(ha,Xc,72),e.body);r.name="fuselage-centre-shell",t.add(r);let o=new et;o.name="tail-section";let a=Be(Vc(jp,ha,46),e.bodyTail);a.name="tail-cone-shell",o.add(a),t.add(o);let l=Be(H1(),e.fairing);l.name="wing-body-fairing",t.add(l);let c=new Ot(.39,.125,.56,36,1,!0);c.rotateZ(-Math.PI/2);let h=Be(c,e.heat);h.position.set(-19.11,5.16,0),h.name="apu-nozzle",o.add(h);let u=Be(new An(.12,28),e.inlet,{cast:!1});u.rotation.y=-Math.PI/2,u.position.set(-19.4,5.16,0),o.add(u);let d=K1(e);t.add(d.group);let f=J1(e);t.add(f);let p=j1(t,e);i.add(p);let _=Z1(e);_.visible=!1,t.add(_);let g=_.userData.cabinSlot,m=_.userData.materials.cabin,y={id:null,seatCount:0,rows:[]};function b(B){let Y=ea.find(se=>se.id===B);if(!Y)return y;for(let se of[...g.children])g.remove(se),se.traverse(ge=>{ge.geometry&&ge.geometry.dispose()});let j=Dp(m,Y,Yi);return g.add(j),y={id:Y.id,seatCount:j.userData.seatCount,rows:j.userData.rows},y}b(hs);let x=new Fe({map:kp(n),alphaTest:.5,side:qt,roughness:.86,metalness:.02}),A=18.55,w=Be(Vc(aa-.05,A,140,.075),x,{cast:!1,receive:!1});w.name="interior-liner";{let B=Js(A),Y=Be(new An(1,40),x,{cast:!1,receive:!1});Y.scale.set(B.rz-.075,B.ry-.075,1),Y.rotation.y=Math.PI/2,Y.position.set(A,B.cy,0),w.add(Y)}w.visible=!1,t.add(w);let P=sM(e);t.add(P.group);let D=[rM(e),Jp(e,1),Jp(e,-1)];for(let B of D)t.add(B.group);let S=oM(e,t),M=aM(e);t.add(M.group);let L=new Yt(new T(0,0,-1),.9),k=5.12,I=new Yt(new T(0,-1,0),k),z=new Yt(new T(1,0,0),-(Si-.06)),F=[e.body,e.bodyNose,e.bodyTail,x,m.partition],H=[new Yt(new T(0,-1,0),Xs-.03),new Yt(new T(0,0,1),-2.05),new Yt(new T(0,0,-1),-2.05)],J=[e.wing,e.fairing],U=!1;function W(B){U=!!B,z.constant=U?-40:-(Si-.06)}let q=[e.body,e.bodyNose,e.bodyTail],re=[...q,e.fairing],ue=new Map(re.map(B=>[B,B.side])),xe=new Set([e.body,e.bodyNose,e.bodyTail,e.fairing,e.wing,e.winglet,e.fin,e.nacelle,e.nacelleAccent,e.pod,e.heat,e.inlet,e.antenna]),Me=new Set([e.finDecal,e.nacelleLabel,e.line]),ze=[],ee=[],ie=[{object:i,base:i.position.clone(),offset:new T(4.5,.15,0)},{object:o,base:o.position.clone(),offset:new T(-4.2,0,0)},{object:f,base:f.position.clone(),offset:new T(-4.2,1.05,0)},{object:d.port,base:d.port.position.clone(),offset:new T(.45,-.2,4.9)},{object:d.starboard,base:d.starboard.position.clone(),offset:new T(.45,-.2,-4.9)},{object:l,base:l.position.clone(),offset:new T(0,-2.35,0)},{object:P.parts[0],base:P.parts[0].position.clone(),offset:new T(1.45,-1.9,3.5)},{object:P.parts[1],base:P.parts[1].position.clone(),offset:new T(1.45,-1.9,-3.5)}],he={livery:"comac",gear:0,gearTarget:0,fanSpeed:2,power:.35,time:0,inspect:"exterior",explode:0};function Re(B){if(!O1[B])return;he.livery=B;let Y=im[B];for(let j of q)j.map=e.fuselageTextures[B],j.needsUpdate=!0;e.finDecal.map=e.finDecalTextures[B],e.finDecal.needsUpdate=!0,e.fin.color.set(Y.fin),e.winglet.color.set(Y.winglet),e.nacelleAccent.color.set(Y.nacelleAccent),e.fairing.color.set(Y.fairing)}function Te(){let B=ku(Ei(he.gear)),Y=ku(Ei(he.explode));for(let j of D){let se=j.group;se.visible=he.gear<.992,j.kind==="nose"?(se.position.set(j.mount.x+.8*Y,j.mount.y+.22*B-2.2*Y,j.mount.z),se.scale.set(1-.08*B,1-.945*B,1-.08*B)):(se.position.set(j.mount.x-.28*B+.5*Y,j.mount.y+.18*B-2.05*Y,j.mount.z-j.side*1.72*B+j.side*2.15*Y),se.scale.set(1-.18*B,1-.955*B,1-.34*B))}}function Ke(){w.visible=!1;for(let B of[...F,...J])B.clippingPlanes=[],B.clipIntersection=!1,B.needsUpdate=!0;_.traverse(B=>{(B.userData.ceiling||B.userData.structure)&&(B.visible=!0)});for(let B of ze)B.mesh.material=B.mat;ze.length=0;for(let B of ee)B.visible=!0;ee.length=0;for(let B of re)B.clippingPlanes=[],B.side=ue.get(B),B.needsUpdate=!0;r.visible=!0,_.visible=!1;for(let B of S)B.bulb.visible=!0,B.sprite.visible=!0}function ut(B){let Y=B;for(;Y;){if(Y===_)return!0;Y=Y.parent}return!1}function N(B="exterior"){if(Ke(),B==="engine"){t.visible=!1,he.inspect=B;return}t.visible=!0,he.inspect=B;let Y=B==="xray"||B==="cutaway"||B==="exploded"||B==="interior";if(_.visible=Y,B==="interior"){w.visible=!0,_.traverse(j=>{(j.userData.ceiling||j.userData.structure)&&(j.visible=!1)}),W(U);for(let j of F)j.clippingPlanes=[I,z],j.clipIntersection=!0,j.needsUpdate=!0;for(let j of J)j.clippingPlanes=H,j.clipIntersection=!0,j.needsUpdate=!0;return}if(B==="xray"){t.traverse(j=>{if(!j.isMesh||ut(j))return;let se=j.material;Me.has(se)?(j.visible=!1,ee.push(j)):xe.has(se)&&(ze.push({mesh:j,mat:se}),j.material=e.xray)});for(let j of S)j.bulb.visible=!1,j.sprite.visible=!1}else if(B==="cutaway")for(let j of re)j.clippingPlanes=[L],j.side=ht,j.needsUpdate=!0;else if(B==="exploded"){r.visible=!1;for(let j of S)j.bulb.visible=!1,j.sprite.visible=!1}}function le(B){he.explode=Ei(B);let Y=ku(he.explode);for(let j of ie)j.object.position.copy(j.base).addScaledVector(j.offset,Y);Te()}function ne(B,Y,{fanSpeed:j,power:se,gearTarget:ge,jetStrength:$e}={}){he.time=Y,ge!==void 0&&(he.gearTarget=ge),he.gear+=(he.gearTarget-he.gear)*(1-Math.pow(.001,B*1.28)),Math.abs(he.gearTarget-he.gear)<.001&&(he.gear=he.gearTarget),Te(),j!==void 0&&(he.fanSpeed+=(j-he.fanSpeed)*Math.min(1,B*2.2)),se!==void 0&&(he.power+=(se-he.power)*Math.min(1,B*2.2));for(let $ of P.rotors)$.rotation.x-=he.fanSpeed*B;for(let $ of P.coreRotors)$.rotation.x-=he.fanSpeed*($.userData.spin||.6)*B;let Ge=he.power,C=(Math.pow(Math.max(0,Math.sin(Y*Math.PI*2*1.1)),14)+.55*Math.pow(Math.max(0,Math.sin(Y*Math.PI*2*1.1-1.6)),22))*(.55+.45*Ge),v=Y*.82%1,X=(v<.045?1:v>.13&&v<.17?.6:0)*(.25+.75*Ge);for(let $=0;$<S.length;$++){let oe=S[$],Q=.4;oe.kind==="beacon"?Q=.22+3.1*C:oe.kind==="strobe"?Q=.12+4.2*X:Q=.55+1.45*Ge,oe.mat.emissiveIntensity=Q,oe.spriteMat.opacity=Math.min(.95,Q*.24);let Ce=oe.baseScale*(.75+Q*.1);oe.sprite.scale.setScalar(Ce)}$e!==void 0&&M.update(B,Y,$e)}return Re("comac"),Te(),N("exterior"),le(0),ne(.016,0,{fanSpeed:2,power:.35,gearTarget:0}),{root:t,materials:e,gearParts:D,rotors:P.rotors,coreRotors:P.coreRotors,jetFlow:M,lights:S,state:he,setLivery:Re,setInspectMode:N,setExplode:le,update:ne,setCabinConfig:b,getCabinInfo:()=>y,setInteriorDeckOpen:W,getInteriorDeckOpen:()=>U,deckAnchors:_.userData.deck.userData.anchors,parts:{nosePart:i,tailPart:o,empennage:f,fairing:l,wings:d,engines:P,mainBody:r,interior:_,liner:w},setGearTarget(B){he.gearTarget=Ei(B)},getGear:()=>he.gear}}var lM=[{id:"fan",baseX:1.88,gapK:2.65,anchorY:1.52,ringR:1.13},{id:"booster",baseX:1.36,gapK:1.35,anchorY:1.18,ringR:.7},{id:"hpc",baseX:.72,gapK:.56,anchorY:.82,ringR:.66},{id:"combustor",baseX:.12,gapK:0,anchorY:1.25,ringR:.62},{id:"hpt",baseX:-.27,gapK:-.52,anchorY:.8,ringR:.66},{id:"lpt",baseX:-.79,gapK:-1.25,anchorY:1.2,ringR:.76},{id:"exhaust",baseX:-1.56,gapK:-2.52,anchorY:1.04,ringR:.9}],cM=new T(0,1,0),fa=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Lt=(n,e,t)=>n+(e-n)*t,hM=n=>n*n*(3-2*n);function $n(n,e,t=56,i=0,s=Math.PI*2){let r=n.map(([l,c])=>new te(Math.max(c,2e-4),l)),o=new is(r,t,i,s);o.rotateZ(-Math.PI/2);let a=new He(o,e);return a.castShadow=!1,a.receiveShadow=!1,a}function pm(n,e,t,i,s=12){let r=e.clone().sub(n),o=r.length(),a=new Ot(t,t,o,s,1,!1),l=new He(a,i);return l.position.copy(n).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(cM,r.clone().normalize()),l.castShadow=!1,l.receiveShadow=!1,l}function uM({rIn:n,rOut:e,chordRoot:t,chordTip:i,twistRoot:s,twistTip:r,sweep:o=.12}){let c=[],h=[];for(let f=0;f<=4;f++){let p=f/4,_=Lt(n,e,p),g=Lt(t,i,p),m=Lt(s,r,p);for(let y=0;y<=3;y++){let x=(y/3-.5)*g,A=.045*Math.sin(Math.PI*(y/3))*Math.sin(Math.PI*p+.4),w=o*p*p+x*Math.sin(m)+A,P=x*Math.cos(m);c.push(w,_,P)}}let u=4;for(let f=0;f<4;f++)for(let p=0;p<3;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new tt;return d.setAttribute("position",new Ne(c,3)),d.setIndex(h),d.computeVertexNormals(),d}function qi(n,e,{x:t=0,rIn:i,rOut:s,count:r,cr:o,ct:a,tw:l,sweep:c=.12,phase:h=0}){let u=uM({rIn:i,rOut:s,chordRoot:o,chordTip:a,twistRoot:l,twistTip:l*.52,sweep:c}),d=new si(u,e,r),f=new ft;for(let p=0;p<r;p++)f.position.set(0,0,0),f.rotation.set(p/r*Math.PI*2+h,0,0),f.updateMatrix(),d.setMatrixAt(p,f.matrix);return d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.position.x=t,d.castShadow=!1,d.receiveShadow=!1,n.add(d),d}function un(n,e,t,i,s=.013,r=72){let o=new He(new bt(t,s,6,r),i);return o.rotation.y=Math.PI/2,o.position.x=e,n.add(o),o}function dM(){let n={};return n.ghost=new Ct({color:4970703,transparent:!0,opacity:.065,depthWrite:!1,side:ht,blending:Qt,toneMapped:!1}),n.ghostLine=new ri({color:7398618,transparent:!0,opacity:.6,depthWrite:!1,blending:Qt,toneMapped:!1}),n.fan=new Fe({color:13095641,metalness:.94,roughness:.24,side:ht,envMapIntensity:1.15}),n.blade=new Fe({color:10991038,metalness:.9,roughness:.3,side:ht,envMapIntensity:1.05}),n.stator=new Fe({color:5004134,metalness:.78,roughness:.42,side:ht,envMapIntensity:.8}),n.heat=new Fe({color:12558719,metalness:.92,roughness:.3,side:ht,envMapIntensity:1}),n.turbine=new Fe({color:13023651,metalness:.94,roughness:.27,side:ht,envMapIntensity:1.1}),n.chrome=new Fe({color:14870763,metalness:1,roughness:.13,envMapIntensity:1.25}),n.steel=new Fe({color:8754334,metalness:.9,roughness:.34,envMapIntensity:.95}),n.dark=new Fe({color:2107953,metalness:.62,roughness:.48,envMapIntensity:.7}),n.gold=new Fe({color:12886374,metalness:.95,roughness:.28,envMapIntensity:1.05}),n.hot=new Fe({color:16751167,emissive:16742944,emissiveIntensity:3.8,roughness:.35,metalness:.16}),n.liner=new Fe({color:4601133,metalness:.62,roughness:.46,transparent:!0,opacity:.7,side:ht,envMapIntensity:.7}),n.highlight=new Ct({color:7533283,transparent:!0,opacity:.82,blending:Qt,depthWrite:!1,toneMapped:!1}),n}function fM(n){return n<1.85?Lt(.55,.33,fa((n-.6)/1.25)):n<2.2?Lt(.33,.5,(n-1.85)/.35):n<2.9?Lt(.5,.45,(n-2.2)/.7):n<3.55?Lt(.45,.56,(n-2.9)/.65):Lt(.56,.16,fa((n-3.55)/1.25))}function mm(){let n=new et;n.name="LEAP-1C Engine Lab",n.position.set(0,7.05,0),n.scale.setScalar(1.75),n.visible=!1;let e=dM(),t=Hc(),i=new Map,s=[],r=1,o=1,a=!0,l="fan",c=0,h=(I,z=.9)=>{let F=lM.find(q=>q.id===I),H=new et;H.name=`lab-${I}`,H.position.x=F.baseX,n.add(H);let J=new He(new bt(F.ringR,.015,6,64),e.highlight);J.rotation.y=Math.PI/2,J.visible=!1,J.renderOrder=5,H.add(J);let U=new ft;U.position.set(0,z,0),H.add(U);let W={...F,group:H,highlight:J,anchor:U,rotors:[]};return i.set(I,W),W},u=(I,z,F)=>{I.rotors.push({object:z,speed:F}),s.push({object:z,speed:F})};{let I=h("fan",1.52),z=$n([[.62,1.18],[.5,1.28],[.2,1.34],[-.16,1.34],[-.48,1.2]],e.ghost,64);z.name="ghost-fan-cowl",I.group.add(z);let F=new Oi(new ko(new is([new te(1.18,.62),new te(1.3,.4),new te(1.34,.05),new te(1.3,-.24),new te(1.2,-.48)].map(ze=>new te(ze.x,ze.y)),12).rotateZ(-Math.PI/2)),e.ghostLine);F.material.opacity=.18,I.group.add(F),un(I.group,.62,1.18,e.ghostLine,.02),un(I.group,-.48,1.2,e.ghostLine,.018),un(I.group,.08,1.345,e.ghostLine,.011);let H=new He(new bt(1.12,.045,11,72),e.chrome);H.material=e.chrome.clone(),H.material.transparent=!0,H.material.opacity=.42,H.rotation.y=Math.PI/2,H.position.x=.62,I.group.add(H);let J=new et;J.position.x=0,I.group.add(J),qi(J,e.fan,{x:0,rIn:.235,rOut:.94,count:20,cr:.14,ct:.25,tw:.8,sweep:.3});let U=new Ps(.24,.58,36,1,!1);U.rotateZ(-Math.PI/2);let W=new He(U,e.chrome);W.position.x=.29,J.add(W);let q=new bt(.165,.012,6,28,Math.PI*1.1),re=new He(q,e.gold);re.rotation.y=Math.PI/2,re.position.x=.17;let ue=new et;ue.position.set(.135,0,0),ue.rotation.x=.7,re.scale.set(.8,.8,.8),ue.add(re),J.add(ue);let xe=new He(new Ot(.242,.242,.08,36),e.steel);xe.rotation.z=-Math.PI/2,xe.position.x=-.02,J.add(xe);let Me=new He(new bt(.22,.055,10,36),e.steel);Me.rotation.y=Math.PI/2,Me.position.x=-.08,J.add(Me),u(I,J,2.2)}{let I=h("booster",.86),z=$n([[.23,.26],[.14,.29],[0,.31],[-.14,.34],[-.25,.36]],e.steel,36);I.group.add(z);let F=new et;I.group.add(F);let H=[[.2,.54,22],[.03,.58,24],[-.14,.61,26]];for(let[U,W,q]of H)qi(F,e.blade,{x:U,rIn:.25,rOut:W,count:q,cr:.085,ct:.14,tw:.68,sweep:.1});for(let[U,W,q]of[[.115,.56,28],[-.055,.59,30],[-.23,.6,30]])qi(I.group,e.stator,{x:U,rIn:.26,rOut:W,count:q,cr:.07,ct:.11,tw:-.35,sweep:-.04});un(I.group,.27,.64,e.ghostLine,.013),un(I.group,-.28,.65,e.ghostLine,.013);let J=$n([[.27,.63],[0,.66],[-.28,.65]],e.ghost,44);I.group.add(J),u(I,F,1.6)}{let I=h("hpc",.82),z=$n([[.24,.1],[.26,.07],[.29,.02],[.31,-.06],[.33,-.2],[.34,-.37]],e.steel,36);I.group.add(z);let F=new et;I.group.add(F);let H=[.31,.2,.09,-.02,-.13,-.24,-.35];H.forEach((U,W)=>{let q=Lt(.56,.4,W/6),re=20+W*2;qi(F,e.blade,{x:U,rIn:Lt(.245,.325,W/6),rOut:q,count:re,cr:Lt(.085,.057,W/6),ct:Lt(.125,.083,W/6),tw:Lt(.68,.52,W/6),sweep:.085}),W<H.length-1&&qi(I.group,e.stator,{x:U-.055,rIn:Lt(.25,.33,(W+.5)/6),rOut:Lt(.54,.405,(W+.5)/6),count:re+6,cr:.055,ct:.085,tw:-.34,sweep:-.035})}),un(I.group,.37,.63,e.ghostLine,.014),un(I.group,-.41,.51,e.ghostLine,.013);let J=$n([[.37,.63],[0,.56],[-.41,.51]],e.ghost,44);I.group.add(J),u(I,F,2.7)}{let I=h("combustor",.86),z=new He(new bt(.445,.1,14,56),e.liner);z.rotation.y=Math.PI/2,I.group.add(z);let F=new He(new bt(.385,.088,14,56),e.hot);F.rotation.y=Math.PI/2,F.position.x=0,I.group.add(F);let H=new He(new bt(.275,.04,10,44),e.hot);H.rotation.y=Math.PI/2,I.group.add(H);let J=$n([[.27,.54],[.02,.58],[-.27,.54]],e.liner,44);J.scale.x=1,I.group.add(J),un(I.group,.27,.55,e.ghostLine,.015),un(I.group,-.27,.55,e.ghostLine,.015);for(let W=0;W<16;W++){let q=W/16*Math.PI*2,re=new He(new Ot(.02,.035,.18,8),e.steel);re.position.set(.23,Math.cos(q)*.47,Math.sin(q)*.47),re.rotation.x=Math.PI/2,re.rotation.z=q,I.group.add(re);let ue=new He(new zn(.036,8,6),e.hot);ue.position.set(.15,Math.cos(q)*.46,Math.sin(q)*.46),I.group.add(ue)}let U=[];for(let W of[.24,-.24]){let q=new ii({map:t,color:16744242,transparent:!0,opacity:.42,blending:Qt,depthWrite:!1,toneMapped:!1}),re=new gi(q);re.position.set(.05,.02,W),re.scale.set(1.45,1.45,1),I.group.add(re),U.push(q)}I.glowSprites=U,I.flame=F,I.flameInner=H}{let I=h("hpt",.8),z=$n([[.3,.13],[.33,.08],[.34,0],[.33,-.13]],e.dark,32);I.group.add(z);let F=new et;I.group.add(F);for(let[J,U,W]of[[.1,.49,28],[-.08,.52,32]])qi(F,e.heat,{x:J,rIn:.3,rOut:U,count:W,cr:.085,ct:.12,tw:.62,sweep:-.1});for(let[J,U,W]of[[.02,.49,32],[-.16,.52,34]])qi(I.group,e.stator,{x:J,rIn:.31,rOut:U,count:W,cr:.06,ct:.09,tw:-.5,sweep:.045});un(I.group,.2,.56,e.ghostLine,.015),un(I.group,-.24,.58,e.ghostLine,.015);let H=$n([[.2,.56],[0,.6],[-.24,.58]],e.ghost,44);I.group.add(H),u(I,F,3.4)}{let I=h("lpt",.9),z=$n([[.34,.34],[.35,.12],[.36,-.1],[.36,-.28]],e.dark,36);I.group.add(z);let F=new et;I.group.add(F);let H=[[.28,.57,34],[.12,.6,36],[-.04,.63,38],[-.2,.66,40]];for(let[U,W,q]of H)qi(F,e.turbine,{x:U,rIn:.35,rOut:W,count:q,cr:.09,ct:.13,tw:.64,sweep:-.12});for(let[U,W]of[[.2,.585],[.04,.615],[-.12,.645],[-.28,.665]])qi(I.group,e.stator,{x:U,rIn:.355,rOut:W,count:42,cr:.055,ct:.085,tw:-.52,sweep:.05});un(I.group,.38,.67,e.ghostLine,.015),un(I.group,-.38,.7,e.ghostLine,.015);let J=$n([[.38,.67],[0,.72],[-.38,.7]],e.ghost,48);I.group.add(J),u(I,F,1.85)}{let I=h("exhaust",1.04),z=$n([[.46,.63],[.2,.61],[-.12,.55],[-.4,.46],[-.64,.25],[-.88,.025]],e.heat,56);I.group.add(z);let F=$n([[.62,1.17],[.34,1.09],[0,.99],[-.36,.85]],e.ghost,64);I.group.add(F),un(I.group,.62,1.18,e.ghostLine,.018),un(I.group,.02,1,e.ghostLine,.014),un(I.group,-.36,.86,e.ghostLine,.014);let H=new He(new bt(.66,.035,10,56),e.heat);H.rotation.y=Math.PI/2,H.position.x=.42,I.group.add(H)}n.add(pm(new T(-1.42,0,0),new T(2.04,0,0),.05,e.chrome,14)),n.add(pm(new T(-.36,0,0),new T(1.02,0,0),.093,e.steel,16));let d=new He(new bt(.115,.028,8,28),e.gold);d.rotation.y=Math.PI/2,d.position.x=.92,n.add(d);let f=new He(new bt(.115,.028,8,28),e.gold);f.rotation.y=Math.PI/2,f.position.x=-.3,n.add(f);let p=180,_=new Float32Array(p*3),g=new Float32Array(p*3),m=[];for(let I=0;I<p;I++){let z=I<92;m.push({bypass:z,t:Math.random(),speed:Lt(.17,.29,Math.random()),angle:Math.random()*Math.PI*2,radius:z?Lt(.8,.97,Math.random()):1,jitter:(Math.random()-.5)*.07})}let y=new tt;y.setAttribute("position",new zt(_,3)),y.setAttribute("color",new zt(g,3));let b=new ns({size:.055,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:Qt,toneMapped:!1}),x=new Rs(y,b);x.name="airflow-particles",x.frustumCulled=!1,n.add(x);let A=!0,w=I=>{for(let z=0;z<p;z++){let F=m[z];F.t=(F.t+I*F.speed*(a?1:.08))%1;let H=F.bypass?Lt(.42,3.48,F.t):Lt(.62,4.42,F.t),J=F.angle+H*.48,U;F.bypass?U=F.radius+.035*Math.sin(F.t*Math.PI*2):U=fM(H)+F.jitter;let W=z*3;_[W]=2.45-H,_[W+1]=Math.cos(J)*U,_[W+2]=Math.sin(J)*U;let q,re,ue;if(F.bypass)q=.28,re=.86,ue=.92;else if(H<1.9)q=.35,re=.8,ue=.88;else if(H<2.75){let xe=fa((H-1.9)/.85);q=Lt(.42,1,xe),re=Lt(.82,.45,xe),ue=Lt(.86,.19,xe)}else{let xe=fa((H-2.75)/1.67);q=Lt(1,.95,xe),re=Lt(.45,.34,xe),ue=Lt(.19,.3,xe)}g[W]=q,g[W+1]=re,g[W+2]=ue}y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0};w(.016);let P=new Ns(16744759,5.5,7.5,2);P.position.set(.1,0,0),n.add(P);function D(I){o=I?1:0}function S(I){a=!!I}function M(I){A=!!I,x.visible=A}function L(I){if(i.has(I)){l=I;for(let[z,F]of i)F.highlight.visible=z===I}}function k(I,z){c=z,r+=(o-r)*(1-Math.pow(.001,I*2.05)),Math.abs(o-r)<.001&&(r=o);let F=.4*hM(fa(r));for(let U of i.values())U.group.position.x=U.baseX+U.gapK*F,U.highlight.visible&&(U.highlight.material.opacity=.55+.25*Math.sin(z*3.2),U.highlight.rotation.x=z*.45);let H=a?l==="combustor"?.5:1:0;for(let U of s)U.object.rotation.x-=U.speed*H*I;let J=.86+.08*Math.sin(z*11)+.045*Math.sin(z*23+1.1);e.hot.emissiveIntensity=3.8*J,P.intensity=5.2*J;for(let U of i.values())if(U.glowSprites)for(let W of U.glowSprites)W.opacity=.4*J;w(I)}L("fan");for(let I of i.values())I.group.position.x=I.baseX+I.gapK*.4;return{root:n,modules:i,selectModule:L,setExploded:D,setPlaying:S,setAirflow:M,update:k,getExploded:()=>o,getPlaying:()=>a,getAirflow:()=>A,getSelected:()=>l,materials:e}}var er=(n,e=document)=>e.querySelector(n),Dn=(n,e=document)=>[...e.querySelectorAll(n)],ce=n=>document.getElementById(n),Kc=()=>new Promise(n=>requestAnimationFrame(()=>n())),ma=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Wt=(n,e,t)=>n+(e-n)*t,qu=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var Sm=()=>typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Em=Object.fromEntries(Mi.map(n=>[n.id,n])),$u=Object.fromEntries(vi.map(n=>[n.id,n])),bn=Object.fromEntries(Uc.map(n=>[n.id,n])),Tm=Object.fromEntries(bi.map(n=>[n.id,n])),xa=Object.fromEntries(Gn.map(n=>[n.id,n])),wm=Object.fromEntries(ea.map(n=>[n.id,n])),pM={overview:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8c.9 1.9 1.3 4.3 1.3 6.5L20 13.4V15l-6.7-2.2v4.5l2.2 1.8v1.3L12 19.3l-3.5 1.1v-1.3l2.2-1.8v-4.5L4 15v-1.6l6.7-4.1c0-2.2.4-4.6 1.3-6.5Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" transform="rotate(36 12 12)"/></svg>',profile:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.8 13.2c2.3-.1 4.2-.4 6-.8l5-3.7h2.4l-1.3 3.6 3-.2 1.7-1.6h1.2l-.6 1.7 1.4 1.1-1.1 1.2-5.8.8-2.3 2.9h-1.9l.6-2.8-4 .5-3 1.7H2.9l1.2-2.2" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="9.2" cy="12.7" r=".7" fill="currentColor"/></svg>',planform:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5c.8 2 1.1 4.3 1.1 6.4l8 5.3v1.6l-8-2.3v4l2.3 1.8v1.2L12 19.4l-3.4 1.1v-1.2l2.3-1.8v-4l-8 2.3v-1.6l8-5.3c0-2.1.3-4.4 1.1-6.4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="12" cy="15.3" r="1" fill="currentColor"/></svg>',nose:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.2 9V5h4M19.8 9V5h-4M4.2 15v4h4M19.8 15v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.9c1 1.8 1.5 2.8 1.5 4s-.5 2.2-1.5 4c-1-1.8-1.5-2.8-1.5-4s.5-2.2 1.5-4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',tail:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 19.2h15M8.2 19.2l2.3-5.3h4.1l2.9 5.3M11 13.9l1.5-8.4 2.5 8.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15.8h10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',low:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="15.7" r="4" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="15.7" r="1.2" fill="currentColor"/><path d="M12 11.7V4.5M12 8.1l4.2 2.8M12 8.1 7.8 10.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'},Am=[{key:"radome",text:"Radome",zh:"雷达罩",part:"nose",pos:[18.25,5.95,0],align:"left"},{key:"empennage",text:"Empennage",zh:"尾翼",part:"empennage",pos:[-15.45,11.6,.2]},{key:"wingPort",text:"Port wing",zh:"左机翼",part:"wingPort",pos:[1.25,4.95,11.4]},{key:"wingStarboard",text:"Starboard wing",zh:"右机翼",part:"wingStarboard",pos:[1.25,4.95,11.4]},{key:"enginePort",text:"LEAP-1C · Port",zh:"左发动机",part:"enginePort",pos:[5.2,1.65,.2]},{key:"engineStarboard",text:"LEAP-1C · Starboard",zh:"右发动机",part:"engineStarboard",pos:[4.2,1.65,.2]},{key:"fairing",text:"Wing-body fairing",zh:"翼身整流罩",part:"fairing",pos:[0,1.05,0]},{key:"cabin",text:"Cabin & systems",zh:"客舱与系统",part:"interior",pos:[-2.3,5.95,0]}],R={ready:!1,livery:"comac",mode:"hangar",preset:"overview",selectedPin:"leap",featureId:"leap",gearDown:!0,enginesOn:!0,autoRotate:!1,flightMix:0,gearTarget:0,fanTarget:2.2,powerTarget:.36,time:0,reducedMotion:Sm(),cameraTween:null,studioOpen:!1,lastHotspotCheck:0,userTouchedAutoRotate:!1,inspect:"exterior",explodeAmount:0,engineLabOpen:!1,engineModule:"fan",engineLabExploded:!0,engineLabPlaying:!0,engineLabAirflow:!0,preLabFeature:"leap",preLabPreset:"overview",preLabInspect:"exterior",interiorZone:"layout",cabinConfig:hs},Jt=null,Dt=null,st=null,at=null,qe=null,Zn=null,Zu=null,Ln=null,Ku=null,dn=null,Jc=null,jc=null,Ju={},Zr={},js=null,th=0;var Qc=null,lt=null,ju={},Qu={},Rm=[],ed=[],gm=0,nh={},rd=new Ve(596516),Cm=new Ve(13757176),$i=new T,_m=new T,gt=new T,od=[],Yu={};async function pa(n,e){let t=ma(Math.round(n),0,100),i=ce("loaderBar"),s=ce("loaderPct"),r=ce("loaderStatus");i&&(i.style.width=`${t}%`),s&&(s.textContent=String(t).padStart(2,"0")),r&&e&&(r.textContent=e),await Kc()}function mM(){let n=ce("loader");n&&(n.classList.add("is-done"),window.setTimeout(()=>{n.setAttribute("aria-hidden","true"),n.style.display="none"},900))}function Pm(n){let e=ce("loader");if(!e)return;e.classList.add("has-error"),ce("loaderStatus").textContent="UNABLE TO START 3D VIEW",ce("loaderPct").textContent="!",ce("loaderBar").style.width="100%";let t=er(".loader-error",e);t||(t=document.createElement("p"),t.className="loader-error",er(".loader-inner",e).appendChild(t)),t.textContent=n}function tr(){let n=window.innerWidth/Math.max(window.innerHeight,1);return n>=.86?1:ma(.74/Math.max(n,.3),1,1.75)}function ad(){let n=window.innerWidth/Math.max(window.innerHeight,1);return R.inspect==="interior"&&!R.engineLabOpen&&xa[R.interiorZone]?.group==="deck"?n<.86?84:70:n<.86?40:32}function Im(n,e,t=1){let i=new T().fromArray(e),s=new T().fromArray(n),r=tr()*t;return s.sub(i).multiplyScalar(r).add(i),{pos:s,target:i}}function gM(){let n=bn.overview;return Im(n.pos,n.target,1)}function Lm(){if(!st)return;let n=window.innerWidth,e=window.innerHeight;if(n<=760){st.clearViewOffset(),st.updateProjectionMatrix();return}let t=er(".left-rail")?.getBoundingClientRect(),i=ce("studioPanel")?.getBoundingClientRect(),s=t?t.right:0,o=n>1120&&i?i.left:n-24,a=(s+o)/2,l=ma(a-n/2,0,92);st.setViewOffset(n,e,-l,0,n,e),st.updateProjectionMatrix()}function _M(){ce("specGrid").innerHTML=Rp.map(t=>`<div class="spec"><dt>${t.label}<span>${t.zh}</span></dt><dd><b>${t.value}</b><span>${t.unit}</span></dd></div>`).join(""),ce("viewDock").innerHTML=Uc.map(t=>`
      <button class="view-btn${t.id==="overview"?" is-active":""}" type="button" data-preset="${t.id}"
        aria-label="${t.label} view · ${t.zh}" aria-pressed="${t.id==="overview"}" title="${t.label} · ${t.zh}  [${t.key}]">
        <span class="view-icon">${pM[t.icon]}</span>
        <span class="view-label">${t.label}</span>
        <kbd>${t.key}</kbd>
      </button>`).join(""),ce("liveryList").innerHTML=vi.map((t,i)=>`
      <button class="livery-btn${i===0?" is-active":""}" type="button" role="radio"
        aria-checked="${i===0}" tabindex="${i===0?"0":"-1"}" data-livery="${t.id}">
        <span class="livery-swatch" style="background:${t.swatch}" aria-hidden="true"><i></i></span>
        <span class="livery-copy"><b>${t.name}</b><small><span>${t.zh}</span> · ${t.note}</small></span>
        <span class="livery-tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="m6.5 12.3 3.5 3.5 7.5-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>`).join(""),ce("featureDots").innerHTML=Mi.map(t=>`<button class="feature-dot${t.id==="leap"?" is-active":""}" type="button" data-hotspot="${t.id}"
         aria-label="${t.short} feature" title="${t.short}"></button>`).join(""),ce("sourceList").innerHTML=Cp.map(t=>`<li><a href="${t.url}" target="_blank" rel="noopener noreferrer"><span>${t.label}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`).join("");let n=ce("hotspots");n.innerHTML=Mi.map(t=>`
      <button class="hotspot${t.id==="leap"?" is-active":""}" type="button" data-hotspot="${t.id}"
        aria-label="${t.num} ${t.title} — focus feature" aria-pressed="${t.id==="leap"}">
        <span class="hotspot-ring" aria-hidden="true"></span>
        <span class="hotspot-pin">${t.num}</span>
        <span class="hotspot-tag">${t.short}</span>
      </button>`).join(""),Dn(".hotspot",n).forEach(t=>{Zr[t.dataset.hotspot]=t}),ce("engineDock").innerHTML=`
    <button class="engine-exit" id="engineExitBtn" type="button" aria-label="Close Engine Lab">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exit lab</span>
    </button>
    <div class="engine-modules" role="group" aria-label="Engine modules">
      ${bi.map(t=>`
          <button class="engine-module${t.id==="fan"?" is-active":""}" type="button" data-engine-module="${t.id}"
            aria-label="${t.title} · ${t.zh}" aria-pressed="${t.id==="fan"}">
            <span class="engine-module-num">${t.num}</span>
            <span class="engine-module-name">${t.short}</span>
          </button>`).join("")}
    </div>
    <div class="engine-tools">
      <button class="engine-tool is-on" id="engineExplodeBtn" type="button" aria-pressed="true" title="Collapse / explode modules">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h6V3M20 15h-6v6M4 15h6v6M20 9h-6V3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>Explode</span>
      </button>
      <button class="engine-tool is-on" id="enginePlayBtn" type="button" aria-pressed="true" title="Play / pause mechanism">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5v13M16 5.5v13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <span>Pause</span>
      </button>
      <button class="engine-tool is-on" id="engineAirflowBtn" type="button" aria-pressed="true" title="Show / hide airflow">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 8.5h11.5c2 0 3.5-1.2 3.5-3M3 12h16.5M3 15.5h9.5c2 0 3.5 1.2 3.5 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <span>Airflow</span>
      </button>
    </div>`,ce("engineHotspots").innerHTML=bi.map(t=>`
      <button class="engine-hotspot${t.id==="fan"?" is-active":""}" type="button" data-engine-module="${t.id}"
        aria-label="${t.title} module" aria-pressed="${t.id==="fan"}">
        <span class="engine-hotspot-num">${t.num}</span>
        <span class="engine-hotspot-tag">${t.short}</span>
      </button>`).join(""),Dn(".engine-hotspot").forEach(t=>{ju[t.dataset.engineModule]=t});let e=t=>`
          <button class="engine-module interior-zone${t.id==="layout"?" is-active":""}" type="button" data-interior-zone="${t.id}"
            aria-label="${t.title} · ${t.zh}" aria-pressed="${t.id==="layout"}" title="${t.title} · ${t.zh}">
            <span class="engine-module-num">${t.num}</span>
            <span class="engine-module-name">${t.short}</span>
          </button>`;ce("interiorDock").innerHTML=`
    <button class="engine-exit" id="interiorExitBtn" type="button" aria-label="Leave the interior view">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exterior</span>
    </button>
    <div class="engine-modules interior-group" role="group" aria-label="Cabin zones">
      <span class="interior-group-label">CABIN<br>客舱</span>
      ${Gn.filter(t=>t.group==="cabin").map(e).join("")}
    </div>
    <div class="engine-modules interior-group" role="group" aria-label="Flight deck zones">
      <span class="interior-group-label">DECK<br>驾驶舱</span>
      ${Gn.filter(t=>t.group==="deck").map(e).join("")}
    </div>
    <div class="engine-tools interior-configs" role="radiogroup" aria-label="Cabin layout (seats)">
      <span class="interior-group-label">SEATS<br>座位</span>
      ${ea.map(t=>`
        <button class="engine-tool cabin-config${t.id===hs?" is-on":""}" type="button" role="radio"
          aria-checked="${t.id===hs}" data-cabin-config="${t.id}" title="${t.name}">
          <b>${t.label}</b><span>${t.business?"2-class":"1-class"}</span>
        </button>`).join("")}
    </div>`,ce("interiorHotspots").innerHTML=Gn.map(t=>`
      <button class="engine-hotspot interior-hotspot${t.id==="layout"?" is-active":""}" type="button" data-interior-zone="${t.id}"
        aria-label="${t.title}" aria-pressed="${t.id==="layout"}">
        <span class="engine-hotspot-num">${t.num}</span>
        <span class="engine-hotspot-tag">${t.short}</span>
      </button>`).join(""),Dn(".interior-hotspot").forEach(t=>{nh[t.dataset.interiorZone]=t}),ce("explodedLabels").innerHTML=Am.map(t=>`<div class="explode-label" data-explode-label="${t.key}"><i></i><b>${t.text}</b><span>${t.zh}</span></div>`).join(""),Rm=Dn(".explode-label"),document.documentElement.style.setProperty("--livery-accent",$u.comac.accent)}function yM(n){let e=new et;e.name="studio-floor";let t=new Fe({map:Gp(n),color:16777215,roughness:.4,metalness:.42,envMapIntensity:.55}),i=new He(new An(116,96),t);i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,e.add(i);let s=new Fe({color:1058353,roughness:.36,metalness:.62,envMapIntensity:.6}),r=new He(new Ot(23.55,24.12,.45,96),s);r.position.y=-.245,r.receiveShadow=!0,e.add(r);let o=new Ct({map:Wp(n),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),a=new He(new An(23.36,96),o);a.rotation.x=-Math.PI/2,a.position.y=-.012,a.renderOrder=1,e.add(a);let l=new He(new bt(23.86,.035,8,180),new Ct({color:7004113,transparent:!0,opacity:.58,toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.y=-.035,e.add(l);let c=new He(new bt(24.3,.015,6,180),new Ct({color:7004113,transparent:!0,opacity:.22,toneMapped:!1}));c.rotation.x=Math.PI/2,c.position.y=-.045,e.add(c);let h=new Ct({color:10351848,toneMapped:!1});for(let u of[.14,.36,.64,.86]){let d=new He(new zn(.065,10,8),h);d.position.set(Math.cos(u*Math.PI*2)*23.86,-.022,Math.sin(u*Math.PI*2)*23.86),e.add(d)}return e}function xM(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vM(){let n=new et;n.name="flight-sky";let e=[zc(1),zc(2),zc(3)],t=xM(9192026),i=[],s=(o,a,l,c,h,u,d)=>{let f=new ii({map:e[Math.floor(t()*e.length)],color:d==="high"?t()>.45?16777215:15923455:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1,rotation:(t()-.5)*.22}),p=new gi(f),_=Math.cos(o)*a,g=Math.sin(o)*a;p.position.set(_,l,g),p.scale.set(c,c*.5,1),p.renderOrder=d==="high"?0:1,p.visible=!1,n.add(p),i.push({sprite:p,mat:f,baseX:_,baseY:l,baseSize:c,baseOpacity:h,speed:u,phase:t()*Math.PI*2,drift:5+t()*8})};for(let o=0;o<16;o++){let a=o/16*Math.PI*2+(t()-.5)*.45;s(a,Wt(28,66,t()),Wt(-11.5,-6.8,t()),Wt(24,39,t()),Wt(.48,.82,t()),Wt(.55,1.2,t()),"low")}for(let o=0;o<18;o++){let a=o/18*Math.PI*2+(t()-.5)*.38;s(a,Wt(70,116,t()),Wt(-3,9.8,t()),Wt(31,62,t()),Wt(.42,.78,t()),Wt(.5,1.25,t()),"high")}od=i;let r=new ii({map:Xp(),color:16771529,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1});return Ln=new gi(r),Ln.position.set(-43,26,-92),Ln.scale.set(95,95,1),Ln.renderOrder=-5,Ln.visible=!1,n.add(Ln),n}function MM(){Ku=new Vo(12182527,726815,.64),Dt.add(Ku),dn=new Us(16774116,2.05),dn.position.set(23,30,20),dn.target.position.set(0,3.2,0),dn.castShadow=!0,dn.shadow.mapSize.set(2048,2048),dn.shadow.camera.left=-25,dn.shadow.camera.right=25,dn.shadow.camera.top=25,dn.shadow.camera.bottom=-25,dn.shadow.camera.near=1,dn.shadow.camera.far=90,dn.shadow.bias=-35e-5,dn.shadow.normalBias=.035,Dt.add(dn,dn.target),Jc=new Us(6866175,.86),Jc.position.set(-24,10,-18),Dt.add(Jc),jc=new Us(16760447,1.24),jc.position.set(-16,13,24),Dt.add(jc)}async function bM(){let n=ce("scene"),e=window.innerWidth,t=window.innerHeight;try{Jt=new Pc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1})}catch(h){throw Pm("WebGL 2 could not be started in this browser. Enable hardware acceleration or try a current Chrome, Edge, Firefox or Safari."),h}Jt.setClearColor(0,0),Jt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Jt.setSize(e,t,!1),Jt.outputColorSpace=Xt,Jt.toneMapping=zl,Jt.toneMappingExposure=1,Jt.shadowMap.enabled=!0,Jt.shadowMap.type=Ll,Jt.localClippingEnabled=!0,Dt=new ws,Dt.background=null,Dt.fog=new To(rd.clone(),95,230),Dt.environmentIntensity=.7,st=new nn(ad(),e/t,.1,900),Lm(),Qc=tr()>1;let i=gM();st.position.copy(i.pos),st.lookAt(i.target);let s=new Vr(Jt),r=new Nc,o=s.fromScene(r,.04);Dt.environment=o.texture,r.dispose?.(),s.dispose(),MM();let a=Math.min(8,Jt.capabilities.getMaxAnisotropy());Zn=yM(a),Dt.add(Zn),Zu=vM(),Dt.add(Zu),await pa(26,"LOFTING FUSELAGE & AEROFOILS"),qe=fm({anisotropy:a}),qe.root.position.y=0,Dt.add(qe.root),lt=mm(),Dt.add(lt.root),Qu={};for(let[h,u]of lt.modules)Qu[h]=u.anchor;let l=qe.parts,c={nose:l.nosePart,empennage:l.empennage,wingPort:l.wings.port,wingStarboard:l.wings.starboard,enginePort:l.engines.parts[0],engineStarboard:l.engines.parts[1],fairing:l.fairing,interior:l.interior};ed=Am.map((h,u)=>{let d=new ft;return d.position.fromArray(h.pos),c[h.part].add(d),{anchor:d,el:Rm[u],align:h.align||"center"}}),Ju={};for(let h of Mi){let u=new ft;u.position.fromArray(h.anchor),qe.root.add(u),Ju[h.id]=u}if(js=new Wo,js.params.Line.threshold=.05,js.camera=st,at=new Dc(st,n),at.target.copy(i.target),at.enableDamping=!0,at.dampingFactor=.065,at.rotateSpeed=.55,at.zoomSpeed=.85,at.panSpeed=.7,at.screenSpacePanning=!1,at.zoomToCursor=!0,at.minDistance=8.5,at.maxDistance=118,at.minPolarAngle=5e-4,at.maxPolarAngle=Math.PI*.492,at.maxDistance=tr()>1?280:118,at.autoRotateSpeed=.5,at.autoRotate=!1,at.update(),at.saveState(),at.addEventListener("start",()=>{R.cameraTween&&(R.cameraTween=null),R.autoRotate||(R.userTouchedAutoRotate=!0),rn(null)}),window.addEventListener("resize",SM,{passive:!0}),document.addEventListener("visibilitychange",()=>{th=performance.now()}),typeof window.matchMedia=="function"){let h=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>{R.reducedMotion=h.matches};h.addEventListener?.("change",u)}}function SM(){if(!Jt||!st)return;let n=window.innerWidth,e=window.innerHeight,t=Qc;st.aspect=n/e,st.fov=ad(),Lm(),at&&(at.maxDistance=tr()>1?280:118),Jt.setPixelRatio(Math.min(window.devicePixelRatio||1,n<800?1.65:2)),Jt.setSize(n,e,!1),Qc=tr()>1,R.ready&&t!==null&&t!==Qc&&(R.engineLabOpen?ga(R.engineModule,{focus:!0}):R.selectedPin?Kr(R.selectedPin,{focus:!0}):R.preset&&ya(R.preset))}function Jr(){if(!R)return;let n=R.mode==="flight";R.gearTarget=n?1:R.gearDown?0:1,R.fanTarget=n||R.enginesOn?n?11.8:2.2:0,R.powerTarget=n||R.enginesOn?n?1:.38:.12,at&&(at.autoRotate=R.autoRotate,at.autoRotateSpeed=R.reducedMotion?.22:.5,at.maxPolarAngle=n?Math.PI*.88:Math.PI*.492)}function rn(n){R.preset=n,document.body.classList.toggle("has-focus",n!=="overview"),Dn(".view-btn").forEach(e=>{let t=e.dataset.preset===n;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}function ir(){Object.entries(Zr).forEach(([n,e])=>{let t=n===R.selectedPin;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))}),Dn(".feature-dot").forEach(n=>{n.classList.toggle("is-active",n.dataset.hotspot===R.featureId)})}function ld(){let n=ce("featureCard");n.classList.remove("is-swapping"),n.offsetWidth,n.classList.add("is-swapping")}function Ti(n){let e=Em[n];e&&(R.featureId=n,ce("featureKicker").textContent=e.kicker,ce("featureNum").textContent=e.num,ce("featureTotal").textContent="06",ce("featureTitle").textContent=e.title,ce("featureZh").textContent=e.zh,ce("featureBody").textContent=e.body,ce("featureFacts").innerHTML=e.facts.map(t=>`<li>${t}</li>`).join(""),ld(),ir())}function Dm(n){let e=Tm[n];if(!e)return;R.engineModule=n;let t=bi.findIndex(i=>i.id===n)+1;ce("featureKicker").textContent=`LEAP-1C · MODULE ${e.num} / 07 · ENGINE LAB`,ce("featureNum").textContent=e.num,ce("featureTotal").textContent="07",ce("featureTitle").textContent=e.title,ce("featureZh").textContent=e.zh,ce("featureBody").textContent=e.body,ce("featureFacts").innerHTML=e.facts.map(i=>`<li>${i}</li>`).join(""),ld(),ci()}function ym(n){let e=bi.findIndex(i=>i.id===R.engineModule),t=bi[(e+n+bi.length)%bi.length];ga(t.id,{focus:!0})}function ih(n){if(!$u[n])return;R.livery=n,qe?.setLivery(n),document.documentElement.style.setProperty("--livery-accent",$u[n].accent),Dn(".livery-btn").forEach(t=>{let i=t.dataset.livery===n;t.classList.toggle("is-active",i),t.setAttribute("aria-checked",String(i)),t.tabIndex=i?0:-1});let e=ce("stage");e.classList.remove("is-repainted"),e.offsetWidth,e.classList.add("is-repainted"),window.setTimeout(()=>e.classList.remove("is-repainted"),800)}function td(n){if(R.mode==="flight"){Kn();return}R.gearDown=!!n,Jr(),Kn()}function Nm(n){if(R.mode==="flight"){Kn();return}R.enginesOn=!!n,Jr(),Kn()}function nd(n){R.autoRotate=!!n,R.userTouchedAutoRotate=!0,Jr(),Kn()}var xm={fan:[4.6,2.8,9.2],booster:[3.2,1.9,6],hpc:[3.4,2,6.3],combustor:[3,1.8,5.6],hpt:[3,1.8,5.6],lpt:[3.6,2.1,6.6],exhaust:[-4.2,2.4,8]},sh={pos:[61.5,20.6,60.4],target:[0,4.5,0]},vm={pos:[11.6,11.6,24.5],target:[.85,7.05,0]};function ci(){if(!ce("inspectGrid"))return;let n=R.engineLabOpen,e=R.inspect,t=!n&&e==="interior";Dn(".inspect-btn").forEach(l=>{let c=l.dataset.inspect,h=n?c==="engine":c===e;l.classList.toggle("is-active",h),l.setAttribute("aria-pressed",String(h))}),document.body.classList.toggle("is-engine-lab",n),document.body.classList.toggle("inspect-xray",!n&&e==="xray"),document.body.classList.toggle("inspect-exploded",!n&&e==="exploded"),document.body.classList.toggle("inspect-cutaway",!n&&e==="cutaway"),document.body.classList.toggle("is-interior",t),ce("viewDock").hidden=n||t,ce("engineDock").hidden=!n,ce("interiorDock").hidden=!t,Dn("[data-interior-zone]").forEach(l=>{let c=l.dataset.interiorZone===R.interiorZone;l.classList.toggle("is-active",c),l.setAttribute("aria-pressed",String(c))}),Dn(".cabin-config").forEach(l=>{let c=l.dataset.cabinConfig===R.cabinConfig;l.classList.toggle("is-on",c),l.setAttribute("aria-checked",String(c))}),Dn(".engine-module").forEach(l=>{let c=l.dataset.engineModule===R.engineModule;l.classList.toggle("is-active",c),l.setAttribute("aria-pressed",String(c))}),Dn(".engine-hotspot").forEach(l=>{let c=l.dataset.engineModule===R.engineModule;l.classList.toggle("is-active",c),l.setAttribute("aria-pressed",String(c))});let i=ce("engineExplodeBtn");i&&(i.classList.toggle("is-on",R.engineLabExploded),i.setAttribute("aria-pressed",String(R.engineLabExploded)),i.title=R.engineLabExploded?"Collapse the engine modules":"Explode the engine modules");let s=ce("enginePlayBtn");s&&(s.classList.toggle("is-on",R.engineLabPlaying),s.setAttribute("aria-pressed",String(R.engineLabPlaying)),s.querySelector("span").textContent=R.engineLabPlaying?"Pause":"Play");let r=ce("engineAirflowBtn");r&&(r.classList.toggle("is-on",R.engineLabAirflow),r.setAttribute("aria-pressed",String(R.engineLabAirflow)));let o="";n?o="LEAP-1C ENGINE LAB · LIVE MECHANISM":e==="xray"?o="X-RAY · SEE THROUGH THE AIRFRAME":e==="exploded"?o="EXPLODED VIEW · SEPARABLE COMPONENTS":e==="cutaway"?o="CUTAWAY · CABIN, FLIGHT DECK & STRUCTURE":e==="interior"&&(o=xa[R.interiorZone]?.group==="deck"?"INTERIOR · FLIGHT DECK · 驾驶舱":`INTERIOR · CABIN · ${qe?.getCabinInfo().seatCount??""} SEATS`);let a=ce("inspectBadge");a&&(a.hidden=!o,o&&(ce("inspectBadgeText").textContent=o))}function Mn(n){if(!qe)return;if(n==="engine"){cd();return}if(!["exterior","xray","exploded","cutaway","interior"].includes(n))return;let e=R.inspect==="interior"&&!R.engineLabOpen,t=R.engineLabOpen,i=R.inspect==="exploded"&&!t;t&&Qs({restoreCamera:!1}),n!=="exterior"&&R.mode==="flight"&&nr("hangar"),R.inspect=n,R.exploded=n==="exploded",R.selectedPin=n==="exterior"?R.featureId:null,qe.setInspectMode(n),t&&(Ti(R.preLabFeature||"leap"),n==="exterior"&&(R.selectedPin=R.preLabFeature||"leap"),rn("overview"),Nn(bn.overview.pos,bn.overview.target,1.2,1)),n==="exploded"&&(rn(null),Nn(sh.pos,sh.target,1.25,1)),n==="exterior"&&i&&(rn("overview"),Nn(bn.overview.pos,bn.overview.target,1.25,1)),n==="interior"?(sd(!0),rn(null),_a(e?R.interiorZone:"layout",{focus:!0})):e&&(sd(!1),Ti(R.featureId||"leap"),n!=="exploded"&&(rn("overview"),Nn(bn.overview.pos,bn.overview.target,1.25,1))),ms(window.innerWidth<=1120?!1:R.studioOpen),ci(),Kn(),ir()}function cd(){!lt||R.engineLabOpen||(R.preLabFeature=R.featureId||"leap",R.preLabPreset=R.preset,R.preLabInspect=R.inspect==="engine"||R.inspect==="interior"?"exterior":R.inspect,R.inspect==="interior"&&(sd(!1),Ti(R.featureId||"leap"),R.preLabFeature=R.featureId||"leap"),R.mode==="flight"&&nr("hangar"),R.engineLabOpen=!0,R.inspect="engine",R.exploded=!1,R.selectedPin=null,R.engineModule="fan",R.engineLabExploded=!0,R.engineLabPlaying=!0,R.engineLabAirflow=!0,qe.setInspectMode("engine"),qe.setExplode(0),R.explodeAmount=0,lt.selectModule("fan"),lt.setExploded(!0),lt.setPlaying(!0),lt.setAirflow(!0),lt.root.visible=!0,Zn&&(Zn.visible=!0,Zn.position.y=0),rn(null),Dm("fan"),ir(),ci(),Kn(),window.innerWidth<=1120&&ms(!1),Nn(vm.pos,vm.target,1.35,1))}function Qs({restoreCamera:n=!0}={}){if(!R.engineLabOpen||(R.engineLabOpen=!1,lt&&(lt.root.visible=!1),document.body.classList.remove("is-engine-lab"),ce("engineDock").hidden=!0,ce("viewDock").hidden=!1,!n))return;let e=R.preLabInspect==="engine"?"exterior":R.preLabInspect;R.inspect=e,R.exploded=e==="exploded",R.selectedPin=null,qe.setInspectMode(e),e==="exterior"&&qe.setExplode(0),e==="exterior"&&(R.explodeAmount=0),Ti(R.preLabFeature||"leap"),rn(R.preLabPreset),R.preLabPreset?ya(R.preLabPreset):e==="exterior"&&R.preLabFeature?Kr(R.preLabFeature,{focus:!0}):e==="exploded"?(rn(null),Nn(sh.pos,sh.target,1.25,1)):(Nn(bn.overview.pos,bn.overview.target,1.2,1),rn("overview")),ci(),Kn()}function rh(){return R.engineLabOpen?(Qs({restoreCamera:!1}),R.inspect="exterior",R.exploded=!1,R.explodeAmount=0,R.selectedPin=null,qe.setInspectMode("exterior"),qe.setExplode(0),ci(),!0):!1}function ga(n,{focus:e=!0}={}){if(!(!R.engineLabOpen||!lt||!Tm[n])&&(lt.selectModule(n),Dm(n),e)){lt.root.updateMatrixWorld(!0);let t=lt.modules.get(n),i=new T;t.group.getWorldPosition(i);let s=xm[n]||xm.hpc;Nn([i.x+s[0],i.y+s[1],i.z+s[2]],i.toArray(),.95,1),rn(null)}}function Um(n=!R.engineLabExploded){!R.engineLabOpen||!lt||(R.engineLabExploded=!!n,lt.setExploded(R.engineLabExploded),ci())}function id(n=!R.engineLabPlaying){!R.engineLabOpen||!lt||(R.engineLabPlaying=!!n,lt.setPlaying(R.engineLabPlaying),ci())}function Fm(n=!R.engineLabAirflow){!R.engineLabOpen||!lt||(R.engineLabAirflow=!!n,lt.setAirflow(R.engineLabAirflow),ci())}function sd(n){at&&(n?(at.minDistance=.15,at.maxPolarAngle=Math.PI*.98):(at.minDistance=8.5,at.maxPolarAngle=Math.PI*.492))}function EM(){let n=wm[R.cabinConfig],e=qe?qe.getCabinInfo():{seatCount:0},t=n.business,i=n.economy,s=t?t.rows*4:0,r=i.rows*6,o=`COMAC offers the C919 with 158 to 192 seats in one single aisle. Shown: ${n.name} — `+(t?`${s} business seats 2-2 at ${t.pitch} in pitch and ${r} economy seats 3-3 at ${i.pitch} in. `:`${r} economy seats 3-3 at ${i.pitch} in pitch. `)+"Forward and aft galleys, three lavatories, four doors and four overwing exits complete the cabin. Switch layouts with the seat buttons below.",a=[`${e.seatCount} seats`];return t&&a.push(`${s} J @ ${t.pitch} in`),a.push(`${r} Y @ ${i.pitch} in`),{body:o,facts:a}}function Om(n){let e=xa[n];if(!e)return;let t=Gn.findIndex(s=>s.id===n)+1,i=n==="layout"?EM():{body:e.body,facts:e.facts};ce("featureKicker").textContent=`INTERIOR · ${e.kicker}`,ce("featureNum").textContent=String(t).padStart(2,"0"),ce("featureTotal").textContent=String(Gn.length).padStart(2,"0"),ce("featureTitle").textContent=e.title,ce("featureZh").textContent=e.zh,ce("featureBody").textContent=i.body,ce("featureFacts").innerHTML=i.facts.map(s=>`<li>${s}</li>`).join(""),ld()}function _a(n,{focus:e=!0}={}){let t=xa[n];if(!(!t||!qe)){if(R.inspect!=="interior"){R.interiorZone=n,Mn("interior");return}if(R.interiorZone=n,qe.setInteriorDeckOpen(n==="layout"),Om(n),e){rn(null);let i=t.group==="deck"?1/tr():1;Nn(t.view.pos,t.view.target,t.group==="deck"?1.05:1.25,i)}ci()}}function Mm(n){let e=Gn.findIndex(i=>i.id===R.interiorZone),t=Gn[(e+n+Gn.length)%Gn.length];_a(t.id,{focus:!0})}function hd(n){!qe||!wm[n]||(R.cabinConfig=n,qe.setCabinConfig(n),R.inspect==="interior"&&R.interiorZone==="layout"&&Om("layout"),ci())}function TM(n){let e=qe?.deckAnchors||{};return e[n.id]?e[n.id]:$i.fromArray(n.anchor)}function Bm(){if(!(R.inspect==="interior"&&!R.engineLabOpen&&qe&&st)){Object.values(nh).forEach(h=>{h.classList.remove("is-visible"),h.tabIndex=-1});return}let e=xa[R.interiorZone]?.group||"cabin";st.updateMatrixWorld(),qe.root.updateMatrixWorld(!0);let t=window.innerWidth,i=window.innerHeight,s=ce("featureCard")?.getBoundingClientRect(),r=ce("studioPanel")?.getBoundingClientRect(),o=ce("interiorDock")?.getBoundingClientRect(),a=er(".topbar")?.getBoundingClientRect(),l=t>1120&&r,c=(h,u,d,f=6)=>!!d&&h>d.left-f&&h<d.right+f&&u>d.top-f&&u<d.bottom+f;for(let h of Gn){let u=nh[h.id];if(!u)continue;let d=h.group===e;if(d&&(gt.copy(TM(h)),qe.root.localToWorld(gt),gt.project(st),d=gt.z>-1&&gt.z<1&&Math.abs(gt.x)<=1.02&&Math.abs(gt.y)<=1,d)){let f=(gt.x*.5+.5)*t,p=(-gt.y*.5+.5)*i;(c(f,p,s,8)||c(f,p,o,8)||c(f,p,a,4)||l&&c(f,p,r,8))&&(d=!1),u.style.transform=`translate3d(${f.toFixed(1)}px, ${p.toFixed(1)}px, 0) translate(-50%, -100%)`}u.classList.toggle("is-visible",d),u.tabIndex=d?0:-1}}function km(){if(!R.engineLabOpen||!lt||!st){Object.values(ju).forEach(l=>{l.classList.remove("is-visible"),l.tabIndex=-1});return}lt.root.updateMatrixWorld(!0),st.updateMatrixWorld();let n=window.innerWidth,e=window.innerHeight,t=ce("featureCard")?.getBoundingClientRect(),i=ce("studioPanel")?.getBoundingClientRect(),s=er(".topbar")?.getBoundingClientRect(),r=er(".hero")?.getBoundingClientRect(),o=n>1120&&i,a=(l,c,h,u=6)=>!!h&&l>h.left-u&&l<h.right+u&&c>h.top-u&&c<h.bottom+u;for(let l of bi){let c=ju[l.id],h=Qu[l.id];if(!c||!h)continue;h.getWorldPosition($i),gt.copy($i).project(st);let u=gt.z>-1&&gt.z<1&&Math.abs(gt.x)<=1.06&&Math.abs(gt.y)<=1.05&&(R.engineLabExploded||l.id===R.engineModule);if(u){let d=(gt.x*.5+.5)*n,f=(-gt.y*.5+.5)*e;(a(d,f,t,8)||a(d,f,s,4)||a(d,f,r,8)||o&&a(d,f,i,8))&&(u=!1),c.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`}c.classList.toggle("is-visible",u),c.tabIndex=u?0:-1}}function Hm(n,e=!1){if(!qe||!st)return;if(!(R.inspect==="exploded"&&!R.engineLabOpen&&R.explodeAmount>.35)){for(let r of ed)r.el.classList.remove("is-visible");return}if(!e&&n-gm<40)return;gm=n,st.updateMatrixWorld(),qe.root.updateMatrixWorld(!0);let i=window.innerWidth,s=window.innerHeight;for(let r of ed){r.anchor.getWorldPosition($i),gt.copy($i).project(st);let o=gt.z>-1&&gt.z<1&&Math.abs(gt.x)<=1.08&&Math.abs(gt.y)<=1.08;if(r.el.classList.toggle("is-visible",o),o){let a=(gt.x*.5+.5)*i,l=(-gt.y*.5+.5)*s,c=r.align==="left"?"translate(-100%, -135%)":"translate(-50%, -135%)";r.el.style.transform=`translate3d(${a.toFixed(1)}px, ${l.toFixed(1)}px, 0) ${c}`}}}function nr(n,{instant:e=!1}={}){if(n!=="hangar"&&n!=="flight")return;let t=!1;n==="flight"&&(R.engineLabOpen&&(t=rh()),R.inspect!=="exterior"&&Mn("exterior")),R.mode!==n&&(R.mode=n,document.body.classList.toggle("is-flight",n==="flight"),ce("modeSwitch").dataset.mode=n,Jr(),n==="flight"?(R.featureId==="gear"&&(R.selectedPin=R.selectedPin==="gear"?null:R.selectedPin,R.featureId="leap",Ti("leap")),R.selectedPin==="gear"&&(R.selectedPin=null),e&&(R.flightMix=1)):e&&(R.flightMix=0),Kn(),wM(e),ir(),n==="flight"&&t&&(Ti(R.preLabFeature||"leap"),rn("overview"),Nn(bn.overview.pos,bn.overview.target,1.3,1)))}function wM(n){if(!n)return;let e=R.mode==="flight"?1:0;R.flightMix=e,Zn&&(Zn.visible=e<.97,Zn.position.y=-14*qu(e));for(let t of od)t.sprite.visible=e>.01,t.mat.opacity=e*t.baseOpacity;Ln&&(Ln.visible=e>.01,Ln.material.opacity=e*.86),Dt&&Dt.fog&&(Dt.fog.color.lerpColors(rd,Cm,e),Dt.fog.near=Wt(95,108,e),Dt.fog.far=Wt(230,285,e))}function Kn(){let n=R.mode==="flight";ce("modeSwitch").dataset.mode=R.mode,Dn(".mode-btn").forEach(s=>{let r=s.dataset.mode===R.mode;s.classList.toggle("is-active",r),s.setAttribute("aria-pressed",String(r))});let e=ce("toggleGear");e.disabled=n,e.checked=n?!1:R.gearDown,ce("gearState").textContent=n?"Retracted automatically":R.gearDown?"Deployed":"Retracted";let t=ce("toggleEngines");t.disabled=n,t.checked=n?!0:R.enginesOn,ce("engineState").textContent=n?"Flight power":R.enginesOn?"Spooling · idle":"Spooled down",ce("toggleOrbit").checked=R.autoRotate,ce("orbitState").textContent=R.autoRotate?"Slow orbit":"Manual camera";let i=n?"IN FLIGHT · CLOUD LAYER ACTIVE":"HANGAR · STUDIO LIGHTING";R.engineLabOpen?i="ENGINE LAB · SCHEMATIC MECHANISM":R.inspect==="xray"?i="X-RAY · STRUCTURES EXPOSED":R.inspect==="exploded"?i="EXPLODED VIEW · COMPONENT BREAKDOWN":R.inspect==="cutaway"&&(i="CUTAWAY · INTERIOR VISIBLE"),ce("studioNote").textContent=i,document.body.classList.toggle("engines-off",!n&&!R.enginesOn),ci()}function Nn(n,e,t=1.35,i=1){if(!st||!at)return;let s=R.reducedMotion?Math.min(t,.45):t,r=Im(n,e,i);R.cameraTween={fromPos:st.position.clone(),toPos:r.pos,fromTarget:at.target.clone(),toTarget:r.target,t:0,duration:Math.max(.15,s)}}function ya(n){let e=bn[n];if(!e)return;R.engineLabOpen&&(rh(),Ti(R.preLabFeature||"leap")),R.inspect==="interior"&&Mn("exterior"),R.selectedPin=null,rn(n),ir();let t=e.id==="low"&&tr()>1?1.38:1;Nn(e.pos,e.target,1.35,t)}function Kr(n,{focus:e=!0}={}){let t=Em[n];t&&(R.engineLabOpen&&rh(),R.inspect==="interior"&&Mn("exterior"),n==="gear"&&R.mode==="flight"&&(R.gearDown=!0,nr("hangar")),n==="gear"&&!R.gearDown&&(R.gearDown=!0,Jr(),Kn()),R.selectedPin=n,Ti(n),e&&(rn(null),Nn(t.view.pos,t.view.target,1.3,1)))}function bm(n){let e=Mi.findIndex(s=>s.id===R.featureId),t=Mi[(e+n+Mi.length)%Mi.length];Kr(t.id,{focus:!0});let i=Zr[t.id];i&&i.focus({preventScroll:!0})}function eh(){qe&&(R.mode==="flight"&&nr("hangar",{instant:!1}),R.engineLabOpen&&rh(),R.inspect!=="exterior"&&Mn("exterior"),R.exploded=!1,R.explodeAmount=0,qe.setInspectMode("exterior"),qe.setExplode(0),ih("comac"),R.cabinConfig!==hs&&hd(hs),R.interiorZone="layout",R.gearDown=!0,R.enginesOn=!0,R.autoRotate=!1,R.selectedPin="leap",R.featureId="leap",R.userTouchedAutoRotate=!1,R.preset="overview",Ti("leap"),Jr(),Kn(),rn("overview"),ir(),Nn(bn.overview.pos,bn.overview.target,1.3,1),ms(!1))}function ms(n){R.studioOpen=!!n,document.body.classList.toggle("studio-open",R.studioOpen);let e=ce("studioToggle");e&&e.setAttribute("aria-expanded",String(R.studioOpen));let t=ce("studioPanel");t&&t.setAttribute("aria-hidden",String(!R.studioOpen&&window.innerWidth<=1120))}function AM(){ce("viewDock").addEventListener("click",e=>{let t=e.target.closest("button[data-preset]");t&&ya(t.dataset.preset)}),ce("liveryList").addEventListener("click",e=>{let t=e.target.closest("button[data-livery]");t&&ih(t.dataset.livery)}),ce("liveryList").addEventListener("keydown",e=>{if(!["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(e.key))return;e.preventDefault();let t=vi.findIndex(r=>r.id===R.livery),i=e.key==="ArrowDown"||e.key==="ArrowRight"?1:-1,s=vi[(t+i+vi.length)%vi.length];ih(s.id),er(`.livery-btn[data-livery="${s.id}"]`)?.focus()}),ce("modeSwitch").addEventListener("click",e=>{let t=e.target.closest("button[data-mode]");t&&nr(t.dataset.mode)}),ce("toggleGear").addEventListener("change",e=>td(e.target.checked)),ce("toggleEngines").addEventListener("change",e=>Nm(e.target.checked)),ce("toggleOrbit").addEventListener("change",e=>nd(e.target.checked)),ce("inspectGrid").addEventListener("click",e=>{let t=e.target.closest("button[data-inspect]");t&&Mn(t.dataset.inspect)}),ce("inspectExit").addEventListener("click",()=>{R.engineLabOpen?Qs():Mn("exterior")}),ce("engineDock").addEventListener("click",e=>{let t=e.target.closest("button[data-engine-module]");if(t){ga(t.dataset.engineModule,{focus:!0});return}e.target.closest("#engineExitBtn")?Qs():e.target.closest("#engineExplodeBtn")?Um():e.target.closest("#enginePlayBtn")?id():e.target.closest("#engineAirflowBtn")&&Fm()}),ce("interiorDock").addEventListener("click",e=>{let t=e.target.closest("button[data-interior-zone]");if(t){_a(t.dataset.interiorZone,{focus:!0});return}let i=e.target.closest("button[data-cabin-config]");if(i){hd(i.dataset.cabinConfig);return}e.target.closest("#interiorExitBtn")&&Mn("exterior")}),ce("interiorHotspots").addEventListener("click",e=>{let t=e.target.closest("button[data-interior-zone]");t&&_a(t.dataset.interiorZone,{focus:!0})}),ce("engineHotspots").addEventListener("click",e=>{let t=e.target.closest("button[data-engine-module]");t&&ga(t.dataset.engineModule,{focus:!0})}),ce("hotspots").addEventListener("click",e=>{let t=e.target.closest("button[data-hotspot]");t&&Kr(t.dataset.hotspot,{focus:!0})}),ce("featureDots").addEventListener("click",e=>{let t=e.target.closest("button[data-hotspot]");t&&Kr(t.dataset.hotspot,{focus:!0})}),ce("featurePrev").addEventListener("click",()=>{R.engineLabOpen?ym(-1):R.inspect==="interior"?Mm(-1):bm(-1)}),ce("featureNext").addEventListener("click",()=>{R.engineLabOpen?ym(1):R.inspect==="interior"?Mm(1):bm(1)}),ce("resetBtn").addEventListener("click",eh),ce("brandHome").addEventListener("click",e=>{e.preventDefault(),eh()}),ce("studioToggle").addEventListener("click",()=>ms(!R.studioOpen)),ce("studioClose").addEventListener("click",()=>ms(!1));let n=ce("aboutDialog");ce("aboutBtn").addEventListener("click",()=>{typeof n.showModal=="function"?n.showModal():n.setAttribute("open","")}),ce("aboutClose").addEventListener("click",()=>{typeof n.close=="function"?n.close():n.removeAttribute("open")}),n.addEventListener("click",e=>{if(e.target===n){let t=n.getBoundingClientRect();e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom||n.close?.()}}),document.addEventListener("pointerdown",e=>{!R.studioOpen||window.innerWidth>1120||e.target.closest?.("#studioPanel")||e.target.closest?.("#studioToggle")||ms(!1)}),window.addEventListener("keydown",e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||n.open)return;let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")return;let i=e.key.toLowerCase(),s=Uc.find(r=>r.key===e.key);if(s){e.preventDefault(),ya(s.id);return}if(i==="escape"&&R.engineLabOpen){Qs();return}if(i==="escape"&&R.inspect==="interior"&&!R.studioOpen){Mn("exterior");return}if(i===" "){R.engineLabOpen&&t!=="BUTTON"&&t!=="A"&&(e.preventDefault(),id());return}i==="g"?R.mode==="hangar"&&td(!R.gearDown):i==="f"?nr(R.mode==="flight"?"hangar":"flight"):i==="o"?nd(!R.autoRotate):i==="r"?eh():i==="x"?Mn(R.inspect==="xray"?"exterior":"xray"):i==="e"?Mn(R.inspect==="exploded"?"exterior":"exploded"):i==="c"?Mn(R.inspect==="cutaway"?"exterior":"cutaway"):i==="i"?Mn(R.inspect==="interior"?"exterior":"interior"):i==="l"?R.engineLabOpen?Qs():cd():i==="escape"&&R.studioOpen&&ms(!1)}),window.addEventListener("resize",()=>{!R.studioOpen||window.innerWidth>1120?ce("studioPanel").setAttribute("aria-hidden","false"):ce("studioPanel").setAttribute("aria-hidden","true")})}function RM(n){let e=n;for(;e;){if(e.visible===!1)return!1;e=e.parent}return!0}function zm(n,e=!1){if(!qe||!st)return;if(R.engineLabOpen||R.inspect!=="exterior"){Object.values(Zr).forEach(h=>{h.classList.remove("is-visible"),h.tabIndex=-1});return}let t=e||n-R.lastHotspotCheck>=72;t&&(R.lastHotspotCheck=n);let i=window.innerWidth,s=window.innerHeight;st.updateMatrixWorld(),qe.root.updateMatrixWorld(!0);let r=ce("featureCard")?.getBoundingClientRect(),o=ce("viewDock")?.getBoundingClientRect(),a=ce("studioPanel")?.getBoundingClientRect(),l=i>1120&&a,c=(h,u,d,f=6)=>!!d&&h>d.left-f&&h<d.right+f&&u>d.top-f&&u<d.bottom+f;for(let h of Mi){let u=Zr[h.id],d=Ju[h.id];if(!u||!d)continue;if(h.id==="gear"&&(R.mode==="flight"||qe.getGear()>.25)){u.classList.remove("is-visible"),u.tabIndex=-1;continue}d.getWorldPosition($i);let f=$i.distanceTo(st.position);if(gt.copy($i).project(st),gt.z>1||gt.z<-1||Math.abs(gt.x)>1.06||Math.abs(gt.y)>1.06){u.classList.remove("is-visible"),u.tabIndex=-1;continue}if(t||Yu[h.id]===void 0){let y=!1;_m.copy($i).sub(st.position).normalize(),js.set(st.position,_m),js.far=f,js.near=0;let b=js.intersectObject(qe.root,!0);for(let x of b){let A=x.object;if(!A.userData?.noOcclude&&RM(A)){x.distance<f-.62&&(y=!0);break}}Yu[h.id]=y}let p=(gt.x*.5+.5)*i,_=(-gt.y*.5+.5)*s;u.style.transform=`translate3d(${p.toFixed(1)}px, ${_.toFixed(1)}px, 0)`;let g=c(p,_,r,9)||c(p,_,o,9)||l&&c(p,_,a,9),m=!Yu[h.id]&&!g;l?u.classList.toggle("hotspot--left",p+150>a.left):u.classList.remove("hotspot--left"),u.classList.toggle("is-visible",m),u.tabIndex=m?0:-1}}function Vm(n){if(requestAnimationFrame(Vm),!R.ready)return;let e=(n-th)/1e3;th=n;let t=ma(Number.isFinite(e)?e:.016,0,.05),i=R.reducedMotion?.25:1;if(R.time+=t,R.cameraTween){let u=R.cameraTween;u.t+=t;let d=qu(ma(u.t/u.duration));st.position.lerpVectors(u.fromPos,u.toPos,d),at.target.lerpVectors(u.fromTarget,u.toTarget,d),u.t>=u.duration&&(R.cameraTween=null)}at.update();let s=ad();Math.abs(st.fov-s)>.05&&(st.fov+=(s-st.fov)*(1-Math.exp(-t*5)),st.updateProjectionMatrix());let r=R.mode==="flight"?1:0,o=1-Math.exp(-t*(R.reducedMotion?6.5:3.1));R.flightMix+=(r-R.flightMix)*o,Math.abs(r-R.flightMix)<.001&&(R.flightMix=r);let a=R.flightMix,l=qu(a),c=R.engineLabOpen,h=!c&&R.inspect==="exploded"?1:0;R.explodeAmount+=(h-R.explodeAmount)*(1-Math.exp(-t*(R.reducedMotion?8:4.2))),Math.abs(h-R.explodeAmount)<.001&&(R.explodeAmount=h),qe.setExplode(R.explodeAmount),qe.update(t,R.time,{fanSpeed:R.fanTarget,power:R.powerTarget,gearTarget:R.gearTarget,jetStrength:a*(R.mode==="flight"||R.enginesOn?1:0)*(R.engineLabOpen?0:1)}),c&&lt&&lt.update(t,R.time),qe.root.position.y=a*(.08+Math.sin(R.time*.85)*.16)*i,qe.root.rotation.z=a*Math.sin(R.time*.55)*.012*i,qe.root.rotation.x=a*Math.sin(R.time*.43+1.2)*.007*i,Zn&&(Zn.position.y=-14*l,Zn.visible=a<.972);for(let u of od){if(a<.004){u.sprite.visible=!1;continue}u.sprite.visible=!0,u.mat.opacity=a*u.baseOpacity*(.86+.14*Math.sin(R.time*.18+u.phase)),u.sprite.position.x=u.baseX+Math.sin(R.time*.035*u.speed+u.phase)*u.drift,u.sprite.position.y=u.baseY+Math.sin(R.time*.22+u.phase)*.2*i;let d=u.baseSize*(.94+.06*Math.sin(R.time*.2+u.phase));u.sprite.scale.set(d,d*.5,1)}Ln&&(Ln.visible=a>.005,Ln.material.opacity=a*.88),Dt.fog.color.lerpColors(rd,Cm,a),Dt.fog.near=Wt(95,108,a),Dt.fog.far=Wt(230,285,a),Ku.intensity=Wt(.64,.95,a),dn.intensity=Wt(2.05,2.75,a),Jc.intensity=Wt(.86,1.35,a),jc.intensity=Wt(1.24,1.8,a),Dt.environmentIntensity=Wt(.7,.88,a),Jt.toneMappingExposure=Wt(1,1.04,a),zm(n),km(),Bm(),Hm(n),Jt.render(Dt,st)}async function CM(){_M(),AM(),R.reducedMotion=Sm(),ms(!1);try{await pa(10,"SPINNING UP RUNTIME"),await bM(),await pa(74,"MIXING ALUMINIUM, PAINT & LIGHT"),qe.update(.016,0,{fanSpeed:R.fanTarget,power:R.powerTarget,gearTarget:R.gearTarget}),Ti("leap"),rn("overview"),ir(),Kn(),await pa(90,"CALIBRATING CAMERA & HOTSPOTS"),Jt.compile(Dt,st),th=performance.now(),R.ready=!0,requestAnimationFrame(Vm),await Kc(),await Kc(),zm(performance.now()+100,!0),km(),Bm(),Hm(performance.now(),!0),await pa(100,"CLEARED FOR VIEWING"),await Kc(),mM(),window.__C919_READY__=!0}catch(n){console.error(n),Pm(n&&n.message?`The 3D viewer could not be initialised: ${n.message}`:"The 3D viewer could not be initialised in this browser.")}}window.__C919__={getState:()=>({...R,cameraTween:!!R.cameraTween}),setLivery:ih,setMode:nr,setPreset:ya,selectHotspot:Kr,setGearDown:td,setEnginesOn:Nm,setAutoRotate:nd,setInspectMode:Mn,openEngineLab:cd,closeEngineLab:Qs,setInteriorZone:_a,setCabinConfig:hd,setEngineModule:ga,toggleEngineExploded:Um,toggleEnginePlaying:id,toggleEngineAirflow:Fm,reset:eh,snapshot:()=>st?{camera:st.position.toArray(),target:at?.target.toArray(),flightMix:R.flightMix,gear:qe?.getGear(),jetFlowVisible:!!qe?.jetFlow?.group.visible,fanAngle:qe?.rotors?.[0]?.rotation.x??null,inspect:R.inspect,exploded:R.exploded,explodeAmount:R.explodeAmount,engineLab:{open:R.engineLabOpen,module:R.engineModule,exploded:lt?lt.getExploded():!1,playing:lt?lt.getPlaying():!1,airflow:lt?lt.getAirflow():!1,selected:lt?lt.getSelected():null},interior:{zone:R.interiorZone,config:R.cabinConfig,seatCount:qe?.getCabinInfo().seatCount??0,deckOpen:qe?.getInteriorDeckOpen()??!1,linerVisible:!!qe?.parts.liner.visible,tags:Object.fromEntries(Object.entries(nh).map(([n,e])=>[n,e.classList.contains("is-visible")]))},hotspotVisibility:Object.fromEntries(Object.entries(Zr).map(([n,e])=>[n,e.classList.contains("is-visible")]))}:null,debug:()=>({renderer:Jt,scene:Dt,camera:st,controls:at,aircraft:qe,engineLab:lt,floorGroup:Zn,cloudGroup:Zu,sunSprite:Ln})};CM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
