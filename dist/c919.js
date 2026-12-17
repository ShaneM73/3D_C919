/* C919 Interactive Airframe Study — procedural Three.js viewer. Built from src/. */
(()=>{var Ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_p=0,ju=1,yp=2;var Qu=1,Rc=2,Gi=3,as=0,jt=1,ct=2,us=0,ls=1,rn=2,ed=3,td=4,vp=5,Cs=100,xp=101,bp=102,Mp=103,Ep=104,Sp=200,Tp=201,wp=202,Ap=203,Jl=204,jl=205,Rp=206,Cp=207,Ip=208,Pp=209,Lp=210,Dp=211,Np=212,Up=213,Op=214,Cc=0,Ic=1,Pc=2,ir=3,Lc=4,Dc=5,Nc=6,Uc=7,Oc=0,Fp=1,Bp=2,ds=0,kp=1,Hp=2,zp=3,Fc=4,Gp=5,Vp=6,Wp=7;var nd=300,mr=301,gr=302,Bc=303,kc=304,Oa=306,sr=1e3,Xt=1001,Ql=1002,Rn=1003,Xp=1004;var Fa=1005;var xi=1006,Hc=1007;var Os=1008;var Ei=1009,id=1010,sd=1011,yo=1012,zc=1013,Fs=1014,Si=1015,vo=1016,Gc=1017,Vc=1018,xo=1020,rd=35902,od=35899,ad=1021,ld=1022,oi=1023,no=1026,bo=1027,Wc=1028,Xc=1029,cd=1030,Yc=1031;var qc=1033,Ba=33776,ka=33777,Ha=33778,za=33779,$c=35840,Zc=35841,Kc=35842,Jc=35843,jc=36196,Qc=37492,eh=37496,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,lh=37815,ch=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,mh=36492,gh=36494,_h=36495,yh=36283,vh=36284,xh=36285,bh=36286;var oa=2300,ec=2301,Kl=2302,Hu=2400,zu=2401,Gu=2402;var Yp=3200,qp=3201;var Mh=0,$p=1,fs="",Wt="srgb",rr="srgb-linear",aa="linear",Tt="srgb";var tr=7680;var Vu=519,Zp=512,Kp=513,Jp=514,hd=515,jp=516,Qp=517,e0=518,t0=519,tc=35044;var ud="300 es",vi=2e3,la=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,na=Math.PI/180,io=180/Math.PI;function Di(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function dd(n,e){return(n%e+e)%e}function Wg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Xg(n,e,t){return n!==e?(t-n)/(e-n):0}function ia(n,e,t){return(1-t)*n+t*e}function Yg(n,e,t,i){return ia(n,e,1-Math.exp(-t*i))}function qg(n,e=1){return e-Math.abs(dd(n,e*2)-e)}function $g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jg(n,e){return n+Math.random()*(e-n)}function jg(n){return n*(.5-Math.random())}function Qg(n){n!==void 0&&(Df=n);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e_(n){return n*na}function t_(n){return n*io}function n_(n){return(n&n-1)===0&&n!==0}function i_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function s_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function r_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Et(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wn={DEG2RAD:na,RAD2DEG:io,generateUUID:Di,clamp:nt,euclideanModulo:dd,mapLinear:Wg,inverseLerp:Xg,lerp:ia,damp:Yg,pingpong:qg,smoothstep:$g,smootherstep:Zg,randInt:Kg,randFloat:Jg,randFloatSpread:jg,seededRandom:Qg,degToRad:e_,radToDeg:t_,isPowerOfTwo:n_,ceilPowerOfTwo:i_,floorPowerOfTwo:s_,setQuaternionFromProperEuler:r_,normalize:Et,denormalize:yi},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let T=Math.sqrt(x),S=Math.atan2(T,m*y);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let v=a*y;if(c=c*g+d*v,l=l*g+f*v,h=h*g+p*v,u=u*g+_*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},du=new R,Nf=new ni,it=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],y=s[1],x=s[4],v=s[7],T=s[2],S=s[5],C=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*g+a*x+c*S,r[6]=o*m+a*v+c*C,r[1]=l*_+h*y+u*T,r[4]=l*g+h*x+u*S,r[7]=l*m+h*v+u*C,r[2]=d*_+f*y+p*T,r[5]=d*g+f*x+p*S,r[8]=d*m+f*v+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fu.makeScale(e,t)),this}rotate(e){return this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fu=new it;function fd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n0(){let n=ca("canvas");return n.style.display="block",n}var Uf={};function so(n){n in Uf||(Uf[n]=!0,console.warn(n))}function i0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Of=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o_(){let n={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rr]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var mt=o_();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function to(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=ca("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(os(t[i]/255)*255):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a_=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pu(s[o].image)):r.push(pu(s[o]))}else r=pu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l_=0,mu=new R,vn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xt,s=Xt,r=xi,o=Os,a=oi,c=Ei,l=n.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Di(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mu).x}get height(){return this.source.getSize(mu).y}get depth(){return this.source.getSize(mu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case Xt:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case Xt:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=nd;vn.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(f+1)/2,T=(m+1)/2,S=(h+d)/4,C=(u+_)/4,D=(p+g)/4;return x>v&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=C/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=D/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=D/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new vn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ha=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bl.copy(i.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),Ml.subVectors(this.max,Wo),kr.subVectors(e.a,Wo),Hr.subVectors(e.b,Wo),zr.subVectors(e.c,Wo),Es.subVectors(Hr,kr),Ss.subVectors(zr,Hr),Js.subVectors(kr,zr);let t=[0,-Es.z,Es.y,0,-Ss.z,Ss.y,0,-Js.z,Js.y,Es.z,0,-Es.x,Ss.z,0,-Ss.x,Js.z,0,-Js.x,-Es.y,Es.x,0,-Ss.y,Ss.x,0,-Js.y,Js.x,0];return!gu(t,kr,Hr,zr,Ml)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,kr,Hr,zr,Ml))?!1:(El.crossVectors(Es,Ss),t=[El.x,El.y,El.z],gu(t,kr,Hr,zr,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new R,new R,new R,new R,new R,new R,new R,new R],mi=new R,bl=new Oi,kr=new R,Hr=new R,zr=new R,Es=new R,Ss=new R,Js=new R,Wo=new R,Ml=new R,El=new R,js=new R;function gu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){js.fromArray(n,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=e.dot(js),l=t.dot(js),h=i.dot(js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var c_=new Oi,Xo=new R,_u=new R,Fi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):c_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(_u)),this.expandByPoint(Xo.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ts=new R,yu=new R,Sl=new R,Ts=new R,vu=new R,Tl=new R,xu=new R,cs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yu.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sl),a=Ts.dot(this.direction),c=-Ts.dot(Sl),l=Ts.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yu).addScaledVector(Sl,d),f}intersectSphere(e,t){ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,s,r){vu.subVectors(t,e),Tl.subVectors(i,e),xu.crossVectors(vu,Tl);let o=this.direction.dot(xu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let c=a*this.direction.dot(Tl.crossVectors(Ts,Tl));if(c<0)return null;let l=a*this.direction.dot(vu.cross(Ts));if(l<0||c+l>o)return null;let h=-a*Ts.dot(xu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,p,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,p,_,g)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h_,e,u_)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ws.crossVectors(i,Bn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ws.crossVectors(i,Bn)),ws.normalize(),wl.crossVectors(Bn,ws),s[0]=ws.x,s[4]=wl.x,s[8]=Bn.x,s[1]=ws.y,s[5]=wl.y,s[9]=Bn.y,s[2]=ws.z,s[6]=wl.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],y=i[3],x=i[7],v=i[11],T=i[15],S=s[0],C=s[4],D=s[8],E=s[12],b=s[1],I=s[5],O=s[9],L=s[13],H=s[2],k=s[6],z=s[10],$=s[14],F=s[3],Z=s[7],re=s[11],de=s[15];return r[0]=o*S+a*b+c*H+l*F,r[4]=o*C+a*I+c*k+l*Z,r[8]=o*D+a*O+c*z+l*re,r[12]=o*E+a*L+c*$+l*de,r[1]=h*S+u*b+d*H+f*F,r[5]=h*C+u*I+d*k+f*Z,r[9]=h*D+u*O+d*z+f*re,r[13]=h*E+u*L+d*$+f*de,r[2]=p*S+_*b+g*H+m*F,r[6]=p*C+_*I+g*k+m*Z,r[10]=p*D+_*O+g*z+m*re,r[14]=p*E+_*L+g*$+m*de,r[3]=y*S+x*b+v*H+T*F,r[7]=y*C+x*I+v*k+T*Z,r[11]=y*D+x*O+v*z+T*re,r[15]=y*E+x*L+v*$+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=u*g*l-_*d*l+_*c*f-a*g*f-u*c*m+a*d*m,x=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,v=h*_*l-p*u*l+p*a*f-o*_*f-h*a*m+o*u*m,T=p*u*c-h*_*c-p*a*d+o*_*d+h*a*g-o*u*g,S=t*y+i*x+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=y*C,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*m-i*d*m)*C,e[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*m+i*c*m)*C,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*C,e[4]=x*C,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*C,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*C,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*C,e[8]=v*C,e[9]=(p*u*r-h*_*r-p*i*f+t*_*f+h*i*m-t*u*m)*C,e[10]=(o*_*r-p*a*r+p*i*l-t*_*l-o*i*m+t*a*m)*C,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*C,e[12]=T*C,e[13]=(h*_*s-p*u*s+p*i*d-t*_*d-h*i*g+t*u*g)*C,e[14]=(p*a*s-o*_*s-p*i*c+t*_*c+o*i*g-t*a*g)*C,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,y=c*l,x=c*h,v=c*u,T=i.x,S=i.y,C=i.z;return s[0]=(1-(_+m))*T,s[1]=(f+v)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+x)*C,s[9]=(g-y)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);let l=1/r,h=1/o,u=1/a;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=vi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===vi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===la)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=vi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===vi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===la)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new R,gi=new gt,h_=new R(0,0,0),u_=new R(1,1,1),ws=new R,wl=new R,Bn=new R,Bf=new gt,kf=new ni,ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d_=0,Hf=new R,Vr=new ni,ns=new gt,Al=new R,Yo=new R,f_=new R,p_=new ni,zf=new R(1,0,0),Gf=new R(0,1,0),Vf=new R(0,0,1),Wf={type:"added"},m_={type:"removed"},Wr={type:"childadded",child:null},bu={type:"childremoved",child:null},xt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new ii,i=new ni,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new it}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return Hf.copy(e).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Al.copy(e):Al.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Yo,Al,this.up):ns.lookAt(Al,Yo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(ns),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m_),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,f_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,p_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};xt.DEFAULT_UP=new R(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new R,is=new R,Mu=new R,ss=new R,Xr=new R,Yr=new R,Xf=new R,Eu=new R,Su=new R,Tu=new R,wu=new St,Au=new St,Ru=new St,rs=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),is.subVectors(i,t),Mu.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(is),c=_i.dot(Mu),l=is.dot(is),h=is.dot(Mu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return wu.setScalar(0),Au.setScalar(0),Ru.setScalar(0),wu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,i),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Au,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),is.subVectors(e,t),_i.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),is.subVectors(this.a,this.b),_i.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,i),Yr.subVectors(r,i),Eu.subVectors(e,i);let c=Xr.dot(Eu),l=Yr.dot(Eu);if(c<=0&&l<=0)return t.copy(i);Su.subVectors(e,s);let h=Xr.dot(Su),u=Yr.dot(Su);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Xr,o);Tu.subVectors(e,r);let f=Xr.dot(Tu),p=Yr.dot(Tu);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Yr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Xf.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Xf,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(Xr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function Cu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=dd(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Cu(o,r,e+1/3),this.g=Cu(o,r,e),this.b=Cu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=s0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return mt.workingToColorSpace(dn.copy(this),e),Math.round(nt(dn.r*255,0,255))*65536+Math.round(nt(dn.g*255,0,255))*256+Math.round(nt(dn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Wt){mt.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(Rl);let i=ia(As.h,Rl.h,t),s=ia(As.s,Rl.s,t),r=ia(As.l,Rl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new qe;qe.NAMES=s0;var g_=0,si=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=ls,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=jl,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==Cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rt=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new R,Cl=new he,__=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:__++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var ua=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var da=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},y_=0,ti=new gt,Iu=new xt,qr=new R,kn=new Oi,qo=new Oi,sn=new R,Je=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?da:ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(kn.min,qo.min),kn.expandByPoint(sn),sn.addVectors(kn.max,qo.max),kn.expandByPoint(sn)):(kn.expandByPoint(qo.min),kn.expandByPoint(qo.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(qr.fromBufferAttribute(e,l),sn.add(qr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new R,c[D]=new R;let l=new R,h=new R,u=new R,d=new he,f=new he,p=new he,_=new R,g=new R;function m(D,E,b){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),a[D].add(_),a[E].add(_),a[b].add(_),c[D].add(g),c[E].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,E=y.length;D<E;++D){let b=y[D],I=b.start,O=b.count;for(let L=I,H=I+O;L<H;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new R,v=new R,T=new R,S=new R;function C(D){T.fromBufferAttribute(s,D),S.copy(T);let E=a[D];x.copy(E),x.sub(T.multiplyScalar(T.dot(E))).normalize(),v.crossVectors(S,E);let I=v.dot(c[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,I)}for(let D=0,E=y.length;D<E;++D){let b=y[D],I=b.start,O=b.count;for(let L=I,H=I+O;L<H;L+=3)C(e.getX(L+0)),C(e.getX(L+1)),C(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yf=new gt,Qs=new cs,Il=new Fi,qf=new R,Pl=new R,Ll=new R,Dl=new R,Pu=new R,Nl=new R,$f=new R,Ul=new R,We=class extends xt{constructor(e=new Je,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Pu.fromBufferAttribute(u,e),o?Nl.addScaledVector(Pu,h):Nl.addScaledVector(Pu.sub(t),h))}t.add(Nl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Il.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Il,qf)===null||Qs.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Yf),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=x;v<T;v+=3){let S=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=Ol(this,m,e,i,l,h,u,S,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=Ol(this,o,e,i,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=x;v<T;v+=3){let S=v,C=v+1,D=v+2;s=Ol(this,m,e,i,l,h,u,S,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,x=g+1,v=g+2;s=Ol(this,o,e,i,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function v_(n,e,t,i,s,r,o,a){let c;if(e.side===jt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===as,a),c===null)return null;Ul.copy(a),Ul.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ul);return l<t.near||l>t.far?null:{distance:l,point:Ul.clone(),object:n}}function Ol(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Pl),n.getVertexPosition(c,Ll),n.getVertexPosition(l,Dl);let h=v_(n,e,t,i,Pl,Ll,Dl,$f);if(h){let u=new R;rs.getBarycoord($f,Pl,Ll,Dl,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,c,l,u,new he)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new he)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};rs.getNormal(Pl,Ll,Dl,d.normal),h.face=d,h.barycoord=u}return h}var _t=class n extends Je{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function p(_,g,m,y,x,v,T,S,C,D,E){let b=v/C,I=T/D,O=v/2,L=T/2,H=S/2,k=C+1,z=D+1,$=0,F=0,Z=new R;for(let re=0;re<z;re++){let de=re*I-L;for(let Pe=0;Pe<k;Pe++){let Y=Pe*b-O;Z[_]=Y*y,Z[g]=de*x,Z[m]=H,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Pe/C),u.push(1-re/D),$+=1}}for(let re=0;re<D;re++)for(let de=0;de<C;de++){let Pe=d+de+k*re,Y=d+de+k*(re+1),be=d+(de+1)+k*(re+1),ge=d+(de+1)+k*re;c.push(Pe,Y,ge),c.push(Y,be,ge),F+=6}a.addGroup(f,F,E),f+=F,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=_r(n[t]);for(let s in i)e[s]=i[s]}return e}function x_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var r0={clone:_r,merge:fn},b_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=x_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fa=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new R,Zf=new he,Kf=new he,an=class extends fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,Zf,Kf),t.subVectors(Kf,Zf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Zr=1,rc=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an($r,Zr,e,t);s.layers=this.layers,this.add(s);let r=new an($r,Zr,e,t);r.layers=this.layers,this.add(r);let o=new an($r,Zr,e,t);o.layers=this.layers,this.add(o);let a=new an($r,Zr,e,t);a.layers=this.layers,this.add(a);let c=new an($r,Zr,e,t);c.layers=this.layers,this.add(c);let l=new an($r,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pa=class extends vn{constructor(e=[],t=mr,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oc=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:us});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===Os&&(t.minFilter=xi),new rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ve=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},E_={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ma=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new R,lo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bi=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,$o=new R,Jr=new R,jr=new R,Qr=new he,Zo=new he,o0=new gt,Fl=new R,Ko=new R,Bl=new R,Jf=new he,Lu=new he,jf=new he,Bi=class extends xt{constructor(e=new bi){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new Je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ga(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new lo(i,3,0,!1)),Kr.setAttribute("uv",new lo(i,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new he(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),o0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-jr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;kl(Fl.set(-.5,-.5,0),jr,o,Jr,s,r),kl(Ko.set(.5,-.5,0),jr,o,Jr,s,r),kl(Bl.set(.5,.5,0),jr,o,Jr,s,r),Jf.set(0,0),Lu.set(1,0),jf.set(1,1);let a=e.ray.intersectTriangle(Fl,Ko,Bl,!1,$o);if(a===null&&(kl(Ko.set(-.5,.5,0),jr,o,Jr,s,r),Lu.set(0,1),a=e.ray.intersectTriangle(Fl,Bl,Ko,!1,$o),a===null))return;let c=e.ray.origin.distanceTo($o);c<e.near||c>e.far||t.push({distance:c,point:$o.clone(),uv:rs.getInterpolation($o,Fl,Ko,Bl,Jf,Lu,jf,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function kl(n,e,t,i,s,r){Qr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Zo.x=r*Qr.x-s*Qr.y,Zo.y=s*Qr.x+r*Qr.y):Zo.copy(Qr),n.copy(e),n.x+=Zo.x,n.y+=Zo.y,n.applyMatrix4(o0)}var ac=class extends vn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Rn,h=Rn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var co=class extends Gt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new gt,Qf=new gt,Hl=[],ep=new Oi,S_=new gt,Jo=new We,jo=new Fi,Hn=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,S_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),ep.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),jo.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),Qf.multiplyMatrices(i,eo),Jo.matrixWorld=Qf,Jo.raycast(e,Hl);for(let o=0,a=Hl.length;o<a;o++){let c=Hl[o];c.instanceId=r,c.object=this,t.push(c)}Hl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(s*this.count),s,this.count,Wc,Si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Du=new R,T_=new R,w_=new it,Kt=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Du.subVectors(i,t).cross(T_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Du),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w_.getNormalMatrix(e),s=this.coplanarPoint(Du).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Fi,A_=new he(.5,.5),zl=new R,ho=class{constructor(e=new Kt,t=new Kt,i=new Kt,s=new Kt,r=new Kt,o=new Kt){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],x=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,m-p,T-y).normalize(),s[1].setComponents(l+o,f+h,m+p,T+y).normalize(),s[2].setComponents(l+a,f+u,m+_,T+x).normalize(),s[3].setComponents(l-a,f-u,m-_,T-x).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,m-g,T-v).normalize();else if(s[4].setComponents(l-c,f-d,m-g,T-v).normalize(),t===vi)s[5].setComponents(l+c,f+d,m+g,T+v).normalize();else if(t===la)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=A_.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zl.x=s.normal.x>0?e.max.x:e.min.x,zl.y=s.normal.y>0?e.max.y:e.min.y,zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mi=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new R,cc=new R,tp=new gt,Qo=new cs,Gl=new Fi,Nu=new R,np=new R,ar=class extends xt{constructor(e=new Je,t=new Mi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),cc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=lc.distanceTo(cc);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;tp.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=h.getX(_),y=h.getX(_+1),x=Vl(this,e,Qo,c,m,y,_);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Vl(this,e,Qo,c,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=Vl(this,e,Qo,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Vl(this,e,Qo,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),cc.fromBufferAttribute(a,r),t.distanceSqToSegment(lc,cc,Nu,np)>i)return;Nu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Nu);if(!(l<e.near||l>e.far))return{distance:l,point:np.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ip=new R,sp=new R,hs=class extends ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ip.fromBufferAttribute(t,s),sp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ip.distanceTo(sp);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_a=class extends ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Is=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new gt,Wu=new cs,Wl=new Fi,Xl=new R,lr=class extends xt{constructor(e=new Je,t=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;rp.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=l.getX(p);Xl.fromBufferAttribute(u,g),op(Xl,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Xl.fromBufferAttribute(u,p),op(Xl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function op(n,e,t,i,s,r,o){let a=Wu.distanceSqToPoint(n);if(a<t){let c=new R;Wu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ki=class extends vn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ya=class extends vn{constructor(e,t,i=Fs,s,r,o,a=Rn,c=Rn,l,h=no,u=1){if(h!==no&&h!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},va=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cr=class n extends Je{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=i*2+r,_=s+1,g=new R,m=new R;for(let y=0;y<=p;y++){let x=0,v=0,T=0,S=0;if(y<=i){let E=y/i,b=E*Math.PI/2;v=-h-e*Math.cos(b),T=e*Math.sin(b),S=-e*Math.cos(b),x=E*u}else if(y<=i+r){let E=(y-i)/r;v=-h+E*t,T=e,S=0,x=u+E*d}else{let E=(y-i-r)/i,b=E*Math.PI/2;v=h+e*Math.sin(b),T=e*Math.cos(b),S=e*Math.sin(b),x=u+d+E*u}let C=Math.max(0,Math.min(1,x/f)),D=0;y===0?D=.5/s:y===p&&(D=-.5/s);for(let E=0;E<=s;E++){let b=E/s,I=b*Math.PI*2,O=Math.sin(I),L=Math.cos(I);m.x=-T*L,m.y=v,m.z=T*O,a.push(m.x,m.y,m.z),g.set(-T*L,S,T*O),g.normalize(),c.push(g.x,g.y,g.z),l.push(b+D,C)}if(y>0){let E=(y-1)*_;for(let b=0;b<s;b++){let I=E+b,O=E+b+1,L=y*_+b,H=y*_+b+1;o.push(I,O,L),o.push(O,H,L)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xn=class n extends Je{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new R,h=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class n extends Je{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function y(){let v=new R,T=new R,S=0,C=(t-e)/i;for(let D=0;D<=r;D++){let E=[],b=D/r,I=b*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,H=L*c+a,k=Math.sin(H),z=Math.cos(H);T.x=I*k,T.y=-b*i+g,T.z=I*z,u.push(T.x,T.y,T.z),v.set(k,C,z).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-b),E.push(p++)}_.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let b=_[E][D],I=_[E+1][D],O=_[E+1][D+1],L=_[E][D+1];(e>0||E!==0)&&(h.push(b,I,L),S+=3),(t>0||E!==r-1)&&(h.push(I,O,L),S+=3)}l.addGroup(m,S,0),m+=S}function x(v){let T=p,S=new he,C=new R,D=0,E=v===!0?e:t,b=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let H=O/s*c+a,k=Math.cos(H),z=Math.sin(H);C.x=E*z,C.y=g*b,C.z=E*k,u.push(C.x,C.y,C.z),d.push(0,b,0),S.x=k*.5+.5,S.y=z*.5*b+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let L=T+O,H=I+O;v===!0?h.push(H,H+1,L):h.push(H+1,H,L),D+=3}l.addGroup(m,D,v===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hr=class n extends Ct{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,s=[],r=[],o=[],a=new R,c=new gt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},uo=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends uo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Yl=new R,Uu=new md,Ou=new md,Fu=new md,fo=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yl.subVectors(s[0],s[1]).add(s[0]),l=Yl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Uu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,g),Ou.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,g),Fu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ou.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Fu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Uu.calc(c),Ou.calc(c),Fu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ap(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function R_(n,e){let t=1-n;return t*t*e}function C_(n,e){return 2*(1-n)*n*e}function I_(n,e){return n*n*e}function sa(n,e,t,i){return R_(n,e)+C_(n,t)+I_(n,i)}function P_(n,e){let t=1-n;return t*t*t*e}function L_(n,e){let t=1-n;return 3*t*t*n*e}function D_(n,e){return 3*(1-n)*n*n*e}function N_(n,e){return n*n*n*e}function ra(n,e,t,i,s){return P_(n,e)+L_(n,t)+D_(n,i)+N_(n,s)}var xa=class extends zn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ra(e,s.x,r.x,o.x,a.x),ra(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uc=class extends zn{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ra(e,s.x,r.x,o.x,a.x),ra(e,s.y,r.y,o.y,a.y),ra(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends zn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends zn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends zn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(sa(e,s.x,r.x,o.x),sa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends zn{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(sa(e,s.x,r.x,o.x),sa(e,s.y,r.y,o.y),sa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(ap(a,c.x,l.x,h.x,u.x),ap(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:fo,CubicBezierCurve:xa,CubicBezierCurve3:uc,EllipseCurve:uo,LineCurve:ba,LineCurve3:dc,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Ea,SplineCurve:Sa}),pc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this}},ur=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ba(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ma(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new xa(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new uo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ri=class extends ur{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ur().fromJSON(s))}return this}};function U_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=a0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=H_(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ta(r,o,t,a,c,l,0),o}function a0(n,e,t,i,s){let r;if(s===J_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=lp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=lp(o/i|0,n[o],n[o+1],r);return r&&po(r,r.next)&&(Aa(r),r=r.next),r}function dr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(po(t,t.next)||zt(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ta(n,e,t,i,s,r,o){if(!n)return;!o&&r&&X_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?F_(n,i,s,r):O_(n)){e.push(c.i,n.i,l.i),Aa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=B_(dr(n),e),Ta(n,e,t,i,s,r,2)):o===2&&k_(n,e,t,i,s,r):Ta(dr(n),e,t,i,s,r,1);break}}}function O_(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ta(s,a,r,c,o,l,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),m=Xu(f,p,e,t,i),y=Xu(_,g,e,t,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=m&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ta(a,h,c,u,l,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ta(a,h,c,u,l,d,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ta(a,h,c,u,l,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ta(a,h,c,u,l,d,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function B_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!po(i,s)&&c0(i,t,t.next,s)&&wa(i,s)&&wa(s,i)&&(e.push(i.i,t.i,s.i),Aa(t),Aa(t.next),t=n=s),t=t.next}while(t!==n);return dr(t)}function k_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$_(o,a)){let c=h0(o,a);o=dr(o,o.next),c=dr(c,c.next),Ta(o,e,t,i,s,r,0),Ta(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function H_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=a0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(q_(l))}s.sort(z_);for(let r=0;r<s.length;r++)t=G_(s[r],t);return t}function z_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function G_(n,e){let t=V_(n,e);if(!t)return e;let i=h0(t,n);return dr(i,i.next),dr(t,t.next)}function V_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(po(n,t))return t;do{if(po(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&l0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);wa(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&W_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function W_(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function X_(n,e,t,i){let s=n;do s.z===0&&(s.z=Xu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y_(s)}function Y_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Xu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function q_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function l0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ta(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&l0(n,e,t,i,s,r,o,a)}function $_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Z_(n,e)&&(wa(n,e)&&wa(e,n)&&K_(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||po(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function po(n,e){return n.x===e.x&&n.y===e.y}function c0(n,e,t,i){let s=$l(zt(n,e,t)),r=$l(zt(n,e,i)),o=$l(zt(t,i,n)),a=$l(zt(t,i,e));return!!(s!==r&&o!==a||s===0&&ql(n,t,e)||r===0&&ql(n,i,e)||o===0&&ql(t,n,i)||a===0&&ql(t,e,i))}function ql(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $l(n){return n>0?1:n<0?-1:0}function Z_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&c0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wa(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function K_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function h0(n,e){let t=Yu(n.i,n.x,n.y),i=Yu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function lp(n,e,t,i){let s=Yu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qu=class{static triangulate(e,t,i=2){return U_(e,t,i)}},nr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];cp(e),hp(i,e);let o=e.length;t.forEach(cp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,hp(i,t[c]);let a=qu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function cp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gn=class n extends Je{constructor(e=new ri([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:j_,x,v=!1,T,S,C,D;m&&(x=m.getSpacedPoints(h),v=!0,d=!1,T=m.computeFrenetFrames(h,!1),S=new R,C=new R,D=new R),d||(g=0,f=0,p=0,_=0);let E=a.extractPoints(l),b=E.shape,I=E.holes;if(!nr.isClockWise(b)){b=b.reverse();for(let oe=0,se=I.length;oe<se;oe++){let ie=I[oe];nr.isClockWise(ie)&&(I[oe]=ie.reverse())}}function L(oe){let ie=10000000000000001e-36,j=oe[0];for(let ne=1;ne<=oe.length;ne++){let ce=ne%oe.length,pe=oe[ce],He=pe.x-j.x,Be=pe.y-j.y,P=He*He+Be*Be,M=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(j.x),Math.abs(j.y)),W=ie*M*M;if(P<=W){oe.splice(ce,1),ne--;continue}j=pe}}L(b),I.forEach(L);let H=I.length,k=b;for(let oe=0;oe<H;oe++){let se=I[oe];b=b.concat(se)}function z(oe,se,ie){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(se,ie)}let $=b.length;function F(oe,se,ie){let j,ne,ce,pe=oe.x-se.x,He=oe.y-se.y,Be=ie.x-oe.x,P=ie.y-oe.y,M=pe*pe+He*He,W=pe*P-He*Be;if(Math.abs(W)>Number.EPSILON){let K=Math.sqrt(M),U=Math.sqrt(Be*Be+P*P),G=se.x-He/K,Me=se.y+pe/K,te=ie.x-P/U,Re=ie.y+Be/U,Ae=((te-G)*P-(Re-Me)*Be)/(pe*P-He*Be);j=G+pe*Ae-oe.x,ne=Me+He*Ae-oe.y;let me=j*j+ne*ne;if(me<=2)return new he(j,ne);ce=Math.sqrt(me/2)}else{let K=!1;pe>Number.EPSILON?Be>Number.EPSILON&&(K=!0):pe<-Number.EPSILON?Be<-Number.EPSILON&&(K=!0):Math.sign(He)===Math.sign(P)&&(K=!0),K?(j=-He,ne=pe,ce=Math.sqrt(M)):(j=pe,ne=He,ce=Math.sqrt(M/2))}return new he(j/ce,ne/ce)}let Z=[];for(let oe=0,se=k.length,ie=se-1,j=oe+1;oe<se;oe++,ie++,j++)ie===se&&(ie=0),j===se&&(j=0),Z[oe]=F(k[oe],k[ie],k[j]);let re=[],de,Pe=Z.concat();for(let oe=0,se=H;oe<se;oe++){let ie=I[oe];de=[];for(let j=0,ne=ie.length,ce=ne-1,pe=j+1;j<ne;j++,ce++,pe++)ce===ne&&(ce=0),pe===ne&&(pe=0),de[j]=F(ie[j],ie[ce],ie[pe]);re.push(de),Pe=Pe.concat(de)}let Y;if(g===0)Y=nr.triangulateShape(k,I);else{let oe=[],se=[];for(let ie=0;ie<g;ie++){let j=ie/g,ne=f*Math.cos(j*Math.PI/2),ce=p*Math.sin(j*Math.PI/2)+_;for(let pe=0,He=k.length;pe<He;pe++){let Be=z(k[pe],Z[pe],ce);Ee(Be.x,Be.y,-ne),j===0&&oe.push(Be)}for(let pe=0,He=H;pe<He;pe++){let Be=I[pe];de=re[pe];let P=[];for(let M=0,W=Be.length;M<W;M++){let K=z(Be[M],de[M],ce);Ee(K.x,K.y,-ne),j===0&&P.push(K)}j===0&&se.push(P)}}Y=nr.triangulateShape(oe,se)}let be=Y.length,ge=p+_;for(let oe=0;oe<$;oe++){let se=d?z(b[oe],Pe[oe],ge):b[oe];v?(C.copy(T.normals[0]).multiplyScalar(se.x),S.copy(T.binormals[0]).multiplyScalar(se.y),D.copy(x[0]).add(C).add(S),Ee(D.x,D.y,D.z)):Ee(se.x,se.y,0)}for(let oe=1;oe<=h;oe++)for(let se=0;se<$;se++){let ie=d?z(b[se],Pe[se],ge):b[se];v?(C.copy(T.normals[oe]).multiplyScalar(ie.x),S.copy(T.binormals[oe]).multiplyScalar(ie.y),D.copy(x[oe]).add(C).add(S),Ee(D.x,D.y,D.z)):Ee(ie.x,ie.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){let se=oe/g,ie=f*Math.cos(se*Math.PI/2),j=p*Math.sin(se*Math.PI/2)+_;for(let ne=0,ce=k.length;ne<ce;ne++){let pe=z(k[ne],Z[ne],j);Ee(pe.x,pe.y,u+ie)}for(let ne=0,ce=I.length;ne<ce;ne++){let pe=I[ne];de=re[ne];for(let He=0,Be=pe.length;He<Be;He++){let P=z(pe[He],de[He],j);v?Ee(P.x,P.y+x[h-1].y,x[h-1].x+ie):Ee(P.x,P.y,u+ie)}}}q(),J();function q(){let oe=s.length/3;if(d){let se=0,ie=$*se;for(let j=0;j<be;j++){let ne=Y[j];le(ne[2]+ie,ne[1]+ie,ne[0]+ie)}se=h+g*2,ie=$*se;for(let j=0;j<be;j++){let ne=Y[j];le(ne[0]+ie,ne[1]+ie,ne[2]+ie)}}else{for(let se=0;se<be;se++){let ie=Y[se];le(ie[2],ie[1],ie[0])}for(let se=0;se<be;se++){let ie=Y[se];le(ie[0]+$*h,ie[1]+$*h,ie[2]+$*h)}}i.addGroup(oe,s.length/3-oe,0)}function J(){let oe=s.length/3,se=0;ae(k,se),se+=k.length;for(let ie=0,j=I.length;ie<j;ie++){let ne=I[ie];ae(ne,se),se+=ne.length}i.addGroup(oe,s.length/3-oe,1)}function ae(oe,se){let ie=oe.length;for(;--ie>=0;){let j=ie,ne=ie-1;ne<0&&(ne=oe.length-1);for(let ce=0,pe=h+g*2;ce<pe;ce++){let He=$*ce,Be=$*(ce+1),P=se+j+He,M=se+ne+He,W=se+ne+Be,K=se+j+Be;Oe(P,M,W,K)}}}function Ee(oe,se,ie){c.push(oe),c.push(se),c.push(ie)}function le(oe,se,ie){Le(oe),Le(se),Le(ie);let j=s.length/3,ne=y.generateTopUV(i,s,j-3,j-2,j-1);N(ne[0]),N(ne[1]),N(ne[2])}function Oe(oe,se,ie,j){Le(oe),Le(se),Le(j),Le(se),Le(ie),Le(j);let ne=s.length/3,ce=y.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);N(ce[0]),N(ce[1]),N(ce[3]),N(ce[1]),N(ce[2]),N(ce[3])}function Le(oe){s.push(c[oe*3+0]),s.push(c[oe*3+1]),s.push(c[oe*3+2])}function N(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Q_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new n(i,e.options)}},j_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-u),new he(d,1-p),new he(_,1-m)]:[new he(a,1-c),new he(h,1-u),new he(f,1-p),new he(g,1-m)]}};function Q_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ps=class n extends Je{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,d=new he,f=new R,p=new R,_=new R,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let x=i+y*h*s,v=Math.sin(x),T=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),d.x=y/t,d.y=S/(e.length-1),a.push(d.x,d.y);let C=c[3*S+0]*v,D=c[3*S+1],E=c[3*S+0]*T;l.push(C,D,E)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let v=x+y*e.length,T=v,S=v+e.length,C=v+e.length+1,D=v+1;r.push(T,S,D),r.push(C,D,S)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Hi=class n extends Je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let x=0;x<l;x++){let v=x*u-r;p.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let x=y+l*m,v=y+l*(m+1),T=y+1+l*(m+1),S=y+1+l*m;f.push(x,v,S),f.push(v,T,S)}this.setIndex(f),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},mo=class n extends Je{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new R,p=new he;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let y=m+g,x=y,v=y+i+1,T=y+i+2,S=y+1;a.push(x,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Jt=class n extends Je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,d=new R,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let y=[],x=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(S+v,1-x),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let x=h[m][y+1],v=h[m][y],T=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&f.push(x,v,S),(m!==i-1||c<Math.PI)&&f.push(v,T,S)}this.setIndex(f),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yt=class n extends Je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let _=p/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ra=class n extends Je{constructor(e=new Ea(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new he,h=new R,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),y(),m()}function g(x){h=e.getPointAt(x/t,h);let v=o.normals[x],T=o.binormals[x];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,D=Math.sin(C),E=-Math.cos(C);c.x=E*v.x+D*T.x,c.y=E*v.y+D*T.y,c.z=E*v.z+D*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){let T=(s+1)*(x-1)+(v-1),S=(s+1)*x+(v-1),C=(s+1)*x+v,D=(s+1)*(x-1)+v;p.push(T,S,D),p.push(S,C,D)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)l.x=x/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ca=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new R,r=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let p=d,_=d+f;p<_;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),y=a.getX(p+(g+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,y),up(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),up(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function up(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Ge=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Ge{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ia=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ey(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends fr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zu:r=e,a=2*t-i;break;case Gu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zu:o=e,c=2*i-t;break;case Gu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[l+T]+x*o[c+T]+v*o[u+T];return r}},yc=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},vc=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zl(t,this.TimeBufferType),this.values=Zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zl(e.times,Array),values:Zl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Kl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ey(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ec;var Ls=class extends Vn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=oa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};xc.prototype.ValueTypeName="color";var bc=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};bc.prototype.ValueTypeName="number";var Mc=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ni.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pa=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Vn{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=oa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Ec.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},u0=new Sc,Tc=class{constructor(e){this.manager=e!==void 0?e:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},La=class extends go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bu=new gt,dp=new R,fp=new R,wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(dp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pp=new gt,ea=new R,ku=new R,$u=class extends wc{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ea.setFromMatrixPosition(e.matrixWorld),i.position.copy(ea),ku.copy(i.position),ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ku),i.updateMatrixWorld(),s.makeTranslation(-ea.x,-ea.y,-ea.z),pp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,i.coordinateSystem,i.reversedDepth)}},zi=class extends go{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Da=class extends fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends wc{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ac=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gd="\\[\\]\\.:\\/",ty=new RegExp("["+gd+"]","g"),_d="[^"+gd+"]",ny="[^"+gd.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",_d),sy=/(WCOD+)?/.source.replace("WCOD",ny),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),ay=new RegExp("^"+iy+sy+ry+oy+"$"),ly=["material","materials","bones","map"],Ku=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ty,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ly.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Ku;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YE=new Float32Array(1);var mp=new gt,Na=class{constructor(e,t,i=0,s=1/0){this.ray=new cs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(e,t=!0,i=[]){return Ju(e,this,i,t),i.sort(gp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ju(e[s],this,i,t);return i.sort(gp),i}};function gp(n,e){return n.distance-e.distance}function Ju(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ju(r[o],e,t,!0)}}var _o=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ua=class extends Ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function yd(n,e,t,i){let s=cy(i);switch(t){case ad:return n*e;case Wc:return n*e/s.components*s.byteLength;case Xc:return n*e/s.components*s.byteLength;case cd:return n*e*2/s.components*s.byteLength;case Yc:return n*e*2/s.components*s.byteLength;case ld:return n*e*3/s.components*s.byteLength;case oi:return n*e*4/s.components*s.byteLength;case qc:return n*e*4/s.components*s.byteLength;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:case Jc:return Math.max(n,16)*Math.max(e,8)/4;case $c:case Kc:return Math.max(n,8)*Math.max(e,8)/2;case jc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xh:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cy(n){switch(n){case Ei:case id:return{byteLength:1,components:1};case yo:case sd:case vo:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case Fs:case zc:case Si:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function U0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function py(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var my=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gy=`#ifdef USE_ALPHAHASH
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
#endif`,vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,by=`#ifdef USE_AOMAP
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
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ey=`#ifdef USE_BATCHING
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
#endif`,Sy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ay=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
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
#endif`,Cy=`#ifdef USE_BUMPMAP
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
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,By=`#define PI 3.141592653589793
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
} // validated`,ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,f1=`struct PhysicalMaterial {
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mv=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Iv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:my,alphahash_pars_fragment:gy,alphamap_fragment:_y,alphamap_pars_fragment:yy,alphatest_fragment:vy,alphatest_pars_fragment:xy,aomap_fragment:by,aomap_pars_fragment:My,batching_pars_vertex:Ey,batching_vertex:Sy,begin_vertex:Ty,beginnormal_vertex:wy,bsdfs:Ay,iridescence_fragment:Ry,bumpmap_pars_fragment:Cy,clipping_planes_fragment:Iy,clipping_planes_pars_fragment:Py,clipping_planes_pars_vertex:Ly,clipping_planes_vertex:Dy,color_fragment:Ny,color_pars_fragment:Uy,color_pars_vertex:Oy,color_vertex:Fy,common:By,cube_uv_reflection_fragment:ky,defaultnormal_vertex:Hy,displacementmap_pars_vertex:zy,displacementmap_vertex:Gy,emissivemap_fragment:Vy,emissivemap_pars_fragment:Wy,colorspace_fragment:Xy,colorspace_pars_fragment:Yy,envmap_fragment:qy,envmap_common_pars_fragment:$y,envmap_pars_fragment:Zy,envmap_pars_vertex:Ky,envmap_physical_pars_fragment:a1,envmap_vertex:Jy,fog_vertex:jy,fog_pars_vertex:Qy,fog_fragment:e1,fog_pars_fragment:t1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:r1,lights_pars_begin:o1,lights_toon_fragment:l1,lights_toon_pars_fragment:c1,lights_phong_fragment:h1,lights_phong_pars_fragment:u1,lights_physical_fragment:d1,lights_physical_pars_fragment:f1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:x1,map_fragment:b1,map_pars_fragment:M1,map_particle_fragment:E1,map_particle_pars_fragment:S1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:w1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:I1,morphtarget_vertex:P1,normal_fragment_begin:L1,normal_fragment_maps:D1,normal_pars_fragment:N1,normal_pars_vertex:U1,normal_vertex:O1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:z1,opaque_fragment:G1,packing:V1,premultiplied_alpha_fragment:W1,project_vertex:X1,dithering_fragment:Y1,dithering_pars_fragment:q1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:J1,shadowmap_vertex:j1,shadowmask_pars_fragment:Q1,skinbase_vertex:ev,skinning_pars_vertex:tv,skinning_vertex:nv,skinnormal_vertex:iv,specularmap_fragment:sv,specularmap_pars_fragment:rv,tonemapping_fragment:ov,tonemapping_pars_fragment:av,transmission_fragment:lv,transmission_pars_fragment:cv,uv_pars_fragment:hv,uv_pars_vertex:uv,uv_vertex:dv,worldpos_vertex:fv,background_vert:pv,background_frag:mv,backgroundCube_vert:gv,backgroundCube_frag:_v,cube_vert:yv,cube_frag:vv,depth_vert:xv,depth_frag:bv,distanceRGBA_vert:Mv,distanceRGBA_frag:Ev,equirect_vert:Sv,equirect_frag:Tv,linedashed_vert:wv,linedashed_frag:Av,meshbasic_vert:Rv,meshbasic_frag:Cv,meshlambert_vert:Iv,meshlambert_frag:Pv,meshmatcap_vert:Lv,meshmatcap_frag:Dv,meshnormal_vert:Nv,meshnormal_frag:Uv,meshphong_vert:Ov,meshphong_frag:Fv,meshphysical_vert:Bv,meshphysical_frag:kv,meshtoon_vert:Hv,meshtoon_frag:zv,points_vert:Gv,points_frag:Vv,shadow_vert:Wv,shadow_frag:Xv,sprite_vert:Yv,sprite_frag:qv},we={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Vi={basic:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:fn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:fn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:fn([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:fn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:fn([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:fn([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:fn([we.common,we.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:fn([we.lights,we.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vi.physical={uniforms:fn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Eh={r:0,b:0,g:0},yr=new ii,$v=new gt;function Zv(n,e,t,i,s,r,o){let a=new qe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1,T=p(x);T===null?m(a,c):T&&T.isColor&&(m(T,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,v){let T=p(v);T&&(T.isCubeTexture||T.mapping===Oa)?(h===void 0&&(h=new We(new _t(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:_r(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yr.copy(v.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(yr)),h.material.toneMapped=mt.getTransfer(T.colorSpace)!==Tt,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new We(new Hi(2,2),new Cn({name:"BackgroundMaterial",uniforms:_r(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=mt.getTransfer(T.colorSpace)!==Tt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Eh,pd(n)),i.buffers.color.setClear(Eh.r,Eh.g,Eh.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:g,dispose:y}}function Kv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,I,O,L,H){let k=!1,z=u(L,O,I);r!==z&&(r=z,l(r.object)),k=f(b,L,O,H),k&&p(b,L,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(b,I,O,L),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,I,O){let L=O.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let k=H[I.id];k===void 0&&(k={},H[I.id]=k);let z=k[L];return z===void 0&&(z=d(c()),k[L]=z),z}function d(b){let I=[],O=[],L=[];for(let H=0;H<t;H++)I[H]=0,O[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,I,O,L){let H=r.attributes,k=I.attributes,z=0,$=O.getAttributes();for(let F in $)if($[F].location>=0){let re=H[F],de=k[F];if(de===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(b,I,O,L){let H={},k=I.attributes,z=0,$=O.getAttributes();for(let F in $)if($[F].location>=0){let re=k[F];re===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),H[F]=de,z++}r.attributes=H,r.attributesNum=z,r.index=L}function _(){let b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function g(b){m(b,0)}function m(b,I){let O=r.newAttributes,L=r.enabledAttributes,H=r.attributeDivisors;O[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),H[b]!==I&&(n.vertexAttribDivisor(b,I),H[b]=I)}function y(){let b=r.newAttributes,I=r.enabledAttributes;for(let O=0,L=I.length;O<L;O++)I[O]!==b[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function x(b,I,O,L,H,k,z){z===!0?n.vertexAttribIPointer(b,I,O,H,k):n.vertexAttribPointer(b,I,O,L,H,k)}function v(b,I,O,L){_();let H=L.attributes,k=O.getAttributes(),z=I.defaultAttributeValues;for(let $ in k){let F=k[$];if(F.location>=0){let Z=H[$];if(Z===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let re=Z.normalized,de=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;let Y=Pe.buffer,be=Pe.type,ge=Pe.bytesPerElement,q=be===n.INT||be===n.UNSIGNED_INT||Z.gpuType===zc;if(Z.isInterleavedBufferAttribute){let J=Z.data,ae=J.stride,Ee=Z.offset;if(J.isInstancedInterleavedBuffer){for(let le=0;le<F.locationSize;le++)m(F.location+le,J.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let le=0;le<F.locationSize;le++)g(F.location+le);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let le=0;le<F.locationSize;le++)x(F.location+le,de/F.locationSize,be,re,ae*ge,(Ee+de/F.locationSize*le)*ge,q)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)m(F.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<F.locationSize;J++)g(F.location+J);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let J=0;J<F.locationSize;J++)x(F.location+J,de/F.locationSize,be,re,de*ge,de/F.locationSize*J*ge,q)}}else if(z!==void 0){let re=z[$];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(F.location,re);break;case 3:n.vertexAttrib3fv(F.location,re);break;case 4:n.vertexAttrib4fv(F.location,re);break;default:n.vertexAttrib1fv(F.location,re)}}}}y()}function T(){D();for(let b in i){let I=i[b];for(let O in I){let L=I[O];for(let H in L)h(L[H].object),delete L[H];delete I[O]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let O in I){let L=I[O];for(let H in L)h(L[H].object),delete L[H];delete I[O]}delete i[b.id]}function C(b){for(let I in i){let O=i[I];if(O[b.id]===void 0)continue;let L=O[b.id];for(let H in L)h(L[H].object),delete L[H];delete O[b.id]}}function D(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Jv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==oi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ei&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Si&&!D)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function Qv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Kt,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,x=y*4,v=m.clippingState||null;c.value=v,v=h(p,d,x,f);for(let T=0;T!==x;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function ex(n){let e=new WeakMap;function t(o,a){return a===Bc?o.mapping=mr:a===kc&&(o.mapping=gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bc||a===kc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Eo=4,d0=[.125,.215,.35,.446,.526,.582],br=20,vd=new Da,f0=new qe,xd=null,bd=0,Md=0,Ed=!1,xr=(1+Math.sqrt(5))/2,Mo=1/xr,p0=[new R(-xr,Mo,0),new R(xr,Mo,0),new R(-Mo,0,xr),new R(Mo,0,xr),new R(0,xr,-Mo),new R(0,xr,Mo),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],tx=new R,To=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=tx}=r;xd=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,bd,Md),this._renderer.xr.enabled=Ed,e.scissorTest=!1,Sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:vo,format:oi,colorSpace:rr,depthBuffer:!1},s=m0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=m0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nx(r)),this._blurMaterial=ix(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,vd)}_sceneToCubeUV(e,t,i,s,r){let c=new an(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(f0),u.toneMapping=ds,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Rt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new We(new _t,_),m=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,m=!0):(_.color.copy(f0),m=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let T=this._cubeSize;Sh(s,v*T,x>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===mr||e.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=g0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Sh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=p0[(s-r-1)%p0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*br-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):br;g>br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${br}`);let m=[],y=0;for(let C=0;C<br;++C){let D=C/_,E=Math.exp(-D*D/2);m.push(E),C===0?y+=E:C<g&&(y+=2*E)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-i;let v=this._sizeLods[s],T=3*v*(s>x-Eo?s-x+Eo:0),S=4*(this._cubeSize-v);Sh(t,T,S,3*v,2*v),c.setRenderTarget(t),c.render(u,vd)}};function nx(n){let e=[],t=[],i=[],s=n,r=n-Eo+1+d0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Eo?c=d0[o-n+Eo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*f),x=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let S=0;S<f;S++){let C=S%3*2/3-1,D=S>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(E,_*p*S),x.set(d,g*p*S);let b=[S,S,S,S,S,S];v.set(b,m*p*S)}let T=new Je;T.setAttribute("position",new Gt(y,_)),T.setAttribute("uv",new Gt(x,g)),T.setAttribute("faceIndex",new Gt(v,m)),e.push(T),s>Eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function m0(n,e,t){let i=new Ui(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ix(n,e,t){let i=new Float32Array(br),s=new R(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function g0(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function _0(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function sx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bc||c===kc,h=c===mr||c===gr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new To(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new To(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function rx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&so("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ox(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){let T=y[x+0],S=y[x+1],C=y[x+2];d.push(T,S,S,C,C,T)}}else if(p!==void 0){let y=p.array;_=p.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let T=x+0,S=x+1,C=x+2;d.push(T,S,S,C,C,T)}}else return;let g=new(fd(d)?da:ua)(d,1);g.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ax(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),t.update(f,i,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function u(d,f,p,_){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*_[y];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function cx(n,e,t){let i=new WeakMap,s=new St;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*u),C=new ha(S,v,T,u);C.type=Si,C.needsUpdate=!0;let D=x*4;for(let b=0;b<u;b++){let I=g[b],O=m[b],L=y[b],H=v*T*4*b;for(let k=0;k<I.count;k++){let z=k*D;f===!0&&(s.fromBufferAttribute(I,k),S[H+z+0]=s.x,S[H+z+1]=s.y,S[H+z+2]=s.z,S[H+z+3]=0),p===!0&&(s.fromBufferAttribute(O,k),S[H+z+4]=s.x,S[H+z+5]=s.y,S[H+z+6]=s.z,S[H+z+7]=0),_===!0&&(s.fromBufferAttribute(L,k),S[H+z+8]=s.x,S[H+z+9]=s.y,S[H+z+10]=s.z,S[H+z+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new he(v,T)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function hx(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var O0=new vn,y0=new ya(1,1),F0=new ha,B0=new sc,k0=new pa,v0=[],x0=[],b0=new Float32Array(16),M0=new Float32Array(9),E0=new Float32Array(4);function wo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ah(n,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;E0.set(i),n.uniformMatrix2fv(this.addr,!1,E0),en(t,i)}}function gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;M0.set(i),n.uniformMatrix3fv(this.addr,!1,M0),en(t,i)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;b0.set(i),n.uniformMatrix4fv(this.addr,!1,b0),en(t,i)}}function yx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Mx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function wx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(y0.compareFunction=hd,r=y0):r=O0,t.setTexture2D(e||r,s)}function Ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||B0,s)}function Rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||k0,s)}function Cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||F0,s)}function Ix(n){switch(n){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return bx;case 5125:return Mx;case 36294:return Ex;case 36295:return Sx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(n,e){n.uniform1fv(this.addr,e)}function Lx(n,e){let t=wo(e,this.size,2);n.uniform2fv(this.addr,t)}function Dx(n,e){let t=wo(e,this.size,3);n.uniform3fv(this.addr,t)}function Nx(n,e){let t=wo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ux(n,e){let t=wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ox(n,e){let t=wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fx(n,e){let t=wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bx(n,e){n.uniform1iv(this.addr,e)}function kx(n,e){n.uniform2iv(this.addr,e)}function Hx(n,e){n.uniform3iv(this.addr,e)}function zx(n,e){n.uniform4iv(this.addr,e)}function Gx(n,e){n.uniform1uiv(this.addr,e)}function Vx(n,e){n.uniform2uiv(this.addr,e)}function Wx(n,e){n.uniform3uiv(this.addr,e)}function Xx(n,e){n.uniform4uiv(this.addr,e)}function Yx(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||O0,r[o])}function qx(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||B0,r[o])}function $x(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||k0,r[o])}function Zx(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||F0,r[o])}function Kx(n){switch(n){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Ox;case 35676:return Fx;case 5124:case 35670:return Bx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return zx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}var Td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},Ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function S0(n,e){n.seq.push(e),n.map[e.id]=e}function Jx(n,e,t){let i=n.name,s=i.length;for(Sd.lastIndex=0;;){let r=Sd.exec(i),o=Sd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){S0(t,l===void 0?new Td(a,n,e):new wd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ad(a),S0(t,u)),t=u}}}var So=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function T0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jx=37297,Qx=0;function eb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var w0=new it;function tb(n){mt._getMatrix(w0,mt.workingColorSpace,n);let e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case aa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function A0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eb(n.getShaderSource(e),a)}else return r}function nb(n,e){let t=tb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ib(n,e){let t;switch(e){case kp:t="Linear";break;case Hp:t="Reinhard";break;case zp:t="Cineon";break;case Fc:t="ACESFilmic";break;case Vp:t="AgX";break;case Wp:t="Neutral";break;case Gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Th=new R;function sb(){mt.getLuminanceCoefficients(Th);let n=Th.x.toFixed(4),e=Th.y.toFixed(4),t=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function ob(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ab(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ga(n){return n!==""}function R0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function C0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(n){return n.replace(lb,hb)}var cb=new Map;function hb(n,e){let t=st[e];if(t===void 0){let i=cb.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rd(t)}var ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(n){return n.replace(ub,db)}function db(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function P0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function fb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function pb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mb(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gr&&(e="ENVMAP_MODE_REFRACTION"),e}function gb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case Fp:e="ENVMAP_BLENDING_MIX";break;case Bp:e="ENVMAP_BLENDING_ADD";break}return e}function _b(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=fb(t),l=pb(t),h=mb(t),u=gb(t),d=_b(t),f=rb(t),p=ob(r),_=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),m.length>0&&(m+=`
`)):(g=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),m=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?st.tonemapping_pars_fragment:"",t.toneMapping!==ds?ib("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,nb("linearToOutputTexel",t.outputColorSpace),sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Rd(o),o=R0(o,t),o=C0(o,t),a=Rd(a),a=R0(a,t),a=C0(a,t),o=I0(o),a=I0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=y+g+o,v=y+m+a,T=T0(s,s.VERTEX_SHADER,x),S=T0(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(S)||"",k=O.trim(),z=L.trim(),$=H.trim(),F=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,S);else{let re=A0(s,T,"vertex"),de=A0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+re+`
`+de)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||$==="")&&(Z=!1);Z&&(I.diagnostics={runnable:F,programLog:k,vertexShader:{log:z,prefix:g},fragmentShader:{log:$,prefix:m}})}s.deleteShader(T),s.deleteShader(S),D=new So(s,_),E=ab(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,jx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=S,this}var vb=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Id(e),t.set(e,i)),i}},Id=class{constructor(e){this.id=vb++,this.code=e,this.usedTimes=0}};function xb(n,e,t,i,s,r,o){let a=new oo,c=new Cd,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,b,I,O,L){let H=O.fog,k=L.geometry,z=E.isMeshStandardMaterial?O.environment:null,$=(E.isMeshStandardMaterial?t:e).get(E.envMap||z),F=$&&$.mapping===Oa?$.image.height:null,Z=p[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,de=re!==void 0?re.length:0,Pe=0;k.morphAttributes.position!==void 0&&(Pe=1),k.morphAttributes.normal!==void 0&&(Pe=2),k.morphAttributes.color!==void 0&&(Pe=3);let Y,be,ge,q;if(Z){let bt=Vi[Z];Y=bt.vertexShader,be=bt.fragmentShader}else Y=E.vertexShader,be=E.fragmentShader,c.update(E),ge=c.getVertexShaderID(E),q=c.getFragmentShaderID(E);let J=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ee=L.isInstancedMesh===!0,le=L.isBatchedMesh===!0,Oe=!!E.map,Le=!!E.matcap,N=!!$,oe=!!E.aoMap,se=!!E.lightMap,ie=!!E.bumpMap,j=!!E.normalMap,ne=!!E.displacementMap,ce=!!E.emissiveMap,pe=!!E.metalnessMap,He=!!E.roughnessMap,Be=E.anisotropy>0,P=E.clearcoat>0,M=E.dispersion>0,W=E.iridescence>0,K=E.sheen>0,U=E.transmission>0,G=Be&&!!E.anisotropyMap,Me=P&&!!E.clearcoatMap,te=P&&!!E.clearcoatNormalMap,Re=P&&!!E.clearcoatRoughnessMap,Ae=W&&!!E.iridescenceMap,me=W&&!!E.iridescenceThicknessMap,Te=K&&!!E.sheenColorMap,Ye=K&&!!E.sheenRoughnessMap,ze=!!E.specularMap,Se=!!E.specularColorMap,et=!!E.specularIntensityMap,B=U&&!!E.transmissionMap,_e=U&&!!E.thicknessMap,xe=!!E.gradientMap,Ne=!!E.alphaMap,ye=E.alphaTest>0,fe=!!E.alphaHash,ke=!!E.extensions,tt=ds;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(tt=n.toneMapping);let Lt={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:Y,fragmentShader:be,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:le,batchingColor:le&&L._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&L.instanceColor!==null,instancingMorph:Ee&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:rr,alphaToCoverage:!!E.alphaToCoverage,map:Oe,matcap:Le,envMap:N,envMapMode:N&&$.mapping,envMapCubeUVHeight:F,aoMap:oe,lightMap:se,bumpMap:ie,normalMap:j,displacementMap:d&&ne,emissiveMap:ce,normalMapObjectSpace:j&&E.normalMapType===$p,normalMapTangentSpace:j&&E.normalMapType===Mh,metalnessMap:pe,roughnessMap:He,anisotropy:Be,anisotropyMap:G,clearcoat:P,clearcoatMap:Me,clearcoatNormalMap:te,clearcoatRoughnessMap:Re,dispersion:M,iridescence:W,iridescenceMap:Ae,iridescenceThicknessMap:me,sheen:K,sheenColorMap:Te,sheenRoughnessMap:Ye,specularMap:ze,specularColorMap:Se,specularIntensityMap:et,transmission:U,transmissionMap:B,thicknessMap:_e,gradientMap:xe,opaque:E.transparent===!1&&E.blending===ls&&E.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ye,alphaHash:fe,combine:E.combine,mapUv:Oe&&_(E.map.channel),aoMapUv:oe&&_(E.aoMap.channel),lightMapUv:se&&_(E.lightMap.channel),bumpMapUv:ie&&_(E.bumpMap.channel),normalMapUv:j&&_(E.normalMap.channel),displacementMapUv:ne&&_(E.displacementMap.channel),emissiveMapUv:ce&&_(E.emissiveMap.channel),metalnessMapUv:pe&&_(E.metalnessMap.channel),roughnessMapUv:He&&_(E.roughnessMap.channel),anisotropyMapUv:G&&_(E.anisotropyMap.channel),clearcoatMapUv:Me&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:me&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&_(E.sheenRoughnessMap.channel),specularMapUv:ze&&_(E.specularMap.channel),specularColorMapUv:Se&&_(E.specularColorMap.channel),specularIntensityMapUv:et&&_(E.specularIntensityMap.channel),transmissionMapUv:B&&_(E.transmissionMap.channel),thicknessMapUv:_e&&_(E.thicknessMap.channel),alphaMapUv:Ne&&_(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(j||Be),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Oe||Ne),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:Oe&&E.map.isVideoTexture===!0&&mt.getTransfer(E.map.colorSpace)===Tt,decodeVideoTextureEmissive:ce&&E.emissiveMap.isVideoTexture===!0&&mt.getTransfer(E.emissiveMap.colorSpace)===Tt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ct,flipSided:E.side===jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ke&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&E.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)b.push(I),b.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(y(b,E),x(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function x(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let b=p[E.type],I;if(b){let O=Vi[b];I=r0.clone(O.uniforms)}else I=E.uniforms;return I}function T(E,b){let I;for(let O=0,L=h.length;O<L;O++){let H=h[O];if(H.cacheKey===b){I=H,++I.usedTimes;break}}return I===void 0&&(I=new yb(n,b,E,r),h.push(I)),I}function S(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:D}}function bb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Mb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function L0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function D0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,p,_,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||Mb),i.length>1&&i.sort(d||L0),s.length>1&&s.sort(d||L0)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Eb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new D0,n.set(i,[o])):s>=r.length?(o=new D0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new qe};break;case"SpotLight":t={position:new R,direction:new R,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function Tb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wb=0;function Ab(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rb(n){let e=new Sb,t=Tb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new R);let s=new R,r=new gt,o=new gt;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,y=0,x=0,v=0,T=0,S=0,C=0;l.sort(Ab);for(let E=0,b=l.length;E<b;E++){let I=l[E],O=I.color,L=I.intensity,H=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*L,u+=O.g*L,d+=O.b*L;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],L);C++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,F=t.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=I.shadow.matrix,y++}i.directional[f]=z,f++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(O).multiplyScalar(L),z.distance=H,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[_]=z;let $=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,$.updateMatrices(I),I.castShadow&&S++),i.spotLightMatrix[_]=$.matrix,I.castShadow){let F=t.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=k,v++}_++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(O).multiplyScalar(L),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=z,g++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let $=I.shadow,F=t.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=I.shadow.matrix,x++}i.point[p]=z,p++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(L),z.groundColor.copy(I.groundColor).multiplyScalar(L),i.hemi[m]=z,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==y||D.numPointShadows!==x||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,D.directionalLength=f,D.pointLength=p,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=y,D.numPointShadows=x,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=C,i.version=wb++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let x=l[m];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function N0(n){let e=new Rb(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new N0(n),e.set(s,[a])):r>=o.length?(a=new N0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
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
}`;function Lb(n,e,t){let i=new ho,s=new he,r=new he,o=new St,a=new mc({depthPacking:qp}),c=new gc,l={},h=t.maxTextureSize,u={[as]:jt,[jt]:as,[ct]:ct},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Ib,fragmentShader:Pb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Je;p.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new We(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let m=this.type;this.render=function(S,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==Gi&&this.type===Gi,H=m===Gi&&this.type!==Gi;for(let k=0,z=S.length;k<z;k++){let $=S[k],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Z=F.getFrameExtents();if(s.multiply(Z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,F.mapSize.y=r.y)),F.map===null||L===!0||H===!0){let de=this.type!==Gi?{minFilter:Rn,magFilter:Rn}:{};F.map!==null&&F.map.dispose(),F.map=new Ui(s.x,s.y,de),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let re=F.getViewportCount();for(let de=0;de<re;de++){let Pe=F.getViewport(de);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),O.viewport(o),F.updateMatrices($,de),i=F.getFrustum(),v(C,D,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===Gi&&y(F,D),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,b,I)};function y(S,C){let D=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ui(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(C,null,D,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(C,null,D,f,_,null)}function x(S,C,D,E){let b=null,I=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)b=I;else if(b=D.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=b.uuid,L=C.uuid,H=l[O];H===void 0&&(H={},l[O]=H);let k=H[L];k===void 0&&(k=b.clone(),H[L]=k,C.addEventListener("dispose",T)),b=k}if(b.visible=C.visible,b.wireframe=C.wireframe,E===Gi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=n.properties.get(b);O.light=D}return b}function v(S,C,D,E,b){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Gi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let L=e.update(S),H=S.material;if(Array.isArray(H)){let k=L.groups;for(let z=0,$=k.length;z<$;z++){let F=k[z],Z=H[F.materialIndex];if(Z&&Z.visible){let re=x(S,Z,E,b);S.onBeforeShadow(n,S,C,D,L,re,F),n.renderBufferDirect(D,null,L,re,S,F),S.onAfterShadow(n,S,C,D,L,re,F)}}}else if(H.visible){let k=x(S,H,E,b);S.onBeforeShadow(n,S,C,D,L,k,null),n.renderBufferDirect(D,null,L,k,S,null),S.onAfterShadow(n,S,C,D,L,k,null)}}let O=S.children;for(let L=0,H=O.length;L<H;L++)v(O[L],C,D,E,b)}function T(S){S.target.removeEventListener("dispose",T);for(let D in l){let E=l[D],b=S.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var Db={[Cc]:Ic,[Pc]:Nc,[Lc]:Uc,[ir]:Dc,[Ic]:Cc,[Nc]:Pc,[Uc]:Lc,[Dc]:ir};function Nb(n,e){function t(){let B=!1,_e=new St,xe=null,Ne=new St(0,0,0,0);return{setMask:function(ye){xe!==ye&&!B&&(n.colorMask(ye,ye,ye,ye),xe=ye)},setLocked:function(ye){B=ye},setClear:function(ye,fe,ke,tt,Lt){Lt===!0&&(ye*=tt,fe*=tt,ke*=tt),_e.set(ye,fe,ke,tt),Ne.equals(_e)===!1&&(n.clearColor(ye,fe,ke,tt),Ne.copy(_e))},reset:function(){B=!1,xe=null,Ne.set(-1,0,0,0)}}}function i(){let B=!1,_e=!1,xe=null,Ne=null,ye=null;return{setReversed:function(fe){if(_e!==fe){let ke=e.get("EXT_clip_control");fe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=fe;let tt=ye;ye=null,this.setClear(tt)}},getReversed:function(){return _e},setTest:function(fe){fe?J(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(fe){xe!==fe&&!B&&(n.depthMask(fe),xe=fe)},setFunc:function(fe){if(_e&&(fe=Db[fe]),Ne!==fe){switch(fe){case Cc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Nc:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=fe}},setLocked:function(fe){B=fe},setClear:function(fe){ye!==fe&&(_e&&(fe=1-fe),n.clearDepth(fe),ye=fe)},reset:function(){B=!1,xe=null,Ne=null,ye=null,_e=!1}}}function s(){let B=!1,_e=null,xe=null,Ne=null,ye=null,fe=null,ke=null,tt=null,Lt=null;return{setTest:function(bt){B||(bt?J(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(bt){_e!==bt&&!B&&(n.stencilMask(bt),_e=bt)},setFunc:function(bt,Qi,Li){(xe!==bt||Ne!==Qi||ye!==Li)&&(n.stencilFunc(bt,Qi,Li),xe=bt,Ne=Qi,ye=Li)},setOp:function(bt,Qi,Li){(fe!==bt||ke!==Qi||tt!==Li)&&(n.stencilOp(bt,Qi,Li),fe=bt,ke=Qi,tt=Li)},setLocked:function(bt){B=bt},setClear:function(bt){Lt!==bt&&(n.clearStencil(bt),Lt=bt)},reset:function(){B=!1,_e=null,xe=null,Ne=null,ye=null,fe=null,ke=null,tt=null,Lt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,x=null,v=null,T=null,S=null,C=new qe(0,0,0),D=0,E=!1,b=null,I=null,O=null,L=null,H=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=$>=2);let Z=null,re={},de=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Y=new St().fromArray(de),be=new St().fromArray(Pe);function ge(B,_e,xe,Ne){let ye=new Uint8Array(4),fe=n.createTexture();n.bindTexture(B,fe),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<xe;ke++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(_e+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return fe}let q={};q[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ir),ie(!1),j(ju),J(n.CULL_FACE),oe(us);function J(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ae(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Ee(B,_e){return u[B]!==_e?(n.bindFramebuffer(B,_e),u[B]=_e,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function le(B,_e){let xe=f,Ne=!1;if(B){xe=d.get(_e),xe===void 0&&(xe=[],d.set(_e,xe));let ye=B.textures;if(xe.length!==ye.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,ke=ye.length;fe<ke;fe++)xe[fe]=n.COLOR_ATTACHMENT0+fe;xe.length=ye.length,Ne=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(xe)}function Oe(B){return p!==B?(n.useProgram(B),p=B,!0):!1}let Le={[Cs]:n.FUNC_ADD,[xp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};Le[Mp]=n.MIN,Le[Ep]=n.MAX;let N={[Sp]:n.ZERO,[Tp]:n.ONE,[wp]:n.SRC_COLOR,[Jl]:n.SRC_ALPHA,[Lp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Rp]:n.DST_ALPHA,[Ap]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[Pp]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Dp]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[Op]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(B,_e,xe,Ne,ye,fe,ke,tt,Lt,bt){if(B===us){_===!0&&(ae(n.BLEND),_=!1);return}if(_===!1&&(J(n.BLEND),_=!0),B!==vp){if(B!==g||bt!==E){if((m!==Cs||v!==Cs)&&(n.blendEquation(n.FUNC_ADD),m=Cs,v=Cs),bt)switch(B){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFunc(n.ONE,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ed:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,x=null,T=null,S=null,C.set(0,0,0),D=0,g=B,E=bt}return}ye=ye||_e,fe=fe||xe,ke=ke||Ne,(_e!==m||ye!==v)&&(n.blendEquationSeparate(Le[_e],Le[ye]),m=_e,v=ye),(xe!==y||Ne!==x||fe!==T||ke!==S)&&(n.blendFuncSeparate(N[xe],N[Ne],N[fe],N[ke]),y=xe,x=Ne,T=fe,S=ke),(tt.equals(C)===!1||Lt!==D)&&(n.blendColor(tt.r,tt.g,tt.b,Lt),C.copy(tt),D=Lt),g=B,E=!1}function se(B,_e){B.side===ct?ae(n.CULL_FACE):J(n.CULL_FACE);let xe=B.side===jt;_e&&(xe=!xe),ie(xe),B.blending===ls&&B.transparent===!1?oe(us):oe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ne=B.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function j(B){B!==_p?(J(n.CULL_FACE),B!==I&&(B===ju?n.cullFace(n.BACK):B===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),I=B}function ne(B){B!==O&&(z&&n.lineWidth(B),O=B)}function ce(B,_e,xe){B?(J(n.POLYGON_OFFSET_FILL),(L!==_e||H!==xe)&&(n.polygonOffset(_e,xe),L=_e,H=xe)):ae(n.POLYGON_OFFSET_FILL)}function pe(B){B?J(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function He(B){B===void 0&&(B=n.TEXTURE0+k-1),Z!==B&&(n.activeTexture(B),Z=B)}function Be(B,_e,xe){xe===void 0&&(Z===null?xe=n.TEXTURE0+k-1:xe=Z);let Ne=re[xe];Ne===void 0&&(Ne={type:void 0,texture:void 0},re[xe]=Ne),(Ne.type!==B||Ne.texture!==_e)&&(Z!==xe&&(n.activeTexture(xe),Z=xe),n.bindTexture(B,_e||q[B]),Ne.type=B,Ne.texture=_e)}function P(){let B=re[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function U(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(B){Y.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function Ye(B){be.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),be.copy(B))}function ze(B,_e){let xe=l.get(_e);xe===void 0&&(xe=new WeakMap,l.set(_e,xe));let Ne=xe.get(B);Ne===void 0&&(Ne=n.getUniformBlockIndex(_e,B.name),xe.set(B,Ne))}function Se(B,_e){let Ne=l.get(_e).get(B);c.get(_e)!==Ne&&(n.uniformBlockBinding(_e,Ne,B.__bindingPointIndex),c.set(_e,Ne))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,re={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,x=null,v=null,T=null,S=null,C=new qe(0,0,0),D=0,E=!1,b=null,I=null,O=null,L=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ae,bindFramebuffer:Ee,drawBuffers:le,useProgram:Oe,setBlending:oe,setMaterial:se,setFlipSided:ie,setCullFace:j,setLineWidth:ne,setPolygonOffset:ce,setScissorTest:pe,activeTexture:He,bindTexture:Be,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:W,texImage2D:Ae,texImage3D:me,updateUBOMapping:ze,uniformBlockBinding:Se,texStorage2D:te,texStorage3D:Re,texSubImage2D:K,texSubImage3D:U,compressedTexSubImage2D:G,compressedTexSubImage3D:Me,scissor:Te,viewport:Ye,reset:et}}function Ub(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,M){return f?new OffscreenCanvas(P,M):ca("canvas")}function _(P,M,W){let K=1,U=Be(P);if((U.width>W||U.height>W)&&(K=W/Math.max(U.width,U.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let G=Math.floor(K*U.width),Me=Math.floor(K*U.height);u===void 0&&(u=p(G,Me));let te=M?p(G,Me):u;return te.width=G,te.height=Me,te.getContext("2d").drawImage(P,0,0,G,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+G+"x"+Me+")."),te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,M,W,K,U=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let G=M;if(M===n.RED&&(W===n.FLOAT&&(G=n.R32F),W===n.HALF_FLOAT&&(G=n.R16F),W===n.UNSIGNED_BYTE&&(G=n.R8)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(G=n.R8UI),W===n.UNSIGNED_SHORT&&(G=n.R16UI),W===n.UNSIGNED_INT&&(G=n.R32UI),W===n.BYTE&&(G=n.R8I),W===n.SHORT&&(G=n.R16I),W===n.INT&&(G=n.R32I)),M===n.RG&&(W===n.FLOAT&&(G=n.RG32F),W===n.HALF_FLOAT&&(G=n.RG16F),W===n.UNSIGNED_BYTE&&(G=n.RG8)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(G=n.RG8UI),W===n.UNSIGNED_SHORT&&(G=n.RG16UI),W===n.UNSIGNED_INT&&(G=n.RG32UI),W===n.BYTE&&(G=n.RG8I),W===n.SHORT&&(G=n.RG16I),W===n.INT&&(G=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(G=n.RGB8UI),W===n.UNSIGNED_SHORT&&(G=n.RGB16UI),W===n.UNSIGNED_INT&&(G=n.RGB32UI),W===n.BYTE&&(G=n.RGB8I),W===n.SHORT&&(G=n.RGB16I),W===n.INT&&(G=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),W===n.UNSIGNED_INT&&(G=n.RGBA32UI),W===n.BYTE&&(G=n.RGBA8I),W===n.SHORT&&(G=n.RGBA16I),W===n.INT&&(G=n.RGBA32I)),M===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),M===n.RGBA){let Me=U?aa:mt.getTransfer(K);W===n.FLOAT&&(G=n.RGBA32F),W===n.HALF_FLOAT&&(G=n.RGBA16F),W===n.UNSIGNED_BYTE&&(G=Me===Tt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function v(P,M){let W;return P?M===null||M===Fs||M===xo?W=n.DEPTH24_STENCIL8:M===Si?W=n.DEPTH32F_STENCIL8:M===yo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fs||M===xo?W=n.DEPTH_COMPONENT24:M===Si?W=n.DEPTH_COMPONENT32F:M===yo&&(W=n.DEPTH_COMPONENT16),W}function T(P,M){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==xi?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function S(P){let M=P.target;M.removeEventListener("dispose",S),D(M),M.isVideoTexture&&h.delete(M)}function C(P){let M=P.target;M.removeEventListener("dispose",C),b(M)}function D(P){let M=i.get(P);if(M.__webglInit===void 0)return;let W=P.source,K=d.get(W);if(K){let U=K[M.__cacheKey];U.usedTimes--,U.usedTimes===0&&E(P),Object.keys(K).length===0&&d.delete(W)}i.remove(P)}function E(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let W=P.source,K=d.get(W);delete K[M.__cacheKey],o.memory.textures--}function b(P){let M=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let U=0;U<M.__webglFramebuffer[K].length;U++)n.deleteFramebuffer(M.__webglFramebuffer[K][U]);else n.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)n.deleteFramebuffer(M.__webglFramebuffer[K]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=P.textures;for(let K=0,U=W.length;K<U;K++){let G=i.get(W[K]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(W[K])}i.remove(P)}let I=0;function O(){I=0}function L(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function H(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function k(P,M){let W=i.get(P);if(P.isVideoTexture&&pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,P,M);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function z(P,M){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){q(W,P,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function $(P,M){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){q(W,P,M);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function F(P,M){let W=i.get(P);if(P.version>0&&W.__version!==P.version){J(W,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let Z={[sr]:n.REPEAT,[Xt]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},re={[Rn]:n.NEAREST,[Xp]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[Os]:n.LINEAR_MIPMAP_LINEAR},de={[Zp]:n.NEVER,[t0]:n.ALWAYS,[Kp]:n.LESS,[hd]:n.LEQUAL,[Jp]:n.EQUAL,[e0]:n.GEQUAL,[jp]:n.GREATER,[Qp]:n.NOTEQUAL};function Pe(P,M){if(M.type===Si&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===xi||M.magFilter===Hc||M.magFilter===Fa||M.magFilter===Os||M.minFilter===xi||M.minFilter===Hc||M.minFilter===Fa||M.minFilter===Os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Z[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Z[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Z[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,re[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Rn||M.minFilter!==Fa&&M.minFilter!==Os||M.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Y(P,M){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",S));let K=M.source,U=d.get(K);U===void 0&&(U={},d.set(K,U));let G=H(M);if(G!==P.__cacheKey){U[G]===void 0&&(U[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),U[G].usedTimes++;let Me=U[P.__cacheKey];Me!==void 0&&(U[P.__cacheKey].usedTimes--,Me.usedTimes===0&&E(M)),P.__cacheKey=G,P.__webglTexture=U[G].texture}return W}function be(P,M,W){return Math.floor(Math.floor(P/W)/M)}function ge(P,M,W,K){let G=P.updateRanges;if(G.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,W,K,M.data);else{G.sort((me,Te)=>me.start-Te.start);let Me=0;for(let me=1;me<G.length;me++){let Te=G[Me],Ye=G[me],ze=Te.start+Te.count,Se=be(Ye.start,M.width,4),et=be(Te.start,M.width,4);Ye.start<=ze+1&&Se===et&&be(Ye.start+Ye.count-1,M.width,4)===Se?Te.count=Math.max(Te.count,Ye.start+Ye.count-Te.start):(++Me,G[Me]=Ye)}G.length=Me+1;let te=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let me=0,Te=G.length;me<Te;me++){let Ye=G[me],ze=Math.floor(Ye.start/4),Se=Math.ceil(Ye.count/4),et=ze%M.width,B=Math.floor(ze/M.width),_e=Se,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,et,B,_e,xe,W,K,M.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,te),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function q(P,M,W){let K=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=n.TEXTURE_3D);let U=Y(P,M),G=M.source;t.bindTexture(K,P.__webglTexture,n.TEXTURE0+W);let Me=i.get(G);if(G.version!==Me.__version||U===!0){t.activeTexture(n.TEXTURE0+W);let te=mt.getPrimaries(mt.workingColorSpace),Re=M.colorSpace===fs?null:mt.getPrimaries(M.colorSpace),Ae=M.colorSpace===fs||te===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let me=_(M.image,!1,s.maxTextureSize);me=He(M,me);let Te=r.convert(M.format,M.colorSpace),Ye=r.convert(M.type),ze=x(M.internalFormat,Te,Ye,M.colorSpace,M.isVideoTexture);Pe(K,M);let Se,et=M.mipmaps,B=M.isVideoTexture!==!0,_e=Me.__version===void 0||U===!0,xe=G.dataReady,Ne=T(M,me);if(M.isDepthTexture)ze=v(M.format===bo,M.type),_e&&(B?t.texStorage2D(n.TEXTURE_2D,1,ze,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ze,me.width,me.height,0,Te,Ye,null));else if(M.isDataTexture)if(et.length>0){B&&_e&&t.texStorage2D(n.TEXTURE_2D,Ne,ze,et[0].width,et[0].height);for(let ye=0,fe=et.length;ye<fe;ye++)Se=et[ye],B?xe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Se.width,Se.height,Te,Ye,Se.data):t.texImage2D(n.TEXTURE_2D,ye,ze,Se.width,Se.height,0,Te,Ye,Se.data);M.generateMipmaps=!1}else B?(_e&&t.texStorage2D(n.TEXTURE_2D,Ne,ze,me.width,me.height),xe&&ge(M,me,Te,Ye)):t.texImage2D(n.TEXTURE_2D,0,ze,me.width,me.height,0,Te,Ye,me.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ze,et[0].width,et[0].height,me.depth);for(let ye=0,fe=et.length;ye<fe;ye++)if(Se=et[ye],M.format!==oi)if(Te!==null)if(B){if(xe)if(M.layerUpdates.size>0){let ke=yd(Se.width,Se.height,M.format,M.type);for(let tt of M.layerUpdates){let Lt=Se.data.subarray(tt*ke/Se.data.BYTES_PER_ELEMENT,(tt+1)*ke/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,tt,Se.width,Se.height,1,Te,Lt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,Se.width,Se.height,me.depth,Te,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,ze,Se.width,Se.height,me.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,Se.width,Se.height,me.depth,Te,Ye,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,ze,Se.width,Se.height,me.depth,0,Te,Ye,Se.data)}else{B&&_e&&t.texStorage2D(n.TEXTURE_2D,Ne,ze,et[0].width,et[0].height);for(let ye=0,fe=et.length;ye<fe;ye++)Se=et[ye],M.format!==oi?Te!==null?B?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,Se.width,Se.height,Te,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,ze,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Se.width,Se.height,Te,Ye,Se.data):t.texImage2D(n.TEXTURE_2D,ye,ze,Se.width,Se.height,0,Te,Ye,Se.data)}else if(M.isDataArrayTexture)if(B){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ze,me.width,me.height,me.depth),xe)if(M.layerUpdates.size>0){let ye=yd(me.width,me.height,M.format,M.type);for(let fe of M.layerUpdates){let ke=me.data.subarray(fe*ye/me.data.BYTES_PER_ELEMENT,(fe+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,me.width,me.height,1,Te,Ye,ke)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Te,Ye,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,me.width,me.height,me.depth,0,Te,Ye,me.data);else if(M.isData3DTexture)B?(_e&&t.texStorage3D(n.TEXTURE_3D,Ne,ze,me.width,me.height,me.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Te,Ye,me.data)):t.texImage3D(n.TEXTURE_3D,0,ze,me.width,me.height,me.depth,0,Te,Ye,me.data);else if(M.isFramebufferTexture){if(_e)if(B)t.texStorage2D(n.TEXTURE_2D,Ne,ze,me.width,me.height);else{let ye=me.width,fe=me.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(n.TEXTURE_2D,ke,ze,ye,fe,0,Te,Ye,null),ye>>=1,fe>>=1}}else if(et.length>0){if(B&&_e){let ye=Be(et[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ze,ye.width,ye.height)}for(let ye=0,fe=et.length;ye<fe;ye++)Se=et[ye],B?xe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Te,Ye,Se):t.texImage2D(n.TEXTURE_2D,ye,ze,Te,Ye,Se);M.generateMipmaps=!1}else if(B){if(_e){let ye=Be(me);t.texStorage2D(n.TEXTURE_2D,Ne,ze,ye.width,ye.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Ye,me)}else t.texImage2D(n.TEXTURE_2D,0,ze,Te,Ye,me);g(M)&&m(K),Me.__version=G.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function J(P,M,W){if(M.image.length!==6)return;let K=Y(P,M),U=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let G=i.get(U);if(U.version!==G.__version||K===!0){t.activeTexture(n.TEXTURE0+W);let Me=mt.getPrimaries(mt.workingColorSpace),te=M.colorSpace===fs?null:mt.getPrimaries(M.colorSpace),Re=M.colorSpace===fs||Me===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,me=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!Ae&&!me?Te[fe]=_(M.image[fe],!0,s.maxCubemapSize):Te[fe]=me?M.image[fe].image:M.image[fe],Te[fe]=He(M,Te[fe]);let Ye=Te[0],ze=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),et=x(M.internalFormat,ze,Se,M.colorSpace),B=M.isVideoTexture!==!0,_e=G.__version===void 0||K===!0,xe=U.dataReady,Ne=T(M,Ye);Pe(n.TEXTURE_CUBE_MAP,M);let ye;if(Ae){B&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,et,Ye.width,Ye.height);for(let fe=0;fe<6;fe++){ye=Te[fe].mipmaps;for(let ke=0;ke<ye.length;ke++){let tt=ye[ke];M.format!==oi?ze!==null?B?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,tt.width,tt.height,ze,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,et,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,tt.width,tt.height,ze,Se,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,et,tt.width,tt.height,0,ze,Se,tt.data)}}}else{if(ye=M.mipmaps,B&&_e){ye.length>0&&Ne++;let fe=Be(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,et,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){B?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,ze,Se,Te[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,et,Te[fe].width,Te[fe].height,0,ze,Se,Te[fe].data);for(let ke=0;ke<ye.length;ke++){let Lt=ye[ke].image[fe].image;B?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,Lt.width,Lt.height,ze,Se,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,et,Lt.width,Lt.height,0,ze,Se,Lt.data)}}else{B?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ze,Se,Te[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,et,ze,Se,Te[fe]);for(let ke=0;ke<ye.length;ke++){let tt=ye[ke];B?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,ze,Se,tt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,et,ze,Se,tt.image[fe])}}}g(M)&&m(n.TEXTURE_CUBE_MAP),G.__version=U.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ae(P,M,W,K,U,G){let Me=r.convert(W.format,W.colorSpace),te=r.convert(W.type),Re=x(W.internalFormat,Me,te,W.colorSpace),Ae=i.get(M),me=i.get(W);if(me.__renderTarget=M,!Ae.__hasExternalTextures){let Te=Math.max(1,M.width>>G),Ye=Math.max(1,M.height>>G);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?t.texImage3D(U,G,Re,Te,Ye,M.depth,0,Me,te,null):t.texImage2D(U,G,Re,Te,Ye,0,Me,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,U,me.__webglTexture,0,ne(M)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,U,me.__webglTexture,G),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let K=M.depthTexture,U=K&&K.isDepthTexture?K.type:null,G=v(M.stencilBuffer,U),Me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=ne(M);ce(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,G,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,G,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,G,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,P)}else{let K=M.textures;for(let U=0;U<K.length;U++){let G=K[U],Me=r.convert(G.format,G.colorSpace),te=r.convert(G.type),Re=x(G.internalFormat,Me,te,G.colorSpace),Ae=ne(M);W&&ce(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Re,M.width,M.height):ce(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let U=K.__webglTexture,G=ne(M);if(M.depthTexture.format===no)ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0);else if(M.depthTexture.format===bo)ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Oe(P){let M=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let U=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",U)};K.addEventListener("dispose",U),M.__depthDisposeCallback=U}M.__boundDepthTexture=K}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?le(M.__webglFramebuffer[0],P):le(M.__webglFramebuffer,P)}else if(W){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=n.createRenderbuffer(),Ee(M.__webglDepthbuffer[K],P,!1);else{let U=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,G)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ee(M.__webglDepthbuffer,P,!1);else{let U=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,G)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(P,M,W){let K=i.get(P);M!==void 0&&ae(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Oe(P)}function N(P){let M=P.texture,W=i.get(P),K=i.get(M);P.addEventListener("dispose",C);let U=P.textures,G=P.isWebGLCubeRenderTarget===!0,Me=U.length>1;if(Me||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=M.version,o.memory.textures++),G){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let Re=0;Re<M.mipmaps.length;Re++)W.__webglFramebuffer[te][Re]=n.createFramebuffer()}else W.__webglFramebuffer[te]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)W.__webglFramebuffer[te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Me)for(let te=0,Re=U.length;te<Re;te++){let Ae=i.get(U[te]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ce(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<U.length;te++){let Re=U[te];W.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let Ae=r.convert(Re.format,Re.colorSpace),me=r.convert(Re.type),Te=x(Re.internalFormat,Ae,me,Re.colorSpace,P.isXRRenderTarget===!0),Ye=ne(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,W.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)ae(W.__webglFramebuffer[te][Re],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re);else ae(W.__webglFramebuffer[te],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let te=0,Re=U.length;te<Re;te++){let Ae=U[te],me=i.get(Ae),Te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,me.__webglTexture),Pe(Te,Ae),ae(W.__webglFramebuffer,P,Ae,n.COLOR_ATTACHMENT0+te,Te,0),g(Ae)&&m(Te)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,K.__webglTexture),Pe(te,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)ae(W.__webglFramebuffer[Re],P,M,n.COLOR_ATTACHMENT0,te,Re);else ae(W.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,te,0);g(M)&&m(te),t.unbindTexture()}P.depthBuffer&&Oe(P)}function oe(P){let M=P.textures;for(let W=0,K=M.length;W<K;W++){let U=M[W];if(g(U)){let G=y(P),Me=i.get(U).__webglTexture;t.bindTexture(G,Me),m(G),t.unbindTexture()}}}let se=[],ie=[];function j(P){if(P.samples>0){if(ce(P)===!1){let M=P.textures,W=P.width,K=P.height,U=n.COLOR_BUFFER_BIT,G=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(P),te=M.length>1;if(te)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let me=i.get(M[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,W,K,0,0,W,K,U,n.NEAREST),c===!0&&(se.length=0,ie.length=0,se.push(n.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(se.push(G),ie.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let me=i.get(M[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ne(P){return Math.min(s.maxSamples,P.samples)}function ce(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function He(P,M){let W=P.colorSpace,K=P.format,U=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==rr&&W!==fs&&(mt.getTransfer(W)===Tt?(K!==oi||U!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=Le,this.setupRenderTarget=N,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ce}function Ob(n,e){function t(i,s=fs){let r,o=mt.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===id)return n.BYTE;if(i===sd)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===Fs)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===vo)return n.HALF_FLOAT;if(i===ad)return n.ALPHA;if(i===ld)return n.RGB;if(i===oi)return n.RGBA;if(i===no)return n.DEPTH_COMPONENT;if(i===bo)return n.DEPTH_STENCIL;if(i===Wc)return n.RED;if(i===Xc)return n.RED_INTEGER;if(i===cd)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===qc)return n.RGBA_INTEGER;if(i===Ba||i===ka||i===Ha||i===za)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$c||i===Zc||i===Kc||i===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Qc||i===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jc||i===Qc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===_h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mh)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yh||i===vh||i===xh||i===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bb=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Cn({vertexShader:Fb,fragmentShader:Bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Pd,m={},y=t.getContextAttributes(),x=null,v=null,T=[],S=[],C=new he,D=null,E=new an;E.viewport=new St;let b=new an;b.viewport=new St;let I=[E,b],O=new Ac,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=T[q];return J===void 0&&(J=new ao,T[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=T[q];return J===void 0&&(J=new ao,T[q]=J),J.getGripSpace()},this.getHand=function(q){let J=T[q];return J===void 0&&(J=new ao,T[q]=J),J.getHandSpace()};function k(q){let J=S.indexOf(q.inputSource);if(J===-1)return;let ae=T[J];ae!==void 0&&(ae.update(q.inputSource,q.frame,l||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let q=0;q<T.length;q++){let J=S[q];J!==null&&(S[q]=null,T[q].disconnect(J))}L=null,H=null,g.reset();for(let q in m)delete m[q];e.setRenderTarget(x),f=null,d=null,u=null,s=null,v=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ee=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?bo:no,Ee=y.stencil?xo:Fs);let Oe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ui(d.textureWidth,d.textureHeight,{format:oi,type:Ei,depthTexture:new ya(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ui(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(q){for(let J=0;J<q.removed.length;J++){let ae=q.removed[J],Ee=S.indexOf(ae);Ee>=0&&(S[Ee]=null,T[Ee].disconnect(ae))}for(let J=0;J<q.added.length;J++){let ae=q.added[J],Ee=S.indexOf(ae);if(Ee===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=S.length){S.push(ae),Ee=Oe;break}else if(S[Oe]===null){S[Oe]=ae,Ee=Oe;break}if(Ee===-1)break}let le=T[Ee];le&&le.connect(ae)}}let F=new R,Z=new R;function re(q,J,ae){F.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(ae.matrixWorld);let Ee=F.distanceTo(Z),le=J.projectionMatrix.elements,Oe=ae.projectionMatrix.elements,Le=le[14]/(le[10]-1),N=le[14]/(le[10]+1),oe=(le[9]+1)/le[5],se=(le[9]-1)/le[5],ie=(le[8]-1)/le[0],j=(Oe[8]+1)/Oe[0],ne=Le*ie,ce=Le*j,pe=Ee/(-ie+j),He=pe*-ie;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(He),q.translateZ(pe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),le[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Be=Le+pe,P=N+pe,M=ne-He,W=ce+(Ee-He),K=oe*N/P*Be,U=se*N/P*Be;q.projectionMatrix.makePerspective(M,W,K,U,Be,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function de(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,ae=q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),O.near=b.near=E.near=J,O.far=b.far=E.far=ae,(L!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,H=O.far),O.layers.mask=q.layers.mask|6,E.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let Ee=q.parent,le=O.cameras;de(O,Ee);for(let Oe=0;Oe<le.length;Oe++)de(le[Oe],Ee);le.length===2?re(O,E,b):O.projectionMatrix.copy(E.projectionMatrix),Pe(q,O,Ee)};function Pe(q,J,ae){ae===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=io*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(q){return m[q]};let Y=null;function be(q,J){if(h=J.getViewerPose(l||o),p=J,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ee=!1;ae.length!==O.cameras.length&&(O.cameras.length=0,Ee=!0);for(let N=0;N<ae.length;N++){let oe=ae[N],se=null;if(f!==null)se=f.getViewport(oe);else{let j=u.getViewSubImage(d,oe);se=j.viewport,N===0&&(e.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(v))}let ie=I[N];ie===void 0&&(ie=new an,ie.layers.enable(N),ie.viewport=new St,I[N]=ie),ie.matrix.fromArray(oe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(oe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(se.x,se.y,se.width,se.height),N===0&&(O.matrix.copy(ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ee===!0&&O.cameras.push(ie)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let N=u.getDepthInformation(ae[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<ae.length;N++){let oe=ae[N].camera;if(oe){let se=m[oe];se||(se=new va,m[oe]=se);let ie=u.getCameraImage(oe);se.sourceTexture=ie}}}}for(let ae=0;ae<T.length;ae++){let Ee=S[ae],le=T[ae];Ee!==null&&le!==void 0&&le.update(Ee,J,l||o)}Y&&Y(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}let ge=new U0;ge.setAnimationLoop(be),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}},vr=new ii,kb=new gt;function Hb(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,pd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,vr.copy(v),vr.x*=-1,vr.y*=-1,vr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),g.envMapRotation.value.setFromMatrix4(kb.makeRotationFromEuler(vr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let v=x.program;i.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let T=x.program;i.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let x=u();y.__bindingPointIndex=x;let v=n.createBuffer(),T=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,C=v.length;S<C;S++){let D=Array.isArray(v[S])?v[S]:[v[S]];for(let E=0,b=D.length;E<b;E++){let I=D[E];if(f(I,S,E,T)===!0){let O=I.__offset,L=Array.isArray(I.value)?I.value:[I.value],H=0;for(let k=0;k<L.length;k++){let z=L[k],$=_(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,O+H,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,v,T){let S=y.value,C=x+"_"+v;if(T[C]===void 0)return typeof S=="number"||typeof S=="boolean"?T[C]=S:T[C]=S.clone(),!0;{let D=T[C];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return T[C]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function p(y){let x=y.uniforms,v=0,T=16;for(let C=0,D=x.length;C<D;C++){let E=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,I=E.length;b<I;b++){let O=E[b],L=Array.isArray(O.value)?O.value:[O.value];for(let H=0,k=L.length;H<k;H++){let z=L[H],$=_(z),F=v%T,Z=F%$.boundary,re=F+Z;v+=Z,re!==0&&T-re<$.storage&&(v+=T-re),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=$.storage}}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var wh=class{constructor(e={}){let{canvas:t=n0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Wt;let S=0,C=0,D=null,E=-1,b=null,I=new St,O=new St,L=null,H=new qe(0),k=0,z=t.width,$=t.height,F=1,Z=null,re=null,de=new St(0,0,z,$),Pe=new St(0,0,z,$),Y=!1,be=new ho,ge=!1,q=!1,J=new gt,ae=new R,Ee=new St,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Le(){return D===null?F:1}let N=i;function oe(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),N===null){let V="webgl2";if(N=oe(V,A),N===null)throw oe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,ie,j,ne,ce,pe,He,Be,P,M,W,K,U,G,Me,te,Re,Ae,me,Te,Ye,ze,Se,et;function B(){se=new rx(N),se.init(),ze=new Ob(N,se),ie=new jv(N,se,e,ze),j=new Nb(N,se),ie.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),ne=new lx(N),ce=new bb,pe=new Ub(N,se,j,ce,ie,ze,ne),He=new ex(v),Be=new sx(v),P=new py(N),Se=new Kv(N,P),M=new ox(N,P,ne,Se),W=new hx(N,M,P,ne),me=new cx(N,ie,pe),te=new Qv(ce),K=new xb(v,He,Be,se,ie,Se,te),U=new Hb(v,ce),G=new Eb,Me=new Cb(se),Ae=new Zv(v,He,Be,j,W,f,c),Re=new Lb(v,W,ie),et=new zb(N,ne,ie,j),Te=new Jv(N,se,ne),Ye=new ax(N,se,ne),ne.programs=K.programs,v.capabilities=ie,v.extensions=se,v.properties=ce,v.renderLists=G,v.shadowMap=Re,v.state=j,v.info=ne}B();let _e=new Ld(v,N);this.xr=_e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(z,$,!1))},this.getSize=function(A){return A.set(z,$)},this.setSize=function(A,V,Q=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,$=V,t.width=Math.floor(A*F),t.height=Math.floor(V*F),Q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(z*F,$*F).floor()},this.setDrawingBufferSize=function(A,V,Q){z=A,$=V,F=Q,t.width=Math.floor(A*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,V,Q,ee){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,V,Q,ee),j.viewport(I.copy(de).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(Pe)},this.setScissor=function(A,V,Q,ee){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,V,Q,ee),j.scissor(O.copy(Pe).multiplyScalar(F).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(A){j.setScissorTest(Y=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,Q=!0){let ee=0;if(A){let X=!1;if(D!==null){let ve=D.texture.format;X=ve===qc||ve===Yc||ve===Xc}if(X){let ve=D.texture.type,Ce=ve===Ei||ve===Fs||ve===yo||ve===xo||ve===Gc||ve===Vc,Fe=Ae.getClearColor(),Ue=Ae.getClearAlpha(),je=Fe.r,Qe=Fe.g,Xe=Fe.b;Ce?(p[0]=je,p[1]=Qe,p[2]=Xe,p[3]=Ue,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=je,_[1]=Qe,_[2]=Xe,_[3]=Ue,N.clearBufferiv(N.COLOR,0,_))}else ee|=N.COLOR_BUFFER_BIT}V&&(ee|=N.DEPTH_BUFFER_BIT),Q&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ae.dispose(),G.dispose(),Me.dispose(),ce.dispose(),He.dispose(),Be.dispose(),W.dispose(),Se.dispose(),et.dispose(),K.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Li),_e.removeEventListener("sessionend",Af),Zs.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=ne.autoReset,V=Re.enabled,Q=Re.autoUpdate,ee=Re.needsUpdate,X=Re.type;B(),ne.autoReset=A,Re.enabled=V,Re.autoUpdate=Q,Re.needsUpdate=ee,Re.type=X}function ye(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let V=A.target;V.removeEventListener("dispose",fe),ke(V)}function ke(A){tt(A),ce.remove(A)}function tt(A){let V=ce.get(A).programs;V!==void 0&&(V.forEach(function(Q){K.releaseProgram(Q)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Q,ee,X,ve){V===null&&(V=le);let Ce=X.isMesh&&X.matrixWorld.determinant()<0,Fe=Bg(A,V,Q,ee,X);j.setMaterial(ee,Ce);let Ue=Q.index,je=1;if(ee.wireframe===!0){if(Ue=M.getWireframeAttribute(Q),Ue===void 0)return;je=2}let Qe=Q.drawRange,Xe=Q.attributes.position,ut=Qe.start*je,At=(Qe.start+Qe.count)*je;ve!==null&&(ut=Math.max(ut,ve.start*je),At=Math.min(At,(ve.start+ve.count)*je)),Ue!==null?(ut=Math.max(ut,0),At=Math.min(At,Ue.count)):Xe!=null&&(ut=Math.max(ut,0),At=Math.min(At,Xe.count));let Vt=At-ut;if(Vt<0||Vt===1/0)return;Se.setup(X,ee,Fe,Q,Ue);let Dt,Pt=Te;if(Ue!==null&&(Dt=P.get(Ue),Pt=Ye,Pt.setIndex(Dt)),X.isMesh)ee.wireframe===!0?(j.setLineWidth(ee.wireframeLinewidth*Le()),Pt.setMode(N.LINES)):Pt.setMode(N.TRIANGLES);else if(X.isLine){let Ze=ee.linewidth;Ze===void 0&&(Ze=1),j.setLineWidth(Ze*Le()),X.isLineSegments?Pt.setMode(N.LINES):X.isLineLoop?Pt.setMode(N.LINE_LOOP):Pt.setMode(N.LINE_STRIP)}else X.isPoints?Pt.setMode(N.POINTS):X.isSprite&&Pt.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ze=X._multiDrawStarts,kt=X._multiDrawCounts,vt=X._multiDrawCount,On=Ue?P.get(Ue).bytesPerElement:1,Fr=ce.get(ee).currentProgram.getUniforms();for(let Fn=0;Fn<vt;Fn++)Fr.setValue(N,"_gl_DrawID",Fn),Pt.render(Ze[Fn]/On,kt[Fn])}else if(X.isInstancedMesh)Pt.renderInstances(ut,Vt,X.count);else if(Q.isInstancedBufferGeometry){let Ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,kt=Math.min(Q.instanceCount,Ze);Pt.renderInstances(ut,Vt,kt)}else Pt.render(ut,Vt)};function Lt(A,V,Q){A.transparent===!0&&A.side===ct&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,xl(A,V,Q),A.side=as,A.needsUpdate=!0,xl(A,V,Q),A.side=ct):xl(A,V,Q)}this.compile=function(A,V,Q=null){Q===null&&(Q=A),m=Me.get(Q),m.init(V),x.push(m),Q.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),A!==Q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let ee=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let Fe=ve[Ce];Lt(Fe,Q,X),ee.add(Fe)}else Lt(ve,Q,X),ee.add(ve)}),m=x.pop(),ee},this.compileAsync=function(A,V,Q=null){let ee=this.compile(A,V,Q);return new Promise(X=>{function ve(){if(ee.forEach(function(Ce){ce.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){X(A);return}setTimeout(ve,10)}se.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let bt=null;function Qi(A){bt&&bt(A)}function Li(){Zs.stop()}function Af(){Zs.start()}let Zs=new U0;Zs.setAnimationLoop(Qi),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(A){bt=A,_e.setAnimationLoop(A),A===null?Zs.stop():Zs.start()},_e.addEventListener("sessionstart",Li),_e.addEventListener("sessionend",Af),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,V,D),m=Me.get(A,x.length),m.init(V),x.push(m),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),be.setFromProjectionMatrix(J,vi,V.reversedDepth),q=this.localClippingEnabled,ge=te.init(this.clippingPlanes,q),g=G.get(A,y.length),g.init(),y.push(g),_e.enabled===!0&&_e.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&hu(ve,V,-1/0,v.sortObjects)}hu(A,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,re),Oe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Oe&&Ae.addToRenderList(g,A),this.info.render.frame++,ge===!0&&te.beginShadows();let Q=m.state.shadowsArray;Re.render(Q,A,V),ge===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,X=g.transmissive;if(m.setupLights(),V.isArrayCamera){let ve=V.cameras;if(X.length>0)for(let Ce=0,Fe=ve.length;Ce<Fe;Ce++){let Ue=ve[Ce];Cf(ee,X,A,Ue)}Oe&&Ae.render(A);for(let Ce=0,Fe=ve.length;Ce<Fe;Ce++){let Ue=ve[Ce];Rf(g,A,Ue,Ue.viewport)}}else X.length>0&&Cf(ee,X,A,V),Oe&&Ae.render(A),Rf(g,A,V);D!==null&&C===0&&(pe.updateMultisampleRenderTarget(D),pe.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(v,A,V),Se.resetDefaultState(),E=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],ge===!0&&te.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function hu(A,V,Q,ee){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||be.intersectsSprite(A)){ee&&Ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let Ce=W.update(A),Fe=A.material;Fe.visible&&g.push(A,Ce,Fe,Q,Ee.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||be.intersectsObject(A))){let Ce=W.update(A),Fe=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ee.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ee.copy(Ce.boundingSphere.center)),Ee.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(Fe)){let Ue=Ce.groups;for(let je=0,Qe=Ue.length;je<Qe;je++){let Xe=Ue[je],ut=Fe[Xe.materialIndex];ut&&ut.visible&&g.push(A,Ce,ut,Q,Ee.z,Xe)}}else Fe.visible&&g.push(A,Ce,Fe,Q,Ee.z,null)}}let ve=A.children;for(let Ce=0,Fe=ve.length;Ce<Fe;Ce++)hu(ve[Ce],V,Q,ee)}function Rf(A,V,Q,ee){let X=A.opaque,ve=A.transmissive,Ce=A.transparent;m.setupLightsView(Q),ge===!0&&te.setGlobalState(v.clippingPlanes,Q),ee&&j.viewport(I.copy(ee)),X.length>0&&vl(X,V,Q),ve.length>0&&vl(ve,V,Q),Ce.length>0&&vl(Ce,V,Q),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Cf(A,V,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new Ui(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?vo:Ei,minFilter:Os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||I;ve.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);let Fe=v.getRenderTarget(),Ue=v.getActiveCubeFace(),je=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(H),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Oe&&Ae.render(Q);let Qe=v.toneMapping;v.toneMapping=ds;let Xe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),ge===!0&&te.setGlobalState(v.clippingPlanes,ee),vl(A,Q,ee),pe.updateMultisampleRenderTarget(ve),pe.updateRenderTargetMipmap(ve),se.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let At=0,Vt=V.length;At<Vt;At++){let Dt=V[At],Pt=Dt.object,Ze=Dt.geometry,kt=Dt.material,vt=Dt.group;if(kt.side===ct&&Pt.layers.test(ee.layers)){let On=kt.side;kt.side=jt,kt.needsUpdate=!0,If(Pt,Q,ee,Ze,kt,vt),kt.side=On,kt.needsUpdate=!0,ut=!0}}ut===!0&&(pe.updateMultisampleRenderTarget(ve),pe.updateRenderTargetMipmap(ve))}v.setRenderTarget(Fe,Ue,je),v.setClearColor(H,k),Xe!==void 0&&(ee.viewport=Xe),v.toneMapping=Qe}function vl(A,V,Q){let ee=V.isScene===!0?V.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){let Ce=A[X],Fe=Ce.object,Ue=Ce.geometry,je=Ce.group,Qe=Ce.material;Qe.allowOverride===!0&&ee!==null&&(Qe=ee),Fe.layers.test(Q.layers)&&If(Fe,V,Q,Ue,Qe,je)}}function If(A,V,Q,ee,X,ve){A.onBeforeRender(v,V,Q,ee,X,ve),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,V,Q,ee,A,ve),X.transparent===!0&&X.side===ct&&X.forceSinglePass===!1?(X.side=jt,X.needsUpdate=!0,v.renderBufferDirect(Q,V,ee,X,A,ve),X.side=as,X.needsUpdate=!0,v.renderBufferDirect(Q,V,ee,X,A,ve),X.side=ct):v.renderBufferDirect(Q,V,ee,X,A,ve),A.onAfterRender(v,V,Q,ee,X,ve)}function xl(A,V,Q){V.isScene!==!0&&(V=le);let ee=ce.get(A),X=m.state.lights,ve=m.state.shadowsArray,Ce=X.state.version,Fe=K.getParameters(A,X.state,ve,V,Q),Ue=K.getProgramCacheKey(Fe),je=ee.programs;ee.environment=A.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(A.isMeshStandardMaterial?Be:He).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",fe),je=new Map,ee.programs=je);let Qe=je.get(Ue);if(Qe!==void 0){if(ee.currentProgram===Qe&&ee.lightsStateVersion===Ce)return Lf(A,Fe),Qe}else Fe.uniforms=K.getUniforms(A),A.onBeforeCompile(Fe,v),Qe=K.acquireProgram(Fe,Ue),je.set(Ue,Qe),ee.uniforms=Fe.uniforms;let Xe=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=te.uniform),Lf(A,Fe),ee.needsLights=Hg(A),ee.lightsStateVersion=Ce,ee.needsLights&&(Xe.ambientLightColor.value=X.state.ambient,Xe.lightProbe.value=X.state.probe,Xe.directionalLights.value=X.state.directional,Xe.directionalLightShadows.value=X.state.directionalShadow,Xe.spotLights.value=X.state.spot,Xe.spotLightShadows.value=X.state.spotShadow,Xe.rectAreaLights.value=X.state.rectArea,Xe.ltc_1.value=X.state.rectAreaLTC1,Xe.ltc_2.value=X.state.rectAreaLTC2,Xe.pointLights.value=X.state.point,Xe.pointLightShadows.value=X.state.pointShadow,Xe.hemisphereLights.value=X.state.hemi,Xe.directionalShadowMap.value=X.state.directionalShadowMap,Xe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xe.spotShadowMap.value=X.state.spotShadowMap,Xe.spotLightMatrix.value=X.state.spotLightMatrix,Xe.spotLightMap.value=X.state.spotLightMap,Xe.pointShadowMap.value=X.state.pointShadowMap,Xe.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Qe,ee.uniformsList=null,Qe}function Pf(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=So.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Lf(A,V){let Q=ce.get(A);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Bg(A,V,Q,ee,X){V.isScene!==!0&&(V=le),pe.resetTextureUnits();let ve=V.fog,Ce=ee.isMeshStandardMaterial?V.environment:null,Fe=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:rr,Ue=(ee.isMeshStandardMaterial?Be:He).get(ee.envMap||Ce),je=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,At=!!Q.morphAttributes.color,Vt=ds;ee.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let Dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Pt=Dt!==void 0?Dt.length:0,Ze=ce.get(ee),kt=m.state.lights;if(ge===!0&&(q===!0||A!==b)){let _n=A===b&&ee.id===E;te.setState(ee,A,_n)}let vt=!1;ee.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==kt.state.version||Ze.outputColorSpace!==Fe||X.isBatchedMesh&&Ze.batching===!1||!X.isBatchedMesh&&Ze.batching===!0||X.isBatchedMesh&&Ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ze.instancing===!1||!X.isInstancedMesh&&Ze.instancing===!0||X.isSkinnedMesh&&Ze.skinning===!1||!X.isSkinnedMesh&&Ze.skinning===!0||X.isInstancedMesh&&Ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ze.instancingMorph===!1&&X.morphTexture!==null||Ze.envMap!==Ue||ee.fog===!0&&Ze.fog!==ve||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==te.numPlanes||Ze.numIntersection!==te.numIntersection)||Ze.vertexAlphas!==je||Ze.vertexTangents!==Qe||Ze.morphTargets!==Xe||Ze.morphNormals!==ut||Ze.morphColors!==At||Ze.toneMapping!==Vt||Ze.morphTargetsCount!==Pt)&&(vt=!0):(vt=!0,Ze.__version=ee.version);let On=Ze.currentProgram;vt===!0&&(On=xl(ee,V,X));let Fr=!1,Fn=!1,Vo=!1,Ht=On.getUniforms(),Qn=Ze.uniforms;if(j.useProgram(On.program)&&(Fr=!0,Fn=!0,Vo=!0),ee.id!==E&&(E=ee.id,Fn=!0),Fr||b!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ht.setValue(N,"projectionMatrix",A.projectionMatrix),Ht.setValue(N,"viewMatrix",A.matrixWorldInverse);let An=Ht.map.cameraPosition;An!==void 0&&An.setValue(N,ae.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Fn=!0,Vo=!0)}if(X.isSkinnedMesh){Ht.setOptional(N,X,"bindMatrix"),Ht.setOptional(N,X,"bindMatrixInverse");let _n=X.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ht.setValue(N,"boneTexture",_n.boneTexture,pe))}X.isBatchedMesh&&(Ht.setOptional(N,X,"batchingTexture"),Ht.setValue(N,"batchingTexture",X._matricesTexture,pe),Ht.setOptional(N,X,"batchingIdTexture"),Ht.setValue(N,"batchingIdTexture",X._indirectTexture,pe),Ht.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Ht.setValue(N,"batchingColorTexture",X._colorsTexture,pe));let ei=Q.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&me.update(X,Q,On),(Fn||Ze.receiveShadow!==X.receiveShadow)&&(Ze.receiveShadow=X.receiveShadow,Ht.setValue(N,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Qn.envMap.value=Ue,Qn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&V.environment!==null&&(Qn.envMapIntensity.value=V.environmentIntensity),Fn&&(Ht.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ze.needsLights&&kg(Qn,Vo),ve&&ee.fog===!0&&U.refreshFogUniforms(Qn,ve),U.refreshMaterialUniforms(Qn,ee,F,$,m.state.transmissionRenderTarget[A.id]),So.upload(N,Pf(Ze),Qn,pe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(So.upload(N,Pf(Ze),Qn,pe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ht.setValue(N,"center",X.center),Ht.setValue(N,"modelViewMatrix",X.modelViewMatrix),Ht.setValue(N,"normalMatrix",X.normalMatrix),Ht.setValue(N,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let _n=ee.uniformsGroups;for(let An=0,uu=_n.length;An<uu;An++){let Ks=_n[An];et.update(Ks,On),et.bind(Ks,On)}}return On}function kg(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Hg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,V,Q){let ee=ce.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ce.get(A.texture).__webglTexture=V,ce.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let Q=ce.get(A);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0};let zg=N.createFramebuffer();this.setRenderTarget=function(A,V=0,Q=0){D=A,S=V,C=Q;let ee=!0,X=null,ve=!1,Ce=!1;if(A){let Ue=ce.get(A);if(Ue.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(N.FRAMEBUFFER,null),ee=!1;else if(Ue.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(Ue.__hasExternalTextures)pe.rebindTextures(A,ce.get(A.texture).__webglTexture,ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xe=A.depthTexture;if(Ue.__boundDepthTexture!==Xe){if(Xe!==null&&ce.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}let je=A.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ce=!0);let Qe=ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[V])?X=Qe[V][Q]:X=Qe[V],ve=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?X=ce.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?X=Qe[Q]:X=Qe,I.copy(A.viewport),O.copy(A.scissor),L=A.scissorTest}else I.copy(de).multiplyScalar(F).floor(),O.copy(Pe).multiplyScalar(F).floor(),L=Y;if(Q!==0&&(X=zg),j.bindFramebuffer(N.FRAMEBUFFER,X)&&ee&&j.drawBuffers(A,X),j.viewport(I),j.scissor(O),j.setScissorTest(L),ve){let Ue=ce.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ue.__webglTexture,Q)}else if(Ce){let Ue=V;for(let je=0;je<A.textures.length;je++){let Qe=ce.get(A.textures[je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+je,Qe.__webglTexture,Q,Ue)}}else if(A!==null&&Q!==0){let Ue=ce.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ue.__webglTexture,Q)}E=-1},this.readRenderTargetPixels=function(A,V,Q,ee,X,ve,Ce,Fe=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){j.bindFramebuffer(N.FRAMEBUFFER,Ue);try{let je=A.textures[Fe],Qe=je.format,Xe=je.type;if(!ie.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-ee&&Q>=0&&Q<=A.height-X&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(V,Q,ee,X,ze.convert(Qe),ze.convert(Xe),ve))}finally{let je=D!==null?ce.get(D).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,V,Q,ee,X,ve,Ce,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue)if(V>=0&&V<=A.width-ee&&Q>=0&&Q<=A.height-X){j.bindFramebuffer(N.FRAMEBUFFER,Ue);let je=A.textures[Fe],Qe=je.format,Xe=je.type;if(!ie.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.bufferData(N.PIXEL_PACK_BUFFER,ve.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(V,Q,ee,X,ze.convert(Qe),ze.convert(Xe),0);let At=D!==null?ce.get(D).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,At);let Vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await i0(N,Vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ve),N.deleteBuffer(ut),N.deleteSync(Vt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,Q=0){let ee=Math.pow(2,-Q),X=Math.floor(A.image.width*ee),ve=Math.floor(A.image.height*ee),Ce=V!==null?V.x:0,Fe=V!==null?V.y:0;pe.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Ce,Fe,X,ve),j.unbindTexture()};let Gg=N.createFramebuffer(),Vg=N.createFramebuffer();this.copyTextureToTexture=function(A,V,Q=null,ee=null,X=0,ve=null){ve===null&&(X!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let Ce,Fe,Ue,je,Qe,Xe,ut,At,Vt,Dt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Q!==null)Ce=Q.max.x-Q.min.x,Fe=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,Qe=Q.min.y,Xe=Q.isBox3?Q.min.z:0;else{let ei=Math.pow(2,-X);Ce=Math.floor(Dt.width*ei),Fe=Math.floor(Dt.height*ei),A.isDataArrayTexture?Ue=Dt.depth:A.isData3DTexture?Ue=Math.floor(Dt.depth*ei):Ue=1,je=0,Qe=0,Xe=0}ee!==null?(ut=ee.x,At=ee.y,Vt=ee.z):(ut=0,At=0,Vt=0);let Pt=ze.convert(V.format),Ze=ze.convert(V.type),kt;V.isData3DTexture?(pe.setTexture3D(V,0),kt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(pe.setTexture2DArray(V,0),kt=N.TEXTURE_2D_ARRAY):(pe.setTexture2D(V,0),kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let vt=N.getParameter(N.UNPACK_ROW_LENGTH),On=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Fr=N.getParameter(N.UNPACK_SKIP_PIXELS),Fn=N.getParameter(N.UNPACK_SKIP_ROWS),Vo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe);let Ht=A.isDataArrayTexture||A.isData3DTexture,Qn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let ei=ce.get(A),_n=ce.get(V),An=ce.get(ei.__renderTarget),uu=ce.get(_n.__renderTarget);j.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,uu.__webglFramebuffer);for(let Ks=0;Ks<Ue;Ks++)Ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(A).__webglTexture,X,Xe+Ks),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(V).__webglTexture,ve,Vt+Ks)),N.blitFramebuffer(je,Qe,Ce,Fe,ut,At,Ce,Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||ce.has(A)){let ei=ce.get(A),_n=ce.get(V);j.bindFramebuffer(N.READ_FRAMEBUFFER,Gg),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vg);for(let An=0;An<Ue;An++)Ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ei.__webglTexture,X,Xe+An):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ei.__webglTexture,X),Qn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_n.__webglTexture,ve,Vt+An):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_n.__webglTexture,ve),X!==0?N.blitFramebuffer(je,Qe,Ce,Fe,ut,At,Ce,Fe,N.COLOR_BUFFER_BIT,N.NEAREST):Qn?N.copyTexSubImage3D(kt,ve,ut,At,Vt+An,je,Qe,Ce,Fe):N.copyTexSubImage2D(kt,ve,ut,At,je,Qe,Ce,Fe);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(kt,ve,ut,At,Vt,Ce,Fe,Ue,Pt,Ze,Dt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(kt,ve,ut,At,Vt,Ce,Fe,Ue,Pt,Dt.data):N.texSubImage3D(kt,ve,ut,At,Vt,Ce,Fe,Ue,Pt,Ze,Dt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ve,ut,At,Ce,Fe,Pt,Ze,Dt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ve,ut,At,Dt.width,Dt.height,Pt,Dt.data):N.texSubImage2D(N.TEXTURE_2D,ve,ut,At,Ce,Fe,Pt,Ze,Dt);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,On),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vo),ve===0&&V.generateMipmaps&&N.generateMipmap(kt),j.unbindTexture()},this.initRenderTarget=function(A){ce.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){S=0,C=0,D=null,j.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var H0={type:"change"},Ud={type:"start"},G0={type:"end"},Rh=new cs,z0=new Kt,Gb=Math.cos(70*Wn.DEG2RAD),tn=new R,In=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nd=1e-6,Ch=class extends Ua{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ns.ROTATE,MIDDLE:Ns.DOLLY,RIGHT:Ns.PAN},this.touches={ONE:Us.ROTATE,TWO:Us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new ni,this._lastTargetPosition=new R,this._quat=new ni().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _o,this._sphericalDelta=new _o,this._scale=1,this._panOffset=new R,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new R,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wb.bind(this),this._onPointerDown=Vb.bind(this),this._onPointerUp=Xb.bind(this),this._onContextMenu=jb.bind(this),this._onMouseWheel=$b.bind(this),this._onKeyDown=Zb.bind(this),this._onTouchStart=Kb.bind(this),this._onTouchMove=Jb.bind(this),this._onMouseDown=Yb.bind(this),this._onMouseMove=qb.bind(this),this._interceptControlDown=Qb.bind(this),this._interceptControlUp=eM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(H0),this.update(),this.state=It.NONE}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Rh.origin.copy(this.object.position),Rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rh.direction))<Gb?this.object.lookAt(this.target):(z0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rh.intersectPlane(z0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nd||this._lastTargetPosition.distanceToSquared(this.target)>Nd?(this.dispatchEvent(H0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Vb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Wb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Xb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(G0),this.state=It.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Yb(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=It.DOLLY;break;case Ns.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=It.ROTATE}break;case Ns.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Ud)}function qb(n){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $b(n){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(n.preventDefault(),this.dispatchEvent(Ud),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(G0))}function Zb(n){this.enabled!==!1&&this._handleKeyDown(n)}function Kb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=It.TOUCH_ROTATE;break;case Us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=It.TOUCH_DOLLY_PAN;break;case Us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Ud)}function Jb(n){switch(this._trackPointer(n),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=It.NONE}}function jb(n){this.enabled!==!1&&n.preventDefault()}function Qb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ih=class extends or{constructor(){super();let e=new _t;e.deleteAttribute("uv");let t=new Ge({side:jt}),i=new Ge,s=new zi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new We(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hn(e,i,6),a=new xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new We(e,Ao(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new We(e,Ao(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new We(e,Ao(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new We(e,Ao(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new We(e,Ao(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new We(e,Ao(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ao(n){return new Ia({color:0,emissive:16777215,emissiveIntensity:n})}var V0=[{value:"38.90",unit:"m",label:"Overall length",zh:"机长"},{value:"35.80",unit:"m",label:"Wingspan",zh:"翼展"},{value:"11.95",unit:"m",label:"Tail height",zh:"全机高"},{value:"4,075–5,555",unit:"km",label:"Range · STD / ER",zh:"航程"}],Wi=[{id:"comac",index:"01",name:"COMAC Prototype",zh:"商飞原型",note:"B-001A · 2017",accent:"#13a592",swatch:"linear-gradient(135deg,#0f8c83 0%,#0b6f9d 46%,#eef4f5 47%,#eef4f5 100%)"},{id:"chinaEastern",index:"02",name:"China Eastern",zh:"中国东方航空",note:"B-919A · 2022",accent:"#2f6fb5",swatch:"linear-gradient(135deg,#d32236 0%,#d32236 21%,#1f5194 22%,#1f5194 43%,#f3f6f7 44%,#f3f6f7 100%)"},{id:"brocade",index:"03",name:"Cloud Brocade",zh:"云锦",note:"Concept livery",accent:"#e2b36a",swatch:"linear-gradient(135deg,#09263d 0%,#0e4d62 45%,#e3b369 46%,#e3b369 60%,#12364e 61%,#09263d 100%)"}],Ph=[{id:"overview",label:"Overview",zh:"全景",key:"1",icon:"overview",pos:[51.5,17.8,50.4],target:[.5,4.3,0]},{id:"profile",label:"Profile",zh:"侧视",key:"2",icon:"profile",pos:[.5,6.8,87.5],target:[0,4.6,0]},{id:"planform",label:"Planform",zh:"俯视",key:"3",icon:"planform",pos:[.07,79,.07],target:[0,4,0]},{id:"nose",label:"Flight deck",zh:"机头",key:"4",icon:"nose",pos:[29.5,8.2,14],target:[12,4.8,0]},{id:"tail",label:"Empennage",zh:"尾翼",key:"5",icon:"tail",pos:[-35,12.5,24],target:[-11.5,5.8,0]},{id:"low",label:"Gear view",zh:"起落架",key:"6",icon:"low",pos:[34,4.7,27.5],target:[4.2,3.4,0]},{id:"pilot",label:"Pilot view",zh:"飞行员视角",key:"7",icon:"pilot",interiorZone:"pilot",pos:[17.27,4.72,-.53],target:[17.48,4.675,-.483]}],Xi=[{id:"leap",num:"01",short:"LEAP-1C",kicker:"PROPULSION · 动力",title:"LEAP-1C turbofan",zh:"LEAP-1C 涡轮风扇发动机",body:"Two CFM LEAP-1C high-bypass engines hang beneath the C919’s wings. Each turns a 78-inch fan inside a 2.5 m-diameter, 5.2 m-long integrated nacelle and is rated to 31,000 lbf take-off thrust — modern propulsion at the heart of the aircraft’s efficiency story.",facts:["31,000 lbf · max thrust","78 in fan","2 × underwing"],anchor:[5.4,2.85,7.05],view:{pos:[24.5,7.6,21.5],target:[5.2,2.85,5.7]}},{id:"winglet",num:"02",short:"Winglet",kicker:"AERODYNAMICS · 气动",title:"Blended winglet",zh:"融合式翼梢小翼",body:"A blended tip curls smoothly up and out of the supercritical wing, softening the tip vortex. It is lower and more gently canted than the A320neo’s sharklet, and takes the span to 35.80 m from tip to tip.",facts:["35.80 m span","Supercritical wing","Blended tip"],anchor:[-2.75,4.95,17.2],view:{pos:[-13.5,9.4,32.5],target:[-2.8,4.9,17]}},{id:"cockpit",num:"03",short:"Flight deck",kicker:"FLIGHT DECK · 驾驶舱",title:"Quiet-dark flight deck",zh:"静暗驾驶舱",body:"The modern flight deck pairs integrated sidestick controllers with five 15.4-inch high-resolution displays. A considered “quiet-dark” design is intended to keep pilot workload low.",facts:["5 × 15.4 in displays","Sidestick","Quiet-dark design"],anchor:[17.05,4.72,1.44],view:{pos:[30.5,8.4,13.5],target:[15.6,4.75,0]}},{id:"gear",num:"04",short:"Landing gear",kicker:"UNDERCARRIAGE · 起落架",title:"Retractable tricycle gear",zh:"可收放前三点式起落架",body:"A twin-wheel nose leg that retracts forward and two twin-wheel main legs that swing inboard into the belly carry the C919. COMAC’s public dimensions list a 7.62 m main-wheel track and a 13.47 m wheelbase. Press G to watch the doors, braces and actuators cycle.",facts:["7.62 m main track","13.47 m wheelbase","Retractable tricycle"],anchor:[14.17,.8,.56],view:{pos:[27.5,4.9,21],target:[7.2,2.25,0]}},{id:"cabin",num:"05",short:"Cabin",kicker:"PASSENGER CABIN · 客舱",title:"Single-aisle, six abreast",zh:"单通道 3-3 客舱",body:"The C919 is offered with 158–192 seats across several layouts, typically six abreast in economy. Standard-range and extended-range versions are designed for 4,075 km and 5,555 km respectively.",facts:["158–192 seats","3–3 economy","4,075–5,555 km"],anchor:[9.55,4.82,1.85],view:{pos:[24,8.7,20],target:[8.6,4.5,.8]}},{id:"wing",num:"06",short:"Main wing",kicker:"HIGH-LIFT SYSTEM · 机翼",title:"Supercritical main wing",zh:"超临界机翼",body:"A low-drag supercritical airfoil, swept 25° at the quarter chord and about 129 m² in area, works with leading-edge slats and trailing-edge flaps. A trailing-edge kink just outboard of each engine deepens the inboard wing for the main gear and flaps.",facts:["129 m² wing","25° sweep","Supercritical airfoil"],anchor:[2.35,4.05,9],view:{pos:[18,11.8,25],target:[1,4.1,6]}}],W0=[{label:"COMAC · C919 Ramp Servicing Operations Information (RSOI)",url:"http://www.comac.cc/fujian/c919rsoi.pdf"},{label:"COMAC · C919 Aeroplane Characteristics for Airport Planning (ACAP)",url:"http://www.comac.cc/fujian/c919acap_cn.pdf"},{label:"CFM International · The LEAP engine family",url:"https://www.cfmaeroengines.com/leap"},{label:"COMAC · C919 Airport Operations Guide",url:"http://www.comac.cc/fujian/C919zhinan.pdf"}],Yi=[{id:"fan",num:"01",short:"Fan",title:"Fan & spinner",zh:"风扇与整流锥",body:"Wide-chord fan blades pull air into the engine. Most of that air bypasses the core to make thrust; the remainder is swallowed by the compressor. The spinner’s spiral gives the rotation a visible reference.",facts:["78 in · fan diameter","Bypass ratio ≈ 11:1","20 blades on this model"]},{id:"booster",num:"02",short:"Booster",title:"Booster / LP compressor",zh:"增压级 / 低压压气机",body:"Three booster stages give the core air its first pressure rise. They turn with the fan on the low-pressure spool, driven from the rear by the low-pressure turbine.",facts:["3 stages","LP spool","Feeds the HP compressor"]},{id:"hpc",num:"03",short:"HP comp",title:"High-pressure compressor",zh:"高压压气机",body:"Alternating rotor and stator rows squeeze the core air further, raising its pressure and temperature before combustion. The HPC has its own high-pressure spool and turns faster than the fan.",facts:["7 rows shown","HP spool","Driven by the HPT"]},{id:"combustor",num:"04",short:"Combustor",title:"Annular combustor",zh:"环形燃烧室",body:"Fuel nozzles spray atomised fuel into the annular chamber, where it burns continuously. The hot gas leaving the combustor is the energy source for both turbines — and, through them, the fan and compressors.",facts:["16 fuel nozzles","Continuous combustion","Hottest gas path"]},{id:"hpt",num:"05",short:"HP turb",title:"High-pressure turbine",zh:"高压涡轮",body:"The first turbine stages sit immediately behind the combustor and extract energy from the hottest gas. Through the outer HP shaft they drive the high-pressure compressor at the front of the core.",facts:["2 stages shown","HP spool","Turns the HPC"]},{id:"lpt",num:"06",short:"LP turb",title:"Low-pressure turbine",zh:"低压涡轮",body:"A larger multi-stage turbine takes the remaining energy from the gas and turns the inner LP shaft. That shaft runs all the way forward to drive the booster and the big fan.",facts:["4 stages shown","LP spool","Drives fan + booster"]},{id:"exhaust",num:"07",short:"Exhaust",title:"Exhaust & bypass duct",zh:"尾喷管与涵道",body:"Core gas leaves through the central exhaust nozzle, while the fan air that bypassed the core leaves around it. The combination of both streams produces the engine’s thrust.",facts:["Core nozzle + plug","Bypass stream","Two-stream exhaust"]}],Va=[{id:"c158",label:"158",name:"158 · two-class",business:{rows:2,pitch:38},economy:{rows:25,pitch:32}},{id:"c164",label:"164",name:"164 · two-class (China Eastern)",business:{rows:2,pitch:41},economy:{rows:26,pitch:30}},{id:"c168",label:"168",name:"168 · single-class",business:null,economy:{rows:28,pitch:32}},{id:"c174",label:"174",name:"174 · single-class",business:null,economy:{rows:29,pitch:30}}],Bs="c164",ai=[{id:"layout",group:"cabin",num:"C1",short:"Layout",kicker:"CABIN · 客舱布局",title:"Cabin layout",zh:"客舱座位布局",body:"",facts:[],anchor:[1,4.95,0],view:{pos:[-9.5,31,15.5],target:[1.4,3.4,0]}},{id:"front",group:"cabin",num:"C2",short:"Forward",kicker:"FORWARD CABIN · 前舱",title:"Forward galley & business",zh:"前厨房与公务舱",body:"Behind the flight-deck door are the forward galley on the right, a lavatory on the left and the L1/R1 doors. In two-class layouts business class follows, 2-2 with wide armrests; China Eastern’s cradle-style seats recline to about 120°.",facts:["2-2 business","38–41 in pitch","Galley + lavatory"],anchor:[15,4.7,-1.1],view:{pos:[8.4,9.6,6.6],target:[14.3,3.7,0]}},{id:"economy",group:"cabin",num:"C3",short:"Economy",kicker:"MAIN CABIN · 经济舱",title:"Six-abreast economy",zh:"3-3 经济舱",body:"Six abreast, 3-3, either side of one aisle. The cabin is about 3.9 m wide and 2.25 m high, and COMAC used the extra width to make the middle seat about 18.5 in (47 cm) wide — half an inch more than on other single-aisles.",facts:["3-3 seating","18.5 in middle seat","30–32 in pitch"],anchor:[5.4,4.3,1.55],view:{pos:[-1.6,8.2,4.8],target:[5,3.4,0]}},{id:"exits",group:"cabin",num:"C4",short:"Exits",kicker:"DOORS & EXITS · 舱门与应急出口",title:"Doors & overwing exits",zh:"登机门与翼上应急出口",body:"Two floor-level doors on each side — L1/R1 forward and L2/R2 aft, each with an evacuation slide — and two upward-hinging overwing emergency exits per side over the wing box. The rows beside the overwing exits are spaced wider to keep the escape path clear.",facts:["4 doors","4 overwing exits","Slides at doors"],anchor:[3.63,4.6,1.85],view:{pos:[3.63,8.5,-5.4],target:[3.63,3.6,1.3]}},{id:"aft",group:"cabin",num:"C5",short:"Aft",kicker:"AFT CABIN · 后舱",title:"Aft galley & lavatories",zh:"后厨房与洗手间",body:"Two lavatories sit just forward of the L2/R2 doors and the aft galley runs across the narrowing tail behind them, ahead of the rear pressure bulkhead. With the forward one, the cabin has three lavatories.",facts:["3 lavatories","Aft galley","L2 / R2 doors"],anchor:[-10.4,4.8,1.1],view:{pos:[-4.6,8.8,4.8],target:[-10.8,3.5,0]}},{id:"deck",group:"deck",num:"F1",short:"Flight deck",kicker:"FLIGHT DECK · 驾驶舱",title:"Two-crew flight deck",zh:"双人制驾驶舱",body:"Two pilots sit behind four large panes — a broad windshield and a side window each — instead of the usual six. The lining is warm grey, the seats tan leather under sheepskin covers. Fly-by-wire side-sticks, five 15.4-inch displays and a “quiet-dark” philosophy keep the deck uncluttered. The seats are shown slid back on their rails, as they are parked for boarding.",facts:["2 crew + observer","4-pane windshield","Fly-by-wire"],anchor:[18.3,4.72,0],fov:92,fovPortrait:100,view:{pos:[16.92,5,0],target:[18,4.42,0]}},{id:"pilot",group:"deck",num:"F2",short:"Pilot view",kicker:"CAPTAIN’S SEAT · 机长视角",title:"The captain’s view",zh:"左座飞行员视角",body:"The view from the left seat at the design eye point: about 15° of downward vision over the nose, the primary flight display straight ahead, the flight control panel a hand’s reach away on the glareshield and the side-stick under the left hand. Drag to look around; switch to Flight to put sky beyond the windshield.",facts:["Design eye point","≈15° over the nose","Drag to look around"],anchor:[17.6,4.3,-1.3],fov:74,fovPortrait:92,view:{pos:[17.27,4.72,-.53],target:[17.48,4.675,-.483]}},{id:"panel",group:"deck",num:"F3",short:"Displays",kicker:"MAIN PANEL · 主仪表板",title:"Five displays in a T",zh:"5 块显示器 T 型布局",body:"Five 15.4-inch landscape LCDs form a T. Each outer screen pairs a primary flight display with an information window; the inner pair show engine and system data and the navigation map; the fifth, low in the centre between two multifunction keyboards, carries checklists and the flight plan. Between the inner screens sit the standby instrument and the landing-gear lever.",facts:["5 × 15.4 in LCD","T layout","Standby + gear lever"],anchor:[17.99,4.4,-.6],fov:62,fovPortrait:86,view:{pos:[17.3,4.6,0],target:[18,4.24,0]}},{id:"glareshield",group:"deck",num:"F4",short:"Glareshield",kicker:"GLARESHIELD · 遮光板",title:"Glareshield controls",zh:"遮光板控制面板",body:"Set into the face of the glareshield: the flight control panel for autopilot and autothrust in the centre (speed, heading, altitude, vertical speed), a display control panel with the baro setting for each pilot, and master warning and caution lights towards each end.",facts:["Flight control panel","Display control panels","Master warning / caution"],anchor:[17.86,4.56,0],fov:58,fovPortrait:84,view:{pos:[17.4,4.62,.06],target:[17.92,4.47,0]}},{id:"overhead",group:"deck",num:"F5",short:"Overhead",kicker:"OVERHEAD PANEL · 顶板",title:"Overhead panel",zh:"顶部控制板",body:"Fuel, electrical, hydraulic, bleed-air and anti-ice systems are drawn as white flow lines joining square push-buttons, with red guarded switches for fire and emergency functions and ivory paddle switches for lights and signs along the forward edge. In the “quiet-dark” scheme nothing is lit when every system is normal.",facts:["System synoptic layout","Quiet-dark","Guarded fire switches"],anchor:[17.3,5.2,0],fov:72,fovPortrait:92,view:{pos:[17.06,4.5,0],target:[17.3,5.2,0]}},{id:"pedestal",group:"deck",num:"F6",short:"Pedestal",kicker:"CENTRE PEDESTAL · 中央操纵台",title:"Centre pedestal",zh:"中央操纵台",body:"From the front: the two thrust levers between the radio tuning panels, then the speedbrake lever, engine start selectors and the flap lever, the audio panels and trim switches, and aft of those the reversionary controls, a third radio, the parking brake, cockpit-door and ram-air-turbine switches.",facts:["2 thrust levers","Flaps · speedbrake","Park brake · RAT"],anchor:[17.45,4.3,0],fov:64,fovPortrait:88,view:{pos:[16.92,4.88,0],target:[17.22,4.03,0]}},{id:"sidestick",group:"deck",num:"F7",short:"Side-stick",kicker:"SIDE CONSOLES · 侧操纵台",title:"Side-sticks & EFB",zh:"侧杆与电子飞行包",body:"A side-stick on each outboard console flies the aircraft through the fly-by-wire system, with the nose-wheel steering tiller beside it. A large electronic flight bag on an arm by each side window holds charts and performance data; the oxygen mask, headset and a cup holder share the console top.",facts:["Side-stick × 2","Steering tiller","EFB"],anchor:[17.64,4.4,-1.1],fov:64,fovPortrait:88,view:{pos:[17.18,4.82,-.5],target:[17.66,4.22,-1.05]}}];var Od=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Pn(n){let e=2.083,t=1.98,i=4.06;if(n>14.25){let s=Od((n-14.25)/5.2),r=Math.pow(Math.max(0,1-Math.pow(s,2.07)),.62);e*=r,t*=r,i-=.8*s*s}else if(n<-9.7){let s=Od((-9.7-n)/10.100000000000001),r=Math.pow(Math.max(0,1-s),.6);e*=r,t*=r,i+=1.25*Math.pow(s,1.65)}return{ry:e,rz:t,cy:i}}function Wa(n){let e=Pn(n);return e.cy+e.ry}function Fd(n){let e=Pn(n);return e.cy-e.ry}function Ti(n,e){let t=Pn(n),i=(e-t.cy)/t.ry;return t.rz*Math.sqrt(Math.max(0,1-i*i))}function X0(n,e){let t=Pn(n);return Math.acos(Od((e-t.cy)/t.ry,-1,1))/Math.PI}function Lh(n,e,t=1,i=0){let s=Pn(n),r=e*Math.PI;return[n,s.cy+(s.ry-i)*Math.cos(r),t*(s.rz-i)*Math.sin(r)]}var pn=4096,Bt=1024,tM=2.02,Hs=pn/38.9,ms=1/(Math.PI*tM),Co=Bt*.5,Er='Bahnschrift, "DIN Alternate", "Segoe UI", "Helvetica Neue", Arial, sans-serif';var Mr='"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',kd='"Cascadia Mono", "SFMono-Regular", Consolas, monospace',Dh=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),qn=(n,e,t)=>n+(e-n)*t;function zd(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function gs(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function _s(n,{anisotropy:e=8,srgb:t=!0,flipY:i=!0}={}){let s=new ki(n);return t&&(s.colorSpace=Wt),s.anisotropy=e,s.flipY=i,s.needsUpdate=!0,s}var Yt=n=>(n+38.9/2)/38.9*pn,Ut=(n,e)=>(.5+n*e*.5)*Bt;function Yn(n,e,t,i,s,r){let o=Math.max(0,Math.min(r,Math.abs(i)/2,Math.abs(s)/2));n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function nM(n,e,t){let i=e.length,s=(r,o)=>{let a=Math.hypot(r,o)||1;return[r/a,o/a]};n.beginPath();for(let r=0;r<i;r++){let o=e[r],a=e[(r-1+i)%i],c=e[(r+1)%i],l=s(a.x-o.x,a.y-o.y),h=s(c.x-o.x,c.y-o.y),u=Math.min(t,Math.hypot(a.x-o.x,a.y-o.y)*.45),d=Math.min(t,Math.hypot(c.x-o.x,c.y-o.y)*.45),f={x:o.x+l[0]*u,y:o.y+l[1]*u},p={x:o.x+h[0]*d,y:o.y+h[1]*d};r===0?n.moveTo(f.x,f.y):n.lineTo(f.x,f.y),n.quadraticCurveTo(o.x,o.y,p.x,p.y)}n.closePath()}function li(n,e,t,i,s,r,o,a=72){n.beginPath();for(let c=0;c<=a;c++){let l=qn(t,i,c/a),h=Dh(s(l)),u=Yt(l),d=Ut(e,h);c===0?n.moveTo(u,d):n.lineTo(u,d)}for(let c=a;c>=0;c--){let l=qn(t,i,c/a),h=Dh(r(l));n.lineTo(Yt(l),Ut(e,h))}n.closePath(),n.fillStyle=o,n.fill()}function Xn(n,e,t,i){let s=n.createLinearGradient(Yt(e),0,Yt(t),0);return i.forEach(([r,o])=>s.addColorStop(r,o)),s}function Mn(n,e,t,i,s,r,o={}){let{fill:a="#0b2d48",weight:c=700,style:l="normal",family:h=Er,letterSpacing:u=0,align:d="center",baseline:f="middle",alpha:p=1,stroke:_=null,lineWidth:g=0}=o,m=Yt(i),y=Ut(e,s),x=r*Hs;n.save(),n.translate(m,y),e<0&&n.scale(-1,-1),n.globalAlpha*=p,n.font=`${l} ${c} ${x}px ${h}`,n.textAlign=d,n.textBaseline=f,"letterSpacing"in n&&(n.letterSpacing=`${u*x}px`),_&&(n.strokeStyle=_,n.lineWidth=g||Math.max(1,x*.035),n.lineJoin="round",n.strokeText(t,0,0)),n.fillStyle=a,n.fillText(t,0,0),n.restore()}function J0(n,e,t,i=10){return{x:Yt(e[0]),y:Ut(t,e[1]),r:i}}function j0(n){let e=n.createLinearGradient(0,0,0,Bt);e.addColorStop(0,"#d4dfe4"),e.addColorStop(.07,"#e8eef0"),e.addColorStop(.2,"#f6f9f9"),e.addColorStop(.5,"#fbfcfb"),e.addColorStop(.8,"#f6f9f9"),e.addColorStop(.93,"#e8eef0"),e.addColorStop(1,"#d4dfe4"),n.fillStyle=e,n.fillRect(0,0,pn,Bt)}function iM(n){let e=n.createLinearGradient(0,0,0,Bt);e.addColorStop(0,"#062b3c"),e.addColorStop(.07,"#0a4256"),e.addColorStop(.22,"#0d5267"),e.addColorStop(.5,"#071f35"),e.addColorStop(.78,"#0d5267"),e.addColorStop(.93,"#0a4256"),e.addColorStop(1,"#062b3c"),n.fillStyle=e,n.fillRect(0,0,pn,Bt)}function sM(n){j0(n);let e=s=>.975-.6*Math.pow(Dh((13.4-s)/32.85),1.34),t=3.8,i=s=>.975-.77*Math.pow(Dh((t-s)/(t+38.9/2)),1.05);for(let s of[-1,1])li(n,s,-38.9/2,t,i,()=>1,Xn(n,t,-38.9/2,[[0,"rgba(12,168,150,0)"],[.1,"rgba(11,171,151,0.92)"],[.56,"rgba(6,157,136,0.97)"],[1,"rgba(5,118,108,0.98)"]]),88),li(n,s,-38.9/2,13.4,e,()=>1,Xn(n,13.4,-38.9/2,[[0,"rgba(16,175,200,0)"],[.035,"rgba(13,177,199,0.95)"],[.42,"rgba(8,132,178,0.98)"],[.76,"rgba(8,87,145,0.99)"],[1,"rgba(7,61,115,1)"]]),92),li(n,s,-38.9/2,12.2,r=>e(r)-.012,r=>e(r)+.0015,Xn(n,12.2,-38.9/2,[[0,"rgba(179,241,237,0)"],[.06,"rgba(179,241,237,0.75)"],[.26,"rgba(179,241,237,0.96)"],[1,"rgba(217,252,248,0.96)"]]),92),li(n,s,-38.9/2,-1.5,r=>i(r)+.034,r=>i(r)+.048,Xn(n,-1.5,-38.9/2,[[0,"rgba(255,255,255,0)"],[.25,"rgba(186,255,243,0.16)"],[1,"rgba(186,255,243,0.05)"]]),48),Mn(n,s,"C919",10.55,.3,1.16,{fill:"#0a2e4d",weight:800,style:"italic",letterSpacing:.01}),Mn(n,s,"中国商飞",13.12,.305,.355,{fill:"#104b72",weight:600,family:Mr,letterSpacing:.13}),Mn(n,s,"COMAC",13.12,.352,.21,{fill:"#0d7d95",weight:600,letterSpacing:.42,family:Er}),Mn(n,s,"B-001A",-12.9,.398,.25,{fill:"#0c3658",weight:600,letterSpacing:.12,alpha:.92})}function rM(n){j0(n);for(let e of[-1,1]){let t=r=>.511+.005*Math.sin((r+19.45)*.17);li(n,e,-9.8,15.7,t,r=>t(r)+.0048,(r=>Xn(n,-9.8,15.7,[[0,"rgba(30,79,146,0)"],[.14,`rgba(30,79,146,${r})`],[.78,`rgba(30,79,146,${r})`],[1,"rgba(30,79,146,0)"]]))(.9),70);let s=Xn(n,-8.5,15.2,[[0,"rgba(208,31,51,0)"],[.15,"rgba(208,31,51,0.9)"],[.78,"rgba(208,31,51,0.9)"],[1,"rgba(208,31,51,0)"]]);li(n,e,-8.5,15.2,r=>t(r)+.0095,r=>t(r)+.0127,s,70),Mn(n,e,"中國東方航空",11.35,.29,.58,{fill:"#cf2034",weight:700,family:Mr,letterSpacing:.07}),Mn(n,e,"CHINA EASTERN",11.35,.386,.34,{fill:"#1b4b94",weight:700,letterSpacing:.105,family:Er}),Mn(n,e,"C919",16.95,.53,.275,{fill:"#162b39",weight:700,style:"italic",alpha:.9}),Mn(n,e,"COMAC C919",-13.05,.322,.27,{fill:"#1a3c5d",weight:600,letterSpacing:.08}),Mn(n,e,"B-919A",-12.95,.402,.27,{fill:"#142c3c",weight:600,letterSpacing:.12})}}function oM(n){iM(n);let e=a=>.765+.1*Math.sin((a+6)*.14)-.0125*(a+5),t=a=>.021+.022*(.5+.5*Math.sin(a*.233+1.1)),i=a=>.84+.085*Math.sin(a*.13+.6),s=a=>.633+.074*Math.sin(a*.2+.9)+.0036*(a+5),r=zd(919),o=Array.from({length:150},()=>({x:qn(-18.9,18.9,r()),f:qn(.35,.965,r()),r:qn(.8,2.6,r()),a:qn(.14,.55,r())}));for(let a of[-1,1]){li(n,a,-38.9/2,38.9/2,i,l=>i(l)+.135+.035*Math.sin(l*.31+.2),Xn(n,-38.9/2,38.9/2,[[0,"rgba(39,158,176,0.16)"],[.3,"rgba(39,170,188,0.35)"],[.62,"rgba(45,190,204,0.5)"],[.9,"rgba(39,158,176,0.12)"],[1,"rgba(39,158,176,0)"]]),110);for(let l=0;l<5;l++){let h=u=>.845+l*.022+.019*Math.sin(u*.26+l*.72);li(n,a,-38.9/2,38.9/2,h,u=>h(u)+.0032,Xn(n,-38.9/2,38.9/2,[[0,"rgba(236,194,126,0)"],[.28,`rgba(236,194,126,${.28-l*.035})`],[.66,`rgba(236,194,126,${.32-l*.04})`],[1,"rgba(236,194,126,0)"]]),100)}li(n,a,-38.9/2,38.9/2,s,l=>s(l)+.012+.006*Math.sin(l*.4),Xn(n,-38.9/2,38.9/2,[[0,"rgba(225,105,83,0)"],[.15,"rgba(229,111,86,0.72)"],[.7,"rgba(229,111,86,0.8)"],[1,"rgba(229,111,86,0)"]]),100),li(n,a,-38.9/2,38.9/2,e,l=>e(l)+t(l),Xn(n,-38.9/2,38.9/2,[[0,"rgba(184,127,67,0)"],[.06,"rgba(214,157,89,0.82)"],[.32,"#efc98b"],[.56,"#e4b46e"],[.82,"#f2cf93"],[.97,"rgba(228,180,110,0)"],[1,"rgba(228,180,110,0)"]]),120),li(n,a,-38.9/2,38.9/2,l=>e(l)-.031,l=>e(l)-.024,Xn(n,-38.9/2,38.9/2,[[0,"rgba(240,204,148,0)"],[.12,"rgba(240,204,148,0.58)"],[.85,"rgba(240,204,148,0.58)"],[1,"rgba(240,204,148,0)"]]),110),li(n,a,-38.9/2,38.9/2,l=>e(l)+t(l)*.36,l=>e(l)+t(l)*.44,Xn(n,-38.9/2,38.9/2,[[0,"rgba(255,245,212,0)"],[.25,"rgba(255,247,219,0.36)"],[.8,"rgba(255,247,219,0.34)"],[1,"rgba(255,245,212,0)"]]),110);for(let l of o)n.globalAlpha=l.a*(a===-1?.85:1),n.fillStyle="#f0cf97",n.beginPath(),n.arc(Yt(l.x),Ut(a,l.f),l.r,0,Math.PI*2),n.fill();n.globalAlpha=1;let c=Xn(n,7.2,14,[[0,"#f8e7c4"],[.45,"#f4d8a6"],[1,"#e8bd7b"]]);Mn(n,a,"C919",10.7,.295,1.16,{fill:c,weight:700,style:"italic",letterSpacing:.015}),Mn(n,a,"云锦",13,.3,.52,{fill:"#f2d6a3",weight:600,family:Mr,letterSpacing:.2}),Mn(n,a,"YUNJIN  ·  CONCEPT",13,.36,.18,{fill:"rgba(238,207,158,0.78)",weight:500,letterSpacing:.23,family:Er}),Mn(n,a,"B-919Y",-12.9,.39,.25,{fill:"#f1d4a0",weight:600,letterSpacing:.12,alpha:.9})}}function aM(n,e){let t=e==="brocade"?.42:.26,i=n.createLinearGradient(0,0,0,Bt*.105);i.addColorStop(0,`rgba(2,15,23,${t})`),i.addColorStop(1,"rgba(2,15,23,0)"),n.fillStyle=i,n.fillRect(0,0,pn,Bt*.105),i=n.createLinearGradient(0,Bt,0,Bt*.895),i.addColorStop(0,`rgba(2,15,23,${t})`),i.addColorStop(1,"rgba(2,15,23,0)"),n.fillStyle=i,n.fillRect(0,Bt*.895,pn,Bt*.105),i=n.createLinearGradient(0,0,pn*.105,0),i.addColorStop(0,"rgba(3,18,28,0.28)"),i.addColorStop(.45,"rgba(3,18,28,0.1)"),i.addColorStop(1,"rgba(3,18,28,0)"),n.fillStyle=i,n.fillRect(0,0,pn*.105,Bt),i=n.createLinearGradient(pn,0,pn*.92,0),i.addColorStop(0,"rgba(3,18,28,0.14)"),i.addColorStop(1,"rgba(3,18,28,0)"),n.fillStyle=i,n.fillRect(pn*.92,0,pn*.08,Bt),i=n.createLinearGradient(0,Bt*.34,0,Bt*.66),i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.5,e==="brocade"?"rgba(190,240,255,0.055)":"rgba(255,255,255,0.11)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,Bt*.34,pn,Bt*.32)}function Q0(n){return n==="brocade"?{stroke:"rgba(236,204,150,0.55)",fill:"rgba(255,255,255,0.035)",handle:"rgba(245,213,166,0.9)",window:"#0a1420",seam:"rgba(188,226,234,0.10)"}:{stroke:"rgba(29,55,72,0.48)",fill:"rgba(255,255,255,0.10)",handle:"rgba(27,49,63,0.82)",window:"#132735",seam:"rgba(19,48,64,0.11)"}}var Gs=(n,e)=>X0(n,e),Y0=1.85;function Ro(n,e,t=3.46){let i=Gs(n,t+e),s=Gs(n,t);return{f:(i+s)/2,h:(s-i)/ms}}var En={x0:12.88,pitch:.5288,count:43,exitSlots:[16,17,18,19],y:3.46+.98,w:.23,h:.33},Xa=n=>En.x0-n*En.pitch,Nh=[{id:"fwd",x:14.5,w:.88,kind:"door",...Ro(14.5,Y0)},{id:"aft",x:-11.22,w:.86,kind:"door",...Ro(-11.22,Y0)},{id:"exit1",x:Xa(16.5),w:.54,kind:"exit",...Ro(Xa(16.5),.98,En.y-.49)},{id:"exit2",x:Xa(18.5),w:.54,kind:"exit",...Ro(Xa(18.5),.98,En.y-.49)}],lM=[{x:10.1,w:1.82,...Ro(10.1,1.24,2.09)},{x:-3.2,w:1.82,...Ro(-3.2,1.2,2.21)}];function em(n){for(let e=0;e<En.count;e++){if(En.exitSlots.includes(e))continue;let t=Xa(e);n(t,Gs(t,En.y))}}var Gd={sillY:4.38,browY:4.94,post:.014,pillar:{top:[17.42,4.94],base:[17.8,4.38]},side:{frontBottom:[17.71,4.39],aftBottom:[16.43,4.26],aftTop:[16.71,4.81],frontTop:[17.25,4.925]}};function q0(n,e,t,i=10){let s=[];for(let r=0;r<=i;r++){let o=qn(e,t,r/i);s.push([o,Math.max(Gd.post,Gs(o,n))])}return s}function $0(n,e,t=6){let i=[];for(let s=0;s<=t;s++){let r=s/t,o=qn(n[0],e[0],r);i.push([o,Gs(o,qn(n[1],e[1],r))])}return i}function Z0(n){let e=17,t=19.4;for(let i=0;i<40;i++){let s=(e+t)/2;Wa(s)>n?e=s:t=s}return(e+t)/2}var zs=(()=>{let n=Gd,e=Z0(n.browY)-.02,t=Z0(n.sillY)-.02,i=[...q0(n.browY,e,n.pillar.top[0],9),...q0(n.sillY,n.pillar.base[0],t,14)],s=n.side,r=[...$0(s.frontBottom,s.aftBottom,8),...$0(s.aftTop,s.frontTop,5)];return{windshield:i,side:r,xBrow:e,xSill:t}})();function Hd(n,e,t,i=16){nM(n,e.map(s=>J0(null,s,t)),i)}function cM(n,e){let t=Q0(e);n.save(),n.lineWidth=1.5,n.strokeStyle=t.seam;for(let i of[-1,1]){for(let s of[-16,-10.8,-6.7,-3.4,4.6,8.25,12,15.25,16.1])n.beginPath(),n.moveTo(Yt(s),Ut(i,.12)),n.lineTo(Yt(s),Ut(i,.92)),n.stroke();n.beginPath();for(let s=0;s<=40;s++){let r=qn(-18.6,18.6,s/40),o=.79+.008*Math.sin(r*.35),a=Yt(r),c=Ut(i,o);s===0?n.moveTo(a,c):n.lineTo(a,c)}n.stroke()}n.restore()}function hM(n,e){let t=En.w*Hs,i=En.h*ms*Co,s=e==="brocade";for(let r of[-1,1])em((o,a)=>{let c=Yt(o),l=Ut(r,a);if(n.save(),s&&(n.shadowColor="rgba(255,195,105,0.55)",n.shadowBlur=14),Yn(n,c-t/2,l-i/2,t,i,t*.42),s){let h=n.createLinearGradient(0,l-i/2,0,l+i/2);h.addColorStop(0,"#ffe9b7"),h.addColorStop(.5,"#eab768"),h.addColorStop(1,"#8c5a26"),n.fillStyle=h}else{let h=n.createLinearGradient(c-t/2,l-i/2,c+t/2,l+i/2);h.addColorStop(0,"#42576a"),h.addColorStop(.28,"#1d3142"),h.addColorStop(1,"#09131c"),n.fillStyle=h}n.fill(),n.restore(),n.lineWidth=1.5,n.strokeStyle=s?"rgba(248,225,179,0.52)":"rgba(124,148,163,0.52)",n.stroke(),n.save(),n.strokeStyle=s?"rgba(255,248,220,0.5)":"rgba(205,229,242,0.33)",n.lineWidth=Math.max(1,t*.06),n.beginPath(),n.moveTo(c-t*.2,l-i*.23),n.lineTo(c+t*.05,l-i*.26),n.stroke(),n.restore()})}function uM(n,e){let t=Q0(e),i=e==="brocade";for(let s of[-1,1])for(let r of Nh){let o=r.kind==="door",a=r.w*Hs,c=r.h*ms*Co,l=Yt(r.x),h=Ut(s,r.f);Yn(n,l-a/2,h-c/2,a,c,o?11:9),n.fillStyle=t.fill,n.fill(),n.lineWidth=o?2.4:2,n.strokeStyle=t.stroke,n.stroke(),Yn(n,l-a*.44,h-c*.45,a*.88,c*.9,7),n.lineWidth=1,n.strokeStyle=i?"rgba(243,212,165,0.2)":"rgba(42,68,84,0.2)",n.stroke();let u=Ut(s,Gs(r.x,En.y+(o?.2:0))),d=(o?.2:En.w)*Hs,f=(o?.24:En.h)*ms*Co;Yn(n,l-d/2,u-f/2,d,f,d*.42),n.fillStyle=i?"#f4cd8e":t.window,i?(n.save(),n.shadowColor="rgba(255,198,112,0.5)",n.shadowBlur=10,n.fill(),n.restore()):n.fill(),n.lineWidth=1,n.strokeStyle=i?"rgba(255,238,198,0.5)":"rgba(201,225,238,0.34)",n.stroke();let p=Ut(s,r.f+(o?.2:.3)*(r.h*ms)),_=a*(o?.23:.28);Yn(n,l-a*.3-_/2,p-Math.max(2.5,c*.016),_,Math.max(5,c*.032),3),n.fillStyle=t.handle,n.fill(),o&&(n.fillStyle=i?"rgba(236,204,150,0.4)":"rgba(60,76,88,0.5)",n.fillRect(l-a*.52,h+(s>0?c/2-2:-c/2-3),a*1.04,5))}for(let s of lM){let r=s.w*Hs,o=s.h*ms*Co,a=Yt(s.x),c=Ut(1,s.f);Yn(n,a-r/2,c-o/2,r,o,8),n.fillStyle=i?"rgba(5,21,32,0.16)":"rgba(255,255,255,0.06)",n.fill(),n.lineWidth=1.8,n.strokeStyle=i?"rgba(236,204,150,0.35)":"rgba(35,58,73,0.32)",n.stroke();let l=Ut(1,s.f+.3*s.h*ms);Yn(n,a+r*.26,l-3,r*.14,6,3),n.fillStyle=t.handle,n.fill()}}function dM(n,e){let t={comac:{stroke:"rgba(24,42,54,0.82)",dim:"rgba(6,15,22,0.92)"},chinaEastern:{stroke:"rgba(24,42,54,0.82)",dim:"rgba(6,15,22,0.92)"},brocade:{stroke:"rgba(238,208,158,0.8)",dim:"rgba(4,13,22,0.94)"}}[e];for(let a of[-1,1]){for(let l of[zs.windshield,zs.side]){let h=l.map(g=>J0(null,g,a));Hd(n,l,a);let u=h.map(g=>g.y),d=h.map(g=>g.x),f=n.createLinearGradient(Math.max(...d),0,Math.min(...d),0);f.addColorStop(0,"#5f8198"),f.addColorStop(.25,"#2d4a5e"),f.addColorStop(.65,"#0e2231"),f.addColorStop(1,"#050e16"),n.fillStyle=f,n.fill(),n.lineWidth=4,n.strokeStyle=t.dim,n.stroke(),n.lineWidth=1.5,n.strokeStyle=t.stroke,n.stroke(),n.save(),Hd(n,l,a),n.clip(),n.strokeStyle="rgba(214,240,250,0.2)",n.lineWidth=6,n.beginPath();let p=Math.min(...d),_=Math.max(...d);n.moveTo(qn(p,_,.25),a>0?Math.max(...u):Math.min(...u)),n.lineTo(qn(p,_,.6),a>0?Math.min(...u):Math.max(...u)),n.stroke(),n.restore()}let c=zs.xSill;n.strokeStyle="rgba(4,10,15,0.85)",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(Yt(c-.04),Ut(a,.03)),n.lineTo(Yt(c-.46),Ut(a,Gs(c-.46,Gd.sillY)-.025)),n.stroke()}n.save(),n.lineWidth=1.6,n.strokeStyle=e==="brocade"?"rgba(236,204,150,0.35)":"rgba(35,58,73,0.3)";let i=Yt(16.1),s=Yt(16.72),r=Ut(1,.07),o=Ut(1,.2);Yn(n,i,r,s-i,o-r,9),n.stroke(),n.restore()}function fM(n,e,t,i=.68){let s=i*Hs,r=Ut(1,t);for(let o of[-1,1]){let a=Ut(o,t);n.save(),n.translate(Yt(e)-s/2,a-s/2),Yn(n,0,0,s,s,s*.1),n.fillStyle="#cf2034",n.fill(),n.strokeStyle="rgba(255,236,232,0.6)",n.lineWidth=2,n.stroke(),n.restore(),Mn(n,o,"全球首架",e,t-.025*i/.68,.235,{fill:"#fff6ef",weight:700,family:Mr,letterSpacing:.02}),Mn(n,o,"THE WORLD’S FIRST C919",e,t+.038*i/.68,.072,{fill:"rgba(255,244,236,0.92)",weight:700,family:Er,letterSpacing:.04})}}function tm(n=8,e=15.9){let i=gs(pn*.5,Bt*.5),s=i.getContext("2d");s.scale(.5,.5);let r=Yt(e),o=s.createLinearGradient(0,0,0,Bt);o.addColorStop(0,"#d8d6d0"),o.addColorStop(.36,"#ecebe6"),o.addColorStop(.5,"#eeede8"),o.addColorStop(.64,"#ecebe6"),o.addColorStop(1,"#d8d6d0"),s.fillStyle=o,s.fillRect(0,0,r,Bt);for(let u of[-1,1]){let d=Ut(u,.5),f=Ut(u,.62);s.fillStyle="#9aa3a8",s.fillRect(0,Math.min(d,f),r,Math.abs(f-d))}let a=s.createLinearGradient(0,0,0,Bt);a.addColorStop(0,"#aaa59c"),a.addColorStop(.24,"#c4bfb5"),a.addColorStop(.5,"#cfcac0"),a.addColorStop(.76,"#c4bfb5"),a.addColorStop(1,"#aaa59c"),s.fillStyle=a,s.fillRect(r,0,pn-r,Bt);let c=En.w*Hs,l=En.h*ms*Co;for(let u of[-1,1]){em((d,f)=>{let p=Yt(d),_=Ut(u,f);Yn(s,p-c*.85,_-l*.72,c*1.7,l*1.44,c*.7),s.fillStyle="#c9c7c0",s.fill(),Yn(s,p-c/2,_-l/2,c,l,c*.45);let g=s.createLinearGradient(0,_-l/2,0,_+l/2);g.addColorStop(0,u>0?"#9fd0ee":"#d9eefa"),g.addColorStop(1,u>0?"#d9eefa":"#9fd0ee"),s.fillStyle=g,s.fill()});for(let d of Nh){let f=d.kind==="door",p=d.w*Hs,_=d.h*ms*Co,g=Yt(d.x),m=Ut(u,d.f);Yn(s,g-p/2,m-_/2,p,_,10),s.fillStyle=f?"#d4d9dc":"#dfe3e2",s.fill(),s.lineWidth=6,s.strokeStyle=f?"#c43b3b":"#e0a73a",s.stroke();let y=Ut(u,Gs(d.x,En.y+(f?.2:0)));Yn(s,g-c/2,y-l/2,c,l,c*.45),s.fillStyle="#b9def3",s.fill()}}s.save(),s.globalCompositeOperation="destination-out",s.fillStyle="#000";for(let u of[-1,1])for(let d of[zs.windshield,zs.side])Hd(s,d,u),s.fill();s.restore();let h=_s(i,{anisotropy:n,srgb:!0});return h.wrapS=Xt,h.wrapT=Xt,h}function nm(n,e=8){let t=gs(pn,Bt),i=t.getContext("2d");n==="comac"?sM(i):n==="chinaEastern"?rM(i):oM(i),aM(i,n),cM(i,n),hM(i,n),dM(i,n),uM(i,n),n==="chinaEastern"&&fM(i,15.62,.6,.68);let s=_s(t,{anisotropy:e,srgb:!0});return s.wrapS=Xt,s.wrapT=Xt,s.anisotropy=e,s}function pM(n,e,t,i,s,r,o=1){n.save(),n.translate(e,t),n.scale(i,i),n.globalAlpha*=o,n.fillStyle=r,n.beginPath(),n.moveTo(-110,28),n.bezierCurveTo(-70,-20,-15,-55,65,-70),n.bezierCurveTo(30,-38,-15,0,-55,44),n.bezierCurveTo(-76,48,-95,40,-110,28),n.closePath(),n.fill(),n.fillStyle=s,n.beginPath(),n.moveTo(-75,42),n.bezierCurveTo(-30,0,30,-35,105,-48),n.bezierCurveTo(58,-11,12,33,-30,64),n.bezierCurveTo(-48,66,-64,56,-75,42),n.closePath(),n.fill(),n.restore()}function mM(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="#1d5298",n.beginPath(),n.moveTo(-.06,.2),n.bezierCurveTo(-.28,-.02,-.54,-.38,-.94,-.52),n.bezierCurveTo(-.66,-.1,-.38,.22,-.04,.42),n.closePath(),n.fill(),n.fillStyle="#d52236",n.beginPath(),n.moveTo(.06,.2),n.bezierCurveTo(.28,-.02,.54,-.38,.94,-.52),n.bezierCurveTo(.66,-.1,.38,.22,.04,.42),n.closePath(),n.fill(),n.fillStyle="#1d5298",n.beginPath(),n.moveTo(-.03,.32),n.bezierCurveTo(-.12,.55,-.32,.72,-.56,.82),n.bezierCurveTo(-.26,.78,-.06,.62,.05,.43),n.closePath(),n.fill(),n.fillStyle="#d52236",n.beginPath(),n.moveTo(.03,.32),n.bezierCurveTo(.12,.55,.32,.72,.56,.82),n.bezierCurveTo(.26,.78,.06,.62,-.05,.43),n.closePath(),n.fill(),n.fillStyle="#f8f8f5",n.beginPath(),n.arc(0,.08,.095,0,Math.PI*2),n.fill(),n.restore()}function Bd(n,e,t,i,s,r=1,o=7){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle=s,n.globalAlpha*=r,n.lineWidth=o/Math.max(i,1),n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(-1.05,.5),n.bezierCurveTo(-1.35,.02,-.88,-.25,-.56,.03),n.bezierCurveTo(-.68,-.48,-.04,-.72,.22,-.34),n.bezierCurveTo(.53,-.78,1.17,-.47,.94,-.05),n.bezierCurveTo(1.44,-.06,1.46,.54,.9,.58),n.bezierCurveTo(.42,.62,.03,.58,-.35,.56),n.stroke(),n.beginPath(),n.arc(.36,.17,.25,Math.PI*.25,Math.PI*1.8),n.stroke(),n.restore()}function ks(n,e,t,i,s,r={}){let{fill:o="#ffffff",weight:a=700,style:c="normal",family:l=Er,spacing:h=0,stroke:u=null,lineWidth:d=0}=r;n.save(),n.font=`${c} ${a} ${s}px ${l}`,n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing=`${h}px`),u&&(n.strokeStyle=u,n.lineWidth=d,n.lineJoin="round",n.strokeText(e,t,i)),n.fillStyle=o,n.fillText(e,t,i),n.restore()}function im(n,e=8){let s=gs(768,1024),r=s.getContext("2d");if(r.clearRect(0,0,768,1024),n==="comac")pM(r,384,170,1.02,"#f4fcfa","#a1ded8"),ks(r,"C919",384,500,230,{fill:"#f7fdfb",weight:800,style:"italic",spacing:2}),ks(r,"COMAC",384,664,54,{fill:"rgba(239,253,249,0.94)",weight:600,spacing:15}),ks(r,"中国商飞",384,728,44,{fill:"rgba(236,252,248,0.82)",weight:600,family:Mr,spacing:12}),r.save(),r.globalAlpha=.16,r.strokeStyle="#d6fff7",r.lineWidth=3,r.beginPath(),r.moveTo(70,840),r.bezierCurveTo(240,790,520,790,700,840),r.stroke(),r.restore();else if(n==="chinaEastern")mM(r,384,395,228),ks(r,"中國東方航空",384,688,42,{fill:"#1b4b94",weight:600,family:Mr,spacing:9}),ks(r,"CHINA EASTERN",384,748,43,{fill:"#1f4d91",weight:700,spacing:7}),r.save(),r.strokeStyle="rgba(206,32,52,0.7)",r.lineWidth=4,r.beginPath(),r.moveTo(274,792),r.lineTo(494,792),r.stroke(),r.restore();else{Bd(r,165,785,92,"#e3b369",.34,5),Bd(r,610,800,82,"#e3b369",.26,5),Bd(r,384,185,66,"#f0d39c",.85,4),ks(r,"云锦",384,306,84,{fill:"#f3d9a5",weight:600,family:Mr,spacing:20});let a=r.createLinearGradient(200,0,570,0);a.addColorStop(0,"#f6e3bb"),a.addColorStop(.5,"#edc481"),a.addColorStop(1,"#dca75b"),ks(r,"C919",384,540,220,{fill:a,weight:800,style:"italic",spacing:2}),ks(r,"YUNJIN  ·  C919",384,692,40,{fill:"rgba(240,214,166,0.8)",weight:500,spacing:9}),r.save(),r.strokeStyle="rgba(235,194,128,0.45)",r.lineWidth=3,r.beginPath(),r.moveTo(170,740),r.lineTo(598,740),r.stroke(),r.restore()}let o=_s(s,{anisotropy:e,srgb:!0});return o.wrapS=Xt,o.wrapT=Xt,o.anisotropy=e,o}function sm(n=8){let e=gs(512,128),t=e.getContext("2d");t.clearRect(0,0,512,128),t.font=`700 60px ${Er}`,t.textAlign="center",t.textBaseline="middle","letterSpacing"in t&&(t.letterSpacing="5px"),t.fillStyle="#163244",t.fillText("LEAP-1C",256,57),t.fillStyle="rgba(21,158,151,0.88)",t.fillRect(124,98,264,4);let i=_s(e,{anisotropy:n,srgb:!0});return i.wrapS=Xt,i.wrapT=Xt,i}function rm(n=8){let t=gs(1024,1024),i=t.getContext("2d"),s=i.createRadialGradient(1024*.5,1024*.48,20,1024*.5,1024*.5,1024*.55);s.addColorStop(0,"#1d3d49"),s.addColorStop(.32,"#122f3c"),s.addColorStop(.7,"#0b202b"),s.addColorStop(1,"#06141c"),i.fillStyle=s,i.fillRect(0,0,1024,1024);let r=zd(190919);for(let a=0;a<1600;a++){let c=r()*1024,l=r()*1024,h=r()*.035;i.fillStyle=r()>.5?`rgba(175,226,231,${h})`:`rgba(0,8,12,${h*1.5})`,i.fillRect(c,l,1+r()*2,1+r()*2)}for(let a of[.22,.34,.47])i.beginPath(),i.arc(1024/2,1024/2,1024*a,0,Math.PI*2),i.strokeStyle="rgba(152,220,219,0.055)",i.lineWidth=2,i.stroke();let o=_s(t,{anisotropy:n,srgb:!0});return o.wrapS=Xt,o.wrapT=Xt,o}function K0(n,e,t,i,s,r,o=1,a=`500 25px ${kd}`){n.save(),n.font=a,n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing="4px");let c=[...e].map(u=>n.measureText(u).width+4),h=-c.reduce((u,d)=>u+d,0)/2;[...e].forEach((u,d)=>{let f=c[d],p=h+f/2,_=r+o*p/s,g=t+Math.cos(_)*s,m=i+Math.sin(_)*s;n.save(),n.translate(g,m),n.rotate(_+(o>0?Math.PI/2:-Math.PI/2)),n.fillText(u,0,0),n.restore(),h+=f}),n.restore()}function om(n=8){let t=gs(2048,2048),i=t.getContext("2d"),s=2048/2,r=2048/2,o=2048*.5;i.clearRect(0,0,2048,2048);let a=i.createRadialGradient(s,r,o*.72,s,r,o);a.addColorStop(0,"rgba(90,215,201,0)"),a.addColorStop(.86,"rgba(90,215,201,0.055)"),a.addColorStop(.965,"rgba(90,215,201,0.14)"),a.addColorStop(1,"rgba(90,215,201,0)"),i.fillStyle=a,i.fillRect(0,0,2048,2048);let c="rgba(166,236,227,",l=[[.965,4,.58],[.935,1.5,.32],[.895,1.5,.22],[.78,1.5,.26],[.748,1,.14],[.32,1.5,.22],[.3,1,.12]];for(let[u,d,f]of l)i.beginPath(),i.arc(s,r,o*u,0,Math.PI*2),i.strokeStyle=c+f+")",i.lineWidth=d,i.stroke();i.save(),i.setLineDash([4,14]),i.beginPath(),i.arc(s,r,o*.845,0,Math.PI*2),i.strokeStyle=c+"0.25)",i.lineWidth=2,i.stroke(),i.restore();for(let u=0;u<180;u++){let d=u%15===0,f=u%5===0,p=u/180*Math.PI*2-Math.PI/2,_=o*.967,g=o*(d?.997:f?.987:.978);i.beginPath(),i.moveTo(s+Math.cos(p)*_,r+Math.sin(p)*_),i.lineTo(s+Math.cos(p)*g,r+Math.sin(p)*g),i.strokeStyle=c+(d?"0.68":f?"0.42":"0.22")+")",i.lineWidth=d?4:2,i.stroke()}i.strokeStyle=c+"0.12)",i.lineWidth=2,i.beginPath(),i.moveTo(s-o*.925,r),i.lineTo(s+o*.925,r),i.moveTo(s,r-o*.925),i.lineTo(s,r+o*.925),i.stroke(),i.fillStyle=c+"0.55)",K0(i,"C919  //  INTERACTIVE AIRFRAME STUDY",s,r,o*.872,-Math.PI/2,1),K0(i,"LENGTH 38.90 M   ·   WINGSPAN 35.80 M   ·   HEIGHT 11.95 M   ·   RANGE 4,075–5,555 KM",s,r,o*.889,Math.PI/2,-1,`500 23px ${kd}`),i.font=`600 28px ${kd}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=c+"0.62)",i.fillText("NOSE",s+o*.825,r),i.fillText("TAIL",s-o*.825,r),i.fillText("PORT",s,r+o*.825),i.fillText("STBD",s,r-o*.825);for(let u=0;u<36;u++){let d=u/36*Math.PI*2;i.beginPath(),i.moveTo(s+Math.cos(d)*o*.748,r+Math.sin(d)*o*.748),i.lineTo(s+Math.cos(d)*o*.77,r+Math.sin(d)*o*.77),i.strokeStyle=c+"0.26)",i.lineWidth=2,i.stroke()}let h=_s(t,{anisotropy:n,srgb:!0});return h.wrapS=Xt,h.wrapT=Xt,h}function Uh(){let e=gs(128,128),t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.15,"rgba(255,255,255,0.9)"),i.addColorStop(.38,"rgba(255,255,255,0.32)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),_s(e,{srgb:!1,anisotropy:1})}function Oh(n=1){let i=gs(512,256),s=i.getContext("2d"),r=zd(n*9973+17);s.clearRect(0,0,512,256),s.save(),s.filter="blur(4px)";for(let o=0;o<16;o++){let a=qn(64,448,o/15)+(r()-.5)*20,c=65+r()*38,l=s.createRadialGradient(a,182,0,a,182,c);l.addColorStop(0,"rgba(255,255,255,0.32)"),l.addColorStop(.55,"rgba(250,253,255,0.13)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.save(),s.translate(a,182),s.scale(1.45,.55),s.fillStyle=l,s.beginPath(),s.arc(0,0,c,0,Math.PI*2),s.fill(),s.restore()}for(let o=0;o<24;o++){let a=r(),c=1-Math.pow(Math.abs(a*2-1),1.5),l=95+a*322+(r()-.5)*26,h=(36+r()*40)*(.62+c*.68),u=162-c*(30+r()*65),d=s.createRadialGradient(l-h*.15,u-h*.2,0,l,u,h);d.addColorStop(0,"rgba(255,255,255,0.8)"),d.addColorStop(.42,"rgba(252,254,255,0.46)"),d.addColorStop(.8,"rgba(247,252,255,0.1)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.beginPath(),s.arc(l,u,h,0,Math.PI*2),s.fill()}return s.restore(),_s(i,{srgb:!0,anisotropy:2})}function am(){let e=gs(256,256),t=e.getContext("2d"),i=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return i.addColorStop(0,"rgba(255,250,236,1)"),i.addColorStop(.12,"rgba(255,241,205,0.9)"),i.addColorStop(.32,"rgba(255,223,166,0.3)"),i.addColorStop(.65,"rgba(255,212,154,0.08)"),i.addColorStop(1,"rgba(255,210,160,0)"),t.fillStyle=i,t.fillRect(0,0,256,256),_s(e,{srgb:!0,anisotropy:1})}var Ka=3.46;var wr=15.9,Lo=-12.66,Sr=.0254,Bh=n=>Nh.find(e=>e.id===n),Ya=Bh("fwd"),Tr=Bh("aft"),lm=[Bh("exit1"),Bh("exit2")],qa={x0:Tr.x+Tr.w/2+.06,x1:Tr.x+Tr.w/2+1},Po={x0:Lo+.06,x1:Tr.x-Tr.w/2-.1},$a=new xt;function Wd(n,e){let t=new We(n,e);return t.castShadow=!1,t.receiveShadow=!1,t.userData.noOcclude=!0,t}function Ln(n,e,[t,i,s],[r,o,a],c=0,l=0){let h=Wd(new _t(t,i,s),e);return h.position.set(r,o,a),h.rotation.set(0,l,c),n.add(h),h}function cm(){let n=(e,t=.7,i=.05,s={})=>new Ge({color:e,roughness:t,metalness:i,...s});return{carpet:n(3425886,.95,0,{emissive:791840,emissiveIntensity:.4}),aisleCarpet:n(5203588,.95,0,{emissive:1055786,emissiveIntensity:.4}),seatY:n(2576783,.82,0,{emissive:728893,emissiveIntensity:.45}),seatJ:n(8084037,.55,.05,{emissive:2759184,emissiveIntensity:.35}),headrest:n(15525590,.8,0,{emissive:3157026,emissiveIntensity:.3}),seatFrame:n(9344927,.42,.6),armrest:n(3883336,.6,.2),galley:n(13883354,.34,.55,{emissive:2106408,emissiveIntensity:.3}),galleyPanel:n(15658730,.6,.05,{emissive:2763304,emissiveIntensity:.3}),trolley:n(11449787,.4,.6),lav:n(15921644,.55,.02,{emissive:2894632,emissiveIntensity:.3}),lavDoor:n(13223096,.6,.02),partition:n(15065560,.7,.02,{emissive:2696991,emissiveIntensity:.3}),curtain:n(2241615,.9,0),exitStrip:new Rt({color:15775045,toneMapped:!1}),doorStrip:new Rt({color:14702415,toneMapped:!1}),deckFloor:n(3817284,.95,.02),panel:n(3814703,.62,.2),pedestal:n(2763823,.6,.25),leverWhite:n(15000800,.45,.05,{emissive:2763304,emissiveIntensity:.3}),cutoff:n(13116190,.45,.05,{emissive:3803142,emissiveIntensity:.4}),coaming:n(1448220,.95,.05),panelLight:n(3818315,.58,.25),console:n(3094077,.6,.22),pilotSeat:n(4014922,.72,.05,{emissive:1119255,emissiveIntensity:.4}),seatCream:n(14273716,.6,.02,{emissive:3025442,emissiveIntensity:.35}),pilotSheep:n(13223615,.98,0,{emissive:2631466,emissiveIntensity:.3}),consoleLight:n(10331047,.6,.22,{emissive:1382426,emissiveIntensity:.3}),metal:n(10134699,.35,.8),black:n(1119255,.5,.2),grip:n(1711393,.65,.1),warning:new Rt({color:16726832,toneMapped:!1}),caution:new Rt({color:16756768,toneMapped:!1}),hudGlass:new bn({color:10479816,roughness:.05,metalness:0,transmission:0,transparent:!0,opacity:.22,side:ct,depthWrite:!1})}}var Vd=class{constructor(){this.parts=new Map}add(e,t,i,s){this.parts.has(e)||this.parts.set(e,{geo:t,mat:i,matrices:[]}),this.parts.get(e).matrices.push(s.clone())}build(e){for(let{geo:t,mat:i,matrices:s}of this.parts.values()){let r=new Hn(t,i,s.length);s.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=!1,r.receiveShadow=!1,r.userData.noOcclude=!0,e.add(r)}}};function Za(n,e,t,i=0){return $a.position.set(n,e,t),$a.rotation.set(0,0,i),$a.scale.set(1,1,1),$a.updateMatrix(),$a.matrix}var Fh={economy:{depth:.46,cushionY:.43,cushionT:.1,backH:.74,backT:.08,tilt:.2,arm:.05},business:{depth:.56,cushionY:.44,cushionT:.14,backH:.86,backT:.12,tilt:.24,arm:.12}};function gM(){let n=new Map;return(e,t)=>(n.has(e)||n.set(e,t()),n.get(e))}function _M(n,e,t,i,s,r,o,a){let c=Fh[i],l=Ka,h=i==="business"?t.seatJ:t.seatY,u=o+c.arm,d=[o+c.arm/2],f=[];for(let y of r){let x=u+y/2;f.push(x),u+=y+c.arm,d.push(u-c.arm/2)}let p=a;for(let y=0;y<r.length;y++){let x=r[y],v=p*f[y],T=`${i}-${x.toFixed(3)}`,S=e(`c-${T}`,()=>new _t(c.depth,c.cushionT,x));n.add(`c-${T}`,S,h,Za(s,l+c.cushionY,v));let C=e(`b-${T}`,()=>new _t(c.backT,c.backH,x)),D=s-c.depth/2,E=l+c.cushionY+c.cushionT/2;n.add(`b-${T}`,C,h,Za(D-Math.sin(c.tilt)*c.backH*.5-c.backT/2,E+Math.cos(c.tilt)*c.backH*.5,v,c.tilt));let b=e(`h-${T}`,()=>new _t(c.backT+.012,.2,x*.84));n.add(`h-${T}`,b,t.headrest,Za(D-Math.sin(c.tilt)*(c.backH-.12)-c.backT/2+.004,E+Math.cos(c.tilt)*(c.backH-.12),v,c.tilt))}let _=e(`arm-${i}`,()=>new _t(c.depth*.9,.05,c.arm*(i==="business"?.9:1)));for(let y of d)n.add(`arm-${i}`,_,t.armrest,Za(s-.02,l+.64,p*y));let g=d[d.length-1]-d[0],m=e(`leg-${i}-${g.toFixed(2)}`,()=>new _t(c.depth*.7,.05,g));return n.add(`leg-${i}-${g.toFixed(2)}`,m,t.seatFrame,Za(s,l+.2,p*(d[0]+g/2))),d[d.length-1]}function hm(n,e,t){let i=new Ve;i.name=`cabin-layout-${e.id}`;let s=Ka,r=new Vd,o=gM(),a=(T,S=s+.64)=>t(T,S)-.08,c=[],l=0;{let T=[];for(let b=wr;b>=Lo;b-=.25)T.push(b);T.push(Lo);let S=[],C=[];T.forEach((b,I)=>{let O=t(b,s+.02)-.03;if(S.push(b,s,-O,b,s,O),I>0){let L=(I-1)*2;C.push(L,L+1,L+2,L+1,L+3,L+2)}});let D=new Je;D.setAttribute("position",new Ie(S,3)),D.setIndex(C),D.computeVertexNormals();let E=Wd(D,n.carpet);E.name="cabin-floor",i.add(E),D.attributes.normal.getY(0)<0&&(D.setIndex(C.map((b,I)=>C[I-I%3+[0,2,1][I%3]])),D.computeVertexNormals())}let h=Ya.x+Ya.w/2+.04,u=wr-.04;{let T=Math.min(a((h+u)/2,s+1),1.75),S=.42,C=Math.abs(T-S),D=u-h;Ln(i,n.galleyPanel,[D,2,C],[(h+u)/2,s+1,(T+S)/2]),Ln(i,n.galley,[.02,.06,C-.06],[h-.005,s+1.02,(T+S)/2]);for(let b=0;b<2;b++){let I=S+.24+b*.42;Math.abs(I)>Math.abs(T)-.2||Ln(i,n.trolley,[.03,.95,.36],[h-.012,s+.5,I])}for(let b=0;b<3;b++){let I=S+.2+b*.38;Math.abs(I)>Math.abs(T)-.15||Ln(i,n.galley,[.025,.32,.32],[h-.01,s+1.45,I])}let E=Math.min(a((h+u)/2,s+1),1.6);Ln(i,n.lav,[D,2,E-.42],[(h+u)/2,s+1,-(E+.42)/2]),Ln(i,n.lavDoor,[.02,1.8,.56],[h-.005,s+.92,-(.42+.34)])}let d=[18*Sr,18.5*Sr,18*Sr],f=[21*Sr,21*Sr],p=Ya.x-Ya.w/2-.22,_=1,g=(T,S)=>{let C=Fh[T],D=T==="business"?f:d,E=D.reduce((O,L)=>O+L,0)+C.arm*(D.length+1),b=T==="business"?.33:.25,I=a(S-.25)-(b+E);I<0&&(b=Math.max(.19,b+I));for(let O of[1,-1])_M(r,o,n,T,S,D,b,O);c.push({num:_,kind:T,x:S}),_+=1,l+=D.length*2};if(e.business){let T=e.business.pitch*Sr,S=Fh.business.depth;for(let D=0;D<e.business.rows;D++)g("business",p-S/2),p-=T;let C=p+T-S-.32;for(let D of[1,-1]){let E=Math.min(a(C),1.8);Ln(i,n.partition,[.05,1.25,E-.42],[C,s+.63,D*((E+.42)/2)])}p=C-.3,_=31}let m=e.economy.pitch*Sr,y=Fh.economy.depth,x=.36;for(let T=0;T<e.economy.rows;T++){let S=p-y/2;for(let C of lm){let D=C.x+.18,E=C.x-.18,b=S+y/2,I=S-y/2-x;b>E&&I<D&&(S=E-y/2)}g("economy",S),p=S+y/2-m}let v=c[c.length-1].x-y/2-x;for(let T of lm)for(let S of[1,-1]){let C=a(T.x,s+.05);Ln(i,n.exitStrip,[.05,.006,C-.25],[T.x,s+.006,S*((C+.25)/2)])}for(let T of[Ya,Tr])for(let S of[1,-1]){let C=a(T.x,s+.05);Ln(i,n.doorStrip,[T.w,.006,.05],[T.x,s+.006,S*(C-.04)])}for(let T of[1,-1]){let S=(qa.x0+qa.x1)/2,C=Math.min(a(S,s+1),1.65),D=Ln(i,n.lav,[qa.x1-qa.x0,2,C-.4],[S,s+1,T*((C+.4)/2)]);D.name="aft-lavatory",Ln(i,n.lavDoor,[.02,1.8,.52],[qa.x1+.005,s+.92,T*(.4+.34)])}{let T=(Po.x0+Po.x1)/2,S=t(T,s+.9)-.12;Ln(i,n.galleyPanel,[Po.x1-Po.x0,1.85,S*2],[T,s+.93,0]),Ln(i,n.galley,[.02,.06,S*2-.1],[Po.x1+.005,s+1,0]);for(let C=-2;C<=2;C++)Math.abs(C*.4)>S-.25||Ln(i,n.trolley,[.03,.95,.34],[Po.x1+.012,s+.5,C*.4])}return r.build(i),i.userData.seatCount=l,i.userData.rows=c,i.userData.lastRowBack=v,i}function Xd(n,e,t,i,s,r,{floor:o,top:a,door:c=null,thickness:l=.06}){let h=new ri,u=40,d=[];for(let p=0;p<=u;p++){let _=o+(a-o)*p/u;d.push([t(e,_)-.04,_])}h.moveTo(-d[0][0],o);for(let[p,_]of d)h.lineTo(p,_);for(let p=d.length-1;p>=0;p--)h.lineTo(-d[p][0],d[p][1]);if(h.closePath(),c){let p=new ur;p.moveTo(-c.w/2,o+.001),p.lineTo(c.w/2,o+.001),p.lineTo(c.w/2,o+c.h),p.lineTo(-c.w/2,o+c.h),p.closePath(),h.holes.push(p)}let f=new Gn(h,{depth:l,bevelEnabled:!1});return f.rotateY(Math.PI/2),f.translate(e-l/2,0,0),Wd(f,n)}var Ja=new R;function ci(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ja.copy(e),Ja[i]=0,Ja.normalize();let l=.5*o/(o+a),h=1-Ja.angleTo(n)/c;return Math.sign(Ja[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Do=class n extends _t{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new R,l=new R,h=new R(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new R,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[y+0]=ci(_,l,"z","y",r,i),f[y+1]=1-ci(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-ci(_,l,"z","y",r,i),f[y+1]=1-ci(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-ci(_,l,"x","z",r,e),f[y+1]=ci(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[y+0]=1-ci(_,l,"x","z",r,e),f[y+1]=1-ci(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[y+0]=1-ci(_,l,"x","y",r,e),f[y+1]=1-ci(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=ci(_,l,"x","y",r,e),f[y+1]=1-ci(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function ys(n,e,t,{aniso:i=8}={}){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let o=new ki(s);return o.colorSpace=Wt,o.anisotropy=i,o}function yM(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ja(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=n;let r=s.getContext("2d"),o=yM(e);return i(r,n,o,t),s}function Qa(n,e,t=!1){let i=new ki(n);return i.wrapS=sr,i.wrapT=sr,i.repeat.set(e,e),i.anisotropy=4,t&&(i.colorSpace=Wt),i}function el(n,e,t,i,s,r,o,a){for(let c=0;c<i;c++){let l=t()*e,h=t()*e,u=s+t()*(r-s),d=t()<.5?o:a;for(let f of[-e,0,e])for(let p of[-e,0,e]){let _=n.createRadialGradient(l+f,h+p,0,l+f,h+p,u);_.addColorStop(0,d),_.addColorStop(1,"rgba(128,128,128,0)"),n.fillStyle=_,n.fillRect(l+f-u,h+p-u,u*2,u*2)}}}function fm(){let n=ja(256,11,1,(r,o,a)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o),el(r,o,a,1400,2,5,"rgba(170,170,170,0.5)","rgba(90,90,90,0.5)")}),e=ja(256,23,1,(r,o,a)=>{r.fillStyle="#7a7a7a",r.fillRect(0,0,o,o),el(r,o,a,520,6,15,"rgba(235,235,235,0.75)","rgba(40,40,40,0.7)"),el(r,o,a,900,2,5,"rgba(250,250,250,0.6)","rgba(60,60,60,0.5)")}),t=ja(256,29,1,(r,o,a)=>{r.fillStyle="#a39d93",r.fillRect(0,0,o,o),el(r,o,a,420,6,16,"rgba(196,190,178,0.8)","rgba(122,116,107,0.75)"),el(r,o,a,700,2,5,"rgba(214,208,197,0.6)","rgba(132,126,117,0.5)")}),i=ja(128,37,1,(r,o,a)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o);for(let c=0;c<5200;c++){let l=70+Math.floor(a()*120);r.fillStyle=`rgb(${l},${l},${l})`,r.fillRect(a()*o,a()*o,1.6,1.6)}}),s=ja(128,41,1,(r,o,a)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o);for(let c=0;c<3600;c++){let l=108+Math.floor(a()*44);r.fillStyle=`rgb(${l},${l},${l})`,r.fillRect(a()*o,a()*o,1.2,1.2)}});return{leather:Qa(n,5),wool:Qa(e,2.2),woolColor:Qa(t,2.2,!0),carpet:Qa(i,9),plastic:Qa(s,7)}}function um(n,e,t,i,s){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle="#05080b",n.fillRect(e,t,i,s);let r=s*.6,o=e+i*.2,a=i*.6,c=t+s*.08+r*.52;n.save(),n.beginPath(),n.roundRect(o,t+s*.08,a,r,10),n.clip(),n.fillStyle="#1f8fe6",n.fillRect(o,t,a,c-t),n.fillStyle="#8c4a1f",n.fillRect(o,c,a,s),n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(o,c),n.lineTo(o+a,c);for(let f of[-2,-1,1,2]){let p=f%2?a*.07:a*.13;n.moveTo(o+a/2-p,c+f*r*.11),n.lineTo(o+a/2+p,c+f*r*.11)}n.stroke(),n.restore(),n.strokeStyle="#ffd400",n.lineWidth=4,n.beginPath(),n.moveTo(o+a*.22,c),n.lineTo(o+a*.4,c),n.moveTo(o+a*.6,c),n.lineTo(o+a*.78,c),n.stroke(),n.strokeStyle="#ff3cf2",n.lineWidth=2.5,n.beginPath(),n.moveTo(o+a*.3,c-5),n.lineTo(o+a*.7,c-5),n.moveTo(o+a*.52,c-r*.2),n.lineTo(o+a*.52,c+r*.2),n.stroke();let l=(f,p,_)=>{n.fillStyle="#3a444e",n.fillRect(f,t+s*.08,i*.15,r),n.strokeStyle="#d7dde2",n.lineWidth=1.5;for(let g=0;g<9;g++){let m=t+s*.08+r*(g+.5)/9;n.beginPath(),n.moveTo(_?f+i*.12:f,m),n.lineTo(_?f+i*.15:f+i*.03,m),n.stroke()}n.fillStyle="#000",n.fillRect(f+2,c-s*.045,i*.15-4,s*.09),n.strokeStyle="#ffd400",n.strokeRect(f+2,c-s*.045,i*.15-4,s*.09),n.fillStyle="#fff",n.font=`bold ${Math.round(s*.06)}px Arial`,n.textAlign="center",n.fillText(p,f+i*.075,c+s*.022)};l(e+i*.03,"250",!0),l(e+i*.82,"12000",!1),n.font=`bold ${Math.round(s*.045)}px Arial`,n.textAlign="center",n.fillStyle="#33e05a",["SPD","HDG","ALT","AP1"].forEach((f,p)=>n.fillText(f,e+i*(.2+p*.2),t+s*.055));let h=e+i*.5,u=t+s*1.08,d=s*.36;n.fillStyle="#10161b",n.beginPath(),n.arc(h,u,d,Math.PI,0),n.fill(),n.strokeStyle="#e8ecef",n.lineWidth=2,n.beginPath(),n.arc(h,u,d,Math.PI*1.05,Math.PI*1.95),n.stroke();for(let f=1.08;f<1.93;f+=.06)n.beginPath(),n.moveTo(h+Math.cos(f*Math.PI)*d,u+Math.sin(f*Math.PI)*d),n.lineTo(h+Math.cos(f*Math.PI)*d*.9,u+Math.sin(f*Math.PI)*d*.9),n.stroke();n.strokeStyle="#ff3cf2",n.beginPath(),n.moveTo(h,u-d),n.lineTo(h,u-d*.45),n.stroke(),n.restore()}function pm(n,e,t,i,s,r,o,a){n.font=`${o}px Arial`,n.textAlign="left",s.forEach((c,l)=>{n.fillStyle=a[l%a.length],n.fillText(c,e,t+l*r,i)})}function dm(n,e,t,i,s){let r=n.createLinearGradient(e,t,e,t+s);r.addColorStop(0,"#231c3a"),r.addColorStop(1,"#14122a"),n.fillStyle=r,n.fillRect(e,t,i,s),n.fillStyle="#c7b8ff",n.font=`bold ${Math.round(s*.05)}px Arial`,n.textAlign="left",n.fillText("MU 9191",e+i*.08,t+s*.1),pm(n,e+i*.08,t+s*.2,i*.84,["UTC 06:42","ZSSS → ZBAA","GW 68.4 T","TAT +12 °C","SAT −41 °C","VHF1 124.875","QNH 1013"],s*.085,Math.round(s*.045),["#e3dcff","#b9a9ee"]),n.strokeStyle="#6c5db0",n.lineWidth=2,n.beginPath(),n.arc(e+i*.72,t+s*.84,s*.09,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(e+i*.72,t+s*.84),n.lineTo(e+i*.72,t+s*.77),n.moveTo(e+i*.72,t+s*.84),n.lineTo(e+i*.79,t+s*.86),n.stroke()}function vM(n,e,t,i,s){n.fillStyle="#05080b",n.fillRect(e,t,i,s);let r=(a,c,l,h,u)=>{n.lineWidth=3,n.strokeStyle="#d6dde2",n.beginPath(),n.arc(a,c,l,Math.PI*.8,Math.PI*2.05),n.stroke(),n.strokeStyle="#ff3b30",n.beginPath(),n.arc(a,c,l,Math.PI*1.95,Math.PI*2.05),n.stroke();let d=Math.PI*(.8+1.25*h);n.strokeStyle="#33e05a",n.beginPath(),n.moveTo(a,c),n.lineTo(a+Math.cos(d)*l,c+Math.sin(d)*l),n.stroke(),n.fillStyle="#33e05a",n.font=`bold ${Math.round(l*.5)}px Arial`,n.textAlign="center",n.fillText((h*100).toFixed(1),a+l*.2,c+l*.7),n.fillStyle="#9fb0bb",n.font=`${Math.round(l*.38)}px Arial`,n.fillText(u,a,c-l*1.15)},o=Math.min(i,s)*.13;r(e+i*.27,t+s*.26,o,.82,"N1"),r(e+i*.73,t+s*.26,o,.82,"N1"),r(e+i*.27,t+s*.62,o*.8,.55,"EGT"),r(e+i*.73,t+s*.62,o*.8,.56,"EGT"),n.fillStyle="#d6dde2",n.font=`${Math.round(s*.045)}px Arial`,n.textAlign="center",n.fillText("N2 91.2      91.0",e+i*.5,t+s*.83),n.fillText("FF 1240    1236",e+i*.5,t+s*.9),n.fillStyle="#33e05a",n.fillText("FOB 14 200 KG",e+i*.5,t+s*.97)}function xM(n,e,t,i,s){n.fillStyle="#05080b",n.fillRect(e,t,i,s),n.strokeStyle="#2c3640",n.strokeRect(e+3,t+3,i-6,s-6);let r=[["PARK BRAKE ON","#33e05a"],["APU RUNNING","#33e05a"],["SEAT BELTS","#e8ecef"],["NO SMOKING","#e8ecef"],["CAB ALT 6400 FT","#e8ecef"],["FLAPS 0","#3fd0ff"],["GEAR DOWN","#33e05a"],["DOORS CLOSED","#33e05a"],["HYD 1 2 3  3000","#e8ecef"],["ELEC AC BUS OK","#e8ecef"],["FUEL X-FEED OFF","#e8ecef"]];n.font=`${Math.round(s*.052)}px Arial`,n.textAlign="left",r.forEach(([o,a],c)=>{n.fillStyle=a,n.fillText(o,e+i*.07,t+s*(.1+c*.078),i*.86)})}function bM(n,e,t,i,s){n.fillStyle="#05080b",n.fillRect(e,t,i,s),n.fillStyle="#3fd0ff",n.font=`bold ${Math.round(s*.055)}px Arial`,n.textAlign="left",n.fillText("ACT RTE 1",e+i*.06,t+s*.09);let r=[];["ZSSS/35L","PIKAS","SASAN","LAMEN","OLGAP","DALIM","VYK","ZBAA/36R"].forEach((o,a)=>{r.push(`${o.padEnd(9)} ${String(18+a*37).padStart(4)}NM`)}),pm(n,e+i*.06,t+s*.2,i*.9,r,s*.092,Math.round(s*.052),["#e8ecef","#33e05a"])}function MM(n,e,t,i,s){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle="#05080b",n.fillRect(e,t,i,s);let r=e+i*.5,o=t+s*.56,a=Math.min(i,s)*.4;n.strokeStyle="#e8ecef",n.lineWidth=2,n.beginPath(),n.arc(r,o,a,0,Math.PI*2),n.stroke(),n.setLineDash([5,7]),n.beginPath(),n.arc(r,o,a*.5,0,Math.PI*2),n.stroke(),n.setLineDash([]);for(let c=0;c<36;c++){let l=c/36*Math.PI*2,h=a*(c%3?.94:.88);n.beginPath(),n.moveTo(r+Math.cos(l)*a,o+Math.sin(l)*a),n.lineTo(r+Math.cos(l)*h,o+Math.sin(l)*h),n.stroke()}n.strokeStyle="#ff3cf2",n.lineWidth=3,n.beginPath(),n.moveTo(r,o),n.lineTo(r+a*.18,o-a*.5),n.lineTo(r+a*.05,o-a*.98),n.stroke(),n.strokeStyle="#ffd400",n.beginPath(),n.moveTo(r,o-a*.14),n.lineTo(r,o+a*.1),n.moveTo(r-a*.1,o-a*.03),n.lineTo(r+a*.1,o-a*.03),n.stroke(),n.fillStyle="#33e05a",n.font=`bold ${Math.round(s*.05)}px Arial`,n.textAlign="left",n.fillText("GS 412",e+i*.05,t+s*.08),n.textAlign="right",n.fillText("SASAN 42",e+i*.95,t+s*.08),n.restore()}function nl(n,e,t){n.fillStyle="#020304",n.fillRect(0,0,e,t)}function Yd(n){return ys(768,480,(e,t,i)=>{nl(e,t,i);let s=t*.33;n?(um(e,4,4,t-s-8,i-8),dm(e,t-s,4,s-4,i-8)):(dm(e,4,4,s-4,i-8),um(e,s+4,4,t-s-8,i-8))})}function mm(){return ys(768,480,(n,e,t)=>{nl(n,e,t),xM(n,4,4,e*.5-6,t-8),vM(n,e*.5+2,4,e*.5-6,t-8)})}function gm(){return ys(768,480,(n,e,t)=>{nl(n,e,t),bM(n,4,4,e*.42-6,t-8),MM(n,e*.42+2,4,e*.58-6,t-8)})}function _m(){return ys(768,480,(n,e,t)=>{nl(n,e,t),n.fillStyle="#0a0f14",n.fillRect(4,4,e-8,t-8);let i=e/2,s=(o,a,c)=>{n.fillStyle="#1b2a3a",n.fillRect(o+6,8,i-12,30),n.fillStyle="#dfe6ea",n.font="bold 17px Arial",n.textAlign="left",n.fillText(a,o+14,29),c.forEach((l,h)=>{n.strokeStyle=h===0?"#33e05a":"#7f8c95",n.lineWidth=2,n.strokeRect(o+10+h*90,46,82,24),n.fillStyle=h===0?"#33e05a":"#cfd8dd",n.font="13px Arial",n.textAlign="center",n.fillText(l,o+51+h*90,63)})};s(0,"CHECKLIST · BEFORE START",["Normal","Abnormal","Emerg","Reset"]),s(i,"FLIGHT PLAN · ROUTE 1",["Lateral","Vertical","Perf","Plan"]);let r=["Cockpit preparation","Oxygen","Passenger signs","Flight instruments","QNH","Autobrake","Parking brake","Fuel quantity","Take-off data","Windows / doors","Beacon","Thrust levers"];n.font="15px Arial";for(let o=0;o<r.length;o++){let a=100+o*30;n.textAlign="left",n.fillStyle=o<4?"#33e05a":"#e8ecef",n.fillText(r[o],16,a),n.textAlign="right",n.fillText(o<4?"CHECKED ✓":". . . . . SET",i-14,a),n.textAlign="left",n.fillStyle=o===2?"#3fd0ff":"#e8ecef",n.fillText(`WPT${String(o+1).padStart(2,"0")}   ${(15.1+o*3.2).toFixed(1)}   FL${210+o*10}   ${(1450.5-o*36).toFixed(1)}`,i+16,a)}n.strokeStyle="#4b5660",n.beginPath(),n.moveTo(i,44),n.lineTo(i,t-10),n.stroke()})}function ym(){return ys(192,224,(n,e,t)=>{nl(n,e,t),n.fillStyle="#1f8fe6",n.fillRect(6,6,e-12,t*.5),n.fillStyle="#8c4a1f",n.fillRect(6,t*.5,e-12,t*.42),n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(6,t*.5),n.lineTo(e-6,t*.5),n.stroke(),n.strokeStyle="#ffd400",n.lineWidth=4,n.beginPath(),n.moveTo(e*.25,t*.5),n.lineTo(e*.42,t*.5),n.moveTo(e*.58,t*.5),n.lineTo(e*.75,t*.5),n.stroke(),n.fillStyle="#000",n.fillRect(6,t*.42,40,30),n.fillRect(e-52,t*.42,46,30),n.fillStyle="#33e05a",n.font="bold 18px Arial",n.textAlign="center",n.fillText("250",26,t*.42+22),n.fillText("12000",e-29,t*.42+22,44)})}function vm(n,e="#3fd0ff"){return ys(256,160,(t,i,s)=>{t.fillStyle="#060b12",t.fillRect(0,0,i,s),t.fillStyle="#14263c",t.fillRect(0,0,i,30),t.fillStyle=e,t.font="bold 20px Arial",t.textAlign="left",t.fillText(n,10,22),t.fillStyle="#33e05a",t.font="bold 26px monospace",t.fillText("124.875",10,66),t.fillStyle="#e8ecef",t.fillText("118.050",140,66),t.fillStyle=e,t.font="18px monospace",t.fillText("NAV 117.50   ADF 1492",10,100),t.fillStyle="#ffb347",t.fillText("ATC 1200   TCAS STBY",10,134)})}function xm(){return ys(512,360,(n,e,t)=>{n.fillStyle="#f4f3ee",n.fillRect(0,0,e,t),n.fillStyle="#263445",n.fillRect(0,0,e,30),n.fillStyle="#fff",n.font="bold 16px Arial",n.fillText("ZSSS  ILS 35L · AIRPORT CHART",12,21),n.strokeStyle="#9aa4ad",n.lineWidth=1;for(let i=0;i<9;i++)n.beginPath(),n.moveTo(0,50+i*38),n.lineTo(e,50+i*38),n.stroke();n.strokeStyle="#2d5d9a",n.lineWidth=7,n.beginPath(),n.moveTo(90,t-50),n.lineTo(e-120,80),n.stroke(),n.lineWidth=4,n.strokeStyle="#5f7d55",n.beginPath(),n.moveTo(150,t-40),n.lineTo(e-60,110),n.stroke(),n.strokeStyle="#b44",n.lineWidth=1.5;for(let i=0;i<5;i++)n.beginPath(),n.arc(e*.62,t*.5,20+i*22,0,Math.PI*2),n.stroke()})}var EM="#e9e5dc",SM={white:"#f3f0e6",amber:"#ffb020",red:"#ff453a",green:"#35d36a",blue:"#4bb8ff"},tl=class{constructor(){this.kinds=new Map}add(e,t){this.kinds.has(e)||this.kinds.set(e,[]),this.kinds.get(e).push(t.clone())}build(e,t){for(let[i,s]of this.kinds){let r=t[i];if(!r)continue;let o=new Hn(r.geo,r.mat,s.length);s.forEach((a,c)=>o.setMatrixAt(c,a)),o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),o.castShadow=!1,o.receiveShadow=!1,o.userData.noOcclude=!0,o.name=`deck-${i}`,e.add(o)}}};function bm(){let n=(h,u,d=.05,f={})=>new Ge({color:h,roughness:u,metalness:d,...f}),e=n(14273974,.55,.02,{emissive:3814440,emissiveIntensity:.35}),t=n(1316118,.5,.1,{emissive:723724,emissiveIntensity:.4}),i=n(12592159,.45,.05,{emissive:4852232,emissiveIntensity:.5}),s=n(11054513,.35,.8),r=(h,u)=>{let d=new Ct(h*.86,h,u,18);return d.translate(0,u/2,0),d},o=new cr(.0062,.022,3,10);o.translate(0,.017,0);let a=new Ct(.0028,.004,.02,8);a.translate(0,.01,0);let c=new _t(.024,.014,.03);c.translate(0,.007,0);let l=new _t(.0125,.004,.0125);return l.translate(0,.002,0),{knobIvory:{geo:r(.0105,.018),mat:e},knobIvoryLg:{geo:r(.017,.024),mat:e},knobBlack:{geo:r(.0105,.018),mat:t},knobBlackLg:{geo:r(.016,.022),mat:t},paddle:{geo:o,mat:e},toggle:{geo:a,mat:s},guard:{geo:c,mat:i},key:{geo:l,mat:t},mats:{ivory:e,black:t,red:i,metal:s}}}var wi=class{constructor(e,t,{ppm:i=1100,bg:s="#2c2724",ink:r=EM}={}){this.w=e,this.h=t,this.ppm=i,this.ink=r,this.canvas=document.createElement("canvas"),this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(t*i),this.ctx=this.canvas.getContext("2d"),this.ctx.fillStyle=s,this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.parts=[]}X(e){return e*this.ppm}Y(e){return(this.h-e)*this.ppm}fill(e,t,i,s,r){return this.ctx.fillStyle=r,this.ctx.fillRect(this.X(e),this.Y(s),(i-e)*this.ppm,(s-t)*this.ppm),this}frame(e,t,i,s,{title:r="",fill:o=null}={}){let{ctx:a}=this,c=this.X(e),l=this.Y(s),h=(i-e)*this.ppm,u=(s-t)*this.ppm;o&&(a.fillStyle=o,a.fillRect(c,l,h,u)),a.strokeStyle="rgba(0,0,0,0.55)",a.lineWidth=3,a.strokeRect(c+1.5,l+1.5,h-3,u-3),a.strokeStyle="rgba(255,255,255,0.1)",a.lineWidth=1,a.strokeRect(c+3.5,l+3.5,h-7,u-7),a.fillStyle="#8a8f93";for(let[d,f]of[[c+8,l+8],[c+h-8,l+8],[c+8,l+u-8],[c+h-8,l+u-8]])a.beginPath(),a.arc(d,f,2.6,0,Math.PI*2),a.fill();return r&&this.label((e+i)/2,s-.012,r,.0075),this}label(e,t,i,s=.0065,{color:r=this.ink,align:o="center",bold:a=!0}={}){let{ctx:c}=this;return c.fillStyle=r,c.font=`${a?"bold ":""}${Math.max(6,Math.round(s*this.ppm))}px Arial`,c.textAlign=o,c.textBaseline="middle",c.fillText(i,this.X(e),this.Y(t)),c.textBaseline="alphabetic",this}line(e,{color:t=this.ink,width:i=.0016}={}){let{ctx:s}=this;return s.strokeStyle=t,s.lineWidth=Math.max(1.2,i*this.ppm),s.lineJoin="round",s.beginPath(),e.forEach(([r,o],a)=>a?s.lineTo(this.X(r),this.Y(o)):s.moveTo(this.X(r),this.Y(o))),s.stroke(),this}button(e,t,{size:i=.02,lit:s=null,label:r="",sub:o=""}={}){let{ctx:a}=this,c=i*this.ppm,l=this.X(e)-c/2,h=this.Y(t)-c/2;return a.fillStyle="#0d0e0f",a.fillRect(l,h,c,c),a.strokeStyle=this.ink,a.lineWidth=1.6,a.strokeRect(l+1,h+1,c-2,c-2),s&&(a.fillStyle=SM[s]||s,a.fillRect(l+c*.18,h+c*.2,c*.64,c*.22)),o&&(a.fillStyle="rgba(233,229,220,0.55)",a.fillRect(l+c*.22,h+c*.62,c*.56,c*.1)),r&&this.label(e,t+i*.5+.007,r,.0058),this}screen(e,t,i,s,r){let{ctx:o}=this,a=this.X(e),c=this.Y(s),l=(i-e)*this.ppm,h=(s-t)*this.ppm;return o.save(),o.fillStyle="#020304",o.fillRect(a-3,c-3,l+6,h+6),o.beginPath(),o.rect(a,c,l,h),o.clip(),r(o,a,c,l,h),o.restore(),this}knob(e,t,{kind:i="knobIvory",label:s="",ring:r=!0,r:o=.016}={}){let{ctx:a}=this;if(r){a.strokeStyle="rgba(233,229,220,0.75)",a.lineWidth=1.2;let c=this.X(e),l=this.Y(t),h=o*this.ppm;for(let u=0;u<7;u++){let d=(-135+u*45)*Math.PI/180;a.beginPath(),a.moveTo(c+Math.sin(d)*h,l-Math.cos(d)*h),a.lineTo(c+Math.sin(d)*h*1.22,l-Math.cos(d)*h*1.22),a.stroke()}}return a.fillStyle="rgba(0,0,0,0.45)",a.beginPath(),a.arc(this.X(e)+2,this.Y(t)+3,o*.8*this.ppm,0,Math.PI*2),a.fill(),s&&this.label(e,t+o+.011,s,.0058),this.parts.push({kind:i,u:e,v:t}),this}paddle(e,t,{label:i="",lean:s=.38}={}){let{ctx:r}=this;return r.fillStyle="#0d0e0f",r.beginPath(),r.roundRect(this.X(e)-7,this.Y(t)-11,14,22,4),r.fill(),i&&this.label(e,t+.021,i,.0058),this.parts.push({kind:"paddle",u:e,v:t,lean:s}),this}toggle(e,t,{label:i="",lean:s=.45}={}){let{ctx:r}=this;return r.fillStyle="#9da2a6",r.beginPath(),r.arc(this.X(e),this.Y(t),5,0,Math.PI*2),r.fill(),i&&this.label(e,t+.014,i,.0055),this.parts.push({kind:"toggle",u:e,v:t,lean:s}),this}guard(e,t,{label:i=""}={}){return i&&this.label(e,t+.024,i,.0058),this.parts.push({kind:"guard",u:e,v:t}),this}keys(e,t,i,s,{pitch:r=.0165,proud:o=!0}={}){let{ctx:a}=this;for(let c=0;c<s;c++)for(let l=0;l<i;l++){let h=e+l*r,u=t+c*r,d=r*.78*this.ppm;a.fillStyle="#101112",a.fillRect(this.X(h)-d/2,this.Y(u)-d/2,d,d),a.fillStyle="rgba(233,229,220,0.8)",a.fillRect(this.X(h)-d*.2,this.Y(u)-1,d*.4,2),o&&this.parts.push({kind:"key",u:h,v:u})}return this}mount(e,t,i,s,r,{lit:o=.34,lift:a=.0015}={}){let c=s.clone().normalize(),l=r.clone().normalize(),h=new R().crossVectors(c,l).normalize(),u=new ki(this.canvas);u.colorSpace=Wt,u.anisotropy=8;let d=new Ge({map:u,roughness:.78,metalness:.06,emissive:16777215,emissiveMap:u,emissiveIntensity:o}),f=new We(new Hi(this.w,this.h),d);f.matrixAutoUpdate=!1;let p=i.clone().addScaledVector(h,a);f.matrix.makeBasis(c,l,h).setPosition(p),f.userData.noOcclude=!0,e.add(f);let _=new gt,g=new gt,m=new R().crossVectors(c,h);for(let y of this.parts){let x=p.clone().addScaledVector(c,y.u-this.w/2).addScaledVector(l,y.v-this.h/2);_.makeBasis(c,h,m).setPosition(x),y.lean&&(g.makeRotationX(-y.lean),_.multiply(g)),t.add(y.kind,_)}return f}};var ft=3.46,TM={floor:ft,bulkheadX:15.9,seatX:17.2,seatZ:.53,eye:[17.27,4.72,.53]},ht=(n,e,t)=>new R(n,e,t),Vs=ht(0,0,1),il=(n,e,t)=>n+(e-n)*t;function wt(n,e,t){let i=new We(n,e);return i.castShadow=!1,i.receiveShadow=!1,i.userData.noOcclude=!0,t&&(i.name=t),i}function ot(n,e,[t,i,s],[r,o,a],{rx:c=0,ry:l=0,rz:h=0,r:u=.02,name:d}={}){let f=Math.min(u,t/2.02,i/2.02,s/2.02),p=wt(new Do(t,i,s,3,f),e,d);return p.position.set(r,o,a),p.rotation.set(c,l,h),n.add(p),p}function sl(n,e,[t,i,s],[r,o,a],{rx:c=0,ry:l=0,rz:h=0,name:u}={}){let d=wt(new _t(t,i,s),e,u);return d.position.set(r,o,a),d.rotation.set(c,l,h),n.add(d),d}var wM=ht(0,1,0);function Sn(n,e,t,i,s,r=s,o=12){let a=i.clone().sub(t),c=a.length(),l=wt(new Ct(r,s,c,o),e);return l.position.copy(t).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(wM,a.normalize()),n.add(l),l}function No(n,e,t,i,s,r,o,a=0){let c=r.clone().normalize(),l=o.clone().normalize(),h=new R().crossVectors(c,l),u=wt(new Hi(t,i),e);return u.matrixAutoUpdate=!1,u.matrix.makeBasis(c,l,h).setPosition(s.clone().addScaledVector(h,a)),n.add(u),u}function Mm(n,e,t,i,s){let r=new Do(n,e,t,6,Math.min(i,n/2.02,e/2.02,t/2.02)),o=r.attributes.position,a=r.attributes.normal,c=(l,h,u)=>{let d=Math.sin(l*127.1+h*311.7+u*74.7)*43758.5453;return d-Math.floor(d)};for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getY(l),d=o.getZ(l),p=(c(Math.round(h*300),Math.round(u*300),Math.round(d*300))-.4)*s;o.setXYZ(l,h+a.getX(l)*p,u+a.getY(l)*p,d+a.getZ(l)*p)}return r}function AM(n){let e=i=>new Ge(i),t=i=>new bn(i);return{floor:e({color:2829874,roughness:.96,bumpMap:n.carpet,bumpScale:1.4}),beige:e({color:13353130,roughness:.6,bumpMap:n.plastic,bumpScale:.5,emissive:2762270,emissiveIntensity:.28}),taupe:e({color:8089958,roughness:.72,bumpMap:n.leather,bumpScale:.7}),brown:e({color:4208431,roughness:.64,metalness:.04,bumpMap:n.plastic,bumpScale:.45,emissive:986122,emissiveIntensity:.4}),brownDark:e({color:2761760,roughness:.72,emissive:657415,emissiveIntensity:.4}),coaming:e({color:1644567,roughness:.97}),leather:e({color:12825497,roughness:.48,bumpMap:n.leather,bumpScale:1.6,emissive:3024926,emissiveIntensity:.22}),wool:t({color:16777215,map:n.woolColor,bumpMap:n.wool,bumpScale:7,roughness:1,sheen:1,sheenRoughness:.8,sheenColor:new qe(15328215),emissive:2368030,emissiveIntensity:.25}),black:e({color:1118739,roughness:.55,metalness:.15}),rubber:e({color:1513498,roughness:.88}),metal:e({color:11120564,roughness:.3,metalness:.88}),satin:e({color:9538950,roughness:.42,metalness:.55}),ceiling:e({color:12235945,roughness:.82,bumpMap:n.plastic,bumpScale:.3,emissive:2631200,emissiveIntensity:.3,side:ct}),belt:e({color:1645084,roughness:.92,bumpMap:n.carpet,bumpScale:1}),white:e({color:15065817,roughness:.42,emissive:2763046,emissiveIntensity:.25}),red:e({color:12592159,roughness:.45,emissive:4852232,emissiveIntensity:.5}),glass:t({color:395532,roughness:.04,metalness:0,transparent:!0,opacity:.14,depthWrite:!1}),frame:e({color:4867133,roughness:.7})}}function RM(n,e,t,i){let s=-Math.sign(i);for(let h of[-.16,.16])sl(n,e.satin,[.9,.025,.035],[t-.12,ft+.013,i+h]);ot(n,e.black,[.4,.24,.36],[t,ft+.15,i],{r:.04}),ot(n,e.leather,[.5,.11,.5],[t,ft+.34,i],{r:.045});for(let h of[-.225,.225])ot(n,e.leather,[.46,.1,.07],[t,ft+.42,i+h],{r:.035});let r=wt(Mm(.47,.1,.41,.045,.02),e.wool,"seat-sheepskin");r.position.set(t+.01,ft+.43,i),n.add(r);let o=.17,a=h=>t-.255-Math.sin(o)*h,c=h=>ft+.42+Math.cos(o)*h;ot(n,e.leather,[.13,.78,.48],[a(.4),c(.4),i],{rz:o,r:.055});for(let h of[-.215,.215])ot(n,e.leather,[.17,.6,.07],[a(.36)+.045,c(.36),i+h],{rz:o,r:.033});let l=wt(Mm(.085,.64,.38,.04,.02),e.wool,"seat-sheepskin");l.position.set(a(.38)+.075,c(.38),i),l.rotation.z=o,n.add(l),ot(n,e.leather,[.13,.22,.3],[a(.9)+.01,c(.9),i],{rz:o,r:.05}),ot(n,e.leather,[.36,.06,.075],[t-.02,ft+.66,i-s*.29],{r:.028}),ot(n,e.black,[.04,.2,.04],[t-.14,ft+.56,i-s*.29],{r:.012}),ot(n,e.leather,[.07,.36,.075],[a(.4)+.06,c(.42),i+s*.3],{rz:o,r:.028}),ot(n,e.belt,[.05,.012,.2],[t+.02,ft+.492,i-.09],{ry:.5,r:.004}),ot(n,e.belt,[.05,.012,.16],[t+.1,ft+.49,i+.1],{ry:-.7,r:.004}),ot(n,e.satin,[.06,.016,.05],[t+.06,ft+.5,i+.01],{ry:.3,r:.006}),ot(n,e.belt,[.02,.5,.045],[a(.5)+.125,c(.5),i-.11],{rz:o,r:.004}),ot(n,e.belt,[.02,.5,.045],[a(.5)+.125,c(.5),i+.11],{rz:o,r:.004})}function CM(){let n=new wi(.8,1.16,{ppm:1e3,bg:"#26262a"}),e=.006,t=.232,i=.238,s=.562,r=.568,o=.794,a=(l,h,u)=>l.forEach((d,f)=>u(d,h,f));n.frame(i,.985,s,1.154,{title:"FUEL"}),n.button(.275,1.05,{size:.026,lit:"white",sub:!0}),n.button(.525,1.05,{size:.026,sub:!0}),a([.335,.4,.465],1.055,(l,h)=>n.paddle(l,h,{lean:-.35})),n.line([[.3,1.012],[.5,1.012]]).line([[.335,1.012],[.335,1.03]]).line([[.4,1.012],[.4,1.03]]).line([[.465,1.012],[.465,1.03]]),n.label(.335,1,"L PUMP",.0055).label(.4,1,"CTR",.0055).label(.465,1,"R PUMP",.0055),n.frame(i,.745,s,.979,{title:"ELEC"}),n.button(.4,.925,{size:.024,sub:!0,label:""}),n.label(.4,.951,"APU GEN",.0055);let c=[.268,.312,.356,.4,.444,.488,.532];return n.line([[.268,.885],[.532,.885]]).line([[.4,.912],[.4,.885]]),c.forEach((l,h)=>{n.line([[l,.885],[l,.858]]),n.button(l,.842,{size:.022,lit:h===3?null:"white"})}),["BAT 1","GEN 1","TIE","AC ESS","TIE","GEN 2","BAT 2"].forEach((l,h)=>n.label(c[h],.82,l,.005)),n.line([[.268,.8],[.532,.8]]),a([.3,.366,.434,.5],.775,(l,h,u)=>n.button(l,h,{size:.02,sub:u%2===0})),n.frame(i,.505,s,.739,{title:"HYD"}),a([.29,.355,.445,.51],.685,(l,h)=>n.button(l,h,{size:.023,sub:!0})),n.button(.4,.635,{size:.023}),n.line([[.29,.662],[.29,.61],[.51,.61],[.51,.662]]).line([[.4,.622],[.4,.61]]),a([.345,.4,.455],.565,(l,h)=>n.button(l,h,{size:.022,lit:"white"})),n.guard(.283,.56,{label:"RAT"}).guard(.517,.56,{label:"PTU"}),n.line([[.345,.588],[.345,.61]]).line([[.455,.588],[.455,.61]]),n.label(.29,.712,"SYS 1",.0052).label(.4,.662,"SYS 2",.0052).label(.51,.712,"SYS 3",.0052),n.frame(i,.265,s,.499,{title:"AIR  ·  BLEED"}),a([.325,.4,.475],.435,(l,h)=>n.paddle(l,h,{lean:.3})),n.label(.325,.47,"PACK 1",.0052).label(.4,.47,"X BLEED",.0052).label(.475,.47,"PACK 2",.0052),a([.275,.33,.47,.525],.365,(l,h,u)=>n.button(l,h,{size:.021,lit:u%3===0?"white":null,sub:!0})),n.knob(.4,.36,{kind:"knobBlackLg",r:.02}),a([.345,.455],.3,(l,h)=>n.paddle(l,h,{lean:-.3})),n.label(.345,.277,"ENG 1",.0052).label(.455,.277,"ENG 2",.0052),n.frame(i,.006,s,.259,{title:"EXT LT  ·  SIGNS"}),a([.275,.3375,.4,.4625,.525],.19,(l,h,u)=>n.paddle(l,h,{lean:u%2?.34:-.34})),["STROBE","BEACON","NAV","LOGO","WING"].forEach((l,h)=>n.label(.275+h*.0625,.222,l,.005)),a([.275,.3375,.4,.4625,.525],.115,(l,h,u)=>n.paddle(l,h,{lean:u%2?-.3:.3})),["LAND L","LAND R","TAXI","RWY","SEAT BELT"].forEach((l,h)=>n.label(.275+h*.0625,.082,l,.005)),a([.29,.345,.4,.455,.51],.04,(l,h)=>n.toggle(l,h,{lean:.4})),n.frame(e,.905,t,1.154),n.label(.06,1.13,"CB RESET",.006).label(.165,1.13,"PROBE HEAT",.006),a([.04,.09],1.09,(l,h)=>n.button(l,h,{size:.03,sub:!0})),n.button(.165,1.09,{size:.03}),n.label(.118,1.035,"WINDOW HEAT",.0058),a([.05,.118,.186],.99,(l,h,u)=>n.button(l,h,{size:.028,lit:u?"white":null})),n.line([[.02,1.052],[.215,1.052]]),n.frame(e,.625,t,.899),n.button(.05,.84,{size:.027,sub:!0,label:"CVR"}),n.guard(.118,.838,{label:"ELT"}),n.knob(.19,.84,{kind:"knobBlack",label:"TEST",r:.014}),n.line([[.02,.775],[.215,.775]]),a([.05,.118,.186],.72,(l,h,u)=>n.button(l,h,{size:.026,sub:u!==1,lit:u===1?"white":null})),n.label(.118,.752,"OXYGEN",.0058),n.guard(.186,.66,{label:""}),n.toggle(.06,.66,{label:"CREW",lean:.4}),n.frame(e,.325,t,.619,{title:"ANTI ICE"}),a([.05,.118,.186],.535,(l,h,u)=>n.paddle(l,h,{lean:u===1?-.35:.35})),n.label(.05,.57,"WING",.0052).label(.118,.57,"ENG 1",.0052).label(.186,.57,"ENG 2",.0052),a([.05,.118,.186],.445,(l,h)=>n.button(l,h,{size:.024,sub:!0})),a([.07,.165],.37,(l,h)=>n.knob(l,h,{kind:"knobIvory",r:.014})),n.frame(e,.006,t,.319,{title:"WIPER  ·  INT LT"}),a([.05,.118,.186],.235,(l,h,u)=>n.paddle(l,h,{lean:u?.32:-.32})),a([.06,.175],.15,(l,h)=>n.knob(l,h,{kind:"knobIvoryLg",r:.02})),n.label(.06,.115,"DOME",.0052).label(.175,.115,"OVHD",.0052),a([.04,.09,.14],.05,(l,h)=>n.toggle(l,h,{lean:-.4})),n.guard(.196,.045,{}),n.frame(r,.905,o,1.154),n.label(.681,1.13,"MAINT",.006),a([.62,.681,.742],1.085,(l,h,u)=>n.button(l,h,{size:.026,sub:u!==2})),n.line([[.585,1.045],[.778,1.045]]),a([.62,.742],.985,(l,h)=>n.knob(l,h,{kind:"knobBlack",r:.014})),n.button(.681,.985,{size:.024,lit:"white"}),n.frame(r,.625,o,.899,{title:"FIRE"}),n.guard(.62,.825,{label:"ENG 1"}).guard(.681,.825,{label:"APU"}).guard(.742,.825,{label:"ENG 2"}),a([.62,.681,.742],.765,(l,h)=>n.button(l,h,{size:.022,sub:!0})),n.line([[.585,.728],[.778,.728]]),a([.62,.681,.742],.68,(l,h,u)=>n.button(l,h,{size:.024,lit:u===1?null:"white"})),n.label(.681,.648,"CARGO SMOKE",.0055),n.frame(r,.325,o,.619,{title:"APU  ·  ENG START"}),n.button(.62,.54,{size:.028,lit:"white",label:"MASTER"}),n.button(.681,.54,{size:.028,sub:!0,label:"START"}),n.guard(.745,.537,{}),a([.632,.73],.44,(l,h)=>n.paddle(l,h,{lean:.35})),n.label(.632,.475,"ENG 1",.0052).label(.73,.475,"ENG 2",.0052),n.knob(.681,.365,{kind:"knobIvoryLg",label:"IGN",r:.02}),n.frame(r,.006,o,.319,{title:"CABIN  ·  CALLS"}),a([.614,.681,.748],.235,(l,h,u)=>n.paddle(l,h,{lean:u===2?-.32:.32})),a([.614,.681,.748],.15,(l,h,u)=>n.button(l,h,{size:.024,sub:!0,lit:u===0?"white":null})),n.guard(.604,.05,{}).guard(.66,.05,{}),a([.715,.762],.05,(l,h)=>n.toggle(l,h,{lean:.4})),n}function Em(n,e){let t=vm(n,e);return(i,s,r,o,a)=>i.drawImage(t.image,s,r,o,a)}function IM(){let t=new wi(.52,1.12,{ppm:1100,bg:"#2d2824"}),i=.52/2,s=(o,a,c)=>{t.frame(o,a,o+.16,a+.2,{title:c});for(let l=0;l<2;l++)for(let h=0;h<5;h++)t.knob(o+.022+h*.029,a+.145-l*.045,{kind:"knobIvory",ring:!1});for(let l=0;l<6;l++)t.button(o+.02+l*.024,a+.05,{size:.015});t.label(o+.08,a+.022,"VHF1  VHF2  HF  INT  CAB  PA",.005)},r=(o,a,c)=>{t.frame(o,.8,o+.16,1.03),t.screen(o+.014,.93,o+.146,1.015,Em(a,c)),t.keys(o+.02,.83,8,5,{pitch:.0171})};return r(.004,"COM 1","#3fd0ff"),r(.52-.164,"COM 2","#3fd0ff"),t.frame(.168,.8,.52-.168,1.116),t.fill(i-.062,.83,i-.028,1.07,"#0a0a0b").fill(i+.028,.83,i+.062,1.07,"#0a0a0b"),t.label(i,.815,"THRUST",.0065),t.frame(.004,1.034,.164,1.116).frame(.52-.164,1.034,.52-.004,1.116),t.frame(.004,.56,.164,.796),t.fill(.073,.585,.097,.775,"#0a0a0b"),t.label(.032,.78,"SPEED",.0062).label(.032,.768,"BRAKE",.0062),["RET","1/4","1/2","3/4","FULL"].forEach((o,a)=>t.label(.128,.765-a*.042,o,.0062)),t.frame(.168,.56,.52-.168,.796,{title:"ENGINE"}),t.knob(i-.045,.725,{kind:"knobBlackLg",label:"START 1",r:.021}),t.knob(i+.045,.725,{kind:"knobBlackLg",label:"START 2",r:.021}),t.label(i-.045,.66,"L",.011,{color:"#ffffff"}).label(i+.045,.66,"R",.011,{color:"#ffffff"}),t.guard(i-.045,.615,{}).guard(i+.045,.615,{}),t.button(i,.6,{size:.016,lit:"amber"}).button(i,.578,{size:.016,lit:"amber"}),t.frame(.52-.164,.56,.52-.004,.796),t.fill(.52-.097,.585,.52-.073,.775,"#0a0a0b"),t.label(.52-.03,.78,"FLAPS",.0062).label(.52-.03,.768,"SLATS",.0062),["0","1","2","3","FULL"].forEach((o,a)=>t.label(.52-.128,.765-a*.042,o,.0068)),s(.004,.356,"AUDIO 1"),s(.52-.164,.356,"AUDIO 2"),t.frame(.168,.356,.52-.168,.556,{title:"TRIM"}),t.label(i-.045,.515,"AIL",.0058).label(i+.045,.515,"STAB",.0058),t.fill(i-.062,.455,i-.028,.5,"#0a0a0b").fill(i+.028,.455,i+.062,.5,"#0a0a0b"),t.knob(i,.41,{kind:"knobBlackLg",label:"",r:.022}),t.label(i,.376,"RUD TRIM",.0058),t.button(i-.06,.4,{size:.016,label:"RESET"}).button(i+.06,.4,{size:.016,lit:"white"}),t.frame(.004,.14,.164,.352,{title:"RSP"}),t.knob(.048,.25,{kind:"knobIvoryLg",label:"ATT/HDG",r:.023}),t.knob(.12,.25,{kind:"knobIvoryLg",label:"AIR DATA",r:.023}),t.button(.084,.185,{size:.02,sub:!0}),t.frame(.168,.14,.52-.168,.352),t.screen(.182,.2,.52-.182,.338,Em("COM 3 · DATALINK","#6aa8ff")),t.keys(.19,.164,9,1,{pitch:.0175}),s(.52-.164,.146,"AUDIO 3"),t.frame(.004,.004,.164,.136),t.label(.05,.118,"PARKING BRAKE",.0058),t.line([[.03,.06],[.04,.085],[.07,.1]],{width:.002}),t.label(.028,.045,"OFF",.0055).label(.085,.1,"ON",.0055),t.knob(.13,.05,{kind:"knobIvoryLg",label:"CKPT DOOR",r:.02}),t.frame(.168,.004,.52-.168,.136,{title:"ATC / TCAS"}),t.knob(i-.05,.06,{kind:"knobBlack",r:.015}).knob(i,.06,{kind:"knobBlackLg",r:.02}).knob(i+.05,.06,{kind:"knobBlack",r:.015}),t.frame(.52-.164,.004,.52-.004,.142),t.label(.52-.084,.122,"RAM AIR TURBINE",.0055),t.guard(.52-.115,.075,{}),t.button(.52-.05,.078,{size:.022,lit:"amber",label:"FAULT"}),t.button(.52-.115,.03,{size:.018,label:""}),t}function PM(){let n=new wi(.46,.09,{ppm:1500,bg:"#1b1a19"}),e=[[.07,"SPD","250"],[.17,"HDG","270"],[.29,"ALT","12000"],[.39,"V/S","+1500"]];for(let[t,i,s]of e)n.screen(t-.034,.056,t+.034,.08,(r,o,a,c,l)=>{r.fillStyle="#070809",r.fillRect(o,a,c,l),r.fillStyle="#ffb347",r.font=`bold ${Math.round(l*.8)}px monospace`,r.textAlign="center",r.fillText(s,o+c/2,a+l*.8)}),n.label(t-.042,.048,i,.006,{align:"left"}),n.knob(t,.024,{kind:"knobIvory",ring:!1});for(let[t,i]of[[.12,"AP 1"],[.23,"A/THR"],[.34,"AP 2"]])n.button(t,.03,{size:.016,lit:"green"}),n.label(t,.011,i,.005);return n.button(.23,.07,{size:.014}).button(.016,.03,{size:.014}).button(.444,.03,{size:.014}),n}function LM(n){let e=new wi(.25,.09,{ppm:1500,bg:"#1b1a19"}),t=i=>n?.25-i:i;e.knob(t(.045),.05,{kind:"knobIvoryLg",ring:!0,r:.02}),e.knob(t(.105),.03,{kind:"knobIvory",ring:!1}),e.screen(Math.min(t(.085),t(.135)),.062,Math.max(t(.085),t(.135)),.082,(i,s,r,o,a)=>{i.fillStyle="#070809",i.fillRect(s,r,o,a),i.fillStyle="#ffb347",i.font=`bold ${Math.round(a*.8)}px monospace`,i.textAlign="center",i.fillText("1013",s+o/2,r+a*.8)});for(let i=0;i<4;i++)e.button(t(.155+i*.024),.062,{size:.015});for(let i=0;i<4;i++)e.button(t(.155+i*.024),.03,{size:.015,lit:i===1?"green":null});return e.label(t(.045),.012,"BARO",.0052).label(t(.19),.012,"WX · TERR · TFC",.0048),e}function DM(n){let e=new wi(.2,.062,{ppm:1500,bg:"#1b1a19"}),t=i=>n?.2-i:i;e.button(t(.166),.04,{size:.026,lit:"red"}),e.button(t(.166),.013,{size:.02,lit:"amber"}),e.label(t(.134),.045,"MASTER",.0048).label(t(.134),.037,"WARN",.0048);for(let i=0;i<4;i++)e.button(t(.024+i*.026),.034,{size:.016,sub:i%2===0});return e.label(t(.062),.012,"CHRONO · PRIORITY",.0045),e}function NM(){let n=new wi(.146,.27,{ppm:1300,bg:"#2f2a26"});n.frame(.002,.002,.144,.268),n.keys(.024,.243,4,1,{pitch:.0327}),n.keys(.024,.215,4,1,{pitch:.0327}),n.keys(.041,.142,3,4,{pitch:.021}),n.keys(.0185,.062,7,4,{pitch:.0182});let{ctx:e}=n;return e.fillStyle="#0b0b0c",e.beginPath(),e.ellipse(n.X(.073),n.Y(.027),.03*n.ppm,.016*n.ppm,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(233,229,220,0.6)",e.lineWidth=2,e.stroke(),n}function UM(){let n=new wi(.14,.235,{ppm:1400,bg:"#2f2924"});n.frame(.002,.002,.138,.233),n.screen(.026,.128,.114,.226,(e,t,i,s,r)=>e.drawImage(ym().image,t,i,s,r)),n.fill(.058,.03,.082,.112,"#0a0a0b"),n.label(.03,.1,"UP",.007).label(.03,.04,"DN",.007);for(let e=0;e<3;e++)n.button(.112,.1-e*.028,{size:.016,lit:"green"});return n.label(.07,.014,"LDG GEAR",.006),n}function OM(n){let e=new wi(.07,.2,{ppm:1400,bg:"#2f2924"});e.frame(.002,.002,.068,.198);for(let t=0;t<4;t++)e.knob(.035,.168-t*.046,{kind:t%2?"knobBlack":"knobIvory",ring:!1});return e}function Sm(){let n=new Ve;n.name="flight-deck";let e=fm(),t=AM(e),i=bm(),s=new tl,r={},o={},a=Ti,{seatX:c,seatZ:l,bulkheadX:h}=TM;{let Y=[],be=[],ge=[],q=0;for(let ae=h;ae<=18.5;ae+=.1){let Ee=Math.max(.05,a(ae,ft+.02)-.03);if(Y.push(ae,ft,-Ee,ae,ft,Ee),be.push((ae-h)/2.6,0,(ae-h)/2.6,1),q>0){let le=(q-1)*2;ge.push(le,le+1,le+2,le+1,le+3,le+2)}q+=1}let J=new Je;J.setAttribute("position",new Ie(Y,3)),J.setAttribute("uv",new Ie(be,2)),J.setIndex(ge),J.computeVertexNormals(),n.add(wt(J,t.floor,"deck-floor"))}for(let Y of[-1,1]){RM(n,t,c,Y*l),ot(n,t.brown,[.3,.36,.3],[18.02,ft+.2,Y*l],{r:.06,rz:-.12});let be=wt(new Ct(.022,.022,.02,16),t.white);be.rotation.z=Math.PI/2-.12,be.position.set(17.865,ft+.33,Y*l),n.add(be);for(let ge of[-.2,.2])ot(n,t.rubber,[.03,.2,.1],[17.92,ft+.16,Y*l+ge],{rz:-.4,r:.012}),Sn(n,t.satin,ht(17.93,ft+.2,Y*l+ge),ht(18.1,ft+.34,Y*l+ge),.012)}r.pilot=ht(c-.3,ft+1.42,-l);let u=ft+.62;for(let Y of[-1,1]){let J=U=>Math.max(.99,Math.min(a(U,u)-.06,1.62)),ae=U=>{let G=new ri;G.moveTo(16.3+U,Y*(.87+U)),G.lineTo(17.98-U,Y*(.87+U));for(let Me=0;Me<=16;Me++){let te=il(17.98-U,16.3+U,Me/16);G.lineTo(te,Y*(J(te)-U))}return G.closePath(),G},Ee=new Gn(ae(0),{depth:u-ft-.012,bevelEnabled:!1});Ee.rotateX(Math.PI/2),Ee.translate(0,u-.012,0),n.add(wt(Ee,t.beige,"side-console"));let le=new Gn(ae(-.012),{depth:.03,bevelEnabled:!1});le.rotateX(Math.PI/2),le.translate(0,u+.012,0),n.add(wt(le,t.brown));let Oe=new Gn(ae(.03),{depth:.006,bevelEnabled:!1});Oe.rotateX(Math.PI/2),Oe.translate(0,u+.016,0),n.add(wt(Oe,t.taupe));let Le=u+.016;for(let[U,G]of[[16.62,.42],[17.14,.46]])sl(n,t.brownDark,[G,.005,.004],[U,ft+.5,Y*(.87-.002)]),sl(n,t.brownDark,[G,.005,.004],[U,ft+.12,Y*(.87-.002)]),sl(n,t.brownDark,[.005,.38,.004],[U-G/2,ft+.31,Y*(.87-.002)]),sl(n,t.brownDark,[.005,.38,.004],[U+G/2,ft+.31,Y*(.87-.002)]),ot(n,t.satin,[.06,.018,.008],[U,ft+.44,Y*(.87-.004)],{r:.004});let N=17.64,oe=Y*1.1;for(let U=0;U<4;U++){let G=.2-U*.035;ot(n,t.rubber,[G,.012,G],[N,Le+.006+U*.011,oe],{r:.005})}let se=new Ve;se.name="side-stick",se.position.set(N,Le+.04,oe),n.add(se),Sn(se,t.black,ht(0,0,0),ht(.015,.07,-Y*.008),.024,.02);let ie=wt(new cr(.028,.1,5,14),t.rubber,"side-stick-grip");ie.position.set(.03,.145,-Y*.014),ie.rotation.set(-Y*.12,0,-.25),se.add(ie),ot(se,t.rubber,[.05,.04,.05],[.045,.21,-Y*.02],{rz:-.25,r:.015}),ot(se,t.red,[.016,.01,.016],[.068,.228,-Y*.03],{r:.004}),Y<0&&(r.sidestick=ht(N,Le+.3,oe),o.stick=se);let j=wt(new yt(.045,.011,8,24,Math.PI*1.5),t.rubber);j.rotation.x=Math.PI/2,j.position.set(17.4,Le+.05,Y*1.3),n.add(j),Sn(n,t.black,ht(17.4,Le,Y*1.3),ht(17.4,Le+.05,Y*1.3),.016);let ne=wt(new yt(.042,.007,8,28),t.satin);ne.rotation.x=Math.PI/2,ne.position.set(17.9,Le+.004,Y*.97),n.add(ne);let ce=wt(new xn(.04,28),t.brownDark);ce.rotation.x=-Math.PI/2,ce.position.set(17.9,Le+.002,Y*.97),n.add(ce);let pe=ht(17.9,Le+.21,Y*Math.min(J(17.9)-.04,1.2)),He=ht(17.27,ft+1.22,Y*.5),Be=wt(new Do(.33,.235,.02,2,.01),t.black,"efb");Be.position.copy(pe),Be.lookAt(He),n.add(Be);let P=He.clone().sub(pe).normalize(),M=wt(new Hi(.295,.2),new Rt({map:xm(),toneMapped:!1}));M.position.copy(pe).addScaledVector(P,.011),M.lookAt(He),n.add(M);let W=pe.clone().addScaledVector(P,-.03);Sn(n,t.black,W,ht(17.78,Le+.4,Y*(a(17.78,Le+.4)-.07)),.011),Sn(n,t.black,W,ht(18.04,Le+.38,Y*(a(18.04,Le+.38)-.07)),.011),Sn(n,t.black,W,pe.clone().addScaledVector(P,-.008),.03,.03,16),ot(n,t.black,[.26,.1,.2],[16.92,Le+.05,Y*1.25],{r:.02}),ot(n,t.rubber,[.12,.05,.1],[16.92,Le+.11,Y*1.25],{r:.02});let K=wt(new yt(.085,.009,8,24,Math.PI),t.black);K.position.set(17.22,Le+.03,Y*1.28),K.rotation.set(0,Math.PI/2,0),n.add(K);for(let U of[-.085,.085])ot(n,t.rubber,[.04,.07,.06],[17.22+U,Le+.035,Y*1.28],{r:.018});for(let U=0;U<7;U++){let G=wt(new yt(.014,.004,6,12),t.black);G.position.set(16.62+U*.014,Le+.014,Y*1.12),G.rotation.y=Math.PI/2,n.add(G)}ot(n,t.black,[.07,.03,.045],[16.56,Le+.016,Y*1.12],{r:.01})}let d=.26,f=ht(17.976,4.1885,0),p=Vs.clone(),_=ht(Math.sin(d),Math.cos(d),0),g=new R().crossVectors(p,_),m=(Y,be,ge=0)=>f.clone().addScaledVector(p,Y).addScaledVector(_,be).addScaledVector(g,ge);{let Y=new ri;[[-1.02,-.25],[1.02,-.25],[1,0],[.87,.2],[.8,.25],[-.8,.25],[-.87,.2],[-1,0]].forEach(([J,ae],Ee)=>Ee?Y.lineTo(J,ae):Y.moveTo(J,ae)),Y.closePath();let ge=new Gn(Y,{depth:.07,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),q=wt(ge,t.brown,"main-instrument-panel");q.matrixAutoUpdate=!1,q.matrix.makeBasis(p,_,g).setPosition(f.clone().addScaledVector(g,-.078)),n.add(q)}let y=.332,x=.2075,v=.09,T=[],S=(Y,be,ge,q,J=y,ae=x,Ee="display")=>{let le=new R().crossVectors(ge,q).normalize();No(n,t.black,J+.016,ae+.016,be,ge,q,.002);let Oe=No(n,new Rt({map:Y,toneMapped:!1}),J,ae,be,ge,q,.004);return Oe.name=Ee,No(n,t.glass,J,ae,be,ge,q,.006),T.push(Oe),Oe};S(Yd(!1),m(-.6025,v),p,_,y,x,"display-captain-pfd"),S(mm(),m(-.2485,v),p,_,y,x,"display-engine"),S(gm(),m(.2485,v),p,_,y,x,"display-nav"),S(Yd(!0),m(.6025,v),p,_,y,x,"display-fo-pfd"),r.panel=m(-.6025,v+x/2+.03,.02),UM().mount(n,s,m(0,v-.005),p,_,{lit:.6});{let Y=new Ve;Y.name="gear-lever",n.add(Y),Sn(Y,t.satin,m(0,.008,.002),m(0,.012,.06),.006);let be=wt(new Ct(.02,.02,.014,20),t.rubber);be.position.copy(m(0,.013,.066)),be.rotation.x=Math.PI/2,Y.add(be),o.gear=Y,o.gearTravel=_.clone().multiplyScalar(.06)}for(let Y of[-1,1]){OM(Y>0).mount(n,s,m(Y*.825,.07),p,_,{lit:.4});let be=m(Y*.93,-.1,.004),ge=wt(new yt(.043,.008,10,28),t.beige);ge.matrixAutoUpdate=!1,ge.matrix.makeBasis(p,_,g).setPosition(be),n.add(ge),No(n,t.black,.08,.08,be,p,_,-.001),No(n,t.beige,.085,.008,be,p,_,.003),No(n,t.beige,.008,.085,be,p,_,.003);let q=m(Y*.43,-.125,.02);ot(n,t.brownDark,[.05,.05,.66],q.toArray(),{rz:-d,r:.012});let J=m(Y*.43,-.19,.035);ot(n,t.black,[.07,.03,.6],J.toArray(),{rz:-d,r:.01});for(let ae of[-.12,.12])ot(n,t.satin,[.02,.014,.07],m(Y*.43+ae,-.19,.075).toArray(),{rz:-d,r:.005})}let C=17.9,D=4.535,E=Y=>{let be=Math.min(1,Math.max(0,Y));return be*be*(3-2*be)},b=Y=>D-.07*E((Math.abs(Y)-.55)/.5),I=Y=>C+.05*E((Math.abs(Y)-.5)/.55),O=Y=>.1-.035*E((Math.abs(Y)-.53)/.12),L=(Y,be)=>{let ge=16.5,q=19.4;for(let J=0;J<28;J++){let ae=(ge+q)/2;a(ae,be)>Math.abs(Y)?ge=ae:q=ae}return ge};{let Y=.8;for(;Y<1.4&&a(I(Y),b(Y)-.03)-.015>Y;)Y+=.005;let be=56,ge=9,q=[],J=[],ae=ge+4;for(let Oe=0;Oe<=be;Oe++){let Le=il(-Y,Y,Oe/be),N=b(Le),oe=I(Le),se=O(Le),ie=4.4,j=Math.max(oe+.03,L(Le,ie)-.012);q.push(oe+.2,N-se+.012,Le),q.push(oe+.012,N-se,Le),q.push(oe,N-.014,Le),q.push(oe+.014,N,Le);for(let ne=1;ne<=ge;ne++){let ce=ne/ge;q.push(il(oe+.014,j,ce),il(N,ie,Math.pow(ce,1.25)),Le)}if(Oe>0){let ne=(Oe-1)*ae,ce=Oe*ae;for(let pe=0;pe<ae-1;pe++)J.push(ne+pe,ne+pe+1,ce+pe,ne+pe+1,ce+pe+1,ce+pe)}}let Ee=new Je;Ee.setAttribute("position",new Ie(q,3)),Ee.setIndex(J),Ee.computeVertexNormals();let le=t.coaming.clone();le.side=ct,n.add(wt(Ee,le,"glareshield"))}let H=(Y,be)=>{let q=le=>ht(I(le),b(le),le),J=q(Y+.01).sub(q(Y-.01)).normalize(),ae=new R().crossVectors(ht(-1,0,0),J).normalize();return{c:ht(I(Y)+.004,b(Y)-.016-be/2,Y),u:J,v:ae}};{let Y=H(0,.09);PM().mount(n,s,Y.c,Y.u,Y.v,{lit:.7})}for(let Y of[-1,1]){let be=H(Y*.4,.09);LM(Y<0).mount(n,s,be.c,be.u,be.v,{lit:.7});let ge=H(Y*.7,.062);DM(Y<0).mount(n,s,ge.c,ge.u,ge.v,{lit:.9})}r.glareshield=ht(C-.04,D+.02,0);let k=35*Math.PI/180,z=ht(Math.cos(k),Math.sin(k),0),$=new R().crossVectors(Vs,z),F=ht(17.83,4.073,0);ot(n,t.brown,[.275,.06,.68],F.clone().addScaledVector($,-.032).toArray(),{rz:k,r:.02}),S(_m(),F,Vs,z,y,x,"display-lower-centre");for(let Y of[-1,1])NM().mount(n,s,F.clone().addScaledVector(Vs,Y*.253),Vs,z,{lit:.5});ot(n,t.brown,[.3,.54,.66],[17.87,ft+.27,0],{r:.03});{let ge=ft+.56,q=.52,J=(16.59+17.71)/2;ot(n,t.beige,[17.71-16.59+.02,ge-ft,q+.03],[J,(ge+ft)/2-.004,0],{r:.03}),ot(n,t.brown,[17.71-16.59,.03,q+.01],[J,ge-.012,0],{r:.012}),IM().mount(n,s,ht(J,ge+.004,0),Vs,ht(1,0,0),{lit:.42});let ae=(ie,j,ne=0)=>ht(16.59+j,ge+.004+ne,ie-q/2),Ee=new Ct(.034,.034,.078,22);Ee.rotateX(Math.PI/2);for(let ie of[-.045,.045]){let j=ae(q/2+ie,.93),ne=j.clone().add(ht(-.05,.17,0));Sn(n,t.black,j,ne,.013);let ce=wt(Ee,t.white,"thrust-lever");ce.position.copy(ne),n.add(ce),ot(n,t.black,[.03,.035,.02],[ne.x+.03,ne.y-.04,ne.z],{r:.006})}for(let ie of[.084,q-.084]){let j=wt(new Jt(1,24,12,0,Math.PI*2,0,Math.PI/2),t.rubber);j.scale.set(.05,.04,.06),j.position.copy(ae(ie,1.075)),n.add(j)}let le=new Ve;le.name="speedbrake-lever",n.add(le);let Oe=ae(.085,.765);Sn(le,t.black,Oe,Oe.clone().add(ht(-.012,.075,0)),.008),ot(le,t.white,[.045,.05,.062],[Oe.x-.014,Oe.y+.095,Oe.z],{r:.016});let Le=new Ve;Le.name="flap-lever",n.add(Le);let N=ae(q-.085,.765);Sn(Le,t.black,N,N.clone().add(ht(-.012,.075,0)),.008);let oe=wt(new Jt(.036,18,12),t.white);oe.scale.set(1,.85,1.25),oe.position.set(N.x-.014,N.y+.098,N.z),Le.add(oe),o.speedbrake=le,o.flap=Le,o.detentPitch=.042;for(let ie of[-.045,.045])ot(n,t.black,[.036,.018,.028],ae(q/2+ie,.4775,.008).toArray(),{r:.006});let se=ae(.05,.072);Sn(n,t.black,se,se.clone().add(ht(.01,.03,0)),.01),ot(n,t.white,[.09,.022,.028],[se.x+.012,se.y+.04,se.z],{ry:.5,r:.01,name:"parking-brake"}),r.pedestal=ae(q/2,.86,.26)}let Z=new Ve;Z.name="flight-deck-roof",n.add(Z);let re=new tl;{let Y=Z,be=re,ge=ht(17.84,5,0),q=ht(16.74,5.44,0),J=q.clone().sub(ge).normalize(),ae=new R().crossVectors(Vs,J),Ee=ge.clone().add(q).multiplyScalar(.5),le=ge.distanceTo(q),Oe=Math.atan2(q.y-ge.y,q.x-ge.x),Le=ot(Y,t.brownDark,[le+.05,.07,.86],Ee.clone().addScaledVector(ae,-.04).toArray(),{rz:Oe,r:.02,name:"overhead-panel"});CM().mount(Y,be,Ee,Vs,J,{lit:.42}),r.overhead=Ee.clone().addScaledVector(ae,.12).addScaledVector(J,-.2);let N=oe=>il(ge.y,q.y,(ge.x-oe)/(ge.x-q.x));for(let oe of[-1,1]){let se=[],ie=[],j=0;for(let Be=17.55;Be>=h-.001;Be-=.1){let P=Be>q.x?N(Be)-.02:q.y-.02,M=Math.max(.5,a(Be,P-.1)-.07),W=Be>q.x?.43:0;if(se.push(Be,P,oe*W,Be,P-.1,oe*M),j>0){let K=(j-1)*2;ie.push(K,K+1,K+2,K+1,K+3,K+2)}j+=1}let ne=new Je;ne.setAttribute("position",new Ie(se,3)),ne.setIndex(ie),ne.computeVertexNormals(),Y.add(wt(ne,t.ceiling,"deck-ceiling"));let ce=ht(17.5,N(17.5)-.06,oe*.6),pe=ht(17.02,N(17.02)-.08,oe*.76),He=ht(0,-.05,0);Sn(Y,t.satin,ce.clone().add(He),pe.clone().add(He),.012),Sn(Y,t.satin,ce,ce.clone().add(He),.012),Sn(Y,t.satin,pe,pe.clone().add(He),.012)}}{let Y=ht(18.7,4.4,0),be=ht(18.04,4.93,0);Sn(n,t.frame,Y,be,.035,.03,10),ot(n,t.ceiling,[.07,.12,.08],[18.02,4.89,0],{r:.02}),ot(n,t.black,[.06,.07,.085],[18,4.81,0],{r:.015,name:"standby-compass"});let ge=wt(new xn(.027,24),new Rt({color:15330543,toneMapped:!1}));ge.position.set(17.968,4.81,0),ge.rotation.y=-Math.PI/2,n.add(ge)}for(let Y of[-1,1])for(let be of[zs.windshield,zs.side]){let ge=be.map(([J,ae])=>ht(...Lh(J,ae,Y,.07))),q=new fo(ge,!0,"catmullrom",.12);n.add(wt(new Ra(q,140,.016,6,!0),t.frame,"window-frame"))}ot(n,t.leather,[.09,.46,.44],[h+.09,ft+.75,.62],{r:.04}),ot(n,t.leather,[.11,.4,.4],[h+.1,ft+1.25,.62],{r:.05});let de=new zi(16773340,0,4.4,1.5);de.position.set(17.1,5,0);let Pe=new zi(15660031,0,3.4,1.5);return Pe.position.set(17.78,4.8,0),n.add(de,Pe),n.userData.lights=[{light:de,level:2.3},{light:Pe,level:1.7}],s.build(n,i),re.build(Z,i),n.userData.roof=Z,n.userData.levers=o,r.deck=ht(18.3,4.72,0),n.userData.anchors=r,n.userData.screens=T,n.userData.materials=t,n}function kh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Je,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Tm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=Tm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Tm(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var qd=(n,e,t)=>n+(e-n)*t;function wm(n,e,t){let i=n<1e-4,s=e>1-1e-4,r=[];for(let o=0;o<=t;o++){let a=o/t,c=a;i&&s?c=(1-Math.cos(Math.PI*a))/2:i&&(c=1-Math.cos(Math.PI*a/2)),r.push(n+(e-n)*c)}return r}function Ai({s0:n,s1:e,steps:t=8,point:i,upper:s=[0,1],lower:r=s,n:o=8,nose:a=0,noseSteps:c=6,capStart:l=!0,capEnd:h=!0}){let u=(I,O)=>typeof I=="function"?I(O):I,d=[];for(let I=0;I<=t;I++){let O=I/t,L=qd(n,e,O),[H,k]=u(s,L),[z,$]=u(r,L),F=wm(H,k,o),Z=wm(z,$,o),re=F.map(Y=>i(L,Y,!0)),de=Z.map(Y=>i(L,Y,!1)),Pe=[re[0]];if(a>0){let Y=re[0].clone().add(de[0]).multiplyScalar(.5),be=re[0].clone().sub(de[0]).multiplyScalar(.5),ge=re[0].clone().sub(re[1]).add(de[0]).sub(de[1]).normalize(),q=be.length()*a;for(let J=1;J<c;J++){let ae=Math.PI*J/c;Pe.push(Y.clone().addScaledVector(be,Math.cos(ae)).addScaledVector(ge,q*Math.sin(ae)))}}Pe.push(de[0]),d.push({t:O,up:re,lo:de,cu:F,cl:Z,front:Pe})}let f=[],p=[],_=[],g=new R,m=new R,y=new R,x=(I,O,L)=>{let H=f.length/3,k=I[0].length;I.forEach((F,Z)=>F.forEach((re,de)=>{f.push(re.x,re.y,re.z),p.push(O?O[Z][de][0]:de/Math.max(k-1,1),O?O[Z][de][1]:Z/Math.max(I.length-1,1))}));let z=[];for(let F=0;F<I.length-1;F++)for(let Z=0;Z<k-1;Z++){let re=H+F*k+Z,de=re+1,Pe=re+k,Y=Pe+1;z.push([re,Pe,de],[de,Pe,Y])}let $=!1;for(let[F,Z,re]of z){let de=new R().fromArray(f,F*3);if(g.fromArray(f,Z*3).sub(de),m.fromArray(f,re*3).sub(de),y.crossVectors(g,m),y.lengthSq()>1e-12){$=y.dot(L)<0;break}}for(let[F,Z,re]of z)$?_.push(F,re,Z):_.push(F,Z,re)},v=d[0],T=Math.floor(o/2),S=v.up[T].clone().sub(v.lo[T]);S.lengthSq()<1e-10&&S.copy(d[t].up[T]).sub(d[t].lo[T]);let C=v.up[o].clone().sub(v.up[0]),D=d[t].up[T].clone().sub(v.up[T]);x(d.map(I=>I.up),d.map(I=>I.cu.map(O=>[O,I.t])),S),x(d.map(I=>I.lo),d.map(I=>I.cl.map(O=>[O,I.t])),S.clone().negate()),x(d.map(I=>[I.up[o],I.lo[o]]),null,C),x(d.map(I=>I.front),null,C.clone().negate());let E=(I,O)=>{let L=[...I.up,...[...I.lo].reverse(),...I.front.slice(1,-1).reverse()],H=new R;L.forEach($=>H.add($)),H.multiplyScalar(1/L.length);let k=f.length/3;f.push(H.x,H.y,H.z),p.push(.5,I.t),L.forEach($=>{f.push($.x,$.y,$.z),p.push(.5,I.t)});let z=!1;for(let $=0;$<L.length;$++)if(g.copy(L[$]).sub(H),m.copy(L[($+1)%L.length]).sub(H),y.crossVectors(g,m),y.lengthSq()>1e-12){z=y.dot(O)<0;break}for(let $=0;$<L.length;$++){let F=k+1+$,Z=k+1+($+1)%L.length;z?_.push(k,Z,F):_.push(k,F,Z)}};l&&E(v,D.clone().negate()),h&&E(d[t],D);let b=new Je;return b.setAttribute("position",new Ie(f,3)),b.setAttribute("uv",new Ie(p,2)),b.setIndex(_),b.computeVertexNormals(),b}function Am({s0:n,s1:e,steps:t=8,point:i,range:s,lift:r=.006,liftDir:o=new R(0,1,0)}){let a=d=>typeof s=="function"?s(d):s,c=[],l=(d,f)=>i(d,f,!0).addScaledVector(o,r),h=(d,f)=>c.push(d.x,d.y,d.z,f.x,f.y,f.z);for(let d of[0,1]){let f=null;for(let p=0;p<=t;p++){let _=qd(n,e,p/t),g=l(_,a(_)[d]);f&&h(f,g),f=g}}for(let d of[n,e]){let[f,p]=a(d),_=null;for(let g=0;g<=6;g++){let m=l(d,qd(f,p,g/6));_&&h(_,m),_=m}}let u=new Je;return u.setAttribute("position",new Ie(c,3)),u}function qi(n,e,t){let i=new Ve;i.position.copy(e);for(let s of[].concat(n))s.geometry&&s.position.lengthSq()===0?s.geometry.translate(-e.x,-e.y,-e.z):s.position.sub(e),i.add(s);return i.userData.hinge={origin:e.clone(),axis:t.clone().sub(e).normalize()},i}var FM=new R;function $i(n,e,t=0,i=0,s=0){let r=n.userData.hinge;n.quaternion.setFromAxisAngle(r.axis,e),n.position.copy(r.origin).add(FM.set(t,i,s))}function Ws(n,e,t){return n<e?Math.min(e,n+t):n>e?Math.max(e,n-t):n}var BM=new R(0,1,0),De=(n,e,t)=>new R(n,e,t),Lm=n=>Math.max(0,Math.min(1,n)),Hh=(n,e,t)=>Lm((n-e)/(t-e)),$d=n=>n*n*(3-2*n),zh=(n,e,t)=>n+(e-n)*t,$n={noseX:14.17,mainX:.7,mainZ:3.81,noseAxleY:.38,mainAxleY:.585,noseTrunnionY:2.55,mainTrunnionY:3.28,noseStow:Wn.degToRad(88),mainStow:Wn.degToRad(74),oleoTravel:.22,noseWell:{x0:14,split:14.74,x1:16.82,half:.43},mainWell:{x0:.05,x1:1.35,zIn:.7,yTop:2.62}};function Zn(n,e,t=!0){let i=new We(n,e);return i.castShadow=t,i.receiveShadow=t,i}function ln(n,e,t,i=t,s=12){let r=Zn(new Ct(i,t,1,s),e);return n.add(r),r}var hi=new R;function cn(n,e,t){hi.subVectors(t,e);let i=Math.max(hi.length(),1e-4);n.position.copy(e).addScaledVector(hi,.5),n.quaternion.setFromUnitVectors(BM,hi.multiplyScalar(1/i)),n.scale.y=i}function qt(n,e,t,i,s,r=s,o=12){let a=ln(n,e,s,r,o);return cn(a,t,i),a}function rl(n,e,t,i){let s=Zn(new Jt(i,14,10),e);return s.position.copy(t),n.add(s),s}var Uo=new R,Rm=new R;function Gh(n,e,t,i,s,r){Uo.subVectors(e,n);let o=Math.min(Math.max(Uo.length(),Math.abs(t-i)+1e-4),t+i-1e-4);Uo.normalize();let a=(t*t-i*i+o*o)/(2*o),c=Math.sqrt(Math.max(0,t*t-a*a));return Rm.copy(s).addScaledVector(Uo,-s.dot(Uo)).normalize(),r.copy(n).addScaledVector(Uo,a).addScaledVector(Rm,c)}function Dm(n,e,t,{ringR:i,tubeR:s,hubR:r,hubW:o,widthScale:a=1}){let c=new Ve;c.position.copy(t);let l=Zn(new yt(i,s,18,48),e.rubber);l.scale.z=a,c.add(l);for(let[h,u,d,f]of[[r,o,e.hub,32],[r*.62,o+.045,e.strut,28],[r*.22,o+.085,e.chrome,20]]){let p=Zn(new Ct(h,h,u,f),d);p.rotation.x=Math.PI/2,c.add(p)}return n.add(c),c}var kM={ringR:.435,tubeR:.15,hubR:.3,hubW:.3,widthScale:1.42},HM={ringR:.25,tubeR:.13,hubR:.15,hubW:.17},Cm=.4635;function Vh(n,e=null){let t=[],i=[],s=[],r=n[0].length;n.forEach((a,c)=>a.forEach((l,h)=>{t.push(l.x,l.y,l.z),e?i.push(e[c][h][0],e[c][h][1]):i.push(h/(r-1),c/(n.length-1))}));for(let a=0;a<n.length-1;a++)for(let c=0;c<r-1;c++){let l=a*r+c;s.push(l,l+r,l+1,l+1,l+r,l+r+1)}let o=new Je;return o.setAttribute("position",new Ie(t,3)),o.setAttribute("uv",new Ie(i,2)),o.setIndex(s),o.computeVertexNormals(),o}function Nm(n,e,t){let i=n.userData.hinge,s=e.clone().sub(i.origin);return s.clone().applyAxisAngle(i.axis,.4).sub(s).dot(t)>=0?1:-1}function Im(n,e){let t=De($n.mainX,$n.mainTrunnionY,e*$n.mainZ),i=t.y-$n.mainAxleY,s=new Ve;s.name=`main-gear-${e>0?"starboard":"port"}`;let r=new Ve;r.name="leg",r.position.copy(t),s.add(r),qt(r,n.strut,De(-.36,0,0),De(.36,0,0),.085,.085,14),qt(r,n.strut,De(0,.04,0),De(0,-1.5,0),.142,.142,18),qt(r,n.metal,De(0,-1.45,0),De(0,-1.54,0),.156,.156,18),qt(r,n.strut,De(-.3,0,0),De(0,-.62,0),.05),qt(r,n.strut,De(.3,0,0),De(0,-.62,0),.05);let o=new Ve;o.name="sliding-member",r.add(o),qt(o,n.chrome,De(0,-1.12,0),De(0,-i+.05,0),.092,.092,18),qt(o,n.strut,De(0,-i+.2,0),De(0,-i-.11,0),.128,.128,16),qt(o,n.strut,De(0,-i,-.64),De(0,-i,.64),.068,.068,14);for(let b of[-Cm,Cm]){Dm(o,n,De(0,-i,b),kM);let I=Zn(new Ct(.22,.22,.13,24),n.metal);I.rotation.x=Math.PI/2,I.position.set(0,-i,b-Math.sign(b)*.2),o.add(I),qt(o,n.strut,De(-.02,-i+.19,b-Math.sign(b)*.2),De(-.08,-i+.26,0),.018)}let a=De(-.17,-1.4,0),c=De(-.14,-i+.36,0),l=[-.075,.075].map(b=>({dz:b,up:ln(r,n.strut,.03),lo:ln(r,n.strut,.03)})),h=ln(r,n.metal,.022),u=Zn(new _t(.6,1.98,.035),n.gearDoor);u.position.set(0,-1.31,e*.24),r.add(u);for(let b of[-.55,-1.25,-1.95])qt(r,n.strut,De(0,b,0),De(0,b,e*.225),.024);let d=t.clone().add(De(.07,-.1,-e*1.3)),f=De(.07,-1.3,-e*.1),p=t.clone().add(De(-.3,.03,-e*.92)),_=De(-.26,-.55,-e*.09);qt(r,n.strut,De(0,-1.3,0),f.clone().add(De(.05,0,0)),.04),qt(r,n.strut,De(0,-.55,0),_.clone().add(De(-.04,0,0)),.034);let g={up:ln(s,n.strut,.054),lo:ln(s,n.strut,.047),knee:rl(s,n.metal,De(0,0,0),.07),lock:ln(s,n.metal,.022)};rl(s,n.metal,d,.075),rl(s,n.metal,p,.065);let m={body:ln(s,n.strut,.062,.062,14),ram:ln(s,n.chrome,.03)},y=Math.PI/2-$n.mainStow,x=De(0,-Math.sin(y),-e*Math.cos(y));for(let b of[-.41,.41]){let I=Zn(new Jt(1,20,12),n.fairing);I.scale.set(.115,.27,1.02),I.rotation.x=e*y,I.position.copy(t).addScaledVector(x,.95).add(De(b,-.03,0)),s.add(I)}let v=new R,T=new R,S=new R,C=De(0,.25,e),D=De(-1,0,0);function E(b,I){r.rotation.x=e*b,o.position.y=-I;for(let L of l)T.copy(a).setZ(L.dz),S.copy(c).setZ(L.dz),S.y-=I,Gh(T,S,.5,.5,D,v),cn(L.up,T,v),cn(L.lo,v,S);T.copy(v).setZ(-.11),S.copy(v).setZ(.11),cn(h,T,S),r.updateMatrix(),S.copy(f).applyMatrix4(r.matrix),Gh(d,S,.9,.9,C,v),cn(g.up,d,v),cn(g.lo,v,S),g.knee.position.copy(v),T.set(.07,-.42,0).applyMatrix4(r.matrix),cn(g.lock,v,T),S.copy(_).applyMatrix4(r.matrix),hi.subVectors(S,p);let O=hi.length();T.copy(p).addScaledVector(hi,Math.min(.46,O*.8)/O),cn(m.body,p,T),T.copy(p).addScaledVector(hi,.15/O),cn(m.ram,T,S)}return{root:s,set:E,kind:"main",side:e}}function Pm(n,e,t,i){let{x0:s,x1:r,zIn:o,yTop:a}=$n.mainWell,c=new Ve;c.name=`main-gear-bay-${e>0?"starboard":"port"}`;let l=7,h=14,u=C=>{let D=[];for(let E=0;E<=l;E++){let b=zh(s,r,E/l),I=i(b,{z:o}),O=i(b,{y:a}),L=[];for(let H=0;H<=h;H++)L.push(t(b,zh(I,O,H/h),e,C));D.push(L)}return D},d=Zn(Vh(u(.004)),n.gearWell,!1);c.add(d);let f=u(.016),p=Zn(Vh(f),n.gearDoor),_=qi(p,f[0][0].clone(),f[l][0].clone());_.name="main-gear-door",c.add(_);let g=Nm(_,f[3][5],De(0,-1,0)),y=f[3][0].clone().clone().add(De(0,.22,e*.12));rl(c,n.metal,y,.05);let x=ln(c,n.chrome,.022),v=f[3][4].clone().sub(_.userData.hinge.origin),T=new R;function S(C){$i(_,g*C*Wn.degToRad(80)),x.visible=C>.02,T.copy(v).applyQuaternion(_.quaternion).add(_.position),cn(x,y,T)}return{group:c,set:S}}function zM(n){let e=De($n.noseX,$n.noseTrunnionY,0),t=e.y-$n.noseAxleY,i=new Ve;i.name="nose-gear";let s=new Ve;s.name="leg",s.position.copy(e),i.add(s),qt(s,n.strut,De(0,0,-.3),De(0,0,.3),.07,.07,14),qt(s,n.strut,De(0,.03,0),De(0,-1.22,0),.1,.1,16),qt(s,n.strut,De(0,0,-.26),De(0,-.5,0),.04),qt(s,n.strut,De(0,0,.26),De(0,-.5,0),.04),qt(s,n.strut,De(0,-1.05,0),De(0,-1.25,0),.135,.135,20);for(let S of[-.16,.16])qt(s,n.metal,De(-.1,-1.15,S*.4),De(-.16,-1.15,S*1.5),.04);for(let[S,C]of[[-.72,.085],[-.93,.07]]){let D=Zn(new Ct(C,C,.1,20),n.strut);D.rotation.z=Math.PI/2,D.position.set(.13,S,0),s.add(D);let E=Zn(new xn(C*.8,20),n.taxiLight||n.chrome,!1);E.rotation.y=Math.PI/2,E.position.set(.183,S,0),s.add(E)}let r=new Ve;r.name="sliding-member",s.add(r),qt(r,n.chrome,De(0,-.95,0),De(0,-t+.04,0),.064,.064,16),qt(r,n.strut,De(0,-t+.13,0),De(0,-t-.07,0),.085,.085,14),qt(r,n.metal,De(0,-t,-.33),De(0,-t,.33),.046,.046,14);for(let S of[-.25,.25])Dm(r,n,De(0,-t,S),HM);let o=De(.13,-1.2,0),a=De(.1,-t+.26,0),c=[-.07,.07].map(S=>({dz:S,up:ln(s,n.strut,.024),lo:ln(s,n.strut,.024)})),l=e.clone().add(De(.95,.02,0)),h=De(.07,-.42,0),u=e.clone().add(De(-.62,.1,.12)),d=De(-.1,-.36,.12),f=[-.13,.13].map(S=>({dz:S,up:ln(i,n.strut,.036),lo:ln(i,n.strut,.032)})),p=ln(i,n.metal,.03),_={body:ln(i,n.strut,.05,.05,14),ram:ln(i,n.chrome,.024)};rl(i,n.metal,u,.05);let g=new R,m=new R,y=new R,x=De(0,1,0),v=De(1,0,0);function T(S,C){s.rotation.z=S,r.position.y=-C;for(let E of c)m.copy(o).setZ(E.dz),y.copy(a).setZ(E.dz),y.y-=C,Gh(m,y,.5,.5,v,g),cn(E.up,m,g),cn(E.lo,g,y);s.updateMatrix();for(let E of f)m.copy(l).setZ(E.dz*1.6),y.copy(h).setZ(E.dz*.5).applyMatrix4(s.matrix),Gh(m,y,.535,.535,x,g),cn(E.up,m,g),cn(E.lo,g,y);m.copy(g).setZ(-.17),y.copy(g).setZ(.17),cn(p,m,y),y.copy(d).applyMatrix4(s.matrix),hi.subVectors(y,u);let D=hi.length();m.copy(u).addScaledVector(hi,Math.min(.4,D*.8)/D),cn(_.body,u,m),m.copy(u).addScaledVector(hi,.12/D),cn(_.ram,m,y)}return{root:i,set:T,kind:"nose",side:0}}function GM(n){let{x0:e,split:t,x1:i,half:s}=$n.noseWell,r=new Ve;r.name="nose-gear-bay";let o=u=>1-Math.asin(Math.min(.99,s/Pn(u).rz))/Math.PI,a=5,c=(u,d,f,p,_)=>{let g=[],m=[];for(let y=0;y<=_;y++){let x=zh(u,d,y/_),v=o(x),T=[],S=[];for(let C=0;C<=a;C++){let D=zh(v,1,C/a);T.push(new R(...Lh(x,D,f,-p))),S.push([(x+19.45)/38.9,.5-f*D/2])}g.push(T),m.push(S)}return{rows:g,uvs:m}},l=[];for(let u of[-1,1]){let d=c(e,i,u,.004,14);r.add(Zn(Vh(d.rows),n.gearWell,!1));for(let[f,p,_]of[[e+.01,t-.012,"aft"],[t+.012,i-.01,"fwd"]]){let g=_==="aft"?4:10,m=c(f,p,u,.015,g),y=Zn(Vh(m.rows,m.uvs),n.gearDoorSkin),x=qi(y,m.rows[0][0].clone(),m.rows[g][0].clone());x.name=`nose-gear-door-${_}`,r.add(x),l.push({pivot:x,kind:_,sign:Nm(x,m.rows[Math.floor(g/2)][a],De(0,-1,0))})}}function h(u,d){for(let f of l)$i(f.pivot,f.sign*(f.kind==="fwd"?u:d)*Wn.degToRad(86))}return{group:r,set:h}}function Um(n,{fairingPoint:e,fairingAngleAt:t}){let i=zM(n),s=[Im(n,1),Im(n,-1)],r=GM(n),o=[Pm(n,1,e,t),Pm(n,-1,e,t)],a=[i,...s];function c(l,h=0){let u=$d(Hh(l,.18,.82)),d=$d(Math.min(Hh(l,0,.18),1-Hh(l,.82,1))),f=$n.oleoTravel*Lm(h);i.set(u*$n.noseStow,f*.8);for(let p of s)p.set(u*$n.mainStow,f);r.set(d,1-$d(Hh(u,.55,.96)));for(let p of o)p.set(d);return{travel:u,doors:d}}return{nose:i,mains:s,legs:a,noseBay:r,mainBays:o,set:c}}var VM=17.9,ui=16.62,Ci=6.35,$m=6.95,jd=.532,Bm=-.32,Zm=1.58,fl=.0875,$h=2.98,Km=6.3,WM=5.2,XM=11.95,YM=1.25,Yh=.73+YM,qh=6.13;var qM=6.42,$M=Object.fromEntries(Wi.map(n=>[n.id,n])),Jm={comac:{fin:"#078b78",winglet:"#0d8e84",nacelleAccent:"#0b6f98",fairing:"#e9eef0",finDecalTint:"#ffffff"},chinaEastern:{fin:"#eef2f3",winglet:"#1e4f94",nacelleAccent:"#1b4b8a",fairing:"#edf1f3",finDecalTint:"#ffffff"},brocade:{fin:"#0a2c42",winglet:"#184a61",nacelleAccent:"#bd8c50",fairing:"#0c4c60",finDecalTint:"#ffffff"}},hn=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),lt=(n,e,t)=>n+(e-n)*t;var km=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,ZM=new R(0,1,0),KM=new R,ow=new R;function Ke(n,e,{cast:t=!0,receive:i=!0,noOcclude:s=!1}={}){let r=new We(n,e);return r.castShadow=t,r.receiveShadow=i,s&&(r.userData.noOcclude=!0),r}function Kd(n,e,t,i,s=12,r=t){let o=KM.copy(e).sub(n),a=o.length(),c=new Ct(r,t,a,s,1,!1),l=Ke(c,i);return l.position.copy(n).addScaledVector(o,.5),l.quaternion.setFromUnitVectors(ZM,o.clone().normalize()),l}function Zd(n,e,t,i,s,r=12){let o=Kd(e,t,i,s,r);return n.add(o),o}function Rr(n,e,t=56){let i=n.map(([o,a])=>new he(Math.max(o,1e-4),a)),s=new Ps(i,t);return s.rotateZ(-Math.PI/2),Ke(s,e)}var Jd=7.6,jm=-4.35,Qd=2.78,Fo=2/3.2;function ef(n){let e=hn((Jd-n)/(Jd-jm)),t=e<.3?1-e/.3:(e-.3)/.7,i=e<.3?2.4:1.9,s=Math.pow(Math.max(0,1-Math.pow(t,i)),1/i);return{halfW:lt(1.25,2.12,s),depth:lt(.68,1.24,s),rise:lt(.42,1.02,s)}}function JM(n,e,t=1,i=0){let s=ef(n);return new R(n,Qd-Math.pow(Math.cos(e),Fo)*(s.depth+i),t*Math.pow(Math.sin(e),Fo)*(s.halfW+i))}function jM(n,{y:e,z:t}){let i=ef(n);return t!==void 0?Math.asin(Math.pow(hn(Math.abs(t)/i.halfW),1/Fo)):Math.acos(Math.pow(hn((Qd-e)/i.depth),1/Fo))}function QM(){let t=[],i=[];for(let r=0;r<=48;r++){let o=lt(Jd,jm,r/48),{halfW:a,depth:c,rise:l}=ef(o);for(let h=0;h<=48;h++){let u=h/48*Math.PI*2,d=Math.cos(u),f=Math.sin(u),p=Math.sign(d)*Math.pow(Math.abs(d),Fo)*a,_=f<0?-Math.pow(-f,Fo)*c:Math.pow(f,.9)*l;t.push(o,Qd+_,p)}}for(let r=0;r<48;r++)for(let o=0;o<48;o++){let a=r*49+o,c=a+48+1;i.push(a,a+1,c,c,a+1,c+1)}let s=new Je;return s.setAttribute("position",new Ie(t,3)),s.setIndex(i),s.computeVertexNormals(),s}function Wh(n=-19.14,e=19.45,t=64,i=0){let r=[],o=[],a=[];for(let l=0;l<=t;l++){let h=l/t,u=lt(n,e,.5-.5*Math.cos(Math.PI*h)),d=Pn(u);for(let f=0;f<=72;f++){let p=-Math.PI+2*Math.PI*f/72;r.push(u,d.cy+(d.ry-i)*Math.cos(p),(d.rz-i)*Math.sin(p)),o.push((u+19.45)/38.9,1-(p+Math.PI)/(2*Math.PI))}}for(let l=0;l<t;l++)for(let h=0;h<72;h++){let u=l*73+h,d=(l+1)*73+h,f=u+1,p=d+1;a.push(u,f,d,d,f,p)}let c=new Je;return c.setAttribute("position",new Ie(r,3)),c.setAttribute("uv",new Ie(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function pl(n,e){return 5*e*(.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n*n*n-.1036*n*n*n*n)}function tf(n,e,t=.4){return e===0?0:n<t?e/(t*t)*(2*t*n-n*n):e/((1-t)*(1-t))*(1-2*t+2*t*n-n*n)}var dl=13,Xh=(()=>{let n=[];for(let t=0;t<dl;t++)n.push((1-Math.cos(Math.PI*t/(dl-1)))/2);let e=[...n];for(let t=dl-2;t>=1;t--)e.push(n[t]);return e})();function eE({z0:n,z1:e,steps:t,evaluate:i,closeStart:s=!0,closeEnd:r=!0}){let o=Xh.length,a=[],c=[],l=[],h=[];for(let p=0;p<=t;p++){let _=p/t,g=lt(n,e,_),m=i(g,_);h.push(m);let y=Xh.length,x=m.z??g,v=m.cant||0,T=Math.cos(v),S=Math.sin(v);for(let C=0;C<y;C++){let D=C<dl?C:y-C,E=Xh[D],b=C>=dl,I=tf(E,m.camber,m.camberPos),O=pl(E,m.thickness),L=-(E-.25)*m.chord,H=(b?I-O:I+O)*m.chord,k=Wn.degToRad(m.twist),z=Math.cos(k),$=Math.sin(k),F=L*z-H*$,Z=L*$+H*z,re=m.le+(m.xShift||0)-.25*m.chord+F;a.push(re,m.y+Z*T,x-Z*S),c.push(E,_)}}let u=Xh.length;for(let p=0;p<t;p++)for(let _=0;_<u;_++){let g=(_+1)%u,m=p*o+_,y=p*o+g,x=(p+1)*o+_,v=(p+1)*o+g;l.push(m,y,x,x,y,v)}let d=(p,_)=>{let g=h[p],m=p*o,y=a.length/3;a.push(g.le-.5*g.chord+(g.xShift||0),g.y,g.z??lt(n,e,p/t)),c.push(.5,p===0?0:1);for(let x=0;x<o;x++){let v=m+x,T=m+(x+1)%o;_?l.push(y,T,v):l.push(y,v,T)}};s&&d(0,!0),r&&d(t,!1);let f=new Je;return f.setAttribute("position",new Ie(a,3)),f.setAttribute("uv",new Ie(c,2)),f.setIndex(l),f.computeVertexNormals(),{geometry:f,sections:h}}var nf=Math.atan(fl),Qm=$m-jd*ui,tE=Qm-Zm;function nE(n){if(n<=Ci)return Bm;let e=hn((n-Ci)/(ui-Ci));return lt(Bm,tE,e)}function Ys(n){let e=hn(n/ui),t=$m-jd*n,i=nE(n),s=n<=Ci?lt(.148,.118,n/Ci):lt(.118,.101,(n-Ci)/(ui-Ci));return{le:t,te:i,chord:t-i,y:$h+fl*n,xShift:0,cant:nf,thickness:s,camber:lt(.021,.014,e),camberPos:.62,twist:lt(3,-1.4,e)}}var eg=Wn.degToRad(55),iE=5.47,vs=(()=>{let n=nf,e=eg,t=VM-ui,i=iE-($h+fl*ui),s=Math.sin(e)-Math.sin(n),r=Math.cos(e),o=Math.cos(n)-Math.cos(e),a=Math.sin(e),c=s*a-r*o,l=(t*a-r*i)/c,h=(s*i-o*t)/c,u=l*(e-n);return{radius:l,sail:h,arc:u,length:u+h}})();function sE(n){let e=n*vs.length,t=nf,i=$h+fl*ui,s,r,o;if(e<=vs.arc)o=t+e/vs.radius,s=ui+vs.radius*(Math.sin(o)-Math.sin(t)),r=i+vs.radius*(Math.cos(t)-Math.cos(o));else{let h=e-vs.arc;o=eg,s=ui+vs.radius*(Math.sin(o)-Math.sin(t))+h*Math.cos(o),r=i+vs.radius*(Math.cos(t)-Math.cos(o))+h*Math.sin(o)}let a=e/vs.length,c=Qm-jd*e-.24*e*e,l=Zm-1.1*Math.pow(a,1.6);return{z:s,le:c,te:c-l,chord:l,y:r,xShift:0,cant:o,thickness:lt(.101,.082,a),camber:lt(.014,.004,a),camberPos:lt(.62,.5,a),twist:lt(-1.4,-2.6,a)}}function Hm(n,e,t=!0,i=.035){let s=Ys(n),r=tf(e,s.camber),o=pl(e,s.thickness),a=-(e-.25)*s.chord,c=(t?r+o:r-o)*s.chord,l=Wn.degToRad(s.twist),h=Math.cos(l),u=Math.sin(l),d=a*h-c*u,f=a*u+c*h;return new R(s.le+s.xShift-.25*s.chord+d,s.y+f+(t?i:-i),n)}function rE(n){let e=hn(n/Km),t=lt(-14.02,-17.08,e),i=lt(-17.78,-18.5,e);return{le:t,te:i,chord:t-i,y:5.05+.072*n,xShift:0,thickness:lt(.1,.085,e),camber:0,twist:0}}function tg(n){let e=lt(WM,XM,n),t=lt(-9.95,-14.15,n),i=lt(-16.55,-17.4,n);return{y:e,le:t,te:i,chord:t-i,thickness:lt(.108,.084,n)}}function ng(n,e,t,i=.025){let s=tg(n),r=pl(Math.abs(e),s.thickness);return new R(s.le-e*s.chord,s.y,t*(r*s.chord+i))}function zm(n,e=.052,t=.948,i=.035,s=.972){let r=[],o=[];for(let d=0;d<=26;d++)r.push(lt(i,s,d/26));for(let d=0;d<=18;d++)o.push(lt(e,t,d/18));let a=[],c=[],l=[];for(let d=0;d<r.length;d++)for(let f=0;f<o.length;f++){let p=ng(r[d],o[f],n,.03);a.push(p.x,p.y,p.z);let _=n>0?1-o[f]:o[f];c.push(_,r[d])}let h=o.length;for(let d=0;d<r.length-1;d++)for(let f=0;f<h-1;f++){let p=d*h+f,_=p+1,g=p+h,m=g+1;l.push(p,g,_,_,g,m)}let u=new Je;return u.setAttribute("position",new Ie(a,3)),u.setAttribute("uv",new Ie(c,2)),u.setIndex(l),u.computeVertexNormals(),u}function oE(n){let e={},t={};for(let a of Wi)e[a.id]=nm(a.id,n),t[a.id]=im(a.id,n);let i=sm(n),s=Uh(),r=Jm.comac,o={};return o.fuselageTextures=e,o.finDecalTextures=t,o.nacelleLabelTexture=i,o.glowTexture=s,o.body=new bn({map:e.comac,color:16777215,roughness:.27,metalness:.06,clearcoat:.82,clearcoatRoughness:.2,envMapIntensity:.95}),o.bodyNose=o.body.clone(),o.bodyTail=o.body.clone(),o.fairing=new bn({color:r.fairing,roughness:.32,metalness:.08,clearcoat:.8,clearcoatRoughness:.22,envMapIntensity:.9}),o.wing=new bn({color:12700883,roughness:.34,metalness:.55,clearcoat:.45,clearcoatRoughness:.25,envMapIntensity:1}),o.winglet=new bn({color:r.winglet,roughness:.3,metalness:.22,clearcoat:.82,clearcoatRoughness:.2,envMapIntensity:1,side:ct}),o.fin=new bn({color:r.fin,roughness:.31,metalness:.15,clearcoat:.86,clearcoatRoughness:.2,envMapIntensity:1,side:ct}),o.finDecal=new Ge({map:t.comac,transparent:!0,depthWrite:!1,roughness:.4,metalness:0,side:ct,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.5}),o.nacelle=new bn({color:15791092,roughness:.28,metalness:.1,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1,side:ct}),o.nacelleAccent=new bn({color:r.nacelleAccent,roughness:.3,metalness:.2,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1,side:ct}),o.nacelleLabel=new Ge({map:i,transparent:!0,depthWrite:!1,roughness:.42,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ct}),o.chrome=new Ge({color:14673384,roughness:.12,metalness:1,envMapIntensity:1.2}),o.spiral=new Ge({color:15053918,roughness:.26,metalness:.86,envMapIntensity:1}),o.metal=new Ge({color:9016991,roughness:.32,metalness:.85,envMapIntensity:.95}),o.strut=new Ge({color:6582651,roughness:.38,metalness:.78,envMapIntensity:.9}),o.dark=new Ge({color:725270,roughness:.62,metalness:.35,envMapIntensity:.6}),o.inlet=new Ge({color:659992,roughness:.48,metalness:.55,side:ct,envMapIntensity:.5}),o.fanBlade=new Ge({color:9147804,roughness:.24,metalness:.96,side:ct,envMapIntensity:1.1}),o.fanDark=new Ge({color:2435888,roughness:.55,metalness:.55}),o.heat=new Ge({color:7433061,roughness:.35,metalness:1,side:ct,envMapIntensity:1}),o.rubber=new Ge({color:592653,roughness:.9,metalness:0}),o.hub=new Ge({color:12042696,roughness:.26,metalness:.9,envMapIntensity:1}),o.antenna=new Ge({color:10069163,roughness:.4,metalness:.48}),o.line=new Mi({color:2964807,transparent:!0,opacity:.32,depthWrite:!1}),o.pod=new Ge({color:11056316,roughness:.4,metalness:.5}),o.wingRib=new Mi({color:7004119,transparent:!0,opacity:.36,blending:rn,depthWrite:!1}),o.xray=new Cn({uniforms:{uColor:{value:new qe(5627346)},uOpacity:{value:1}},vertexShader:["varying vec3 vN;","varying vec3 vV;","void main() {","  vec4 mv = modelViewMatrix * vec4(position, 1.0);","  vN = normalize(normalMatrix * normal);","  vV = normalize(-mv.xyz);","  gl_Position = projectionMatrix * mv;","}"].join(`
`),fragmentShader:["uniform vec3 uColor;","uniform float uOpacity;","varying vec3 vN;","varying vec3 vV;","void main() {","  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.15);","  float a = (0.035 + f * 0.42) * uOpacity;","  vec3 col = uColor * (0.38 + f * 1.25);","  gl_FragColor = vec4(col, a);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`),transparent:!0,depthWrite:!1,side:ct,blending:rn}),o}function aE(n){let e=new Ve;e.name="cabin-and-structure";let t={frame:new Mi({color:6742487,transparent:!0,opacity:.4,blending:rn,depthWrite:!1,toneMapped:!1}),stringer:new Mi({color:4765891,transparent:!0,opacity:.24,blending:rn,depthWrite:!1,toneMapped:!1}),floor:new Ge({color:2373184,roughness:.82,metalness:.12}),aisle:new Ge({color:3690844,roughness:.75,metalness:.08}),seat:new Ge({color:1921130,roughness:.68,metalness:.02,emissive:732478,emissiveIntensity:.5}),head:new Ge({color:15190938,roughness:.62,metalness:.02,emissive:3943704,emissiveIntensity:.35}),trim:new Ge({color:3097163,roughness:.55,metalness:.28}),bin:new Ge({color:13950168,roughness:.56,metalness:.08,emissive:1911083,emissiveIntensity:.28}),light:new Rt({color:16768422,toneMapped:!1}),screen:new Rt({color:7794918,toneMapped:!1}),screenWarm:new Rt({color:16762743,toneMapped:!1}),dark:new Ge({color:1186851,roughness:.52,metalness:.32}),metal:new Ge({color:9675433,roughness:.38,metalness:.82}),cargo:new Ge({color:11972253,roughness:.68,metalness:.18}),cargoTrim:new Ge({color:7306368,roughness:.5,metalness:.45})};e.userData.materials=t;let i=[];for(let d=-12.8;d<=12.9;d+=1.6)i.push(d);for(let d of i){let f=Pn(d),p=[];for(let m=0;m<56;m++){let y=m/56*Math.PI*2;p.push(d,f.cy+f.ry*.975*Math.cos(y),f.rz*.975*Math.sin(y))}let _=new Je;_.setAttribute("position",new Ie(p,3));let g=new _a(_,t.frame);g.renderOrder=4,g.userData.structure=!0,e.add(g)}for(let d=0;d<12;d++){let f=d/12*Math.PI*2+.26,p=[];for(let m=0;m<=28;m++){let y=lt(-13.2,13.2,m/28),x=Pn(y);p.push(y,x.cy+x.ry*.972*Math.cos(f),x.rz*.972*Math.sin(f))}let _=new Je;_.setAttribute("position",new Ie(p,3));let g=new ar(_,t.stringer);g.renderOrder=3,g.userData.structure=!0,e.add(g)}let s=Ka;for(let d=-12.6;d<=14.2;d+=1.6){let f=Ti(d,s-.1)-.06,p=Ke(new _t(.075,.12,f*2),t.trim,{cast:!1,receive:!1});p.position.set(d,s-.08,0),e.add(p)}let r=cm();Object.assign(t,{cabin:r});let o=new Ve;o.name="cabin-slot",e.add(o);let a=Sm();e.add(a);let c=Xd(r.partition,wr-.03,Ti,0,0,0,{floor:s,top:5.72,door:{w:.78,h:1.98}});c.name="flight-deck-bulkhead",e.add(c);let l=Xd(r.partition,Lo-.04,Ti,0,0,0,{floor:s,top:5.62});l.name="aft-pressure-bulkhead",e.add(l),e.userData.cabinSlot=o,e.userData.deck=a;for(let d of[-1,1]){for(let p=0;p<6;p++){let _=Ke(new _t(3.16,.3,.5),t.bin,{cast:!1,receive:!1});_.position.set(-9.8+p*3.3,5.2,d*1.24),_.userData.ceiling=!0,e.add(_)}let f=Ke(new _t(18.6,.022,.07),t.light,{cast:!1,receive:!1});f.position.set(-1.6,5.045,d*1.24),f.userData.ceiling=!0,e.add(f)}for(let d=0;d<8;d++){let f=Ke(new _t(1.25,.025,.16),t.light,{cast:!1,receive:!1});f.position.set(8.2-d*2.65,5.56,0),f.userData.ceiling=!0,e.add(f)}let h=Ke(new _t(21.5,.05,.34),t.trim,{cast:!1,receive:!1});h.position.set(-.6,5.6,0),h.userData.ceiling=!0,e.add(h);let u=[11.55,9.9,8.25,-2.7,-4.35,-6,-7.65];for(let d of u){let f=Ke(new _t(1.42,1.04,1.08),t.cargo,{cast:!1,receive:!1});f.position.set(d,2.62,0),e.add(f);let p=Ke(new _t(.025,.52,.72),t.cargoTrim,{cast:!1,receive:!1});p.position.set(d+.725,2.62,0),e.add(p)}for(let d of[9.9,-5.2]){let f=Ke(new _t(5.8,.06,1.35),t.trim,{cast:!1,receive:!1});f.position.set(d,2.06,0),e.add(f)}return e.traverse(d=>{(d.isMesh||d.isInstancedMesh)&&(d.castShadow=!1,d.receiveShadow=!1,d.userData.noOcclude=!0)}),e}function sf(n,e,t,i=0){let s=tf(e,n.camber||0,n.camberPos),r=pl(e,n.thickness),o=-(e-.25)*n.chord,a=(t?s+r:s-r)*n.chord,c=Wn.degToRad(n.twist||0),l=Math.cos(c),h=Math.sin(c),u=o*l-a*h,d=o*h+a*l,f=n.cant||0;return new R(n.le+(n.xShift||0)-.25*n.chord+u,n.y+d*Math.cos(f),(n.z??i)-d*Math.sin(f))}var Tn=(n,e,t)=>sf(Ys(n),e,t,n),al=(n,e,t)=>sf(rE(n),e,t,n),ll=(n,e,t)=>{let i=tg(n),s=pl(e,i.thickness);return new R(i.le-e*i.chord,i.y,(t?1:-1)*s*i.chord)},Xs=(n,e,t)=>n(e,t,!0).add(n(e,t,!1)).multiplyScalar(.5),cl={z0:2.3,z1:6.3},Oo={z0:6.4,z1:12.4},Zi={z0:12.75,z1:15.9,cut:.74},Ri={z0:.95,z1:6,cut:.68},Ki={t0:.07,t1:1,cut:.68},Gm=.9,lE=[[2.65,5.25],[6.95,9.2],[9.26,11.55],[11.61,13.9],[13.96,16.15]],cE=[{z0:3.3,z1:5.2,ground:!0},{z0:6.6,z1:8},{z0:8.05,z1:9.45},{z0:9.5,z1:10.9},{z0:10.95,z1:12.3}],hE=[4.35,7.6,9.75,11.85],Ji=[{label:"0",flap:0,slat:0},{label:"1",flap:10,slat:18},{label:"2",flap:15,slat:22},{label:"3",flap:25,slat:22},{label:"FULL",flap:38,slat:27}],Vm=Ji[Ji.length-1].flap,uE=Ji[Ji.length-1].slat;function xs(n){let e=1-Gm/Ys(Ci).chord;return n<=Ci?1-Gm/Ys(n).chord:lt(e,.72,hn((n-Ci)/(Oo.z1-Ci)))}function Cr(n,e,t=.42){return Math.max(1,Math.ceil(Math.abs(e-n)/t))}function ul(n,e){let t=new hs(Am(e),n.line);return t.userData.noOcclude=!0,t.renderOrder=2,t}function dE(n){let e=new Ve;e.name="wing-cluster";let t=[[.55,cl.z0,null],[cl.z0,cl.z1,xs],[cl.z1,Oo.z0,null],[Oo.z0,Oo.z1,xs],[Oo.z1,Zi.z0,null],[Zi.z0,Zi.z1,()=>Zi.cut],[Zi.z1,ui,null]],i=kh(t.map(([a,c,l],h)=>Ai({s0:a,s1:c,steps:Cr(a,c),point:Tn,upper:l?u=>[0,l(u)]:[0,1],n:12,capEnd:h<t.length-1}))),s=eE({z0:0,z1:1,steps:22,closeStart:!1,evaluate:a=>sE(a)}).geometry,r={},o=[];for(let a of[1,-1]){let c=new Ve;c.scale.z=a,c.add(Ke(i,n.wing)),c.add(Ke(s,n.winglet));let l={side:a,flaps:[],slats:[],spoilers:[],aileron:null};for(let f of[cl,Oo]){let p=f.z0+.015,_=f.z1-.015,g=T=>[xs(T),1],y=[Ke(Ai({s0:p,s1:_,steps:Cr(p,_,.6),point:Tn,upper:g,n:7,nose:.85}),n.wing),ul(n,{s0:p,s1:_,steps:Cr(p,_,.6),point:Tn,range:g})];for(let T of hE){if(T<p||T>_)continue;let S=Tn(T,xs(T),!1),C=Ke(new Jt(1,18,10),n.pod);C.scale.set(.52,.11,.14),C.position.set(S.x-.06,S.y-.1,T),y.push(C);let D=Ke(new Jt(1,18,10),n.pod);D.scale.set(1.25,.14,.16),D.position.set(S.x+.62,S.y-.06,T),c.add(D)}let x=qi(y,Xs(Tn,p,xs(p)),Xs(Tn,_,xs(_)));x.name="flap",c.add(x);let v=(p+_)/2;l.flaps.push({pivot:x,chord:(1-xs(v))*Ys(v).chord})}{let f=Zi.z0+.012,p=Zi.z1-.012,_=[Zi.cut,1],g=Ke(Ai({s0:f,s1:p,steps:Cr(f,p,.6),point:Tn,upper:_,n:6,nose:.9}),n.wing),m=qi([g,ul(n,{s0:f,s1:p,steps:6,point:Tn,range:_})],Xs(Tn,f,Zi.cut),Xs(Tn,p,Zi.cut));m.name="aileron",c.add(m),l.aileron=m}for(let f of cE){let p=y=>[xs(y)-.165,xs(y)-.004],_=(y,x,v)=>{let T=Tn(y,x,!0);return T.y+=v?.013:-.02,T},g=Ke(Ai({s0:f.z0,s1:f.z1,steps:4,point:_,upper:p,n:3}),n.wing),m=qi([g,ul(n,{s0:f.z0,s1:f.z1,steps:4,point:_,range:p})],Tn(f.z0,p(f.z0)[0],!0),Tn(f.z1,p(f.z1)[0],!0));m.name="spoiler",c.add(m),l.spoilers.push({pivot:m,ground:!!f.ground})}for(let[f,p]of lE){let _=(y,x,v)=>{let T=Ys(y);return sf({...T,le:T.le+.016,chord:T.chord+.016,thickness:T.thickness*1.1},x,v,y)},g=Ke(Ai({s0:f,s1:p,steps:Cr(f,p,.6),point:_,upper:[0,.15],lower:[0,.065],n:8}),n.wing),m=qi([g,ul(n,{s0:f,s1:p,steps:5,point:_,range:[.02,.15]})],Tn(f,.11,!1),Tn(p,.11,!1));m.name="slat",c.add(m),l.slats.push({pivot:m,chord:Ys((f+p)/2).chord})}let h=[];for(let f of[.2,.34,.58,.68]){let p=null;for(let _=0;_<=32;_++){let g=lt(1.2,15.1,_/32),m=Hm(g,f,!0,-.045);p&&h.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}for(let f=3.1;f<=14.4;f+=1.55){let p=null;for(let _=0;_<=9;_++){let g=lt(.17,.7,_/9),m=Hm(f,g,!0,-.045);p&&h.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}let u=new Je;u.setAttribute("position",new Ie(h,3));let d=new hs(u,n.wingRib);d.userData.noOcclude=!0,d.renderOrder=3,c.add(d),e.add(c),r[a>0?"starboard":"port"]=c,o.push(l)}return{group:e,port:r.port,starboard:r.starboard,controls:o}}function fE(n){let e=new Ve;e.name="empennage";let t=kh([Ai({s0:0,s1:Ki.t0,steps:2,point:ll,n:12,capStart:!1,capEnd:!0}),Ai({s0:Ki.t0,s1:1,steps:24,point:ll,upper:[0,Ki.cut],n:12,capStart:!1})]),i=Ke(t,n.fin);i.userData.noOcclude=!1,e.add(i);let s=Ki.t0+.006,r=[Ke(Ai({s0:s,s1:1,steps:22,point:ll,upper:[Ki.cut,1],n:6,nose:.9}),n.fin)];for(let p of[1,-1]){let _=Ke(zm(p,.052,Ki.cut-.004,.035,.972),n.finDecal,{cast:!1,receive:!1,noOcclude:!0});_.renderOrder=3,e.add(_);let g=Ke(zm(p,Ki.cut+.012,.948,s+.006,.972),n.finDecal,{cast:!1,receive:!1,noOcclude:!0});g.renderOrder=3,r.push(g);let m=[],y=null;for(let T=0;T<=12;T++){let S=ng(lt(s,.995,T/12),Ki.cut,p,.034);y&&m.push(y.x,y.y,y.z,S.x,S.y,S.z),y=S}let x=new Je;x.setAttribute("position",new Ie(m,3));let v=new hs(x,n.line);v.userData.noOcclude=!0,v.renderOrder=4,e.add(v)}let o=qi(r,Xs(ll,s,Ki.cut),Xs(ll,1,Ki.cut));o.name="rudder",e.add(o);let a=Ke(new Jt(1,24,12),n.fin);a.scale.set(1.75,.36,.13),a.position.set(-10.55,6.13,0),a.rotation.z=-.09,e.add(a);let c=[[.35,Ri.z0,null],[Ri.z0,Ri.z1,Ri.cut],[Ri.z1,Km,null]],l=kh(c.map(([p,_,g])=>Ai({s0:p,s1:_,steps:Cr(p,_),point:al,upper:g?[0,g]:[0,1],n:12}))),h=Ri.z0+.012,u=Ri.z1-.012,d=Ai({s0:h,s1:u,steps:Cr(h,u,.6),point:al,upper:[Ri.cut,1],n:6,nose:.9}),f=[];for(let p of[1,-1]){let _=new Ve;_.scale.z=p,_.add(Ke(l,n.wing));let g=qi([Ke(d.clone(),n.wing),ul(n,{s0:h,s1:u,steps:8,point:al,range:[Ri.cut,1]})],Xs(al,h,Ri.cut),Xs(al,u,Ri.cut));g.name="elevator",_.add(g),f.push(g),e.add(_)}return e.userData.controls={rudder:o,elevators:f},e}function Wm(n,e,t,i=!0){let s=new ri;s.moveTo(-.22,0),s.lineTo(.2,0),s.lineTo(.11,.25),s.lineTo(-.05,.25),s.closePath();let r=new Gn(s,{depth:.035,bevelEnabled:!1,steps:1});r.translate(0,0,-.0175);let o=Ke(r,e.antenna),a=i?Wa(t)-.015:Fd(t)+.015;o.position.set(t,a,0),i||(o.scale.y=-1),n.add(o)}function pE(n,e){for(let i of[10.15,1.55,-7.7])Wm(n,e,i,!0);for(let i of[6.95,-2.55])Wm(n,e,i,!1);let t=new Ve;t.name="nose-probes";for(let i of[1,-1]){let s=new R(17.27,3.56,i*(Ti(17.27,3.56)-.015)),r=new R(17.53,3.56,i*(Ti(17.53,3.56)-.015));t.add(Kd(s,r,.018,e.chrome,8));let o=new R(16.55,4,i*(Ti(16.55,4)-.012)),a=new R(16.38,4.02,i*(Ti(16.38,4.02)-.012));t.add(Kd(a,o,.028,e.antenna,6))}return t}var ig=7.37,sg=[[7.37,1.13],[7.29,1.19],[7.12,1.228],[6.75,1.247],[6.2,1.25],[5.5,1.238],[4.95,1.2],[4.55,1.15]],rg=[[4.55,1.15],[4.2,1.095],[3.85,1.03],[3.52,.965]],Xm=3.52,mE=ig-5.2;function og(n){let e=[...sg,...rg.slice(1)];if(n>=e[0][0])return e[0][1];for(let t=0;t<e.length-1;t++){let i=e[t],s=e[t+1];if(n<=i[0]&&n>=s[0]){let r=(i[0]-n)/(i[0]-s[0]);return lt(i[1],s[1],r)}}return e[e.length-1][1]}function gE(n){let e=new Ve,t=(()=>{let l=[],h=[];for(let f=0;f<=5;f++){let p=f/5,_=lt(.235,.94,p),g=lt(.14,.25,p),m=.33*p*p,y=.78-.42*p;for(let x=0;x<=5;x++){let T=(x/5-.5)*g,S=.055*Math.sin(Math.PI*(x/5))*Math.sin(Math.PI*p*.9+.35),C=m+T*Math.sin(y)+S,D=T*Math.cos(y);l.push(C,_,D)}}let u=6;for(let f=0;f<5;f++)for(let p=0;p<5;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new Je;return d.setAttribute("position",new Ie(l,3)),d.setIndex(h),d.computeVertexNormals(),d})(),i=18;for(let a=0;a<i;a++){let c=Ke(t,n.fanBlade,{receive:!1});c.rotation.x=a/i*Math.PI*2,e.add(c)}let s=new hr(.235,.62,36,1,!1);s.rotateZ(-Math.PI/2);let r=Ke(s,n.chrome);r.position.x=.26,e.add(r);let o=Ke(new Ct(.238,.238,.06,32),n.metal);o.rotation.z=-Math.PI/2,o.position.x=-.02,e.add(o);for(let[a,c]of[[.05,0],[.17,1.15],[.29,2.3],[.41,3.45]]){let l=Math.max(.028,.235*((.57-a)/.62)),h=Ke(new yt(l,.013,6,22,1.28),n.spiral,{receive:!1});h.rotation.y=Math.PI/2,h.position.x=a;let u=new Ve;u.rotation.x=c,u.add(h),e.add(u)}return e}function _E(n,e){let s=e*.86,r=.175,o=12,a=3,c=[],l=[],h=[];for(let p=0;p<=o;p++){let _=p/o,g=lt(4.98,6.76,_),m=og(g)+.012;for(let y=0;y<=a;y++){let x=y/a,v=s+lt(-r,r,x);c.push(g,Math.cos(v)*m,Math.sin(v)*m),l.push(e>0?_:1-_,1-x)}}let u=a+1;for(let p=0;p<o;p++)for(let _=0;_<a;_++){let g=p*u+_,m=g+1,y=g+u,x=y+1;h.push(g,y,m,m,y,x)}let d=new Je;d.setAttribute("position",new Ie(c,3)),d.setAttribute("uv",new Ie(l,2)),d.setIndex(h),d.computeVertexNormals();let f=Ke(d,n.nacelleLabel,{cast:!1,receive:!1,noOcclude:!0});return f.renderOrder=3,f}function yE({rIn:n,rOut:e,chordRoot:t,chordTip:i,twistRoot:s=.7,twistTip:r=.34,sweep:o=.12}){let l=[],h=[];for(let f=0;f<=3;f++){let p=f/3,_=lt(n,e,p),g=lt(t,i,p),m=lt(s,r,p);for(let y=0;y<=3;y++){let v=(y/3-.5)*g,T=o*p*p+v*Math.sin(m),S=v*Math.cos(m);l.push(T,_,S)}}let u=4;for(let f=0;f<3;f++)for(let p=0;p<3;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new Je;return d.setAttribute("position",new Ie(l,3)),d.setIndex(h),d.computeVertexNormals(),d}function Ar({material:n,x:e,rIn:t,rOut:i,count:s,chordRoot:r,chordTip:o,twistRoot:a,twistTip:c,sweep:l=.1,spin:h=0}){let u=yE({rIn:t,rOut:i,chordRoot:r,chordTip:o,twistRoot:a,twistTip:c,sweep:l}),d=new Hn(u,n,s),f=new xt;for(let p=0;p<s;p++)f.position.set(e,0,0),f.rotation.set(p/s*Math.PI*2,0,0),f.updateMatrix(),d.setMatrixAt(p,f.matrix);return d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.castShadow=!1,d.receiveShadow=!1,d.userData.noOcclude=!0,h&&(d.userData.spin=h),d}function vE(n){let e=new Ve;e.name="engine-core";let t=[],i=new Ge({color:10701859,emissive:16741923,emissiveIntensity:2.3,roughness:.45,metalness:.25}),s=new Rt({color:16757855,toneMapped:!1}),r=Rr([[.23,6.28],[.27,6.08],[.3,5.86],[.31,5.64],[.32,5.42],[.34,5.24]],n.metal,36);e.add(r);let o=[[6.12,.24,.6,18,.1,.17,.72],[5.94,.25,.57,20,.09,.15,.7],[5.76,.26,.54,22,.085,.14,.68],[5.58,.27,.51,24,.075,.125,.66],[5.4,.28,.48,26,.07,.115,.64],[5.22,.29,.45,28,.062,.105,.62]];o.forEach(([h,u,d,f,p,_,g],m)=>{let y=Ar({material:n.fanBlade,x:h,rIn:u,rOut:d,count:f,chordRoot:p,chordTip:_,twistRoot:g,twistTip:g*.55,sweep:.12,spin:.72});if(e.add(y),t.push(y),m<o.length-1){let x=Ar({material:n.fanDark,x:h-.09,rIn:u+.015,rOut:d-.035,count:f+4,chordRoot:p*.9,chordTip:_*.9,twistRoot:-g*.55,twistTip:-g*.3,sweep:-.06});e.add(x)}}),e.add(Ar({material:n.fanDark,x:5.11,rIn:.31,rOut:.47,count:32,chordRoot:.06,chordTip:.1,twistRoot:-.36,twistTip:-.2,sweep:-.04}));let a=Ke(new yt(.41,.105,16,48),i,{cast:!1,receive:!1,noOcclude:!0});a.rotation.y=Math.PI/2,a.position.x=5.01,e.add(a);let c=Ke(new yt(.305,.045,12,40),s,{cast:!1,receive:!1,noOcclude:!0});c.rotation.y=Math.PI/2,c.position.x=5.01,e.add(c);for(let h of[5.11,4.91]){let u=Ke(new yt(.515,.03,8,48),n.metal,{cast:!1,receive:!1,noOcclude:!0});u.rotation.y=Math.PI/2,u.position.x=h,e.add(u)}for(let h=0;h<12;h++){let u=h/12*Math.PI*2,d=Ke(new Jt(.055,10,8),n.metal,{cast:!1,receive:!1,noOcclude:!0});d.position.set(5.135,Math.cos(u)*.48,Math.sin(u)*.48),e.add(d)}for(let[h,u,d]of[[4.82,.48,26],[4.65,.51,28]]){let f=Ar({material:n.heat,x:h,rIn:.29,rOut:u,count:d,chordRoot:.085,chordTip:.115,twistRoot:.62,twistTip:.3,sweep:-.1,spin:.9});e.add(f),t.push(f)}for(let[h,u,d,f]of[[4.735,.31,.48,30],[4.565,.32,.52,32]])e.add(Ar({material:n.fanDark,x:h,rIn:u,rOut:d,count:f,chordRoot:.06,chordTip:.09,twistRoot:-.55,twistTip:-.25,sweep:.05}));let l=[[4.41,.5,30,.56],[4.22,.54,32,.56],[4.03,.58,34,.55],[3.84,.62,36,.55]];for(let[h,u,d,f]of l){let p=Ar({material:n.heat,x:h,rIn:.34,rOut:u,count:d,chordRoot:.09,chordTip:.13,twistRoot:.64,twistTip:.28,sweep:-.12,spin:f});e.add(p),t.push(p),e.add(Ar({material:n.fanDark,x:h-.09,rIn:.35,rOut:u-.015,count:d+4,chordRoot:.055,chordTip:.085,twistRoot:-.52,twistTip:-.22,sweep:.045}))}return Zd(e,new R(3.72,0,0),new R(6.39,0,0),.05,n.chrome,12),Zd(e,new R(4.47,0,0),new R(5.3,0,0),.093,n.metal,14),Zd(e,new R(5.3,0,0),new R(5.84,0,0),.17,n.fanDark,16),{group:e,rotors:t}}function Ym(n,e){let t=new Ve;t.name=`engine-${e>0?"starboard":"port"}`,t.position.set(0,Yh,e*qh);let i=y=>y.map(([x,v])=>[v,x]);t.add(Rr(i(sg),n.nacelle,64)),t.add(Rr(i(rg),n.nacelleAccent,64));let s=[[1.1,7.36],[1.045,7.12],[1.012,6.8],[1,6.36]];t.add(Rr(s,n.inlet,56));let r=Ke(new yt(1.118,.052,14,72),n.chrome);r.rotation.y=Math.PI/2,r.position.x=ig+.012,t.add(r);for(let y of[5.93,4.55]){let x=Ke(new yt(og(y)+.006,.011,8,64),n.chrome,{cast:!1});x.rotation.y=Math.PI/2,x.position.x=y,t.add(x)}let o=Ke(new xn(1,48),n.inlet);o.rotation.y=Math.PI/2,o.position.x=6.35,t.add(o);let a=vE(n);t.add(a.group);let c=gE(n);c.position.x=qM,c.scale.set(1,1.05,1.05),t.add(c);let l=Ke(new mo(.63,.955,56),n.inlet);l.rotation.y=Math.PI/2,l.position.x=Xm-.005,t.add(l);let h=[[.66,4.9],[.655,4],[.63,Xm],[.585,3.15],[.52,2.78]];t.add(Rr(h,n.heat,56));let u=[[.4,2.86],[.36,2.62],[.24,2.4],[.03,mE]];t.add(Rr(u,n.heat,48));let d=Ke(new mo(.4,.52,48),n.inlet);d.rotation.y=Math.PI/2,d.position.x=2.782,t.add(d);let f=Ke(new Ct(.66,.66,.05,40),n.fanDark);f.rotation.z=Math.PI/2,f.position.x=4.88,t.add(f),t.add(_E(n,e));let p=$h+fl*qh-3.765,_=new ri;_.moveTo(6.55,3.22+p),_.lineTo(3.45,3.22+p),_.quadraticCurveTo(2.85,3.34+p,2.18,3.95+p),_.lineTo(3.35,3.99+p),_.lineTo(6.05,4.03+p),_.quadraticCurveTo(6.62,3.78+p,6.94,3.42+p),_.closePath();let g=new Gn(_,{depth:.44,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055,bevelSegments:3,curveSegments:10,steps:1});g.translate(0,0,-.22);let m=Ke(g,n.wing);return m.position.set(0,-Yh,0),t.add(m),{group:t,rotor:c,coreRotors:a.rotors}}function xE(n){let e=new Ve;e.name="propulsion";let t=Ym(n,1),i=Ym(n,-1);return e.add(t.group,i.group),{group:e,rotors:[t.rotor,i.rotor],coreRotors:[...t.coreRotors,...i.coreRotors],parts:[t.group,i.group]}}function hl(n,e,t,i,s="nav",r=.65){let o=new Ge({color:1118481,emissive:new qe(i),emissiveIntensity:.2,roughness:.25,metalness:.1}),a=Ke(new Jt(.065,16,12),o,{cast:!1,receive:!1,noOcclude:!0});a.position.copy(t),a.renderOrder=4,e.add(a);let c=new bi({map:n.glowTexture,color:i,transparent:!0,opacity:0,blending:rn,depthWrite:!1,toneMapped:!1}),l=new Bi(c);return l.position.copy(t),l.scale.setScalar(r),l.userData.noOcclude=!0,e.add(l),{mat:o,spriteMat:c,sprite:l,bulb:a,kind:s,baseScale:r}}function bE(n,e){let t=[];t.push(hl(n,e,new R(2.55,Wa(2.55)+.06,0),16731198,"beacon",.55)),t.push(hl(n,e,new R(7.7,Fd(7.7)-.04,0),16731198,"beacon",.45));let i=Ys(ui-.12),s=r=>new R(i.le-.05,i.y+.02,r*(ui-.12));return t.push(hl(n,e,s(1),4841611,"nav",.62)),t.push(hl(n,e,s(-1),16729664,"nav",.62)),t.push(hl(n,e,new R(-19.1,5.55,0),16777215,"strobe",.6)),t}function ME(n){let e=new Ve;e.name="jet-exhaust-trails",e.visible=!1;let t={uTime:{value:0},uStrength:{value:0}},i=new Cn({uniforms:t,vertexShader:["varying vec3 vN;","varying vec3 vV;","varying vec2 vUv;","void main() {","  vec4 mv = modelViewMatrix * vec4(position, 1.0);","  vN = normalize(normalMatrix * normal);","  vV = normalize(-mv.xyz);","  vUv = uv;","  gl_Position = projectionMatrix * mv;","}"].join(`
`),fragmentShader:["uniform float uTime;","uniform float uStrength;","varying vec3 vN;","varying vec3 vV;","varying vec2 vUv;","void main() {","  float along = clamp(vUv.y, 0.0, 1.0);","  float start = smoothstep(0.0, 0.055, along);","  float fade = pow(1.0 - along, 1.7);","  float facing = smoothstep(0.0, 0.62, abs(dot(normalize(vN), normalize(vV))));","  float waves = 0.55 + 0.45 * sin(vUv.x * 52.0 + along * 21.0 - uTime * 5.5 + sin(along * 10.0 + uTime) * 1.2);","  float alpha = start * fade * facing * (0.3 + 0.16 * waves) * uStrength;","  vec3 col = mix(vec3(0.88, 0.95, 1.0), vec3(0.99, 1.0, 1.0), waves);","  gl_FragColor = vec4(col, alpha);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`),transparent:!0,depthWrite:!1,side:ct,blending:ls}),s=[[.64,3.25],[.8,2],[.92,.4],[1.04,-1.4],[1.24,-3.9],[1.58,-7.2],[2.15,-11.5]];for(let y of[1,-1]){let x=Rr(s,i,44);x.position.set(0,Yh,y*qh+0),x.frustumCulled=!1,e.add(x)}let r=300,o=3.22,a=13,c=new Float32Array(r*3),l=new Float32Array(r*3),h=[],u=37276,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296);for(let y=0;y<r;y++)h.push({side:y%2===0?1:-1,t:d(),speed:lt(.26,.48,d()),angle:d()*Math.PI*2,radius:.16+Math.pow(d(),.72)*.7,wobble:d()*Math.PI*2,drift:(d()-.5)*.5});let f=new Je;f.setAttribute("position",new Gt(c,3)),f.setAttribute("color",new Gt(l,3));let p=new Is({map:n.glowTexture,size:.85,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:rn,toneMapped:!1,alphaTest:.001}),_=new lr(f,p);_.name="jet-vapor-particles",_.frustumCulled=!1,e.add(_);let g=[.82,.93,1];function m(y,x,v=0){let T=hn(v);if(e.visible=T>.012,t.uTime.value=x,t.uStrength.value=T,!!e.visible){for(let S=0;S<r;S++){let C=h[S];C.t=(C.t+y*C.speed*(.66+.55*T))%1;let D=C.t,E=o-D*a,b=C.radius*(1+D*(.32+.42*C.radius))+Math.sin(D*15+C.wobble)*.06*D,I=C.angle+D*.55+Math.sin(D*8+C.wobble)*.15,O=S*3;c[O]=E,c[O+1]=Yh+Math.sin(I)*b+D*.22,c[O+2]=C.side*qh+Math.cos(I)*b+Math.sin(D*6+C.wobble)*.16*D*C.drift;let L=Math.min(1,D/.055)*Math.pow(1-D,1.25)*T,H=.86+.14*Math.sin(x*6.5+C.wobble),k=L*H;l[O]=g[0]*k,l[O+1]=g[1]*k,l[O+2]=g[2]*k}f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0}}return{group:e,update:m,particles:_,plumeMat:i,uniforms:t}}function ag({anisotropy:n=8}={}){let e=oE(n);e.taxiLight=new Ge({color:16773842,emissive:16769954,emissiveIntensity:1.2,roughness:.2});let t=new Ve;t.name="COMAC C919 · procedural model";let i=new Ve;i.name="radome-section";let s=Ke(Wh(14.25,19.45,32),e.bodyNose);s.name="nose-shell",i.add(s),t.add(i);let r=Ke(Wh(-9.7,14.25,72),e.body);r.name="fuselage-centre-shell",t.add(r);let o=new Ve;o.name="tail-section";let a=Ke(Wh(-19.14,-9.7,46),e.bodyTail);a.name="tail-cone-shell",o.add(a),t.add(o);let c=Ke(QM(),e.fairing);c.name="wing-body-fairing",t.add(c);let l=new Ct(.39,.125,.56,36,1,!0);l.rotateZ(-Math.PI/2);let h=Ke(l,e.heat);h.position.set(-19.11,5.16,0),h.name="apu-nozzle",o.add(h);let u=Ke(new xn(.12,28),e.inlet,{cast:!1});u.rotation.y=-Math.PI/2,u.position.set(-19.4,5.16,0),o.add(u);let d=dE(e);t.add(d.group);let f=fE(e);t.add(f);let p=pE(t,e);i.add(p);let _=aE(e);_.visible=!1,t.add(_);let g=_.userData.cabinSlot,m=_.userData.materials.cabin,y={id:null,seatCount:0,rows:[]};function x(U){let G=Va.find(te=>te.id===U);if(!G)return y;for(let te of[...g.children])g.remove(te),te.traverse(Re=>{Re.geometry&&Re.geometry.dispose()});let Me=hm(m,G,Ti);return g.add(Me),y={id:G.id,seatCount:Me.userData.seatCount,rows:Me.userData.rows},y}x(Bs);let v=new Ge({map:tm(n,wr),alphaTest:.5,side:jt,roughness:.86,metalness:.02}),T=18.95,S=Ke(Wh(Lo-.05,T,140,.075),v,{cast:!1,receive:!1});S.name="interior-liner";{let U=Pn(T),G=Ke(new xn(1,40),v,{cast:!1,receive:!1});G.scale.set(U.rz-.075,U.ry-.075,1),G.rotation.y=Math.PI/2,G.position.set(T,U.cy,0),S.add(G)}S.visible=!1,t.add(S);let C=xE(e);t.add(C.group),e.gearDoor=e.fairing.clone(),e.gearDoor.side=ct,e.gearDoorSkin=e.body.clone(),e.gearDoorSkin.side=ct,e.gearWell=new Rt({color:329996});let D=Um(e,{fairingPoint:JM,fairingAngleAt:jM});for(let U of D.legs)t.add(U.root);i.add(D.noseBay.group);for(let U of D.mainBays)c.add(U.group);let E=bE(e,t),b=ME(e);t.add(b.group);let I=new Kt(new R(0,0,-1),.9),O=5.12,L=new Kt(new R(0,-1,0),O),H=new Kt(new R(1,0,0),-(wr-.06)),k=[e.body,e.bodyNose,e.bodyTail,v,m.partition],z=[new Kt(new R(0,-1,0),Ka-.03),new Kt(new R(0,0,1),-2.05),new Kt(new R(0,0,-1),-2.05)],$=[e.wing,e.fairing],F=!1,Z=_.userData.deck.userData.roof,re=_.userData.deck.userData.lights;function de(U){F=!!U,Z.visible=!F,H.constant=F?-40:-(wr-.06)}let Pe=[e.body,e.bodyNose,e.bodyTail,e.gearDoorSkin],Y=[...Pe,e.fairing],be=new Map(Y.map(U=>[U,U.side])),ge=new Set([e.body,e.bodyNose,e.bodyTail,e.fairing,e.gearDoor,e.gearDoorSkin,e.wing,e.winglet,e.fin,e.nacelle,e.nacelleAccent,e.pod,e.heat,e.inlet,e.antenna]),q=new Set([e.finDecal,e.nacelleLabel,e.line]),J=[],ae=[],Ee=[{object:i,base:i.position.clone(),offset:new R(4.5,.15,0)},{object:o,base:o.position.clone(),offset:new R(-4.2,0,0)},{object:f,base:f.position.clone(),offset:new R(-4.2,1.05,0)},{object:d.starboard,base:d.starboard.position.clone(),offset:new R(.45,-.2,4.9)},{object:d.port,base:d.port.position.clone(),offset:new R(.45,-.2,-4.9)},{object:c,base:c.position.clone(),offset:new R(0,-2.35,0)},{object:C.parts[0],base:C.parts[0].position.clone(),offset:new R(1.45,-1.9,3.5)},{object:C.parts[1],base:C.parts[1].position.clone(),offset:new R(1.45,-1.9,-3.5)}],le={livery:"comac",gear:0,gearTarget:0,airborne:0,fanSpeed:2,power:.35,time:0,inspect:"exterior",explode:0};function Oe(U){if(!$M[U])return;le.livery=U;let G=Jm[U];for(let Me of Pe)Me.map=e.fuselageTextures[U],Me.needsUpdate=!0;e.finDecal.map=e.finDecalTextures[U],e.finDecal.needsUpdate=!0,e.fin.color.set(G.fin),e.winglet.color.set(G.winglet),e.nacelleAccent.color.set(G.nacelleAccent),e.fairing.color.set(G.fairing),e.gearDoor.color.set(G.fairing)}function Le(){let U=km(hn(le.explode));D.set(le.gear,le.airborne),D.nose.root.position.set(.8*U,-2.2*U,0);for(let G of D.mains)G.root.position.set(.5*U,-2.05*U,G.side*2.15*U)}function N(){S.visible=!1;for(let U of[...k,...$])U.clippingPlanes=[],U.clipIntersection=!1,U.needsUpdate=!0;_.traverse(U=>{(U.userData.ceiling||U.userData.structure)&&(U.visible=!0)});for(let U of J)U.mesh.material=U.mat;J.length=0;for(let U of ae)U.visible=!0;ae.length=0;for(let U of Y)U.clippingPlanes=[],U.side=be.get(U),U.needsUpdate=!0;r.visible=!0,_.visible=!1;for(let U of E)U.bulb.visible=!0,U.sprite.visible=!0}function oe(U){let G=U;for(;G;){if(G===_)return!0;G=G.parent}return!1}function se(U="exterior"){if(N(),U==="engine"){t.visible=!1,le.inspect=U;return}t.visible=!0,le.inspect=U;let G=U==="xray"||U==="cutaway"||U==="exploded"||U==="interior";_.visible=G;let Me=U==="interior"?1:U==="cutaway"?.6:0;for(let te of re)te.light.intensity=te.level*Me;if(U==="interior"){S.visible=!0,_.traverse(te=>{(te.userData.ceiling||te.userData.structure)&&(te.visible=!1)}),de(F);for(let te of k)te.clippingPlanes=[L,H],te.clipIntersection=!0,te.needsUpdate=!0;for(let te of $)te.clippingPlanes=z,te.clipIntersection=!0,te.needsUpdate=!0;return}if(U==="xray"){t.traverse(te=>{if(!te.isMesh||oe(te))return;let Re=te.material;q.has(Re)?(te.visible=!1,ae.push(te)):ge.has(Re)&&(J.push({mesh:te,mat:Re}),te.material=e.xray)});for(let te of E)te.bulb.visible=!1,te.sprite.visible=!1}else if(U==="cutaway")for(let te of Y)te.clippingPlanes=[I],te.side=ct,te.needsUpdate=!0;else if(U==="exploded"){r.visible=!1;for(let te of E)te.bulb.visible=!1,te.sprite.visible=!1}}function ie(U){le.explode=hn(U);let G=km(le.explode);for(let Me of Ee)Me.object.position.copy(Me.base).addScaledVector(Me.offset,G);Le()}let j={flaps:0,speedbrake:0,roll:0,pitch:0,yaw:0},ne={flap:0,slat:0,speedbrake:0,roll:0,pitch:0,yaw:0},ce=f.userData.controls,pe=_.userData.deck.userData.levers,He=Math.PI/180;function Be(){let U=ne.flap/Vm,G=ne.slat/uE;for(let te of d.controls){for(let Ae of te.flaps){let me=Ae.chord*.5*(1-(1-U)*(1-U)),Te=Ae.chord*(.05*U+.09*U*U);$i(Ae.pivot,ne.flap*He,-me,-Te,0)}for(let Ae of te.slats)$i(Ae.pivot,-ne.slat*.8*He,Ae.chord*.07*G,-Ae.chord*.042*G,0);let Re=Math.max(0,te.side*ne.roll)*30;for(let Ae of te.spoilers){let me=Ae.ground?ne.speedbrake*48:Math.max(ne.speedbrake*34,Re);$i(Ae.pivot,-me*He)}$i(te.aileron,(-te.side*ne.roll*22+5*U)*He)}let Me=-ne.pitch*(ne.pitch>0?26:17)*He;for(let te of ce.elevators)$i(te,Me);$i(ce.rudder,ne.yaw*28*He),pe.stick.rotation.set(ne.roll*.3,0,ne.pitch*.3),pe.flap.position.x=-(ne.flap/Vm)*4*pe.detentPitch,pe.speedbrake.position.x=-ne.speedbrake*4*pe.detentPitch,pe.gear.position.copy(pe.gearTravel).multiplyScalar(le.gearTarget)}function P(U={}){U.flaps!==void 0&&(j.flaps=Math.round(hn(U.flaps,0,Ji.length-1))),U.speedbrake!==void 0&&(j.speedbrake=hn(U.speedbrake)),U.roll!==void 0&&(j.roll=hn(U.roll,-1,1)),U.pitch!==void 0&&(j.pitch=hn(U.pitch,-1,1)),U.yaw!==void 0&&(j.yaw=hn(U.yaw,-1,1))}function M(U,G=1){let Me=Ji[j.flaps];ne.flap=Ws(ne.flap,Me.flap,U*7.5*G),ne.slat=Ws(ne.slat,Me.slat,U*7.5*G),ne.speedbrake=Ws(ne.speedbrake,j.speedbrake,U*1.7*G),ne.roll=Ws(ne.roll,j.roll,U*3.4),ne.pitch=Ws(ne.pitch,j.pitch,U*3.4),ne.yaw=Ws(ne.yaw,j.yaw,U*2.8),Be()}let W=7;function K(U,G,{fanSpeed:Me,power:te,gearTarget:Re,jetStrength:Ae,airborne:me,motionRate:Te=1}={}){le.time=G,M(U,Te),Re!==void 0&&(le.gearTarget=Re),me!==void 0&&(le.airborne=hn(me)),le.gear=Ws(le.gear,le.gearTarget,U/W*Te),Le(),Me!==void 0&&(le.fanSpeed+=(Me-le.fanSpeed)*Math.min(1,U*2.2)),te!==void 0&&(le.power+=(te-le.power)*Math.min(1,U*2.2));for(let B of C.rotors)B.rotation.x-=le.fanSpeed*U;for(let B of C.coreRotors)B.rotation.x-=le.fanSpeed*(B.userData.spin||.6)*U;let Ye=le.power,ze=(Math.pow(Math.max(0,Math.sin(G*Math.PI*2*1.1)),14)+.55*Math.pow(Math.max(0,Math.sin(G*Math.PI*2*1.1-1.6)),22))*(.55+.45*Ye),Se=G*.82%1,et=(Se<.045?1:Se>.13&&Se<.17?.6:0)*(.25+.75*Ye);for(let B=0;B<E.length;B++){let _e=E[B],xe=.4;_e.kind==="beacon"?xe=.22+3.1*ze:_e.kind==="strobe"?xe=.12+4.2*et:xe=.55+1.45*Ye,_e.mat.emissiveIntensity=xe,_e.spriteMat.opacity=Math.min(.95,xe*.24);let Ne=_e.baseScale*(.75+xe*.1);_e.sprite.scale.setScalar(Ne)}Ae!==void 0&&b.update(U,G,Ae)}return Oe("comac"),Le(),se("exterior"),ie(0),K(.016,0,{fanSpeed:2,power:.35,gearTarget:0}),{root:t,materials:e,gear:D,rotors:C.rotors,coreRotors:C.coreRotors,jetFlow:b,lights:E,state:le,setLivery:Oe,setInspectMode:se,setExplode:ie,update:K,setCabinConfig:x,getCabinInfo:()=>y,setInteriorDeckOpen:de,getInteriorDeckOpen:()=>F,deckAnchors:_.userData.deck.userData.anchors,parts:{nosePart:i,tailPart:o,empennage:f,fairing:c,wings:d,engines:C,mainBody:r,interior:_,liner:S},setControls:P,getControls:()=>({command:{...j},actual:{...ne}}),setGearTarget(U){le.gearTarget=hn(U)},getGear:()=>le.gear}}var EE=[{id:"fan",baseX:1.88,gapK:2.65,anchorY:1.52,ringR:1.13},{id:"booster",baseX:1.36,gapK:1.35,anchorY:1.18,ringR:.7},{id:"hpc",baseX:.72,gapK:.56,anchorY:.82,ringR:.66},{id:"combustor",baseX:.12,gapK:0,anchorY:1.25,ringR:.62},{id:"hpt",baseX:-.27,gapK:-.52,anchorY:.8,ringR:.66},{id:"lpt",baseX:-.79,gapK:-1.25,anchorY:1.2,ringR:.76},{id:"exhaust",baseX:-1.56,gapK:-2.52,anchorY:1.04,ringR:.9}],SE=new R(0,1,0),ml=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Ot=(n,e,t)=>n+(e-n)*t,TE=n=>n*n*(3-2*n);function di(n,e,t=56,i=0,s=Math.PI*2){let r=n.map(([c,l])=>new he(Math.max(l,2e-4),c)),o=new Ps(r,t,i,s);o.rotateZ(-Math.PI/2);let a=new We(o,e);return a.castShadow=!1,a.receiveShadow=!1,a}function lg(n,e,t,i,s=12){let r=e.clone().sub(n),o=r.length(),a=new Ct(t,t,o,s,1,!1),c=new We(a,i);return c.position.copy(n).addScaledVector(r,.5),c.quaternion.setFromUnitVectors(SE,r.clone().normalize()),c.castShadow=!1,c.receiveShadow=!1,c}function wE({rIn:n,rOut:e,chordRoot:t,chordTip:i,twistRoot:s,twistTip:r,sweep:o=.12}){let l=[],h=[];for(let f=0;f<=4;f++){let p=f/4,_=Ot(n,e,p),g=Ot(t,i,p),m=Ot(s,r,p);for(let y=0;y<=3;y++){let v=(y/3-.5)*g,T=.045*Math.sin(Math.PI*(y/3))*Math.sin(Math.PI*p+.4),S=o*p*p+v*Math.sin(m)+T,C=v*Math.cos(m);l.push(S,_,C)}}let u=4;for(let f=0;f<4;f++)for(let p=0;p<3;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new Je;return d.setAttribute("position",new Ie(l,3)),d.setIndex(h),d.computeVertexNormals(),d}function bs(n,e,{x:t=0,rIn:i,rOut:s,count:r,cr:o,ct:a,tw:c,sweep:l=.12,phase:h=0}){let u=wE({rIn:i,rOut:s,chordRoot:o,chordTip:a,twistRoot:c,twistTip:c*.52,sweep:l}),d=new Hn(u,e,r),f=new xt;for(let p=0;p<r;p++)f.position.set(0,0,0),f.rotation.set(p/r*Math.PI*2+h,0,0),f.updateMatrix(),d.setMatrixAt(p,f.matrix);return d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.position.x=t,d.castShadow=!1,d.receiveShadow=!1,n.add(d),d}function mn(n,e,t,i,s=.013,r=72){let o=new We(new yt(t,s,6,r),i);return o.rotation.y=Math.PI/2,o.position.x=e,n.add(o),o}function AE(){let n={};return n.ghost=new Rt({color:4970703,transparent:!0,opacity:.065,depthWrite:!1,side:ct,blending:rn,toneMapped:!1}),n.ghostLine=new Mi({color:7398618,transparent:!0,opacity:.6,depthWrite:!1,blending:rn,toneMapped:!1}),n.fan=new Ge({color:13095641,metalness:.94,roughness:.24,side:ct,envMapIntensity:1.15}),n.blade=new Ge({color:10991038,metalness:.9,roughness:.3,side:ct,envMapIntensity:1.05}),n.stator=new Ge({color:5004134,metalness:.78,roughness:.42,side:ct,envMapIntensity:.8}),n.heat=new Ge({color:12558719,metalness:.92,roughness:.3,side:ct,envMapIntensity:1}),n.turbine=new Ge({color:13023651,metalness:.94,roughness:.27,side:ct,envMapIntensity:1.1}),n.chrome=new Ge({color:14870763,metalness:1,roughness:.13,envMapIntensity:1.25}),n.steel=new Ge({color:8754334,metalness:.9,roughness:.34,envMapIntensity:.95}),n.dark=new Ge({color:2107953,metalness:.62,roughness:.48,envMapIntensity:.7}),n.gold=new Ge({color:12886374,metalness:.95,roughness:.28,envMapIntensity:1.05}),n.hot=new Ge({color:16751167,emissive:16742944,emissiveIntensity:3.8,roughness:.35,metalness:.16}),n.liner=new Ge({color:4601133,metalness:.62,roughness:.46,transparent:!0,opacity:.7,side:ct,envMapIntensity:.7}),n.highlight=new Rt({color:7533283,transparent:!0,opacity:.82,blending:rn,depthWrite:!1,toneMapped:!1}),n}function RE(n){return n<1.85?Ot(.55,.33,ml((n-.6)/1.25)):n<2.2?Ot(.33,.5,(n-1.85)/.35):n<2.9?Ot(.5,.45,(n-2.2)/.7):n<3.55?Ot(.45,.56,(n-2.9)/.65):Ot(.56,.16,ml((n-3.55)/1.25))}function cg(){let n=new Ve;n.name="LEAP-1C Engine Lab",n.position.set(0,7.05,0),n.scale.setScalar(1.75),n.visible=!1;let e=AE(),t=Uh(),i=new Map,s=[],r=1,o=1,a=!0,c="fan",l=0,h=(L,H=.9)=>{let k=EE.find(re=>re.id===L),z=new Ve;z.name=`lab-${L}`,z.position.x=k.baseX,n.add(z);let $=new We(new yt(k.ringR,.015,6,64),e.highlight);$.rotation.y=Math.PI/2,$.visible=!1,$.renderOrder=5,z.add($);let F=new xt;F.position.set(0,H,0),z.add(F);let Z={...k,group:z,highlight:$,anchor:F,rotors:[]};return i.set(L,Z),Z},u=(L,H,k)=>{L.rotors.push({object:H,speed:k}),s.push({object:H,speed:k})};{let L=h("fan",1.52),H=di([[.62,1.18],[.5,1.28],[.2,1.34],[-.16,1.34],[-.48,1.2]],e.ghost,64);H.name="ghost-fan-cowl",L.group.add(H);let k=new hs(new Ca(new Ps([new he(1.18,.62),new he(1.3,.4),new he(1.34,.05),new he(1.3,-.24),new he(1.2,-.48)].map(ge=>new he(ge.x,ge.y)),12).rotateZ(-Math.PI/2)),e.ghostLine);k.material.opacity=.18,L.group.add(k),mn(L.group,.62,1.18,e.ghostLine,.02),mn(L.group,-.48,1.2,e.ghostLine,.018),mn(L.group,.08,1.345,e.ghostLine,.011);let z=new We(new yt(1.12,.045,11,72),e.chrome);z.material=e.chrome.clone(),z.material.transparent=!0,z.material.opacity=.42,z.rotation.y=Math.PI/2,z.position.x=.62,L.group.add(z);let $=new Ve;$.position.x=0,L.group.add($),bs($,e.fan,{x:0,rIn:.235,rOut:.94,count:20,cr:.14,ct:.25,tw:.8,sweep:.3});let F=new hr(.24,.58,36,1,!1);F.rotateZ(-Math.PI/2);let Z=new We(F,e.chrome);Z.position.x=.29,$.add(Z);let re=new yt(.165,.012,6,28,Math.PI*1.1),de=new We(re,e.gold);de.rotation.y=Math.PI/2,de.position.x=.17;let Pe=new Ve;Pe.position.set(.135,0,0),Pe.rotation.x=.7,de.scale.set(.8,.8,.8),Pe.add(de),$.add(Pe);let Y=new We(new Ct(.242,.242,.08,36),e.steel);Y.rotation.z=-Math.PI/2,Y.position.x=-.02,$.add(Y);let be=new We(new yt(.22,.055,10,36),e.steel);be.rotation.y=Math.PI/2,be.position.x=-.08,$.add(be),u(L,$,2.2)}{let L=h("booster",.86),H=di([[.23,.26],[.14,.29],[0,.31],[-.14,.34],[-.25,.36]],e.steel,36);L.group.add(H);let k=new Ve;L.group.add(k);let z=[[.2,.54,22],[.03,.58,24],[-.14,.61,26]];for(let[F,Z,re]of z)bs(k,e.blade,{x:F,rIn:.25,rOut:Z,count:re,cr:.085,ct:.14,tw:.68,sweep:.1});for(let[F,Z,re]of[[.115,.56,28],[-.055,.59,30],[-.23,.6,30]])bs(L.group,e.stator,{x:F,rIn:.26,rOut:Z,count:re,cr:.07,ct:.11,tw:-.35,sweep:-.04});mn(L.group,.27,.64,e.ghostLine,.013),mn(L.group,-.28,.65,e.ghostLine,.013);let $=di([[.27,.63],[0,.66],[-.28,.65]],e.ghost,44);L.group.add($),u(L,k,1.6)}{let L=h("hpc",.82),H=di([[.24,.1],[.26,.07],[.29,.02],[.31,-.06],[.33,-.2],[.34,-.37]],e.steel,36);L.group.add(H);let k=new Ve;L.group.add(k);let z=[.31,.2,.09,-.02,-.13,-.24,-.35];z.forEach((F,Z)=>{let re=Ot(.56,.4,Z/6),de=20+Z*2;bs(k,e.blade,{x:F,rIn:Ot(.245,.325,Z/6),rOut:re,count:de,cr:Ot(.085,.057,Z/6),ct:Ot(.125,.083,Z/6),tw:Ot(.68,.52,Z/6),sweep:.085}),Z<z.length-1&&bs(L.group,e.stator,{x:F-.055,rIn:Ot(.25,.33,(Z+.5)/6),rOut:Ot(.54,.405,(Z+.5)/6),count:de+6,cr:.055,ct:.085,tw:-.34,sweep:-.035})}),mn(L.group,.37,.63,e.ghostLine,.014),mn(L.group,-.41,.51,e.ghostLine,.013);let $=di([[.37,.63],[0,.56],[-.41,.51]],e.ghost,44);L.group.add($),u(L,k,2.7)}{let L=h("combustor",.86),H=new We(new yt(.445,.1,14,56),e.liner);H.rotation.y=Math.PI/2,L.group.add(H);let k=new We(new yt(.385,.088,14,56),e.hot);k.rotation.y=Math.PI/2,k.position.x=0,L.group.add(k);let z=new We(new yt(.275,.04,10,44),e.hot);z.rotation.y=Math.PI/2,L.group.add(z);let $=di([[.27,.54],[.02,.58],[-.27,.54]],e.liner,44);$.scale.x=1,L.group.add($),mn(L.group,.27,.55,e.ghostLine,.015),mn(L.group,-.27,.55,e.ghostLine,.015);for(let Z=0;Z<16;Z++){let re=Z/16*Math.PI*2,de=new We(new Ct(.02,.035,.18,8),e.steel);de.position.set(.23,Math.cos(re)*.47,Math.sin(re)*.47),de.rotation.x=Math.PI/2,de.rotation.z=re,L.group.add(de);let Pe=new We(new Jt(.036,8,6),e.hot);Pe.position.set(.15,Math.cos(re)*.46,Math.sin(re)*.46),L.group.add(Pe)}let F=[];for(let Z of[.24,-.24]){let re=new bi({map:t,color:16744242,transparent:!0,opacity:.42,blending:rn,depthWrite:!1,toneMapped:!1}),de=new Bi(re);de.position.set(.05,.02,Z),de.scale.set(1.45,1.45,1),L.group.add(de),F.push(re)}L.glowSprites=F,L.flame=k,L.flameInner=z}{let L=h("hpt",.8),H=di([[.3,.13],[.33,.08],[.34,0],[.33,-.13]],e.dark,32);L.group.add(H);let k=new Ve;L.group.add(k);for(let[$,F,Z]of[[.1,.49,28],[-.08,.52,32]])bs(k,e.heat,{x:$,rIn:.3,rOut:F,count:Z,cr:.085,ct:.12,tw:.62,sweep:-.1});for(let[$,F,Z]of[[.02,.49,32],[-.16,.52,34]])bs(L.group,e.stator,{x:$,rIn:.31,rOut:F,count:Z,cr:.06,ct:.09,tw:-.5,sweep:.045});mn(L.group,.2,.56,e.ghostLine,.015),mn(L.group,-.24,.58,e.ghostLine,.015);let z=di([[.2,.56],[0,.6],[-.24,.58]],e.ghost,44);L.group.add(z),u(L,k,3.4)}{let L=h("lpt",.9),H=di([[.34,.34],[.35,.12],[.36,-.1],[.36,-.28]],e.dark,36);L.group.add(H);let k=new Ve;L.group.add(k);let z=[[.28,.57,34],[.12,.6,36],[-.04,.63,38],[-.2,.66,40]];for(let[F,Z,re]of z)bs(k,e.turbine,{x:F,rIn:.35,rOut:Z,count:re,cr:.09,ct:.13,tw:.64,sweep:-.12});for(let[F,Z]of[[.2,.585],[.04,.615],[-.12,.645],[-.28,.665]])bs(L.group,e.stator,{x:F,rIn:.355,rOut:Z,count:42,cr:.055,ct:.085,tw:-.52,sweep:.05});mn(L.group,.38,.67,e.ghostLine,.015),mn(L.group,-.38,.7,e.ghostLine,.015);let $=di([[.38,.67],[0,.72],[-.38,.7]],e.ghost,48);L.group.add($),u(L,k,1.85)}{let L=h("exhaust",1.04),H=di([[.46,.63],[.2,.61],[-.12,.55],[-.4,.46],[-.64,.25],[-.88,.025]],e.heat,56);L.group.add(H);let k=di([[.62,1.17],[.34,1.09],[0,.99],[-.36,.85]],e.ghost,64);L.group.add(k),mn(L.group,.62,1.18,e.ghostLine,.018),mn(L.group,.02,1,e.ghostLine,.014),mn(L.group,-.36,.86,e.ghostLine,.014);let z=new We(new yt(.66,.035,10,56),e.heat);z.rotation.y=Math.PI/2,z.position.x=.42,L.group.add(z)}n.add(lg(new R(-1.42,0,0),new R(2.04,0,0),.05,e.chrome,14)),n.add(lg(new R(-.36,0,0),new R(1.02,0,0),.093,e.steel,16));let d=new We(new yt(.115,.028,8,28),e.gold);d.rotation.y=Math.PI/2,d.position.x=.92,n.add(d);let f=new We(new yt(.115,.028,8,28),e.gold);f.rotation.y=Math.PI/2,f.position.x=-.3,n.add(f);let p=180,_=new Float32Array(p*3),g=new Float32Array(p*3),m=[];for(let L=0;L<p;L++){let H=L<92;m.push({bypass:H,t:Math.random(),speed:Ot(.17,.29,Math.random()),angle:Math.random()*Math.PI*2,radius:H?Ot(.8,.97,Math.random()):1,jitter:(Math.random()-.5)*.07})}let y=new Je;y.setAttribute("position",new Gt(_,3)),y.setAttribute("color",new Gt(g,3));let x=new Is({size:.055,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:rn,toneMapped:!1}),v=new lr(y,x);v.name="airflow-particles",v.frustumCulled=!1,n.add(v);let T=!0,S=L=>{for(let H=0;H<p;H++){let k=m[H];k.t=(k.t+L*k.speed*(a?1:.08))%1;let z=k.bypass?Ot(.42,3.48,k.t):Ot(.62,4.42,k.t),$=k.angle+z*.48,F;k.bypass?F=k.radius+.035*Math.sin(k.t*Math.PI*2):F=RE(z)+k.jitter;let Z=H*3;_[Z]=2.45-z,_[Z+1]=Math.cos($)*F,_[Z+2]=Math.sin($)*F;let re,de,Pe;if(k.bypass)re=.28,de=.86,Pe=.92;else if(z<1.9)re=.35,de=.8,Pe=.88;else if(z<2.75){let Y=ml((z-1.9)/.85);re=Ot(.42,1,Y),de=Ot(.82,.45,Y),Pe=Ot(.86,.19,Y)}else{let Y=ml((z-2.75)/1.67);re=Ot(1,.95,Y),de=Ot(.45,.34,Y),Pe=Ot(.19,.3,Y)}g[Z]=re,g[Z+1]=de,g[Z+2]=Pe}y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0};S(.016);let C=new zi(16744759,5.5,7.5,2);C.position.set(.1,0,0),n.add(C);function D(L){o=L?1:0}function E(L){a=!!L}function b(L){T=!!L,v.visible=T}function I(L){if(i.has(L)){c=L;for(let[H,k]of i)k.highlight.visible=H===L}}function O(L,H){l=H,r+=(o-r)*(1-Math.pow(.001,L*2.05)),Math.abs(o-r)<.001&&(r=o);let k=.4*TE(ml(r));for(let F of i.values())F.group.position.x=F.baseX+F.gapK*k,F.highlight.visible&&(F.highlight.material.opacity=.55+.25*Math.sin(H*3.2),F.highlight.rotation.x=H*.45);let z=a?c==="combustor"?.5:1:0;for(let F of s)F.object.rotation.x-=F.speed*z*L;let $=.86+.08*Math.sin(H*11)+.045*Math.sin(H*23+1.1);e.hot.emissiveIntensity=3.8*$,C.intensity=5.2*$;for(let F of i.values())if(F.glowSprites)for(let Z of F.glowSprites)Z.opacity=.4*$;S(L)}I("fan");for(let L of i.values())L.group.position.x=L.baseX+L.gapK*.4;return{root:n,modules:i,selectModule:I,setExploded:D,setPlaying:E,setAirflow:b,update:O,getExploded:()=>o,getPlaying:()=>a,getAirflow:()=>T,getSelected:()=>c,materials:e}}var Dr=(n,e=document)=>e.querySelector(n),Un=(n,e=document)=>[...e.querySelectorAll(n)],ue=n=>document.getElementById(n),Kh=()=>new Promise(n=>requestAnimationFrame(()=>n())),Ii=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Zt=(n,e,t)=>n+(e-n)*t,of=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var _g=()=>typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,yg=Object.fromEntries(Xi.map(n=>[n.id,n])),af=Object.fromEntries(Wi.map(n=>[n.id,n])),Nn=Object.fromEntries(Ph.map(n=>[n.id,n])),vg=Object.fromEntries(Yi.map(n=>[n.id,n])),Ur=Object.fromEntries(ai.map(n=>[n.id,n])),xg=Object.fromEntries(Va.map(n=>[n.id,n])),CE={overview:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8c.9 1.9 1.3 4.3 1.3 6.5L20 13.4V15l-6.7-2.2v4.5l2.2 1.8v1.3L12 19.3l-3.5 1.1v-1.3l2.2-1.8v-4.5L4 15v-1.6l6.7-4.1c0-2.2.4-4.6 1.3-6.5Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" transform="rotate(36 12 12)"/></svg>',profile:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.8 13.2c2.3-.1 4.2-.4 6-.8l5-3.7h2.4l-1.3 3.6 3-.2 1.7-1.6h1.2l-.6 1.7 1.4 1.1-1.1 1.2-5.8.8-2.3 2.9h-1.9l.6-2.8-4 .5-3 1.7H2.9l1.2-2.2" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="9.2" cy="12.7" r=".7" fill="currentColor"/></svg>',planform:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5c.8 2 1.1 4.3 1.1 6.4l8 5.3v1.6l-8-2.3v4l2.3 1.8v1.2L12 19.4l-3.4 1.1v-1.2l2.3-1.8v-4l-8 2.3v-1.6l8-5.3c0-2.1.3-4.4 1.1-6.4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="12" cy="15.3" r="1" fill="currentColor"/></svg>',nose:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.2 9V5h4M19.8 9V5h-4M4.2 15v4h4M19.8 15v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.9c1 1.8 1.5 2.8 1.5 4s-.5 2.2-1.5 4c-1-1.8-1.5-2.8-1.5-4s.5-2.2 1.5-4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',tail:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 19.2h15M8.2 19.2l2.3-5.3h4.1l2.9 5.3M11 13.9l1.5-8.4 2.5 8.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15.8h10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',low:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="15.7" r="4" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="15.7" r="1.2" fill="currentColor"/><path d="M12 11.7V4.5M12 8.1l4.2 2.8M12 8.1 7.8 10.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',pilot:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.2 12.6 5.6 6.4h5.1l.6 6.2H3.2ZM20.8 12.6l-2.4-6.2h-5.1l-.6 6.2h8.1Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="M2.6 15.4h18.8M7 18.6h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'},bg=[{key:"radome",text:"Radome",zh:"雷达罩",part:"nose",pos:[18.25,5.95,0],align:"left"},{key:"empennage",text:"Empennage",zh:"尾翼",part:"empennage",pos:[-15.45,11.6,.2]},{key:"wingStarboard",text:"Starboard wing",zh:"右机翼",part:"wingStarboard",pos:[1.25,4.95,11.4]},{key:"wingPort",text:"Port wing",zh:"左机翼",part:"wingPort",pos:[1.25,4.95,11.4]},{key:"engineStarboard",text:"LEAP-1C · Starboard",zh:"右发动机",part:"engineStarboard",pos:[5.2,1.65,.2]},{key:"enginePort",text:"LEAP-1C · Port",zh:"左发动机",part:"enginePort",pos:[4.2,1.65,.2]},{key:"fairing",text:"Wing-body fairing",zh:"翼身整流罩",part:"fairing",pos:[0,1.05,0]},{key:"cabin",text:"Cabin & systems",zh:"客舱与系统",part:"interior",pos:[-2.3,5.95,0]}],w={ready:!1,livery:"comac",mode:"hangar",preset:"overview",selectedPin:"leap",featureId:"leap",gearDown:!0,enginesOn:!0,autoRotate:!1,flightMix:0,gearTarget:0,fanTarget:2.2,powerTarget:.36,time:0,reducedMotion:_g(),cameraTween:null,studioOpen:!1,lastHotspotCheck:0,userTouchedAutoRotate:!1,inspect:"exterior",explodeAmount:0,engineLabOpen:!1,engineModule:"fan",engineLabExploded:!0,engineLabPlaying:!0,engineLabAirflow:!0,preLabFeature:"leap",preLabPreset:"overview",preLabInspect:"exterior",interiorZone:"layout",controlsOpen:!1,flaps:0,speedbrake:!1,stick:{roll:0,pitch:0},rudder:0,controlDemo:null,attitude:{roll:0,pitch:0,yaw:0},cabinConfig:Bs},nn=null,Ft=null,at=null,dt=null,$e=null,pi=null,lf=null,Jn=null,cf=null,gn=null,Jh=null,jh=null,hf={},Bo={},Pr=null,nu=0;var Qh=null,pt=null,uf={},df={},Mg=[],ff=[],hg=0,iu={},eu=null,bf=new qe(596516),Eg=new qe(13757176),Ms=new R,ug=new R,Mt=new R,Mf=[],rf={};async function gl(n,e){let t=Ii(Math.round(n),0,100),i=ue("loaderBar"),s=ue("loaderPct"),r=ue("loaderStatus");i&&(i.style.width=`${t}%`),s&&(s.textContent=String(t).padStart(2,"0")),r&&e&&(r.textContent=e),await Kh()}function IE(){let n=ue("loader");n&&(n.classList.add("is-done"),window.setTimeout(()=>{n.setAttribute("aria-hidden","true"),n.style.display="none"},900))}function Sg(n){let e=ue("loader");if(!e)return;e.classList.add("has-error"),ue("loaderStatus").textContent="UNABLE TO START 3D VIEW",ue("loaderPct").textContent="!",ue("loaderBar").style.width="100%";let t=Dr(".loader-error",e);t||(t=document.createElement("p"),t.className="loader-error",Dr(".loader-inner",e).appendChild(t)),t.textContent=n}function Nr(){let n=window.innerWidth/Math.max(window.innerHeight,1);return n>=.86?1:Ii(.74/Math.max(n,.3),1,1.75)}function Tg(){return w.inspect==="interior"&&!w.engineLabOpen&&Ur[w.interiorZone]?.group==="deck"}function Ef(){let n=window.innerWidth/Math.max(window.innerHeight,1);if(Tg()){let e=Ur[w.interiorZone];return n<.86?e.fovPortrait||86:e.fov||70}return n<.86?40:32}function wg(n,e,t=1){let i=new R().fromArray(e),s=new R().fromArray(n),r=Nr()*t;return s.sub(i).multiplyScalar(r).add(i),{pos:s,target:i}}function PE(){let n=Nn.overview;return wg(n.pos,n.target,1)}function Ag(){if(!at)return;let n=window.innerWidth,e=window.innerHeight;if(n<=760){at.clearViewOffset(),at.updateProjectionMatrix();return}let t=Dr(".left-rail")?.getBoundingClientRect(),i=ue("studioPanel")?.getBoundingClientRect(),s=t?t.right:0,o=n>1120&&i?i.left:n-24,a=(s+o)/2,c=Ii(a-n/2,0,92);at.setViewOffset(n,e,-c,0,n,e),at.updateProjectionMatrix()}function LE(){ue("specGrid").innerHTML=V0.map(t=>`<div class="spec"><dt>${t.label}<span>${t.zh}</span></dt><dd><b>${t.value}</b><span>${t.unit}</span></dd></div>`).join(""),ue("viewDock").innerHTML=Ph.map(t=>`
      <button class="view-btn${t.id==="overview"?" is-active":""}" type="button" data-preset="${t.id}"
        aria-label="${t.label} view · ${t.zh}" aria-pressed="${t.id==="overview"}" title="${t.label} · ${t.zh}  [${t.key}]">
        <span class="view-icon">${CE[t.icon]}</span>
        <span class="view-label">${t.label}</span>
        <kbd>${t.key}</kbd>
      </button>`).join(""),ue("liveryList").innerHTML=Wi.map((t,i)=>`
      <button class="livery-btn${i===0?" is-active":""}" type="button" role="radio"
        aria-checked="${i===0}" tabindex="${i===0?"0":"-1"}" data-livery="${t.id}">
        <span class="livery-swatch" style="background:${t.swatch}" aria-hidden="true"><i></i></span>
        <span class="livery-copy"><b>${t.name}</b><small><span>${t.zh}</span> · ${t.note}</small></span>
        <span class="livery-tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="m6.5 12.3 3.5 3.5 7.5-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>`).join(""),ue("featureDots").innerHTML=Xi.map(t=>`<button class="feature-dot${t.id==="leap"?" is-active":""}" type="button" data-hotspot="${t.id}"
         aria-label="${t.short} feature" title="${t.short}"></button>`).join(""),ue("sourceList").innerHTML=W0.map(t=>`<li><a href="${t.url}" target="_blank" rel="noopener noreferrer"><span>${t.label}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`).join("");let n=ue("hotspots");n.innerHTML=Xi.map(t=>`
      <button class="hotspot${t.id==="leap"?" is-active":""}" type="button" data-hotspot="${t.id}"
        aria-label="${t.num} ${t.title} — focus feature" aria-pressed="${t.id==="leap"}">
        <span class="hotspot-ring" aria-hidden="true"></span>
        <span class="hotspot-pin">${t.num}</span>
        <span class="hotspot-tag">${t.short}</span>
      </button>`).join(""),Un(".hotspot",n).forEach(t=>{Bo[t.dataset.hotspot]=t}),ue("engineDock").innerHTML=`
    <button class="engine-exit" id="engineExitBtn" type="button" aria-label="Close Engine Lab">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exit lab</span>
    </button>
    <div class="engine-modules" role="group" aria-label="Engine modules">
      ${Yi.map(t=>`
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
    </div>`,ue("engineHotspots").innerHTML=Yi.map(t=>`
      <button class="engine-hotspot${t.id==="fan"?" is-active":""}" type="button" data-engine-module="${t.id}"
        aria-label="${t.title} module" aria-pressed="${t.id==="fan"}">
        <span class="engine-hotspot-num">${t.num}</span>
        <span class="engine-hotspot-tag">${t.short}</span>
      </button>`).join(""),Un(".engine-hotspot").forEach(t=>{uf[t.dataset.engineModule]=t});let e=t=>`
          <button class="engine-module interior-zone${t.id==="layout"?" is-active":""}" type="button" data-interior-zone="${t.id}"
            aria-label="${t.title} · ${t.zh}" aria-pressed="${t.id==="layout"}" title="${t.title} · ${t.zh}">
            <span class="engine-module-num">${t.num}</span>
            <span class="engine-module-name">${t.short}</span>
          </button>`;ue("interiorDock").innerHTML=`
    <button class="engine-exit" id="interiorExitBtn" type="button" aria-label="Leave the interior view">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exterior</span>
    </button>
    <div class="engine-modules interior-group" role="group" aria-label="Cabin zones">
      <span class="interior-group-label">CABIN<br>客舱</span>
      ${ai.filter(t=>t.group==="cabin").map(e).join("")}
    </div>
    <div class="engine-modules interior-group" role="group" aria-label="Flight deck zones">
      <span class="interior-group-label">DECK<br>驾驶舱</span>
      ${ai.filter(t=>t.group==="deck").map(e).join("")}
    </div>
    <div class="engine-tools interior-configs" role="radiogroup" aria-label="Cabin layout (seats)">
      <span class="interior-group-label">SEATS<br>座位</span>
      ${Va.map(t=>`
        <button class="engine-tool cabin-config${t.id===Bs?" is-on":""}" type="button" role="radio"
          aria-checked="${t.id===Bs}" data-cabin-config="${t.id}" title="${t.name}">
          <b>${t.label}</b><span>${t.business?"2-class":"1-class"}</span>
        </button>`).join("")}
    </div>`,ue("controlDock").innerHTML=`
    <button class="engine-exit" id="controlExitBtn" type="button" aria-label="Close the flight controls">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Views</span>
    </button>
    <div class="control-group" role="radiogroup" aria-label="Flap lever">
      <span class="interior-group-label">FLAPS<br>襟翼</span>
      ${Ji.map((t,i)=>`
          <button class="engine-tool flap-btn${i===0?" is-on":""}" type="button" role="radio" aria-checked="${i===0}"
            data-flaps="${i}" title="Flaps ${t.label} · ${t.flap}° flap, ${t.slat}° slat">
            <b>${t.label}</b><span>${t.flap}°</span>
          </button>`).join("")}
    </div>
    <div class="control-group">
      <button class="engine-tool" id="speedbrakeBtn" type="button" aria-pressed="false" title="Speedbrakes / ground spoilers  [B]">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 16.5h18M6 16.5l3.2-7M11 16.5l3.2-7M16 16.5l3.2-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <span>Speedbrake</span>
      </button>
    </div>
    <div class="control-group">
      <span class="interior-group-label">STICK<br>侧杆</span>
      <div class="stick-pad" id="stickPad" role="slider" tabindex="0" aria-label="Side-stick: drag to roll and pitch"
        aria-valuetext="centred" title="Side-stick — drag, or hold W A S D"><i></i></div>
    </div>
    <div class="control-group">
      <label class="rudder-wrap" title="Rudder pedals — drag, or hold , and .">
        <input id="rudderInput" type="range" min="-100" max="100" value="0" step="1" aria-label="Rudder" />
        <span>Rudder · 方向舵</span>
      </label>
    </div>
    <div class="control-group">
      <button class="engine-tool" id="controlCheckBtn" type="button" aria-pressed="false" title="Run the full flight-controls check  [K]">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        <span>Control check</span>
      </button>
    </div>`,ue("interiorHotspots").innerHTML=ai.map(t=>`
      <button class="engine-hotspot interior-hotspot${t.id==="layout"?" is-active":""}" type="button" data-interior-zone="${t.id}"
        aria-label="${t.title}" aria-pressed="${t.id==="layout"}">
        <span class="engine-hotspot-num">${t.num}</span>
        <span class="engine-hotspot-tag">${t.short}</span>
      </button>`).join(""),Un(".interior-hotspot").forEach(t=>{iu[t.dataset.interiorZone]=t}),ue("explodedLabels").innerHTML=bg.map(t=>`<div class="explode-label" data-explode-label="${t.key}"><i></i><b>${t.text}</b><span>${t.zh}</span></div>`).join(""),Mg=Un(".explode-label"),document.documentElement.style.setProperty("--livery-accent",af.comac.accent)}function DE(n){let e=new Ve;e.name="studio-floor";let t=new Ge({map:rm(n),color:16777215,roughness:.4,metalness:.42,envMapIntensity:.55}),i=new We(new xn(116,96),t);i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,e.add(i);let s=new Ge({color:1058353,roughness:.36,metalness:.62,envMapIntensity:.6}),r=new We(new Ct(23.55,24.12,.45,96),s);r.position.y=-.245,r.receiveShadow=!0,e.add(r);let o=new Rt({map:om(n),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),a=new We(new xn(23.36,96),o);a.rotation.x=-Math.PI/2,a.position.y=-.012,a.renderOrder=1,e.add(a);let c=new We(new yt(23.86,.035,8,180),new Rt({color:7004113,transparent:!0,opacity:.58,toneMapped:!1}));c.rotation.x=Math.PI/2,c.position.y=-.035,e.add(c);let l=new We(new yt(24.3,.015,6,180),new Rt({color:7004113,transparent:!0,opacity:.22,toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.y=-.045,e.add(l);let h=new Rt({color:10351848,toneMapped:!1});for(let u of[.14,.36,.64,.86]){let d=new We(new Jt(.065,10,8),h);d.position.set(Math.cos(u*Math.PI*2)*23.86,-.022,Math.sin(u*Math.PI*2)*23.86),e.add(d)}return e}function NE(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function UE(){let n=new Ve;n.name="flight-sky";let e=[Oh(1),Oh(2),Oh(3)],t=NE(9192026),i=[],s=(o,a,c,l,h,u,d)=>{let f=new bi({map:e[Math.floor(t()*e.length)],color:d==="high"?t()>.45?16777215:15923455:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1,rotation:(t()-.5)*.22}),p=new Bi(f),_=Math.cos(o)*a,g=Math.sin(o)*a;p.position.set(_,c,g),p.scale.set(l,l*.5,1),p.renderOrder=d==="high"?0:1,p.visible=!1,n.add(p),i.push({sprite:p,mat:f,baseX:_,baseY:c,baseSize:l,baseOpacity:h,speed:u,phase:t()*Math.PI*2,drift:5+t()*8})};for(let o=0;o<16;o++){let a=o/16*Math.PI*2+(t()-.5)*.45;s(a,Zt(28,66,t()),Zt(-11.5,-6.8,t()),Zt(24,39,t()),Zt(.48,.82,t()),Zt(.55,1.2,t()),"low")}for(let o=0;o<18;o++){let a=o/18*Math.PI*2+(t()-.5)*.38;s(a,Zt(70,116,t()),Zt(-3,9.8,t()),Zt(31,62,t()),Zt(.42,.78,t()),Zt(.5,1.25,t()),"high")}Mf=i;let r=new bi({map:am(),color:16771529,transparent:!0,opacity:0,blending:rn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1});return Jn=new Bi(r),Jn.position.set(-43,26,-92),Jn.scale.set(95,95,1),Jn.renderOrder=-5,Jn.visible=!1,n.add(Jn),n}function OE(){cf=new La(12182527,726815,.64),Ft.add(cf),gn=new pr(16774116,2.05),gn.position.set(23,30,20),gn.target.position.set(0,3.2,0),gn.castShadow=!0,gn.shadow.mapSize.set(2048,2048),gn.shadow.camera.left=-25,gn.shadow.camera.right=25,gn.shadow.camera.top=25,gn.shadow.camera.bottom=-25,gn.shadow.camera.near=1,gn.shadow.camera.far=90,gn.shadow.bias=-35e-5,gn.shadow.normalBias=.035,Ft.add(gn,gn.target),Jh=new pr(6866175,.86),Jh.position.set(-24,10,-18),Ft.add(Jh),jh=new pr(16760447,1.24),jh.position.set(-16,13,24),Ft.add(jh)}async function FE(){let n=ue("scene"),e=window.innerWidth,t=window.innerHeight;try{nn=new wh({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1})}catch(h){throw Sg("WebGL 2 could not be started in this browser. Enable hardware acceleration or try a current Chrome, Edge, Firefox or Safari."),h}nn.setClearColor(0,0),nn.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),nn.setSize(e,t,!1),nn.outputColorSpace=Wt,nn.toneMapping=Fc,nn.toneMappingExposure=1,nn.shadowMap.enabled=!0,nn.shadowMap.type=Rc,nn.localClippingEnabled=!0,Ft=new or,Ft.background=null,Ft.fog=new ma(bf.clone(),95,230),Ft.environmentIntensity=.7,at=new an(Ef(),e/t,.1,900),Ag(),Qh=Nr()>1;let i=PE();at.position.copy(i.pos),at.lookAt(i.target);let s=new To(nn),r=new Ih,o=s.fromScene(r,.04);Ft.environment=o.texture,r.dispose?.(),s.dispose(),OE();let a=Math.min(8,nn.capabilities.getMaxAnisotropy());pi=DE(a),Ft.add(pi),lf=UE(),Ft.add(lf),await gl(26,"LOFTING FUSELAGE & AEROFOILS"),$e=ag({anisotropy:a}),$e.root.position.y=0,Ft.add($e.root),pt=cg(),Ft.add(pt.root),df={};for(let[h,u]of pt.modules)df[h]=u.anchor;let c=$e.parts,l={nose:c.nosePart,empennage:c.empennage,wingPort:c.wings.port,wingStarboard:c.wings.starboard,engineStarboard:c.engines.parts[0],enginePort:c.engines.parts[1],fairing:c.fairing,interior:c.interior};ff=bg.map((h,u)=>{let d=new xt;return d.position.fromArray(h.pos),l[h.part].add(d),{anchor:d,el:Mg[u],align:h.align||"center"}}),hf={};for(let h of Xi){let u=new xt;u.position.fromArray(h.anchor),$e.root.add(u),hf[h.id]=u}if(Pr=new Na,Pr.params.Line.threshold=.05,Pr.camera=at,dt=new Ch(at,n),dt.target.copy(i.target),dt.enableDamping=!0,dt.dampingFactor=.065,dt.rotateSpeed=.55,dt.zoomSpeed=.85,dt.panSpeed=.7,dt.screenSpacePanning=!1,dt.zoomToCursor=!0,dt.minDistance=8.5,dt.maxDistance=118,dt.minPolarAngle=5e-4,dt.maxPolarAngle=Math.PI*.492,dt.maxDistance=Nr()>1?280:118,dt.autoRotateSpeed=.5,dt.autoRotate=!1,dt.update(),dt.saveState(),dt.addEventListener("start",()=>{w.cameraTween&&(w.cameraTween=null),w.autoRotate||(w.userTouchedAutoRotate=!0),on(null)}),window.addEventListener("resize",BE,{passive:!0}),document.addEventListener("visibilitychange",()=>{nu=performance.now()}),typeof window.matchMedia=="function"){let h=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>{w.reducedMotion=h.matches};h.addEventListener?.("change",u)}}function BE(){if(!nn||!at)return;let n=window.innerWidth,e=window.innerHeight,t=Qh;at.aspect=n/e,at.fov=Ef(),Ag(),dt&&(dt.maxDistance=Nr()>1?280:118),nn.setPixelRatio(Math.min(window.devicePixelRatio||1,n<800?1.65:2)),nn.setSize(n,e,!1),Qh=Nr()>1,w.ready&&t!==null&&t!==Qh&&(w.engineLabOpen?_l(w.engineModule,{focus:!0}):w.selectedPin?Ho(w.selectedPin,{focus:!0}):w.preset&&yl(w.preset))}function zo(){if(!w)return;let n=w.mode==="flight";w.gearTarget=n?1:w.gearDown?0:1,w.fanTarget=n||w.enginesOn?n?11.8:2.2:0,w.powerTarget=n||w.enginesOn?n?1:.38:.12,dt&&(dt.autoRotate=w.autoRotate,dt.autoRotateSpeed=w.reducedMotion?.22:.5,dt.maxPolarAngle=n?Math.PI*.88:Math.PI*.492)}function on(n){w.preset=n,document.body.classList.toggle("has-focus",n!=="overview"),Un(".view-btn").forEach(e=>{let t=e.dataset.preset===n;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}function Or(){Object.entries(Bo).forEach(([n,e])=>{let t=n===w.selectedPin;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))}),Un(".feature-dot").forEach(n=>{n.classList.toggle("is-active",n.dataset.hotspot===w.featureId)})}function Sf(){let n=ue("featureCard");n.classList.remove("is-swapping"),n.offsetWidth,n.classList.add("is-swapping")}function ji(n){let e=yg[n];e&&(w.featureId=n,ue("featureKicker").textContent=e.kicker,ue("featureNum").textContent=e.num,ue("featureTotal").textContent="06",ue("featureTitle").textContent=e.title,ue("featureZh").textContent=e.zh,ue("featureBody").textContent=e.body,ue("featureFacts").innerHTML=e.facts.map(t=>`<li>${t}</li>`).join(""),Sf(),Or())}function Rg(n){let e=vg[n];if(!e)return;w.engineModule=n;let t=Yi.findIndex(i=>i.id===n)+1;ue("featureKicker").textContent=`LEAP-1C · MODULE ${e.num} / 07 · ENGINE LAB`,ue("featureNum").textContent=e.num,ue("featureTotal").textContent="07",ue("featureTitle").textContent=e.title,ue("featureZh").textContent=e.zh,ue("featureBody").textContent=e.body,ue("featureFacts").innerHTML=e.facts.map(i=>`<li>${i}</li>`).join(""),Sf(),Pi()}function dg(n){let e=Yi.findIndex(i=>i.id===w.engineModule),t=Yi[(e+n+Yi.length)%Yi.length];_l(t.id,{focus:!0})}function su(n){if(!af[n])return;w.livery=n,$e?.setLivery(n),document.documentElement.style.setProperty("--livery-accent",af[n].accent),Un(".livery-btn").forEach(t=>{let i=t.dataset.livery===n;t.classList.toggle("is-active",i),t.setAttribute("aria-checked",String(i)),t.tabIndex=i?0:-1});let e=ue("stage");e.classList.remove("is-repainted"),e.offsetWidth,e.classList.add("is-repainted"),window.setTimeout(()=>e.classList.remove("is-repainted"),800)}function pf(n){if(w.mode==="flight"){jn();return}w.gearDown=!!n,zo(),jn()}function Cg(n){if(w.mode==="flight"){jn();return}w.enginesOn=!!n,zo(),jn()}function mf(n){w.autoRotate=!!n,w.userTouchedAutoRotate=!0,zo(),jn()}var fg={fan:[4.6,2.8,9.2],booster:[3.2,1.9,6],hpc:[3.4,2,6.3],combustor:[3,1.8,5.6],hpt:[3,1.8,5.6],lpt:[3.6,2.1,6.6],exhaust:[-4.2,2.4,8]},ru={pos:[61.5,20.6,60.4],target:[0,4.5,0]},pg={pos:[11.6,11.6,24.5],target:[.85,7.05,0]};function Pi(){if(!ue("inspectGrid"))return;let n=w.engineLabOpen,e=w.inspect,t=!n&&e==="interior";Un(".inspect-btn").forEach(l=>{let h=l.dataset.inspect,u=n?h==="engine":h===e;l.classList.toggle("is-active",u),l.setAttribute("aria-pressed",String(u))}),document.body.classList.toggle("is-engine-lab",n),document.body.classList.toggle("inspect-xray",!n&&e==="xray"),document.body.classList.toggle("inspect-exploded",!n&&e==="exploded"),document.body.classList.toggle("inspect-cutaway",!n&&e==="cutaway"),document.body.classList.toggle("is-interior",t);let i=w.controlsOpen&&!n&&!t;document.body.classList.toggle("is-controls",i),ue("viewDock").hidden=n||t||i,ue("engineDock").hidden=!n,ue("interiorDock").hidden=!t,ue("controlDock").hidden=!i,Un("[data-interior-zone]").forEach(l=>{let h=l.dataset.interiorZone===w.interiorZone;l.classList.toggle("is-active",h),l.setAttribute("aria-pressed",String(h))}),Un(".cabin-config").forEach(l=>{let h=l.dataset.cabinConfig===w.cabinConfig;l.classList.toggle("is-on",h),l.setAttribute("aria-checked",String(h))}),Un(".engine-module").forEach(l=>{let h=l.dataset.engineModule===w.engineModule;l.classList.toggle("is-active",h),l.setAttribute("aria-pressed",String(h))}),Un(".engine-hotspot").forEach(l=>{let h=l.dataset.engineModule===w.engineModule;l.classList.toggle("is-active",h),l.setAttribute("aria-pressed",String(h))});let s=ue("engineExplodeBtn");s&&(s.classList.toggle("is-on",w.engineLabExploded),s.setAttribute("aria-pressed",String(w.engineLabExploded)),s.title=w.engineLabExploded?"Collapse the engine modules":"Explode the engine modules");let r=ue("enginePlayBtn");r&&(r.classList.toggle("is-on",w.engineLabPlaying),r.setAttribute("aria-pressed",String(w.engineLabPlaying)),r.querySelector("span").textContent=w.engineLabPlaying?"Pause":"Play");let o=ue("engineAirflowBtn");o&&(o.classList.toggle("is-on",w.engineLabAirflow),o.setAttribute("aria-pressed",String(w.engineLabAirflow)));let a="";n?a="LEAP-1C ENGINE LAB · LIVE MECHANISM":e==="xray"?a="X-RAY · SEE THROUGH THE AIRFRAME":e==="exploded"?a="EXPLODED VIEW · SEPARABLE COMPONENTS":e==="cutaway"?a="CUTAWAY · CABIN, FLIGHT DECK & STRUCTURE":e==="interior"&&(a=Ur[w.interiorZone]?.group==="deck"?"INTERIOR · FLIGHT DECK · 驾驶舱":`INTERIOR · CABIN · ${$e?.getCabinInfo().seatCount??""} SEATS`);let c=ue("inspectBadge");c&&(c.hidden=!a,a&&(ue("inspectBadgeText").textContent=a))}function Dn(n){if(!$e)return;if(n==="engine"){Tf();return}if(!["exterior","xray","exploded","cutaway","interior"].includes(n))return;let e=w.inspect==="interior"&&!w.engineLabOpen,t=w.engineLabOpen,i=w.inspect==="exploded"&&!t;t&&Lr({restoreCamera:!1});let s=n==="interior"&&Ur[eu||(e?w.interiorZone:"layout")]?.group==="deck";if(n!=="exterior"&&w.mode==="flight"&&!s&&$s("hangar"),w.inspect=n,w.exploded=n==="exploded",w.selectedPin=n==="exterior"?w.featureId:null,$e.setInspectMode(n),t&&(ji(w.preLabFeature||"leap"),n==="exterior"&&(w.selectedPin=w.preLabFeature||"leap"),on("overview"),wn(Nn.overview.pos,Nn.overview.target,1.2,1)),n==="exploded"&&(on(null),wn(ru.pos,ru.target,1.25,1)),n==="exterior"&&i&&(on("overview"),wn(Nn.overview.pos,Nn.overview.target,1.25,1)),n==="interior"){xf(!0),on(null);let r=e?w.interiorZone:eu||"layout";eu=null,ko(r,{focus:!0})}else e&&(xf(!1),ji(w.featureId||"leap"),n!=="exploded"&&(on("overview"),wn(Nn.overview.pos,Nn.overview.target,1.25,1)));qs(window.innerWidth<=1120?!1:w.studioOpen),Pi(),jn(),Or()}function Tf(){!pt||w.engineLabOpen||(w.preLabFeature=w.featureId||"leap",w.preLabPreset=w.preset,w.preLabInspect=w.inspect==="engine"||w.inspect==="interior"?"exterior":w.inspect,w.inspect==="interior"&&(xf(!1),ji(w.featureId||"leap"),w.preLabFeature=w.featureId||"leap"),w.mode==="flight"&&$s("hangar"),w.engineLabOpen=!0,w.inspect="engine",w.exploded=!1,w.selectedPin=null,w.engineModule="fan",w.engineLabExploded=!0,w.engineLabPlaying=!0,w.engineLabAirflow=!0,$e.setInspectMode("engine"),$e.setExplode(0),w.explodeAmount=0,pt.selectModule("fan"),pt.setExploded(!0),pt.setPlaying(!0),pt.setAirflow(!0),pt.root.visible=!0,pi&&(pi.visible=!0,pi.position.y=0),on(null),Rg("fan"),Or(),Pi(),jn(),window.innerWidth<=1120&&qs(!1),wn(pg.pos,pg.target,1.35,1))}function Lr({restoreCamera:n=!0}={}){if(!w.engineLabOpen||(w.engineLabOpen=!1,pt&&(pt.root.visible=!1),document.body.classList.remove("is-engine-lab"),ue("engineDock").hidden=!0,ue("viewDock").hidden=!1,!n))return;let e=w.preLabInspect==="engine"?"exterior":w.preLabInspect;w.inspect=e,w.exploded=e==="exploded",w.selectedPin=null,$e.setInspectMode(e),e==="exterior"&&$e.setExplode(0),e==="exterior"&&(w.explodeAmount=0),ji(w.preLabFeature||"leap"),on(w.preLabPreset),w.preLabPreset?yl(w.preLabPreset):e==="exterior"&&w.preLabFeature?Ho(w.preLabFeature,{focus:!0}):e==="exploded"?(on(null),wn(ru.pos,ru.target,1.25,1)):(wn(Nn.overview.pos,Nn.overview.target,1.2,1),on("overview")),Pi(),jn()}function cu(){return w.engineLabOpen?(Lr({restoreCamera:!1}),w.inspect="exterior",w.exploded=!1,w.explodeAmount=0,w.selectedPin=null,$e.setInspectMode("exterior"),$e.setExplode(0),Pi(),!0):!1}function _l(n,{focus:e=!0}={}){if(!(!w.engineLabOpen||!pt||!vg[n])&&(pt.selectModule(n),Rg(n),e)){pt.root.updateMatrixWorld(!0);let t=pt.modules.get(n),i=new R;t.group.getWorldPosition(i);let s=fg[n]||fg.hpc;wn([i.x+s[0],i.y+s[1],i.z+s[2]],i.toArray(),.95,1),on(null)}}function Ig(n=!w.engineLabExploded){!w.engineLabOpen||!pt||(w.engineLabExploded=!!n,pt.setExploded(w.engineLabExploded),Pi())}function gf(n=!w.engineLabPlaying){!w.engineLabOpen||!pt||(w.engineLabPlaying=!!n,pt.setPlaying(w.engineLabPlaying),Pi())}function Pg(n=!w.engineLabAirflow){!w.engineLabOpen||!pt||(w.engineLabAirflow=!!n,pt.setAirflow(w.engineLabAirflow),Pi())}var ou={pos:[-33.5,16.6,15.6],target:[-1,3.6,7.5]},fi=new Set,Zh=[[0,{roll:-1}],[1.3,{roll:1}],[2.6,{roll:0}],[3.2,{pitch:1}],[4.5,{pitch:-1}],[5.8,{pitch:0}],[6.4,{yaw:-1}],[7.7,{yaw:1}],[9,{yaw:0}],[9.4,{flaps:4}],[12,{speedbrake:1}],[15.4,{speedbrake:0}],[16.6,{flaps:0}],[22.2,{}]];function au(n,{focus:e=!0}={}){w.controlsOpen=!!n,w.controlsOpen&&e&&w.inspect!=="interior"&&!w.engineLabOpen&&(on(null),wn(ou.pos,ou.target,1.3,1)),w.controlsOpen||Kn(),jn()}function _f(n){w.flaps=Math.max(0,Math.min(Ji.length-1,Math.round(n))),Go()}function yf(n){w.speedbrake=!!n,Go()}function Ir(n,e){w.stick.roll=Ii(n,-1,1),w.stick.pitch=Ii(e,-1,1)}function lu(n){w.rudder=Ii(n,-1,1)}function vf(){$e&&(w.controlDemo={t:0,step:0,values:{roll:0,pitch:0,yaw:0,flaps:w.flaps,speedbrake:0}},w.controlsOpen?w.inspect!=="interior"&&!w.engineLabOpen&&wn(ou.pos,ou.target,1.3,1):au(!0),Go())}function Kn(){w.controlDemo&&(w.controlDemo=null,Go())}function Go(){if(!ue("controlCheckBtn"))return;let n=w.controlDemo,e=n?n.values.flaps:w.flaps,t=n?n.values.speedbrake>0:w.speedbrake;Un(".flap-btn").forEach(r=>{let o=Number(r.dataset.flaps)===e;r.classList.toggle("is-on",o),r.setAttribute("aria-checked",String(o))});let i=ue("speedbrakeBtn");i.classList.toggle("is-on",t),i.setAttribute("aria-pressed",String(t));let s=ue("controlCheckBtn");s.classList.toggle("is-on",!!n),s.setAttribute("aria-pressed",String(!!n)),s.querySelector("span").textContent=n?"Checking…":"Control check",ue("toggleControls").checked=w.controlsOpen,ue("controlsState").textContent=n?"Control check running":`Flaps ${Ji[e].label}${t?" · speedbrakes out":""}`}function kE(n){let e=w.stick.roll,t=w.stick.pitch,i=w.rudder,s=w.flaps,r=w.speedbrake?1:0;fi.has("a")&&(e-=1),fi.has("d")&&(e+=1),fi.has("s")&&(t+=1),fi.has("w")&&(t-=1),fi.has(",")&&(i-=1),fi.has(".")&&(i+=1);let o=w.controlDemo;if(o){for(o.t+=n;o.step<Zh.length&&Zh[o.step][0]<=o.t;)Object.assign(o.values,Zh[o.step][1]),o.step+=1,Go();o.step>=Zh.length?Kn():{roll:e,pitch:t,yaw:i,flaps:s,speedbrake:r}=o.values}e=Ii(e,-1,1),t=Ii(t,-1,1),i=Ii(i,-1,1),$e.setControls({flaps:s,speedbrake:r,roll:e,pitch:t,yaw:i});let a=ue("stickPad")?.firstElementChild;a&&(a.style.transform=`translate(${(e*16).toFixed(1)}px, ${(t*16).toFixed(1)}px)`);let c=ue("rudderInput");c&&(o||fi.has(",")||fi.has("."))&&(c.value=String(Math.round(i*100)));let l=1-Math.exp(-n*1.7),h=$e.getControls().actual;w.attitude.roll+=(h.roll*.4-w.attitude.roll)*l,w.attitude.pitch+=(h.pitch*.13-w.attitude.pitch)*l,w.attitude.yaw+=(-h.yaw*.11-w.attitude.yaw)*l}function xf(n){dt&&(n?(dt.minDistance=.15,dt.maxPolarAngle=Math.PI*.98):(dt.minDistance=8.5,dt.maxPolarAngle=Math.PI*.492))}function HE(){let n=xg[w.cabinConfig],e=$e?$e.getCabinInfo():{seatCount:0},t=n.business,i=n.economy,s=t?t.rows*4:0,r=i.rows*6,o=`COMAC offers the C919 with 158 to 192 seats in one single aisle. Shown: ${n.name} — `+(t?`${s} business seats 2-2 at ${t.pitch} in pitch and ${r} economy seats 3-3 at ${i.pitch} in. `:`${r} economy seats 3-3 at ${i.pitch} in pitch. `)+"Forward and aft galleys, three lavatories, four doors and four overwing exits complete the cabin. Switch layouts with the seat buttons below.",a=[`${e.seatCount} seats`];return t&&a.push(`${s} J @ ${t.pitch} in`),a.push(`${r} Y @ ${i.pitch} in`),{body:o,facts:a}}function Lg(n){let e=Ur[n];if(!e)return;let t=ai.findIndex(s=>s.id===n)+1,i=n==="layout"?HE():{body:e.body,facts:e.facts};ue("featureKicker").textContent=`INTERIOR · ${e.kicker}`,ue("featureNum").textContent=String(t).padStart(2,"0"),ue("featureTotal").textContent=String(ai.length).padStart(2,"0"),ue("featureTitle").textContent=e.title,ue("featureZh").textContent=e.zh,ue("featureBody").textContent=i.body,ue("featureFacts").innerHTML=i.facts.map(s=>`<li>${s}</li>`).join(""),Sf()}function ko(n,{focus:e=!0}={}){let t=Ur[n];if(!(!t||!$e)){if(w.inspect!=="interior"){w.interiorZone=n,eu=n,Dn("interior");return}if(w.interiorZone=n,t.group!=="deck"&&w.mode==="flight"&&$s("hangar"),$e.setInteriorDeckOpen(n==="layout"),Lg(n),e){on(null);let i=t.group==="deck"?1/Nr():1;wn(t.view.pos,t.view.target,t.group==="deck"?1.05:1.25,i)}Pi()}}function mg(n){let e=ai.findIndex(i=>i.id===w.interiorZone),t=ai[(e+n+ai.length)%ai.length];ko(t.id,{focus:!0})}function wf(n){!$e||!xg[n]||(w.cabinConfig=n,$e.setCabinConfig(n),w.inspect==="interior"&&w.interiorZone==="layout"&&Lg("layout"),Pi())}function zE(n){let e=$e?.deckAnchors||{};return e[n.id]?e[n.id]:Ms.fromArray(n.anchor)}function Dg(){if(!(w.inspect==="interior"&&!w.engineLabOpen&&$e&&at)){Object.values(iu).forEach(h=>{h.classList.remove("is-visible"),h.tabIndex=-1});return}let e=Ur[w.interiorZone]?.group||"cabin";at.updateMatrixWorld(),$e.root.updateMatrixWorld(!0);let t=window.innerWidth,i=window.innerHeight,s=ue("featureCard")?.getBoundingClientRect(),r=ue("studioPanel")?.getBoundingClientRect(),o=ue("interiorDock")?.getBoundingClientRect(),a=Dr(".topbar")?.getBoundingClientRect(),c=t>1120&&r,l=(h,u,d,f=6)=>!!d&&h>d.left-f&&h<d.right+f&&u>d.top-f&&u<d.bottom+f;for(let h of ai){let u=iu[h.id];if(!u)continue;let d=h.group===e;if(d&&(Mt.copy(zE(h)),$e.root.localToWorld(Mt),Mt.project(at),d=Mt.z>-1&&Mt.z<1&&Math.abs(Mt.x)<=1.02&&Math.abs(Mt.y)<=1,d)){let f=(Mt.x*.5+.5)*t,p=(-Mt.y*.5+.5)*i;(l(f,p,s,8)||l(f,p,o,8)||l(f,p,a,4)||c&&l(f,p,r,8))&&(d=!1),u.style.transform=`translate3d(${f.toFixed(1)}px, ${p.toFixed(1)}px, 0) translate(-50%, -100%)`}u.classList.toggle("is-visible",d),u.tabIndex=d?0:-1}}function Ng(){if(!w.engineLabOpen||!pt||!at){Object.values(uf).forEach(c=>{c.classList.remove("is-visible"),c.tabIndex=-1});return}pt.root.updateMatrixWorld(!0),at.updateMatrixWorld();let n=window.innerWidth,e=window.innerHeight,t=ue("featureCard")?.getBoundingClientRect(),i=ue("studioPanel")?.getBoundingClientRect(),s=Dr(".topbar")?.getBoundingClientRect(),r=Dr(".hero")?.getBoundingClientRect(),o=n>1120&&i,a=(c,l,h,u=6)=>!!h&&c>h.left-u&&c<h.right+u&&l>h.top-u&&l<h.bottom+u;for(let c of Yi){let l=uf[c.id],h=df[c.id];if(!l||!h)continue;h.getWorldPosition(Ms),Mt.copy(Ms).project(at);let u=Mt.z>-1&&Mt.z<1&&Math.abs(Mt.x)<=1.06&&Math.abs(Mt.y)<=1.05&&(w.engineLabExploded||c.id===w.engineModule);if(u){let d=(Mt.x*.5+.5)*n,f=(-Mt.y*.5+.5)*e;(a(d,f,t,8)||a(d,f,s,4)||a(d,f,r,8)||o&&a(d,f,i,8))&&(u=!1),l.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`}l.classList.toggle("is-visible",u),l.tabIndex=u?0:-1}}function Ug(n,e=!1){if(!$e||!at)return;if(!(w.inspect==="exploded"&&!w.engineLabOpen&&w.explodeAmount>.35)){for(let r of ff)r.el.classList.remove("is-visible");return}if(!e&&n-hg<40)return;hg=n,at.updateMatrixWorld(),$e.root.updateMatrixWorld(!0);let i=window.innerWidth,s=window.innerHeight;for(let r of ff){r.anchor.getWorldPosition(Ms),Mt.copy(Ms).project(at);let o=Mt.z>-1&&Mt.z<1&&Math.abs(Mt.x)<=1.08&&Math.abs(Mt.y)<=1.08;if(r.el.classList.toggle("is-visible",o),o){let a=(Mt.x*.5+.5)*i,c=(-Mt.y*.5+.5)*s,l=r.align==="left"?"translate(-100%, -135%)":"translate(-50%, -135%)";r.el.style.transform=`translate3d(${a.toFixed(1)}px, ${c.toFixed(1)}px, 0) ${l}`}}}function $s(n,{instant:e=!1}={}){if(n!=="hangar"&&n!=="flight")return;let t=!1;n==="flight"&&(w.engineLabOpen&&(t=cu()),w.inspect!=="exterior"&&!Tg()&&Dn("exterior")),w.mode!==n&&(w.mode=n,document.body.classList.toggle("is-flight",n==="flight"),ue("modeSwitch").dataset.mode=n,zo(),n==="flight"?(w.featureId==="gear"&&(w.selectedPin=w.selectedPin==="gear"?null:w.selectedPin,w.featureId="leap",ji("leap")),w.selectedPin==="gear"&&(w.selectedPin=null),e&&(w.flightMix=1)):e&&(w.flightMix=0),jn(),GE(e),Or(),n==="flight"&&t&&(ji(w.preLabFeature||"leap"),on("overview"),wn(Nn.overview.pos,Nn.overview.target,1.3,1)))}function GE(n){if(!n)return;let e=w.mode==="flight"?1:0;w.flightMix=e,pi&&(pi.visible=e<.97,pi.position.y=-14*of(e));for(let t of Mf)t.sprite.visible=e>.01,t.mat.opacity=e*t.baseOpacity;Jn&&(Jn.visible=e>.01,Jn.material.opacity=e*.86),Ft&&Ft.fog&&(Ft.fog.color.lerpColors(bf,Eg,e),Ft.fog.near=Zt(95,108,e),Ft.fog.far=Zt(230,285,e))}function jn(){let n=w.mode==="flight";ue("modeSwitch").dataset.mode=w.mode,Un(".mode-btn").forEach(s=>{let r=s.dataset.mode===w.mode;s.classList.toggle("is-active",r),s.setAttribute("aria-pressed",String(r))});let e=ue("toggleGear");e.disabled=n,e.checked=n?!1:w.gearDown,ue("gearState").textContent=n?"Retracted automatically":w.gearDown?"Deployed":"Retracted";let t=ue("toggleEngines");t.disabled=n,t.checked=n?!0:w.enginesOn,ue("engineState").textContent=n?"Flight power":w.enginesOn?"Spooling · idle":"Spooled down",ue("toggleOrbit").checked=w.autoRotate,ue("orbitState").textContent=w.autoRotate?"Slow orbit":"Manual camera",Go();let i=n?"IN FLIGHT · CLOUD LAYER ACTIVE":"HANGAR · STUDIO LIGHTING";w.engineLabOpen?i="ENGINE LAB · SCHEMATIC MECHANISM":w.inspect==="xray"?i="X-RAY · STRUCTURES EXPOSED":w.inspect==="exploded"?i="EXPLODED VIEW · COMPONENT BREAKDOWN":w.inspect==="cutaway"&&(i="CUTAWAY · INTERIOR VISIBLE"),ue("studioNote").textContent=i,document.body.classList.toggle("engines-off",!n&&!w.enginesOn),Pi()}function wn(n,e,t=1.35,i=1){if(!at||!dt)return;let s=w.reducedMotion?Math.min(t,.45):t,r=wg(n,e,i);w.cameraTween={fromPos:at.position.clone(),toPos:r.pos,fromTarget:dt.target.clone(),toTarget:r.target,t:0,duration:Math.max(.15,s)}}function yl(n){let e=Nn[n];if(!e)return;if(w.engineLabOpen&&(cu(),ji(w.preLabFeature||"leap")),e.interiorZone){ko(e.interiorZone,{focus:!0});return}w.inspect==="interior"&&Dn("exterior"),w.selectedPin=null,on(n),Or();let t=e.id==="low"&&Nr()>1?1.38:1;wn(e.pos,e.target,1.35,t)}function Ho(n,{focus:e=!0}={}){let t=yg[n];t&&(w.engineLabOpen&&cu(),w.inspect==="interior"&&Dn("exterior"),n==="gear"&&w.mode==="flight"&&(w.gearDown=!0,$s("hangar")),n==="gear"&&!w.gearDown&&(w.gearDown=!0,zo(),jn()),w.selectedPin=n,ji(n),e&&(on(null),wn(t.view.pos,t.view.target,1.3,1)))}function gg(n){let e=Xi.findIndex(s=>s.id===w.featureId),t=Xi[(e+n+Xi.length)%Xi.length];Ho(t.id,{focus:!0});let i=Bo[t.id];i&&i.focus({preventScroll:!0})}function tu(){$e&&(w.mode==="flight"&&$s("hangar",{instant:!1}),w.engineLabOpen&&cu(),w.inspect!=="exterior"&&Dn("exterior"),w.exploded=!1,w.explodeAmount=0,$e.setInspectMode("exterior"),$e.setExplode(0),su("comac"),w.cabinConfig!==Bs&&wf(Bs),w.interiorZone="layout",w.controlsOpen=!1,w.controlDemo=null,w.flaps=0,w.speedbrake=!1,Ir(0,0),lu(0),fi.clear(),w.gearDown=!0,w.enginesOn=!0,w.autoRotate=!1,w.selectedPin="leap",w.featureId="leap",w.userTouchedAutoRotate=!1,w.preset="overview",ji("leap"),zo(),jn(),on("overview"),Or(),wn(Nn.overview.pos,Nn.overview.target,1.3,1),qs(!1))}function qs(n){w.studioOpen=!!n,document.body.classList.toggle("studio-open",w.studioOpen);let e=ue("studioToggle");e&&e.setAttribute("aria-expanded",String(w.studioOpen));let t=ue("studioPanel");t&&t.setAttribute("aria-hidden",String(!w.studioOpen&&window.innerWidth<=1120))}function VE(){ue("viewDock").addEventListener("click",a=>{let c=a.target.closest("button[data-preset]");c&&yl(c.dataset.preset)}),ue("liveryList").addEventListener("click",a=>{let c=a.target.closest("button[data-livery]");c&&su(c.dataset.livery)}),ue("liveryList").addEventListener("keydown",a=>{if(!["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(a.key))return;a.preventDefault();let c=Wi.findIndex(u=>u.id===w.livery),l=a.key==="ArrowDown"||a.key==="ArrowRight"?1:-1,h=Wi[(c+l+Wi.length)%Wi.length];su(h.id),Dr(`.livery-btn[data-livery="${h.id}"]`)?.focus()}),ue("modeSwitch").addEventListener("click",a=>{let c=a.target.closest("button[data-mode]");c&&$s(c.dataset.mode)}),ue("toggleGear").addEventListener("change",a=>pf(a.target.checked)),ue("toggleEngines").addEventListener("change",a=>Cg(a.target.checked)),ue("toggleOrbit").addEventListener("change",a=>mf(a.target.checked)),ue("toggleControls").addEventListener("change",a=>au(a.target.checked)),ue("controlDock").addEventListener("click",a=>{let c=a.target.closest("button[data-flaps]");if(c){Kn(),_f(Number(c.dataset.flaps));return}a.target.closest("#speedbrakeBtn")?(Kn(),yf(!w.speedbrake)):a.target.closest("#controlCheckBtn")?w.controlDemo?Kn():vf():a.target.closest("#controlExitBtn")&&au(!1)});let e=ue("stickPad"),t=a=>{let c=e.getBoundingClientRect();Ir((a.clientX-c.left)/c.width*2-1,(a.clientY-c.top)/c.height*2-1)};e.addEventListener("pointerdown",a=>{Kn(),e.setPointerCapture(a.pointerId),e.classList.add("is-held"),t(a)}),e.addEventListener("pointermove",a=>{e.classList.contains("is-held")&&t(a)});let i=()=>{e.classList.remove("is-held"),Ir(0,0)};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("keydown",a=>{let c={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};c[a.key]&&(a.preventDefault(),a.stopPropagation(),Kn(),Ir(...c[a.key]))}),e.addEventListener("keyup",()=>Ir(0,0)),e.addEventListener("blur",()=>Ir(0,0));let s=ue("rudderInput");s.addEventListener("input",()=>{Kn(),lu(Number(s.value)/100)});let r=()=>{s.value="0",lu(0)};s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("keyup",r),s.addEventListener("blur",r),window.addEventListener("keyup",a=>fi.delete(a.key.toLowerCase())),window.addEventListener("blur",()=>fi.clear()),ue("inspectGrid").addEventListener("click",a=>{let c=a.target.closest("button[data-inspect]");c&&Dn(c.dataset.inspect)}),ue("inspectExit").addEventListener("click",()=>{w.engineLabOpen?Lr():Dn("exterior")}),ue("engineDock").addEventListener("click",a=>{let c=a.target.closest("button[data-engine-module]");if(c){_l(c.dataset.engineModule,{focus:!0});return}a.target.closest("#engineExitBtn")?Lr():a.target.closest("#engineExplodeBtn")?Ig():a.target.closest("#enginePlayBtn")?gf():a.target.closest("#engineAirflowBtn")&&Pg()}),ue("interiorDock").addEventListener("click",a=>{let c=a.target.closest("button[data-interior-zone]");if(c){ko(c.dataset.interiorZone,{focus:!0});return}let l=a.target.closest("button[data-cabin-config]");if(l){wf(l.dataset.cabinConfig);return}a.target.closest("#interiorExitBtn")&&Dn("exterior")}),ue("interiorHotspots").addEventListener("click",a=>{let c=a.target.closest("button[data-interior-zone]");c&&ko(c.dataset.interiorZone,{focus:!0})}),ue("engineHotspots").addEventListener("click",a=>{let c=a.target.closest("button[data-engine-module]");c&&_l(c.dataset.engineModule,{focus:!0})}),ue("hotspots").addEventListener("click",a=>{let c=a.target.closest("button[data-hotspot]");c&&Ho(c.dataset.hotspot,{focus:!0})}),ue("featureDots").addEventListener("click",a=>{let c=a.target.closest("button[data-hotspot]");c&&Ho(c.dataset.hotspot,{focus:!0})}),ue("featurePrev").addEventListener("click",()=>{w.engineLabOpen?dg(-1):w.inspect==="interior"?mg(-1):gg(-1)}),ue("featureNext").addEventListener("click",()=>{w.engineLabOpen?dg(1):w.inspect==="interior"?mg(1):gg(1)}),ue("resetBtn").addEventListener("click",tu),ue("brandHome").addEventListener("click",a=>{a.preventDefault(),tu()}),ue("studioToggle").addEventListener("click",()=>qs(!w.studioOpen)),ue("studioClose").addEventListener("click",()=>qs(!1));let o=ue("aboutDialog");ue("aboutBtn").addEventListener("click",()=>{typeof o.showModal=="function"?o.showModal():o.setAttribute("open","")}),ue("aboutClose").addEventListener("click",()=>{typeof o.close=="function"?o.close():o.removeAttribute("open")}),o.addEventListener("click",a=>{if(a.target===o){let c=o.getBoundingClientRect();a.clientX>=c.left&&a.clientX<=c.right&&a.clientY>=c.top&&a.clientY<=c.bottom||o.close?.()}}),document.addEventListener("pointerdown",a=>{!w.studioOpen||window.innerWidth>1120||a.target.closest?.("#studioPanel")||a.target.closest?.("#studioToggle")||qs(!1)}),window.addEventListener("keydown",a=>{if(a.defaultPrevented||a.metaKey||a.ctrlKey||a.altKey||o.open)return;let c=a.target?.tagName;if(c==="INPUT"||c==="TEXTAREA"||c==="SELECT")return;let l=a.key.toLowerCase(),h=Ph.find(u=>u.key===a.key);if(h){a.preventDefault(),yl(h.id);return}if(l==="escape"&&w.engineLabOpen){Lr();return}if(l==="escape"&&w.inspect==="interior"&&!w.studioOpen){Dn("exterior");return}if(l===" "){w.engineLabOpen&&c!=="BUTTON"&&c!=="A"&&(a.preventDefault(),gf());return}if(["w","a","s","d",",","."].includes(l)){a.repeat||(Kn(),fi.add(l));return}l==="["||l==="]"?(Kn(),_f(w.flaps+(l==="]"?1:-1))):l==="b"?(Kn(),yf(!w.speedbrake)):l==="k"?w.controlDemo?Kn():vf():l==="g"?w.mode==="hangar"&&pf(!w.gearDown):l==="f"?$s(w.mode==="flight"?"hangar":"flight"):l==="o"?mf(!w.autoRotate):l==="r"?tu():l==="x"?Dn(w.inspect==="xray"?"exterior":"xray"):l==="e"?Dn(w.inspect==="exploded"?"exterior":"exploded"):l==="c"?Dn(w.inspect==="cutaway"?"exterior":"cutaway"):l==="i"?Dn(w.inspect==="interior"?"exterior":"interior"):l==="l"?w.engineLabOpen?Lr():Tf():l==="escape"&&w.studioOpen&&qs(!1)}),window.addEventListener("resize",()=>{!w.studioOpen||window.innerWidth>1120?ue("studioPanel").setAttribute("aria-hidden","false"):ue("studioPanel").setAttribute("aria-hidden","true")})}function WE(n){let e=n;for(;e;){if(e.visible===!1)return!1;e=e.parent}return!0}function Og(n,e=!1){if(!$e||!at)return;if(w.engineLabOpen||w.inspect!=="exterior"){Object.values(Bo).forEach(h=>{h.classList.remove("is-visible"),h.tabIndex=-1});return}let t=e||n-w.lastHotspotCheck>=72;t&&(w.lastHotspotCheck=n);let i=window.innerWidth,s=window.innerHeight;at.updateMatrixWorld(),$e.root.updateMatrixWorld(!0);let r=ue("featureCard")?.getBoundingClientRect(),o=ue("viewDock")?.getBoundingClientRect(),a=ue("studioPanel")?.getBoundingClientRect(),c=i>1120&&a,l=(h,u,d,f=6)=>!!d&&h>d.left-f&&h<d.right+f&&u>d.top-f&&u<d.bottom+f;for(let h of Xi){let u=Bo[h.id],d=hf[h.id];if(!u||!d)continue;if(h.id==="gear"&&(w.mode==="flight"||$e.getGear()>.25)){u.classList.remove("is-visible"),u.tabIndex=-1;continue}d.getWorldPosition(Ms);let f=Ms.distanceTo(at.position);if(Mt.copy(Ms).project(at),Mt.z>1||Mt.z<-1||Math.abs(Mt.x)>1.06||Math.abs(Mt.y)>1.06){u.classList.remove("is-visible"),u.tabIndex=-1;continue}if(t||rf[h.id]===void 0){let y=!1;ug.copy(Ms).sub(at.position).normalize(),Pr.set(at.position,ug),Pr.far=f,Pr.near=0;let x=Pr.intersectObject($e.root,!0);for(let v of x){let T=v.object;if(!T.userData?.noOcclude&&WE(T)){v.distance<f-.62&&(y=!0);break}}rf[h.id]=y}let p=(Mt.x*.5+.5)*i,_=(-Mt.y*.5+.5)*s;u.style.transform=`translate3d(${p.toFixed(1)}px, ${_.toFixed(1)}px, 0)`;let g=l(p,_,r,9)||l(p,_,o,9)||c&&l(p,_,a,9),m=!rf[h.id]&&!g;c?u.classList.toggle("hotspot--left",p+150>a.left):u.classList.remove("hotspot--left"),u.classList.toggle("is-visible",m),u.tabIndex=m?0:-1}}function Fg(n){if(requestAnimationFrame(Fg),!w.ready)return;let e=(n-nu)/1e3;nu=n;let t=Ii(Number.isFinite(e)?e:.016,0,.05),i=w.reducedMotion?.25:1;if(w.time+=t,w.cameraTween){let f=w.cameraTween;f.t+=t;let p=of(Ii(f.t/f.duration));at.position.lerpVectors(f.fromPos,f.toPos,p),dt.target.lerpVectors(f.fromTarget,f.toTarget,p),f.t>=f.duration&&(w.cameraTween=null)}dt.update();let s=Ef();Math.abs(at.fov-s)>.05&&(at.fov+=(s-at.fov)*(1-Math.exp(-t*5)),at.updateProjectionMatrix());let r=w.mode==="flight"?1:0,o=1-Math.exp(-t*(w.reducedMotion?6.5:3.1));w.flightMix+=(r-w.flightMix)*o,Math.abs(r-w.flightMix)<.001&&(w.flightMix=r);let a=w.flightMix,c=of(a),l=w.engineLabOpen,h=!l&&w.inspect==="exploded"?1:0;w.explodeAmount+=(h-w.explodeAmount)*(1-Math.exp(-t*(w.reducedMotion?8:4.2))),Math.abs(h-w.explodeAmount)<.001&&(w.explodeAmount=h),$e.setExplode(w.explodeAmount),kE(t),$e.update(t,w.time,{motionRate:w.reducedMotion?4:1,airborne:a,fanSpeed:w.fanTarget,power:w.powerTarget,gearTarget:w.gearTarget,jetStrength:a*(w.mode==="flight"||w.enginesOn?1:0)*(w.engineLabOpen?0:1)}),l&&pt&&pt.update(t,w.time);let u=a*i*(w.inspect==="interior"?0:1),d=a*(w.inspect==="interior"?0:1);$e.root.position.y=u*(.08+Math.sin(w.time*.85)*.16),$e.root.rotation.z=u*Math.sin(w.time*.55)*.012+d*w.attitude.pitch,$e.root.rotation.x=u*Math.sin(w.time*.43+1.2)*.007+d*w.attitude.roll,$e.root.rotation.y=d*w.attitude.yaw,pi&&(pi.position.y=-14*c,pi.visible=a<.972);for(let f of Mf){if(a<.004){f.sprite.visible=!1;continue}f.sprite.visible=!0,f.mat.opacity=a*f.baseOpacity*(.86+.14*Math.sin(w.time*.18+f.phase)),f.sprite.position.x=f.baseX+Math.sin(w.time*.035*f.speed+f.phase)*f.drift,f.sprite.position.y=f.baseY+Math.sin(w.time*.22+f.phase)*.2*i;let p=f.baseSize*(.94+.06*Math.sin(w.time*.2+f.phase));f.sprite.scale.set(p,p*.5,1)}Jn&&(Jn.visible=a>.005,Jn.material.opacity=a*.88),Ft.fog.color.lerpColors(bf,Eg,a),Ft.fog.near=Zt(95,108,a),Ft.fog.far=Zt(230,285,a),cf.intensity=Zt(.64,.95,a),gn.intensity=Zt(2.05,2.75,a),Jh.intensity=Zt(.86,1.35,a),jh.intensity=Zt(1.24,1.8,a),Ft.environmentIntensity=Zt(.7,.88,a),nn.toneMappingExposure=Zt(1,1.04,a),Og(n),Ng(),Dg(),Ug(n),nn.render(Ft,at)}async function XE(){LE(),VE(),w.reducedMotion=_g(),qs(!1);try{await gl(10,"SPINNING UP RUNTIME"),await FE(),await gl(74,"MIXING ALUMINIUM, PAINT & LIGHT"),$e.update(.016,0,{fanSpeed:w.fanTarget,power:w.powerTarget,gearTarget:w.gearTarget}),ji("leap"),on("overview"),Or(),jn(),await gl(90,"CALIBRATING CAMERA & HOTSPOTS"),nn.compile(Ft,at),nu=performance.now(),w.ready=!0,requestAnimationFrame(Fg),await Kh(),await Kh(),Og(performance.now()+100,!0),Ng(),Dg(),Ug(performance.now(),!0),await gl(100,"CLEARED FOR VIEWING"),await Kh(),IE(),window.__C919_READY__=!0}catch(n){console.error(n),Sg(n&&n.message?`The 3D viewer could not be initialised: ${n.message}`:"The 3D viewer could not be initialised in this browser.")}}window.__C919__={getState:()=>({...w,cameraTween:!!w.cameraTween}),setLivery:su,setMode:$s,setPreset:yl,selectHotspot:Ho,setGearDown:pf,setEnginesOn:Cg,setAutoRotate:mf,setInspectMode:Dn,openEngineLab:Tf,closeEngineLab:Lr,setInteriorZone:ko,setCabinConfig:wf,setControlsOpen:au,setFlaps:_f,setSpeedbrake:yf,setStick:Ir,setRudder:lu,startControlCheck:vf,stopControlCheck:Kn,setEngineModule:_l,toggleEngineExploded:Ig,toggleEnginePlaying:gf,toggleEngineAirflow:Pg,reset:tu,snapshot:()=>at?{camera:at.position.toArray(),target:dt?.target.toArray(),flightMix:w.flightMix,gear:$e?.getGear(),controls:$e?.getControls(),jetFlowVisible:!!$e?.jetFlow?.group.visible,fanAngle:$e?.rotors?.[0]?.rotation.x??null,inspect:w.inspect,exploded:w.exploded,explodeAmount:w.explodeAmount,engineLab:{open:w.engineLabOpen,module:w.engineModule,exploded:pt?pt.getExploded():!1,playing:pt?pt.getPlaying():!1,airflow:pt?pt.getAirflow():!1,selected:pt?pt.getSelected():null},interior:{zone:w.interiorZone,config:w.cabinConfig,seatCount:$e?.getCabinInfo().seatCount??0,deckOpen:$e?.getInteriorDeckOpen()??!1,linerVisible:!!$e?.parts.liner.visible,tags:Object.fromEntries(Object.entries(iu).map(([n,e])=>[n,e.classList.contains("is-visible")]))},hotspotVisibility:Object.fromEntries(Object.entries(Bo).map(([n,e])=>[n,e.classList.contains("is-visible")]))}:null,debug:()=>({renderer:nn,scene:Ft,camera:at,controls:dt,aircraft:$e,engineLab:pt,floorGroup:pi,cloudGroup:lf,sunSprite:Jn})};XE();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
