/* C919 Interactive Airframe Study — procedural Three.js viewer. Built from src/. */
(()=>{var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Af=0,pu=1,Rf=2;var mu=1,Ql=2,Ci=3,Vi=0,Zt=1,ht=2,qi=0,Wi=1,tn=2,gu=3,_u=4,Cf=5,hs=100,If=101,Pf=102,Lf=103,Df=104,Nf=200,Uf=201,Of=202,Ff=203,bl=204,Ml=205,Bf=206,kf=207,Hf=208,zf=209,Gf=210,Vf=211,Wf=212,Xf=213,Yf=214,ec=0,tc=1,nc=2,Us=3,ic=4,sc=5,rc=6,oc=7,ac=0,qf=1,$f=2,$i=0,Zf=1,Kf=2,Jf=3,lc=4,jf=5,Qf=6,ep=7;var yu=300,qs=301,$s=302,cc=303,hc=304,da=306,Os=1e3,Wt=1001,Sl=1002,En=1003,tp=1004;var fa=1005;var ui=1006,uc=1007;var _s=1008;var pi=1009,vu=1010,xu=1011,$r=1012,dc=1013,ys=1014,mi=1015,Zr=1016,fc=1017,pc=1018,Kr=1020,bu=35902,Mu=35899,Su=1021,Eu=1022,Jn=1023,Ur=1026,Jr=1027,mc=1028,gc=1029,Tu=1030,_c=1031;var yc=1033,pa=33776,ma=33777,ga=33778,_a=33779,vc=35840,xc=35841,bc=35842,Mc=35843,Sc=36196,Ec=37492,Tc=37496,wc=37808,Ac=37809,Rc=37810,Cc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Oc=37818,Fc=37819,Bc=37820,kc=37821,Hc=36492,zc=36494,Gc=36495,Vc=36283,Wc=36284,Xc=36285,Yc=36286;var Uo=2300,El=2301,xl=2302,nu=2400,iu=2401,su=2402;var np=3200,ip=3201;var qc=0,sp=1,Zi="",Gt="srgb",Fs="srgb-linear",Oo="linear",Et="srgb";var Ds=7680;var ru=519,rp=512,op=513,ap=514,wu=515,lp=516,cp=517,hp=518,up=519,Tl=35044;var Au="300 es",hi=2e3,Fo=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,Po=Math.PI/180,Or=180/Math.PI;function xi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Ru(n,e){return(n%e+e)%e}function km(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hm(n,e,t){return n!==e?(t-n)/(e-n):0}function Lo(n,e,t){return(1-t)*n+t*e}function zm(n,e,t,i){return Lo(n,e,1-Math.exp(-t*i))}function Gm(n,e=1){return e-Math.abs(Ru(n,e*2)-e)}function Vm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Wm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ym(n,e){return n+Math.random()*(e-n)}function qm(n){return n*(.5-Math.random())}function $m(n){n!==void 0&&(Gd=n);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(n){return n*Po}function Km(n){return n*Or}function Jm(n){return(n&n-1)===0&&n!==0}function jm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function eg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zs={DEG2RAD:Po,RAD2DEG:Or,generateUUID:xi,clamp:et,euclideanModulo:Ru,mapLinear:km,inverseLerp:Hm,lerp:Lo,damp:zm,pingpong:Gm,smoothstep:Vm,smootherstep:Wm,randInt:Xm,randFloat:Ym,randFloatSpread:qm,seededRandom:$m,degToRad:Zm,radToDeg:Km,isPowerOfTwo:Jm,ceilPowerOfTwo:jm,floorPowerOfTwo:Qm,setQuaternionFromProperEuler:eg,normalize:Mt,denormalize:ci},le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*_,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let T=Math.sqrt(b),w=Math.atan2(T,m*y);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}let v=a*y;if(c=c*g+d*v,l=l*g+f*v,h=h*g+p*v,u=u*g+_*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rh.copy(this).projectOnVector(e),this.sub(Rh)}reflect(e){return this.sub(Rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new A,Vd=new qn,tt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],y=s[1],b=s[4],v=s[7],T=s[2],w=s[5],I=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*g+a*b+c*w,r[6]=o*m+a*v+c*I,r[1]=l*_+h*y+u*T,r[4]=l*g+h*b+u*w,r[7]=l*m+h*v+u*I,r[2]=d*_+f*y+p*T,r[5]=d*g+f*b+p*w,r[8]=d*m+f*v+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ch.makeScale(e,t)),this}rotate(e){return this.premultiply(Ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new tt;function Cu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){let n=Bo("canvas");return n.style.display="block",n}var Wd={};function Fr(n){n in Wd||(Wd[n]=!0,console.warn(n))}function fp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tg(){let n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:e,whitePoint:i,transfer:Oo,toXYZ:Xd,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Xd,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var pt=tg();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Bo("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ng=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ih(s[o].image)):r.push(Ih(s[o]))}else r=Ih(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ig=0,Ph=new A,gn=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wt,s=Wt,r=ui,o=_s,a=Jn,c=pi,l=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=xi(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Wt:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Wt:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=yu;gn.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,T=(m+1)/2,w=(h+d)/4,I=(u+_)/4,N=(p+g)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=I/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=N/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=I/r,s=N/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new gn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Al{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vo),Ya.subVectors(this.max,vo),yr.subVectors(e.a,vo),vr.subVectors(e.b,vo),xr.subVectors(e.c,vo),ss.subVectors(vr,yr),rs.subVectors(xr,vr),Cs.subVectors(yr,xr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Cs.z,Cs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Cs.z,0,-Cs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Cs.y,Cs.x,0];return!Lh(t,yr,vr,xr,Ya)||(t=[1,0,0,0,1,0,0,0,1],!Lh(t,yr,vr,xr,Ya))?!1:(qa.crossVectors(ss,rs),t=[qa.x,qa.y,qa.z],Lh(t,yr,vr,xr,Ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new A,new A,new A,new A,new A,new A,new A,new A],oi=new A,Xa=new Si,yr=new A,vr=new A,xr=new A,ss=new A,rs=new A,Cs=new A,vo=new A,Ya=new A,qa=new A,Is=new A;function Lh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sg=new Si,xo=new A,Dh=new A,Ei=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Dh)),this.expandByPoint(xo.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new A,Nh=new A,$a=new A,os=new A,Uh=new A,Za=new A,Oh=new A,Xi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nh.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot($a),a=os.dot(this.direction),c=-os.dot($a),l=os.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nh).addScaledVector($a,d),f}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,s,r){Uh.subVectors(t,e),Za.subVectors(i,e),Oh.crossVectors(Uh,Za);let o=this.direction.dot(Oh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);let c=a*this.direction.dot(Za.crossVectors(os,Za));if(c<0)return null;let l=a*this.direction.dot(Uh.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(Oh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,p,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,p,_,g)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,og)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),as.crossVectors(i,Dn),as.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),as.crossVectors(i,Dn)),as.normalize(),Ka.crossVectors(Dn,as),s[0]=as.x,s[4]=Ka.x,s[8]=Dn.x,s[1]=as.y,s[5]=Ka.y,s[9]=Dn.y,s[2]=as.z,s[6]=Ka.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],y=i[3],b=i[7],v=i[11],T=i[15],w=s[0],I=s[4],N=s[8],S=s[12],M=s[1],D=s[5],B=s[9],L=s[13],k=s[2],O=s[6],H=s[10],Q=s[14],F=s[3],ee=s[7],ue=s[11],pe=s[15];return r[0]=o*w+a*M+c*k+l*F,r[4]=o*I+a*D+c*O+l*ee,r[8]=o*N+a*B+c*H+l*ue,r[12]=o*S+a*L+c*Q+l*pe,r[1]=h*w+u*M+d*k+f*F,r[5]=h*I+u*D+d*O+f*ee,r[9]=h*N+u*B+d*H+f*ue,r[13]=h*S+u*L+d*Q+f*pe,r[2]=p*w+_*M+g*k+m*F,r[6]=p*I+_*D+g*O+m*ee,r[10]=p*N+_*B+g*H+m*ue,r[14]=p*S+_*L+g*Q+m*pe,r[3]=y*w+b*M+v*k+T*F,r[7]=y*I+b*D+v*O+T*ee,r[11]=y*N+b*B+v*H+T*ue,r[15]=y*S+b*L+v*Q+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=u*g*l-_*d*l+_*c*f-a*g*f-u*c*m+a*d*m,b=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,v=h*_*l-p*u*l+p*a*f-o*_*f-h*a*m+o*u*m,T=p*u*c-h*_*c-p*a*d+o*_*d+h*a*g-o*u*g,w=t*y+i*b+s*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=y*I,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*m-i*d*m)*I,e[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*m+i*c*m)*I,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*I,e[4]=b*I,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*I,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*I,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*I,e[8]=v*I,e[9]=(p*u*r-h*_*r-p*i*f+t*_*f+h*i*m-t*u*m)*I,e[10]=(o*_*r-p*a*r+p*i*l-t*_*l-o*i*m+t*a*m)*I,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*I,e[12]=T*I,e[13]=(h*_*s-p*u*s+p*i*d-t*_*d-h*i*g+t*u*g)*I,e[14]=(p*a*s-o*_*s-p*i*c+t*_*c+o*i*g-t*a*g)*I,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,y=c*l,b=c*h,v=c*u,T=i.x,w=i.y,I=i.z;return s[0]=(1-(_+m))*T,s[1]=(f+v)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+b)*I,s[9]=(g-y)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let l=1/r,h=1/o,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=hi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=hi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===hi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new A,ai=new mt,rg=new A(0,0,0),og=new A(1,1,1),as=new A,Ka=new A,Dn=new A,qd=new mt,$d=new qn,$n=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ag=0,Zd=new A,Mr=new qn,Bi=new mt,Ja=new A,bo=new A,lg=new A,cg=new qn,Kd=new A(1,0,0),Jd=new A(0,1,0),jd=new A(0,0,1),Qd={type:"added"},hg={type:"removed"},Sr={type:"childadded",child:null},Fh={type:"childremoved",child:null},vt=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new $n,i=new qn,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new tt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ja.copy(e):Ja.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(bo,Ja,this.up):Bi.lookAt(Ja,bo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Bi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hg),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};vt.DEFAULT_UP=new A(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new A,ki=new A,Bh=new A,Hi=new A,Er=new A,Tr=new A,ef=new A,kh=new A,Hh=new A,zh=new A,Gh=new St,Vh=new St,Wh=new St,zi=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),ki.subVectors(i,t),Bh.subVectors(e,t);let o=li.dot(li),a=li.dot(ki),c=li.dot(Bh),l=ki.dot(ki),h=ki.dot(Bh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Wh,r.z),o}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),ki.subVectors(e,t),li.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Tr.subVectors(r,i),kh.subVectors(e,i);let c=Er.dot(kh),l=Tr.dot(kh);if(c<=0&&l<=0)return t.copy(i);Hh.subVectors(e,s);let h=Er.dot(Hh),u=Tr.dot(Hh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Er,o);zh.subVectors(e,r);let f=Er.dot(zh),p=Tr.dot(zh);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Tr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return ef.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(ef,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=Ru(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xh(o,r,e+1/3),this.g=Xh(o,r,e),this.b=Xh(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return pt.workingToColorSpace(ln.copy(this),e),Math.round(et(ln.r*255,0,255))*65536+Math.round(et(ln.g*255,0,255))*256+Math.round(et(ln.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Gt){pt.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(ja);let i=Lo(ls.h,ja.h,t),s=Lo(ls.s,ja.s,t),r=Lo(ls.l,ja.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new We;We.NAMES=pp;var ug=0,Zn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Wi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ru&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new A,Qa=new le,dg=0,Xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}};var Ho=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zo=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},fg=0,Yn=new mt,Yh=new vt,wr=new A,Nn=new Si,Mo=new Si,en=new A,Je=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?zo:Ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Nn.min,Mo.min),Nn.expandByPoint(en),en.addVectors(Nn.max,Mo.max),Nn.expandByPoint(en)):(Nn.expandByPoint(Mo.min),Nn.expandByPoint(Mo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),en.add(wr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<i.count;N++)a[N]=new A,c[N]=new A;let l=new A,h=new A,u=new A,d=new le,f=new le,p=new le,_=new A,g=new A;function m(N,S,M){l.fromBufferAttribute(i,N),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(D),a[N].add(_),a[S].add(_),a[M].add(_),c[N].add(g),c[S].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,S=y.length;N<S;++N){let M=y[N],D=M.start,B=M.count;for(let L=D,k=D+B;L<k;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new A,v=new A,T=new A,w=new A;function I(N){T.fromBufferAttribute(s,N),w.copy(T);let S=a[N];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(w,S);let D=v.dot(c[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,D)}for(let N=0,S=y.length;N<S;++N){let M=y[N],D=M.start,B=M.count;for(let L=D,k=D+B;L<k;L+=3)I(e.getX(L+0)),I(e.getX(L+1)),I(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tf=new mt,Ps=new Xi,el=new Ei,nf=new A,tl=new A,nl=new A,il=new A,qh=new A,sl=new A,sf=new A,rl=new A,Ge=class extends vt{constructor(e=new Je,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qh.fromBufferAttribute(u,e),o?sl.addScaledVector(qh,h):sl.addScaledVector(qh.sub(t),h))}t.add(sl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(el.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(el,nf)===null||Ps.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(tf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(tf),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=b;v<T;v+=3){let w=a.getX(v),I=a.getX(v+1),N=a.getX(v+2);s=ol(this,m,e,i,l,h,u,w,I,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=ol(this,o,e,i,l,h,u,y,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=b;v<T;v+=3){let w=v,I=v+1,N=v+2;s=ol(this,m,e,i,l,h,u,w,I,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,b=g+1,v=g+2;s=ol(this,o,e,i,l,h,u,y,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function pg(n,e,t,i,s,r,o,a){let c;if(e.side===Zt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;rl.copy(a),rl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(rl);return l<t.near||l>t.far?null:{distance:l,point:rl.clone(),object:n}}function ol(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,tl),n.getVertexPosition(c,nl),n.getVertexPosition(l,il);let h=pg(n,e,t,i,tl,nl,il,sf);if(h){let u=new A;zi.getBarycoord(sf,tl,nl,il,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new A,materialIndex:0};zi.getNormal(tl,nl,il,d.normal),h.face=d,h.barycoord=u}return h}var gt=class n extends Je{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function p(_,g,m,y,b,v,T,w,I,N,S){let M=v/I,D=T/N,B=v/2,L=T/2,k=w/2,O=I+1,H=N+1,Q=0,F=0,ee=new A;for(let ue=0;ue<H;ue++){let pe=ue*D-L;for(let De=0;De<O;De++){let q=De*M-B;ee[_]=q*y,ee[g]=pe*b,ee[m]=k,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[g]=0,ee[m]=w>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(De/I),u.push(1-ue/N),Q+=1}}for(let ue=0;ue<N;ue++)for(let pe=0;pe<I;pe++){let De=d+pe+O*ue,q=d+pe+O*(ue+1),Se=d+(pe+1)+O*(ue+1),me=d+(pe+1)+O*ue;c.push(De,q,me),c.push(q,Se,me),F+=6}a.addGroup(f,F,S),f+=F,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Ks(n[t]);for(let s in i)e[s]=i[s]}return e}function mg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var mp={clone:Ks,merge:cn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Go=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new A,rf=new le,of=new le,rn=class extends Go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,rf,of),t.subVectors(of,rf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Rr=1,Cl=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new rn(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let o=new rn(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let a=new rn(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let c=new rn(Ar,Rr,e,t);c.layers=this.layers,this.add(c);let l=new rn(Ar,Rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Vo=class extends gn{constructor(e=[],t=qs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:qi});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===_s&&(t.minFilter=ui),new Cl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Qe=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Wo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new A,Xo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},di=class extends Zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,So=new A,Ir=new A,Pr=new A,Lr=new le,Eo=new le,gp=new mt,al=new A,To=new A,ll=new A,af=new le,$h=new le,lf=new le,Ti=class extends vt{constructor(e=new di){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(t,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Xo(i,3,0,!1)),Cr.setAttribute("uv",new Xo(i,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;cl(al.set(-.5,-.5,0),Pr,o,Ir,s,r),cl(To.set(.5,-.5,0),Pr,o,Ir,s,r),cl(ll.set(.5,.5,0),Pr,o,Ir,s,r),af.set(0,0),$h.set(1,0),lf.set(1,1);let a=e.ray.intersectTriangle(al,To,ll,!1,So);if(a===null&&(cl(To.set(-.5,.5,0),Pr,o,Ir,s,r),$h.set(0,1),a=e.ray.intersectTriangle(al,ll,To,!1,So),a===null))return;let c=e.ray.origin.distanceTo(So);c<e.near||c>e.far||t.push({distance:c,point:So.clone(),uv:zi.getInterpolation(So,al,To,ll,af,$h,lf,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function cl(n,e,t,i,s,r){Lr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*Lr.x-s*Lr.y,Eo.y=s*Lr.x+r*Lr.y):Eo.copy(Lr),n.copy(e),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(gp)}var Ll=class extends gn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=En,h=En,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new mt,cf=new mt,hl=[],hf=new Si,vg=new mt,wo=new Ge,Ao=new Ei,Un=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),hf.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Ao.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),cf.multiplyMatrices(i,Dr),wo.matrixWorld=cf,wo.raycast(e,hl);for(let o=0,a=hl.length;o<a;o++){let c=hl[o];c.instanceId=r,c.object=this,t.push(c)}hl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,mc,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zh=new A,xg=new A,bg=new tt,$t=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zh.subVectors(i,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bg.getNormalMatrix(e),s=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Ei,Mg=new le(.5,.5),ul=new A,zr=class{constructor(e=new $t,t=new $t,i=new $t,s=new $t,r=new $t,o=new $t){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,m-p,T-y).normalize(),s[1].setComponents(l+o,f+h,m+p,T+y).normalize(),s[2].setComponents(l+a,f+u,m+_,T+b).normalize(),s[3].setComponents(l-a,f-u,m-_,T-b).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,m-g,T-v).normalize();else if(s[4].setComponents(l-c,f-d,m-g,T-v).normalize(),t===hi)s[5].setComponents(l+c,f+d,m+g,T+v).normalize();else if(t===Fo)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Mg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fi=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new A,Nl=new A,uf=new mt,Ro=new Xi,dl=new Ei,Kh=new A,df=new A,ks=class extends vt{constructor(e=new Je,t=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Dl.fromBufferAttribute(t,s-1),Nl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Nl);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;uf.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=h.getX(_),y=h.getX(_+1),b=fl(this,e,Ro,c,m,y,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=fl(this,e,Ro,c,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=fl(this,e,Ro,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=fl(this,e,Ro,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),t.distanceSqToSegment(Dl,Nl,Kh,df)>i)return;Kh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Kh);if(!(l<e.near||l>e.far))return{distance:l,point:df.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ff=new A,pf=new A,Yi=class extends ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ff.fromBufferAttribute(t,s),pf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ff.distanceTo(pf);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},us=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mf=new mt,ou=new Xi,pl=new Ei,ml=new A,Hs=class extends vt{constructor(e=new Je,t=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;mf.copy(s).invert(),ou.copy(e.ray).applyMatrix4(mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=l.getX(p);ml.fromBufferAttribute(u,g),gf(ml,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)ml.fromBufferAttribute(u,p),gf(ml,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gf(n,e,t,i,s,r,o){let a=ou.distanceSqToPoint(n);if(a<t){let c=new A;ou.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wi=class extends gn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends gn{constructor(e,t,i=ys,s,r,o,a=En,c=En,l,h=Ur,u=1){if(h!==Ur&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class n extends Je{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=i*2+r,_=s+1,g=new A,m=new A;for(let y=0;y<=p;y++){let b=0,v=0,T=0,w=0;if(y<=i){let S=y/i,M=S*Math.PI/2;v=-h-e*Math.cos(M),T=e*Math.sin(M),w=-e*Math.cos(M),b=S*u}else if(y<=i+r){let S=(y-i)/r;v=-h+S*t,T=e,w=0,b=u+S*d}else{let S=(y-i-r)/i,M=S*Math.PI/2;v=h+e*Math.sin(M),T=e*Math.cos(M),w=e*Math.sin(M),b=u+d+S*u}let I=Math.max(0,Math.min(1,b/f)),N=0;y===0?N=.5/s:y===p&&(N=-.5/s);for(let S=0;S<=s;S++){let M=S/s,D=M*Math.PI*2,B=Math.sin(D),L=Math.cos(D);m.x=-T*L,m.y=v,m.z=T*B,a.push(m.x,m.y,m.z),g.set(-T*L,w,T*B),g.normalize(),c.push(g.x,g.y,g.z),l.push(M+N,I)}if(y>0){let S=(y-1)*_;for(let M=0;M<s;M++){let D=S+M,B=S+M+1,L=y*_+M,k=y*_+M+1;o.push(D,B,L),o.push(B,k,L)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wn=class n extends Je{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new A,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class n extends Je{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function y(){let v=new A,T=new A,w=0,I=(t-e)/i;for(let N=0;N<=r;N++){let S=[],M=N/r,D=M*(t-e)+e;for(let B=0;B<=s;B++){let L=B/s,k=L*c+a,O=Math.sin(k),H=Math.cos(k);T.x=D*O,T.y=-M*i+g,T.z=D*H,u.push(T.x,T.y,T.z),v.set(O,I,H).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-M),S.push(p++)}_.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){let M=_[S][N],D=_[S+1][N],B=_[S+1][N+1],L=_[S][N+1];(e>0||S!==0)&&(h.push(M,D,L),w+=3),(t>0||S!==r-1)&&(h.push(D,B,L),w+=3)}l.addGroup(m,w,0),m+=w}function b(v){let T=p,w=new le,I=new A,N=0,S=v===!0?e:t,M=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let D=p;for(let B=0;B<=s;B++){let k=B/s*c+a,O=Math.cos(k),H=Math.sin(k);I.x=S*H,I.y=g*M,I.z=S*O,u.push(I.x,I.y,I.z),d.push(0,M,0),w.x=O*.5+.5,w.y=H*.5*M+.5,f.push(w.x,w.y),p++}for(let B=0;B<s;B++){let L=T+B,k=D+B;v===!0?h.push(k,k+1,L):h.push(k+1,k,L),N+=3}l.addGroup(m,N,v===!0?1:2),m+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class n extends At{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new le:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,s=[],r=[],o=[],a=new A,c=new mt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends Gr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var gl=new A,Jh=new Pu,jh=new Pu,Qh=new Pu,Vr=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(gl.subVectors(s[0],s[1]).add(s[0]),l=gl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Jh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,g),jh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,g),Qh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),jh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Jh.calc(c),jh.calc(c),Qh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _f(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Sg(n,e){let t=1-n;return t*t*e}function Eg(n,e){return 2*(1-n)*n*e}function Tg(n,e){return n*n*e}function Do(n,e,t,i){return Sg(n,e)+Eg(n,t)+Tg(n,i)}function wg(n,e){let t=1-n;return t*t*t*e}function Ag(n,e){let t=1-n;return 3*t*t*n*e}function Rg(n,e){return 3*(1-n)*n*n*e}function Cg(n,e){return n*n*n*e}function No(n,e,t,i,s){return wg(n,e)+Ag(n,t)+Rg(n,i)+Cg(n,s)}var Ko=class extends On{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends On{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends On{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends On{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends On{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends On{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y),Do(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(_f(a,c.x,l.x,h.x,u.x),_f(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Vr,CubicBezierCurve:Ko,CubicBezierCurve3:Ol,EllipseCurve:Gr,LineCurve:Jo,LineCurve3:Fl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Qo,SplineCurve:ea}),kl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Vs=class extends kl{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Jo(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new jo(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ko(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ea(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Gr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kn=class extends Vs{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}};function Ig(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_p(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Ug(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ta(r,o,t,a,c,l,0),o}function _p(n,e,t,i,s){let r;if(s===Yg(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=yf(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=yf(o/i|0,n[o],n[o+1],r);return r&&Wr(r,r.next)&&(ia(r),r=r.next),r}function Ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ta(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Hg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Lg(n,i,s,r):Pg(n)){e.push(c.i,n.i,l.i),ia(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Dg(Ws(n),e),ta(n,e,t,i,s,r,2)):o===2&&Ng(n,e,t,i,s,r):ta(Ws(n),e,t,i,s,r,1);break}}}function Pg(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Io(s,a,r,c,o,l,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ht(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),m=au(f,p,e,t,i),y=au(_,g,e,t,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=m&&v&&v.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Io(a,h,c,u,l,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Io(a,h,c,u,l,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Io(a,h,c,u,l,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Io(a,h,c,u,l,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Wr(i,s)&&vp(i,t,t.next,s)&&na(i,s)&&na(s,i)&&(e.push(i.i,t.i,s.i),ia(t),ia(t.next),t=n=s),t=t.next}while(t!==n);return Ws(t)}function Ng(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vg(o,a)){let c=xp(o,a);o=Ws(o,o.next),c=Ws(c,c.next),ta(o,e,t,i,s,r,0),ta(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ug(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=_p(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Gg(l))}s.sort(Og);for(let r=0;r<s.length;r++)t=Fg(s[r],t);return t}function Og(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Fg(n,e){let t=Bg(n,e);if(!t)return e;let i=xp(t,n);return Ws(i,i.next),Ws(t,t.next)}function Bg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Wr(n,t))return t;do{if(Wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&yp(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);na(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&kg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function kg(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Hg(n,e,t,i){let s=n;do s.z===0&&(s.z=au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function au(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yp(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Io(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&yp(n,e,t,i,s,r,o,a)}function Vg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wg(n,e)&&(na(n,e)&&na(e,n)&&Xg(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Wr(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wr(n,e){return n.x===e.x&&n.y===e.y}function vp(n,e,t,i){let s=yl(Ht(n,e,t)),r=yl(Ht(n,e,i)),o=yl(Ht(t,i,n)),a=yl(Ht(t,i,e));return!!(s!==r&&o!==a||s===0&&_l(n,t,e)||r===0&&_l(n,i,e)||o===0&&_l(t,n,i)||a===0&&_l(t,e,i))}function _l(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yl(n){return n>0?1:n<0?-1:0}function Wg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&vp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function na(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Xg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function xp(n,e){let t=lu(n.i,n.x,n.y),i=lu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function yf(n,e,t,i){let s=lu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ia(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var cu=class{static triangulate(e,t,i=2){return Ig(e,t,i)}},Ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];vf(e),xf(i,e);let o=e.length;t.forEach(vf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,xf(i,t[c]);let a=cu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function vf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fn=class n extends Je{constructor(e=new Kn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:qg,b,v=!1,T,w,I,N;m&&(b=m.getSpacedPoints(h),v=!0,d=!1,T=m.computeFrenetFrames(h,!1),w=new A,I=new A,N=new A),d||(g=0,f=0,p=0,_=0);let S=a.extractPoints(l),M=S.shape,D=S.holes;if(!Ns.isClockWise(M)){M=M.reverse();for(let ne=0,ie=D.length;ne<ie;ne++){let te=D[ne];Ns.isClockWise(te)&&(D[ne]=te.reverse())}}function L(ne){let te=10000000000000001e-36,se=ne[0];for(let z=1;z<=ne.length;z++){let $=z%ne.length,re=ne[$],fe=re.x-se.x,Ie=re.y-se.y,R=fe*fe+Ie*Ie,x=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(se.x),Math.abs(se.y)),V=te*x*x;if(R<=V){ne.splice($,1),z--;continue}se=re}}L(M),D.forEach(L);let k=D.length,O=M;for(let ne=0;ne<k;ne++){let ie=D[ne];M=M.concat(ie)}function H(ne,ie,te){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ie,te)}let Q=M.length;function F(ne,ie,te){let se,z,$,re=ne.x-ie.x,fe=ne.y-ie.y,Ie=te.x-ne.x,R=te.y-ne.y,x=re*re+fe*fe,V=re*R-fe*Ie;if(Math.abs(V)>Number.EPSILON){let W=Math.sqrt(x),oe=Math.sqrt(Ie*Ie+R*R),J=ie.x-fe/W,Ce=ie.y+re/W,ge=te.x-R/oe,Oe=te.y+Ie/oe,Be=((ge-J)*R-(Oe-Ce)*Ie)/(re*R-fe*Ie);se=J+re*Be-ne.x,z=Ce+fe*Be-ne.y;let _e=se*se+z*z;if(_e<=2)return new le(se,z);$=Math.sqrt(_e/2)}else{let W=!1;re>Number.EPSILON?Ie>Number.EPSILON&&(W=!0):re<-Number.EPSILON?Ie<-Number.EPSILON&&(W=!0):Math.sign(fe)===Math.sign(R)&&(W=!0),W?(se=-fe,z=re,$=Math.sqrt(x)):(se=re,z=fe,$=Math.sqrt(x/2))}return new le(se/$,z/$)}let ee=[];for(let ne=0,ie=O.length,te=ie-1,se=ne+1;ne<ie;ne++,te++,se++)te===ie&&(te=0),se===ie&&(se=0),ee[ne]=F(O[ne],O[te],O[se]);let ue=[],pe,De=ee.concat();for(let ne=0,ie=k;ne<ie;ne++){let te=D[ne];pe=[];for(let se=0,z=te.length,$=z-1,re=se+1;se<z;se++,$++,re++)$===z&&($=0),re===z&&(re=0),pe[se]=F(te[se],te[$],te[re]);ue.push(pe),De=De.concat(pe)}let q;if(g===0)q=Ns.triangulateShape(O,D);else{let ne=[],ie=[];for(let te=0;te<g;te++){let se=te/g,z=f*Math.cos(se*Math.PI/2),$=p*Math.sin(se*Math.PI/2)+_;for(let re=0,fe=O.length;re<fe;re++){let Ie=H(O[re],ee[re],$);be(Ie.x,Ie.y,-z),se===0&&ne.push(Ie)}for(let re=0,fe=k;re<fe;re++){let Ie=D[re];pe=ue[re];let R=[];for(let x=0,V=Ie.length;x<V;x++){let W=H(Ie[x],pe[x],$);be(W.x,W.y,-z),se===0&&R.push(W)}se===0&&ie.push(R)}}q=Ns.triangulateShape(ne,ie)}let Se=q.length,me=p+_;for(let ne=0;ne<Q;ne++){let ie=d?H(M[ne],De[ne],me):M[ne];v?(I.copy(T.normals[0]).multiplyScalar(ie.x),w.copy(T.binormals[0]).multiplyScalar(ie.y),N.copy(b[0]).add(I).add(w),be(N.x,N.y,N.z)):be(ie.x,ie.y,0)}for(let ne=1;ne<=h;ne++)for(let ie=0;ie<Q;ie++){let te=d?H(M[ie],De[ie],me):M[ie];v?(I.copy(T.normals[ne]).multiplyScalar(te.x),w.copy(T.binormals[ne]).multiplyScalar(te.y),N.copy(b[ne]).add(I).add(w),be(N.x,N.y,N.z)):be(te.x,te.y,u/h*ne)}for(let ne=g-1;ne>=0;ne--){let ie=ne/g,te=f*Math.cos(ie*Math.PI/2),se=p*Math.sin(ie*Math.PI/2)+_;for(let z=0,$=O.length;z<$;z++){let re=H(O[z],ee[z],se);be(re.x,re.y,u+te)}for(let z=0,$=D.length;z<$;z++){let re=D[z];pe=ue[z];for(let fe=0,Ie=re.length;fe<Ie;fe++){let R=H(re[fe],pe[fe],se);v?be(R.x,R.y+b[h-1].y,b[h-1].x+te):be(R.x,R.y,u+te)}}}Y(),Z();function Y(){let ne=s.length/3;if(d){let ie=0,te=Q*ie;for(let se=0;se<Se;se++){let z=q[se];ae(z[2]+te,z[1]+te,z[0]+te)}ie=h+g*2,te=Q*ie;for(let se=0;se<Se;se++){let z=q[se];ae(z[0]+te,z[1]+te,z[2]+te)}}else{for(let ie=0;ie<Se;ie++){let te=q[ie];ae(te[2],te[1],te[0])}for(let ie=0;ie<Se;ie++){let te=q[ie];ae(te[0]+Q*h,te[1]+Q*h,te[2]+Q*h)}}i.addGroup(ne,s.length/3-ne,0)}function Z(){let ne=s.length/3,ie=0;ce(O,ie),ie+=O.length;for(let te=0,se=D.length;te<se;te++){let z=D[te];ce(z,ie),ie+=z.length}i.addGroup(ne,s.length/3-ne,1)}function ce(ne,ie){let te=ne.length;for(;--te>=0;){let se=te,z=te-1;z<0&&(z=ne.length-1);for(let $=0,re=h+g*2;$<re;$++){let fe=Q*$,Ie=Q*($+1),R=ie+se+fe,x=ie+z+fe,V=ie+z+Ie,W=ie+se+Ie;Ue(R,x,V,W)}}}function be(ne,ie,te){c.push(ne),c.push(ie),c.push(te)}function ae(ne,ie,te){Re(ne),Re(ie),Re(te);let se=s.length/3,z=y.generateTopUV(i,s,se-3,se-2,se-1);P(z[0]),P(z[1]),P(z[2])}function Ue(ne,ie,te,se){Re(ne),Re(ie),Re(se),Re(ie),Re(te),Re(se);let z=s.length/3,$=y.generateSideWallUV(i,s,z-6,z-3,z-2,z-1);P($[0]),P($[1]),P($[3]),P($[1]),P($[2]),P($[3])}function Re(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function P(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $g(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bl[s.type]().fromJSON(s)),new n(i,e.options)}},qg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new le(r,o),new le(a,c),new le(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new le(o,1-c),new le(l,1-u),new le(d,1-p),new le(_,1-m)]:[new le(a,1-c),new le(h,1-u),new le(f,1-p),new le(g,1-m)]}};function $g(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ds=class n extends Je{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new A,d=new le,f=new A,p=new A,_=new A,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let b=i+y*h*s,v=Math.sin(b),T=Math.cos(b);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);let I=c[3*w+0]*v,N=c[3*w+1],S=c[3*w+0]*T;l.push(I,N,S)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let v=b+y*e.length,T=v,w=v+e.length,I=v+e.length+1,N=v+1;r.push(T,w,N),r.push(I,N,w)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ai=class n extends Je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let b=0;b<l;b++){let v=b*u-r;p.push(v,-y,0),_.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let b=y+l*m,v=y+l*(m+1),T=y+1+l*(m+1),w=y+1+l*m;f.push(b,v,w),f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xr=class n extends Je{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new A,p=new le;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let y=m+g,b=y,v=y+i+1,T=y+i+2,w=y+1;a.push(b,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _n=class n extends Je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,d=new A,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let y=[],b=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+v,1-b),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let b=h[m][y+1],v=h[m][y],T=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&f.push(b,v,w),(m!==i-1||c<Math.PI)&&f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yt=class n extends Je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let _=p/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var sa=class n extends Je{constructor(e=new Qo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,c=new A,l=new le,h=new A,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function _(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),m()}function g(b){h=e.getPointAt(b/t,h);let v=o.normals[b],T=o.binormals[b];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,N=Math.sin(I),S=-Math.cos(I);c.x=S*v.x+N*T.x,c.y=S*v.y+N*T.y,c.z=S*v.z+N*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let T=(s+1)*(b-1)+(v-1),w=(s+1)*b+(v-1),I=(s+1)*b+v,N=(s+1)*(b-1)+v;p.push(T,w,N),p.push(w,I,N)}}function y(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)l.x=b/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ra=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new A,r=new A;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let p=d,_=d+f;p<_;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),y=a.getX(p+(g+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,y),bf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),bf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var He=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hl=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=e,a=2*t-i;break;case su:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case iu:o=e,c=2*i-t;break;case su:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[l+T]+b*o[c+T]+v*o[u+T];return r}},Vl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Wl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Zg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=El;var fs=class extends Bn{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Uo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Xl.prototype.ValueTypeName="color";var Yl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Yl.prototype.ValueTypeName="number";var ql=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},aa=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Bn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Uo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};$l.prototype.ValueTypeName="vector";var Zl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bp=new Zl,Kl=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},la=class extends Yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},eu=new mt,Mf=new A,Sf=new A,Jl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ef=new mt,Co=new A,tu=new A,hu=class extends Jl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Co.setFromMatrixPosition(e.matrixWorld),i.position.copy(Co),tu.copy(i.position),tu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(tu),i.updateMatrixWorld(),s.makeTranslation(-Co.x,-Co.y,-Co.z),Ef.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef,i.coordinateSystem,i.reversedDepth)}},Ri=class extends Yr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ca=class extends Go{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Jl{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Lu="\\[\\]\\.:\\/",Kg=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",Jg="[^"+Lu.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Du),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),n_=new RegExp("^"+jg+Qg+e_+t_+"$"),i_=["material","materials","bones","map"],du=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(e){let t=n_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=du;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CM=new Float32Array(1);var Tf=new mt,ha=class{constructor(e,t,i=0,s=1/0){this.ray=new Xi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,i=[]){return fu(e,this,i,t),i.sort(wf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fu(e[s],this,i,t);return i.sort(wf),i}};function wf(n,e){return n.distance-e.distance}function fu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)fu(r[o],e,t,!0)}}var qr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ua=class extends bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Nu(n,e,t,i){let s=s_(i);switch(t){case Su:return n*e;case mc:return n*e/s.components*s.byteLength;case gc:return n*e/s.components*s.byteLength;case Tu:return n*e*2/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case Eu:return n*e*3/s.components*s.byteLength;case Jn:return n*e*4/s.components*s.byteLength;case yc:return n*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case bc:return Math.max(n,8)*Math.max(e,8)/2;case Sc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hc:case zc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s_(n){switch(n){case pi:case vu:return{byteLength:1,components:1};case $r:case xu:case Zr:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case ys:case dc:case mi:return{byteLength:4,components:1};case bu:case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function o_(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l_=`#ifdef USE_ALPHAHASH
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
#endif`,c_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,__=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x_=`#ifdef USE_IRIDESCENCE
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
#endif`,b_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I_=`#define PI 3.141592653589793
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
} // validated`,P_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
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
}`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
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
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sy=`PhysicalMaterial material;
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
#endif`,ry=`struct PhysicalMaterial {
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
}`,oy=`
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,my=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,Sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cy=`#ifdef USE_NORMALMAP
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
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,By=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:a_,alphahash_pars_fragment:l_,alphamap_fragment:c_,alphamap_pars_fragment:h_,alphatest_fragment:u_,alphatest_pars_fragment:d_,aomap_fragment:f_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:__,beginnormal_vertex:y_,bsdfs:v_,iridescence_fragment:x_,bumpmap_pars_fragment:b_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:T_,color_fragment:w_,color_pars_fragment:A_,color_pars_vertex:R_,color_vertex:C_,common:I_,cube_uv_reflection_fragment:P_,defaultnormal_vertex:L_,displacementmap_pars_vertex:D_,displacementmap_vertex:N_,emissivemap_fragment:U_,emissivemap_pars_fragment:O_,colorspace_fragment:F_,colorspace_pars_fragment:B_,envmap_fragment:k_,envmap_common_pars_fragment:H_,envmap_pars_fragment:z_,envmap_pars_vertex:G_,envmap_physical_pars_fragment:Q_,envmap_vertex:V_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:Y_,fog_pars_fragment:q_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:Z_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:J_,lights_pars_begin:j_,lights_toon_fragment:ey,lights_toon_pars_fragment:ty,lights_phong_fragment:ny,lights_phong_pars_fragment:iy,lights_physical_fragment:sy,lights_physical_pars_fragment:ry,lights_fragment_begin:oy,lights_fragment_maps:ay,lights_fragment_end:ly,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:dy,map_fragment:fy,map_pars_fragment:py,map_particle_fragment:my,map_particle_pars_fragment:gy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:yy,morphinstance_vertex:vy,morphcolor_vertex:xy,morphnormal_vertex:by,morphtarget_pars_vertex:My,morphtarget_vertex:Sy,normal_fragment_begin:Ey,normal_fragment_maps:Ty,normal_pars_fragment:wy,normal_pars_vertex:Ay,normal_vertex:Ry,normalmap_pars_fragment:Cy,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Dy,opaque_fragment:Ny,packing:Uy,premultiplied_alpha_fragment:Oy,project_vertex:Fy,dithering_fragment:By,dithering_pars_fragment:ky,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Gy,shadowmap_pars_vertex:Vy,shadowmap_vertex:Wy,shadowmask_pars_fragment:Xy,skinbase_vertex:Yy,skinning_pars_vertex:qy,skinning_vertex:$y,skinnormal_vertex:Zy,specularmap_fragment:Ky,specularmap_pars_fragment:Jy,tonemapping_fragment:jy,tonemapping_pars_fragment:Qy,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:d1,depth_frag:f1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:_1,linedashed_vert:y1,linedashed_frag:v1,meshbasic_vert:x1,meshbasic_frag:b1,meshlambert_vert:M1,meshlambert_frag:S1,meshmatcap_vert:E1,meshmatcap_frag:T1,meshnormal_vert:w1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:I1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:N1,points_frag:U1,shadow_vert:O1,shadow_frag:F1,sprite_vert:B1,sprite_frag:k1},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ii={basic:{uniforms:cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:cn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:cn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:cn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:cn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:cn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:cn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:cn([Ee.common,Ee.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:cn([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ii.physical={uniforms:cn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var $c={r:0,b:0,g:0},Js=new $n,H1=new mt;function z1(n,e,t,i,s,r,o){let a=new We(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1,T=p(b);T===null?m(a,c):T&&T.isColor&&(m(T,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,v){let T=p(v);T&&(T.isCubeTexture||T.mapping===da)?(h===void 0&&(h=new Ge(new gt(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ks(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(v.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Js)),h.material.toneMapped=pt.getTransfer(T.colorSpace)!==Et,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ge(new Ai(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ks(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pt.getTransfer(T.colorSpace)!==Et,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,v){b.getRGB($c,Iu(n)),i.buffers.color.setClear($c.r,$c.g,$c.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:_,addToRenderList:g,dispose:y}}function G1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,D,B,L,k){let O=!1,H=u(L,B,D);r!==H&&(r=H,l(r.object)),O=f(M,L,B,k),O&&p(M,L,B,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(M,D,B,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,D,B){let L=B.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let O=k[D.id];O===void 0&&(O={},k[D.id]=O);let H=O[L];return H===void 0&&(H=d(c()),O[L]=H),H}function d(M){let D=[],B=[],L=[];for(let k=0;k<t;k++)D[k]=0,B[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,D,B,L){let k=r.attributes,O=D.attributes,H=0,Q=B.getAttributes();for(let F in Q)if(Q[F].location>=0){let ue=k[F],pe=O[F];if(pe===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),ue===void 0||ue.attribute!==pe||pe&&ue.data!==pe.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function p(M,D,B,L){let k={},O=D.attributes,H=0,Q=B.getAttributes();for(let F in Q)if(Q[F].location>=0){let ue=O[F];ue===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let pe={};pe.attribute=ue,ue&&ue.data&&(pe.data=ue.data),k[F]=pe,H++}r.attributes=k,r.attributesNum=H,r.index=L}function _(){let M=r.newAttributes;for(let D=0,B=M.length;D<B;D++)M[D]=0}function g(M){m(M,0)}function m(M,D){let B=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;B[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),k[M]!==D&&(n.vertexAttribDivisor(M,D),k[M]=D)}function y(){let M=r.newAttributes,D=r.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==M[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function b(M,D,B,L,k,O,H){H===!0?n.vertexAttribIPointer(M,D,B,k,O):n.vertexAttribPointer(M,D,B,L,k,O)}function v(M,D,B,L){_();let k=L.attributes,O=B.getAttributes(),H=D.defaultAttributeValues;for(let Q in O){let F=O[Q];if(F.location>=0){let ee=k[Q];if(ee===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),ee!==void 0){let ue=ee.normalized,pe=ee.itemSize,De=e.get(ee);if(De===void 0)continue;let q=De.buffer,Se=De.type,me=De.bytesPerElement,Y=Se===n.INT||Se===n.UNSIGNED_INT||ee.gpuType===dc;if(ee.isInterleavedBufferAttribute){let Z=ee.data,ce=Z.stride,be=ee.offset;if(Z.isInstancedInterleavedBuffer){for(let ae=0;ae<F.locationSize;ae++)m(F.location+ae,Z.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<F.locationSize;ae++)g(F.location+ae);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ae=0;ae<F.locationSize;ae++)b(F.location+ae,pe/F.locationSize,Se,ue,ce*me,(be+pe/F.locationSize*ae)*me,Y)}else{if(ee.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z,ee.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Z=0;Z<F.locationSize;Z++)g(F.location+Z);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Z=0;Z<F.locationSize;Z++)b(F.location+Z,pe/F.locationSize,Se,ue,pe*me,pe/F.locationSize*Z*me,Y)}}else if(H!==void 0){let ue=H[Q];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(F.location,ue);break;case 3:n.vertexAttrib3fv(F.location,ue);break;case 4:n.vertexAttrib4fv(F.location,ue);break;default:n.vertexAttrib1fv(F.location,ue)}}}}y()}function T(){N();for(let M in i){let D=i[M];for(let B in D){let L=D[B];for(let k in L)h(L[k].object),delete L[k];delete D[B]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let B in D){let L=D[B];for(let k in L)h(L[k].object),delete L[k];delete D[B]}delete i[M.id]}function I(M){for(let D in i){let B=i[D];if(B[M.id]===void 0)continue;let L=B[M.id];for(let k in L)h(L[k].object),delete L[k];delete B[M.id]}}function N(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function V1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Jn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let N=I===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==pi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==mi&&!N)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function X1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new $t,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,b=y*4,v=m.clippingState||null;c.value=v,v=h(p,d,b,f);for(let T=0;T!==b;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,v=f;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Y1(n){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=qs:a===hc&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===hc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Il(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Qr=4,Mp=[.125,.215,.35,.446,.526,.582],er=20,Uu=new ca,Sp=new We,Ou=null,Fu=0,Bu=0,ku=!1,Qs=(1+Math.sqrt(5))/2,jr=1/Qs,Ep=[new A(-Qs,jr,0),new A(Qs,jr,0),new A(-jr,0,Qs),new A(jr,0,Qs),new A(0,Qs,-jr),new A(0,Qs,jr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],q1=new A,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=q1}=r;Ou=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Bu=this._renderer.getActiveMipmapLevel(),ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ou,Fu,Bu),this._renderer.xr.enabled=ku,e.scissorTest=!1,Zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ou=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Bu=this._renderer.getActiveMipmapLevel(),ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Zr,format:Jn,colorSpace:Fs,depthBuffer:!1},s=Tp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$1(r)),this._blurMaterial=Z1(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Uu)}_sceneToCubeUV(e,t,i,s,r){let c=new rn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sp),u.toneMapping=$i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new It({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new Ge(new gt,_),m=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,m=!0):(_.color.copy(Sp),m=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;Zc(s,v*T,b>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===qs||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Zc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Uu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ep[(s-r-1)%Ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*er-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let m=[],y=0;for(let I=0;I<er;++I){let N=I/_,S=Math.exp(-N*N/2);m.push(S),I===0?y+=S:I<g&&(y+=2*S)}for(let I=0;I<m.length;I++)m[I]=m[I]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let v=this._sizeLods[s],T=3*v*(s>b-Qr?s-b+Qr:0),w=4*(this._cubeSize-v);Zc(t,T,w,3*v,2*v),c.setRenderTarget(t),c.render(u,Uu)}};function $1(n){let e=[],t=[],i=[],s=n,r=n-Qr+1+Mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Qr?c=Mp[o-n+Qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*f),b=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let w=0;w<f;w++){let I=w%3*2/3-1,N=w>2?0:-1,S=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];y.set(S,_*p*w),b.set(d,g*p*w);let M=[w,w,w,w,w,w];v.set(M,m*p*w)}let T=new Je;T.setAttribute("position",new Xt(y,_)),T.setAttribute("uv",new Xt(b,g)),T.setAttribute("faceIndex",new Xt(v,m)),e.push(T),s>Qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tp(n,e,t){let i=new Mi(n,e,t);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Z1(n,e,t){let i=new Float32Array(er),s=new A(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function wp(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ap(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function K1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===cc||c===hc,h=c===qs||c===$s;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new to(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new to(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function J1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j1(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let b=0,v=y.length;b<v;b+=3){let T=y[b+0],w=y[b+1],I=y[b+2];d.push(T,w,w,I,I,T)}}else if(p!==void 0){let y=p.array;_=p.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let T=b+0,w=b+1,I=b+2;d.push(T,w,w,I,I,T)}}else return;let g=new(Cu(d)?zo:Ho)(d,1);g.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Q1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),t.update(f,i,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function u(d,f,p,_){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*_[y];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tv(n,e,t){let i=new WeakMap,s=new St;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*T*4*u),I=new ko(w,v,T,u);I.type=mi,I.needsUpdate=!0;let N=b*4;for(let M=0;M<u;M++){let D=g[M],B=m[M],L=y[M],k=v*T*4*M;for(let O=0;O<D.count;O++){let H=O*N;f===!0&&(s.fromBufferAttribute(D,O),w[k+H+0]=s.x,w[k+H+1]=s.y,w[k+H+2]=s.z,w[k+H+3]=0),p===!0&&(s.fromBufferAttribute(B,O),w[k+H+4]=s.x,w[k+H+5]=s.y,w[k+H+6]=s.z,w[k+H+7]=0),_===!0&&(s.fromBufferAttribute(L,O),w[k+H+8]=s.x,w[k+H+9]=s.y,w[k+H+10]=s.z,w[k+H+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new le(v,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Yp=new gn,Rp=new $o(1,1),qp=new ko,$p=new Rl,Zp=new Vo,Cp=[],Ip=[],Pp=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);function no(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jc(n,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;Dp.set(i),n.uniformMatrix2fv(this.addr,!1,Dp),Jt(t,i)}}function lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;Lp.set(i),n.uniformMatrix3fv(this.addr,!1,Lp),Jt(t,i)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;Pp.set(i),n.uniformMatrix4fv(this.addr,!1,Pp),Jt(t,i)}}function hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rp.compareFunction=wu,r=Rp):r=Yp,t.setTexture2D(e||r,s)}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$p,s)}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Zp,s)}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qp,s)}function Mv(n){switch(n){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return bv}}function Sv(n,e){n.uniform1fv(this.addr,e)}function Ev(n,e){let t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function Tv(n,e){let t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function wv(n,e){let t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function Av(n,e){let t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rv(n,e){let t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cv(n,e){let t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Iv(n,e){n.uniform1iv(this.addr,e)}function Pv(n,e){n.uniform2iv(this.addr,e)}function Lv(n,e){n.uniform3iv(this.addr,e)}function Dv(n,e){n.uniform4iv(this.addr,e)}function Nv(n,e){n.uniform1uiv(this.addr,e)}function Uv(n,e){n.uniform2uiv(this.addr,e)}function Ov(n,e){n.uniform3uiv(this.addr,e)}function Fv(n,e){n.uniform4uiv(this.addr,e)}function Bv(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yp,r[o])}function kv(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$p,r[o])}function Hv(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zp,r[o])}function zv(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qp,r[o])}function Gv(n){switch(n){case 5126:return Sv;case 35664:return Ev;case 35665:return Tv;case 35666:return wv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Uv;case 36295:return Ov;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return zv}}var zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gv(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function Np(n,e){n.seq.push(e),n.map[e.id]=e}function Vv(n,e,t){let i=n.name,s=i.length;for(Hu.lastIndex=0;;){let r=Hu.exec(i),o=Hu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Np(t,l===void 0?new zu(a,n,e):new Gu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Vu(a),Np(t,u)),t=u}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Vv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Up(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Wv=37297,Xv=0;function Yv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Op=new tt;function qv(n){pt._getMatrix(Op,pt.workingColorSpace,n);let e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Oo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yv(n.getShaderSource(e),a)}else return r}function $v(n,e){let t=qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zv(n,e){let t;switch(e){case Zf:t="Linear";break;case Kf:t="Reinhard";break;case Jf:t="Cineon";break;case lc:t="ACESFilmic";break;case Qf:t="AgX";break;case ep:t="Neutral";break;case jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new A;function Kv(){pt.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function jv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ya(n){return n!==""}function Bp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(n){return n.replace(ex,nx)}var tx=new Map;function nx(n,e){let t=it[e];if(t===void 0){let i=tx.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wu(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(n){return n.replace(ix,sx)}function sx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function rx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function ox(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case $s:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function lx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case $f:e="ENVMAP_BLENDING_ADD";break}return e}function cx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function hx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=rx(t),l=ox(t),h=ax(t),u=lx(t),d=cx(t),f=Jv(t),p=jv(r),_=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ya).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(g=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?it.tonemapping_pars_fragment:"",t.toneMapping!==$i?Zv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,$v("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),o=Wu(o),o=Bp(o,t),o=kp(o,t),a=Wu(a),a=Bp(a,t),a=kp(a,t),o=Hp(o),a=Hp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+g+o,v=y+m+a,T=Up(s,s.VERTEX_SHADER,b),w=Up(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(D){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(w)||"",O=B.trim(),H=L.trim(),Q=k.trim(),F=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,w);else{let ue=Fp(s,T,"vertex"),pe=Fp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+ue+`
`+pe)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||Q==="")&&(ee=!1);ee&&(D.diagnostics={runnable:F,programLog:O,vertexShader:{log:H,prefix:g},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(T),s.deleteShader(w),N=new eo(s,_),S=Qv(s,_)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Wv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var ux=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yu(e),t.set(e,i)),i}},Yu=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function dx(n,e,t,i,s,r,o){let a=new kr,c=new Xu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,D,B,L){let k=B.fog,O=L.geometry,H=S.isMeshStandardMaterial?B.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),F=Q&&Q.mapping===da?Q.image.height:null,ee=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ue=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=ue!==void 0?ue.length:0,De=0;O.morphAttributes.position!==void 0&&(De=1),O.morphAttributes.normal!==void 0&&(De=2),O.morphAttributes.color!==void 0&&(De=3);let q,Se,me,Y;if(ee){let xt=Ii[ee];q=xt.vertexShader,Se=xt.fragmentShader}else q=S.vertexShader,Se=S.fragmentShader,c.update(S),me=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let Z=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),be=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,Ue=!!S.map,Re=!!S.matcap,P=!!Q,ne=!!S.aoMap,ie=!!S.lightMap,te=!!S.bumpMap,se=!!S.normalMap,z=!!S.displacementMap,$=!!S.emissiveMap,re=!!S.metalnessMap,fe=!!S.roughnessMap,Ie=S.anisotropy>0,R=S.clearcoat>0,x=S.dispersion>0,V=S.iridescence>0,W=S.sheen>0,oe=S.transmission>0,J=Ie&&!!S.anisotropyMap,Ce=R&&!!S.clearcoatMap,ge=R&&!!S.clearcoatNormalMap,Oe=R&&!!S.clearcoatRoughnessMap,Be=V&&!!S.iridescenceMap,_e=V&&!!S.iridescenceThicknessMap,Ae=W&&!!S.sheenColorMap,$e=W&&!!S.sheenRoughnessMap,ze=!!S.specularMap,Te=!!S.specularColorMap,nt=!!S.specularIntensityMap,U=oe&&!!S.transmissionMap,xe=oe&&!!S.thicknessMap,Me=!!S.gradientMap,Ne=!!S.alphaMap,ye=S.alphaTest>0,he=!!S.alphaHash,ke=!!S.extensions,je=$i;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(je=n.toneMapping);let Lt={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:Se,defines:S.defines,customVertexShaderID:me,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:be,instancingColor:be&&L.instanceColor!==null,instancingMorph:be&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fs,alphaToCoverage:!!S.alphaToCoverage,map:Ue,matcap:Re,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:F,aoMap:ne,lightMap:ie,bumpMap:te,normalMap:se,displacementMap:d&&z,emissiveMap:$,normalMapObjectSpace:se&&S.normalMapType===sp,normalMapTangentSpace:se&&S.normalMapType===qc,metalnessMap:re,roughnessMap:fe,anisotropy:Ie,anisotropyMap:J,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:ge,clearcoatRoughnessMap:Oe,dispersion:x,iridescence:V,iridescenceMap:Be,iridescenceThicknessMap:_e,sheen:W,sheenColorMap:Ae,sheenRoughnessMap:$e,specularMap:ze,specularColorMap:Te,specularIntensityMap:nt,transmission:oe,transmissionMap:U,thicknessMap:xe,gradientMap:Me,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ye,alphaHash:he,combine:S.combine,mapUv:Ue&&_(S.map.channel),aoMapUv:ne&&_(S.aoMap.channel),lightMapUv:ie&&_(S.lightMap.channel),bumpMapUv:te&&_(S.bumpMap.channel),normalMapUv:se&&_(S.normalMap.channel),displacementMapUv:z&&_(S.displacementMap.channel),emissiveMapUv:$&&_(S.emissiveMap.channel),metalnessMapUv:re&&_(S.metalnessMap.channel),roughnessMapUv:fe&&_(S.roughnessMap.channel),anisotropyMapUv:J&&_(S.anisotropyMap.channel),clearcoatMapUv:Ce&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:$e&&_(S.sheenRoughnessMap.channel),specularMapUv:ze&&_(S.specularMap.channel),specularColorMapUv:Te&&_(S.specularColorMap.channel),specularIntensityMapUv:nt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:xe&&_(S.thicknessMap.channel),alphaMapUv:Ne&&_(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(se||Ie),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ue||Ne),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Ue&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:$&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ht,flipSided:S.side===Zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=p[S.type],D;if(M){let B=Ii[M];D=mp.clone(B.uniforms)}else D=S.uniforms;return D}function T(S,M){let D;for(let B=0,L=h.length;B<L;B++){let k=h[B];if(k.cacheKey===M){D=k,++D.usedTimes;break}}return D===void 0&&(D=new hx(n,M,S,r),h.push(D)),D}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:N}}function fx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,p,_,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||px),i.length>1&&i.sort(d||Gp),s.length>1&&s.sort(d||Gp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function mx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vp,n.set(i,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new We};break;case"SpotLight":t={position:new A,direction:new A,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function _x(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yx=0;function vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xx(n){let e=new gx,t=_x(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);let s=new A,r=new mt,o=new mt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,y=0,b=0,v=0,T=0,w=0,I=0;l.sort(vx);for(let S=0,M=l.length;S<M;S++){let D=l[S],B=D.color,L=D.intensity,k=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*L,u+=B.g*L,d+=B.b*L;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],L);I++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,F=t.get(D);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=D.shadow.matrix,y++}i.directional[f]=H,f++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(B).multiplyScalar(L),H.distance=k,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[_]=H;let Q=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,Q.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[_]=Q.matrix,D.castShadow){let F=t.get(D);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=O,v++}_++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(B).multiplyScalar(L),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=H,g++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let Q=D.shadow,F=t.get(D);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,F.shadowCameraNear=Q.camera.near,F.shadowCameraFar=Q.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=D.shadow.matrix,b++}i.point[p]=H,p++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(L),H.groundColor.copy(D.groundColor).multiplyScalar(L),i.hemi[m]=H,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==f||N.pointLength!==p||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==m||N.numDirectionalShadows!==y||N.numPointShadows!==b||N.numSpotShadows!==v||N.numSpotMaps!==T||N.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,N.directionalLength=f,N.pointLength=p,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=m,N.numDirectionalShadows=y,N.numPointShadows=b,N.numSpotShadows=v,N.numSpotMaps=T,N.numLightProbes=I,i.version=yx++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let b=l[m];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Wp(n){let e=new xx(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function bx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wp(n),e.set(s,[a])):r>=o.length?(a=new Wp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function Ex(n,e,t){let i=new zr,s=new le,r=new le,o=new St,a=new Hl({depthPacking:ip}),c=new zl,l={},h=t.maxTextureSize,u={[Vi]:Zt,[Zt]:Vi,[ht]:ht},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Je;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let m=this.type;this.render=function(w,I,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==Ci&&this.type===Ci,k=m===Ci&&this.type!==Ci;for(let O=0,H=w.length;O<H;O++){let Q=w[O],F=Q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ee=F.getFrameExtents();if(s.multiply(ee),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,F.mapSize.y=r.y)),F.map===null||L===!0||k===!0){let pe=this.type!==Ci?{minFilter:En,magFilter:En}:{};F.map!==null&&F.map.dispose(),F.map=new Mi(s.x,s.y,pe),F.map.texture.name=Q.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let ue=F.getViewportCount();for(let pe=0;pe<ue;pe++){let De=F.getViewport(pe);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),B.viewport(o),F.updateMatrices(Q,pe),i=F.getFrustum(),v(I,N,F.camera,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Ci&&y(F,N),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,D)};function y(w,I){let N=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(I,null,N,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(I,null,N,f,_,null)}function b(w,I,N,S){let M=null,D=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=N.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=M.uuid,L=I.uuid,k=l[B];k===void 0&&(k={},l[B]=k);let O=k[L];O===void 0&&(O=M.clone(),k[L]=O,I.addEventListener("dispose",T)),M=O}if(M.visible=I.visible,M.wireframe=I.wireframe,S===Ci?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=N}return M}function v(w,I,N,S,M){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ci)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let L=e.update(w),k=w.material;if(Array.isArray(k)){let O=L.groups;for(let H=0,Q=O.length;H<Q;H++){let F=O[H],ee=k[F.materialIndex];if(ee&&ee.visible){let ue=b(w,ee,S,M);w.onBeforeShadow(n,w,I,N,L,ue,F),n.renderBufferDirect(N,null,L,ue,w,F),w.onAfterShadow(n,w,I,N,L,ue,F)}}}else if(k.visible){let O=b(w,k,S,M);w.onBeforeShadow(n,w,I,N,L,O,null),n.renderBufferDirect(N,null,L,O,w,null),w.onAfterShadow(n,w,I,N,L,O,null)}}let B=w.children;for(let L=0,k=B.length;L<k;L++)v(B[L],I,N,S,M)}function T(w){w.target.removeEventListener("dispose",T);for(let N in l){let S=l[N],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Tx={[ec]:tc,[nc]:rc,[ic]:oc,[Us]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:Us};function wx(n,e){function t(){let U=!1,xe=new St,Me=null,Ne=new St(0,0,0,0);return{setMask:function(ye){Me!==ye&&!U&&(n.colorMask(ye,ye,ye,ye),Me=ye)},setLocked:function(ye){U=ye},setClear:function(ye,he,ke,je,Lt){Lt===!0&&(ye*=je,he*=je,ke*=je),xe.set(ye,he,ke,je),Ne.equals(xe)===!1&&(n.clearColor(ye,he,ke,je),Ne.copy(xe))},reset:function(){U=!1,Me=null,Ne.set(-1,0,0,0)}}}function i(){let U=!1,xe=!1,Me=null,Ne=null,ye=null;return{setReversed:function(he){if(xe!==he){let ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let je=ye;ye=null,this.setClear(je)}},getReversed:function(){return xe},setTest:function(he){he?Z(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(he){Me!==he&&!U&&(n.depthMask(he),Me=he)},setFunc:function(he){if(xe&&(he=Tx[he]),Ne!==he){switch(he){case ec:n.depthFunc(n.NEVER);break;case tc:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=he}},setLocked:function(he){U=he},setClear:function(he){ye!==he&&(xe&&(he=1-he),n.clearDepth(he),ye=he)},reset:function(){U=!1,Me=null,Ne=null,ye=null,xe=!1}}}function s(){let U=!1,xe=null,Me=null,Ne=null,ye=null,he=null,ke=null,je=null,Lt=null;return{setTest:function(xt){U||(xt?Z(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(xt){xe!==xt&&!U&&(n.stencilMask(xt),xe=xt)},setFunc:function(xt,Ui,vi){(Me!==xt||Ne!==Ui||ye!==vi)&&(n.stencilFunc(xt,Ui,vi),Me=xt,Ne=Ui,ye=vi)},setOp:function(xt,Ui,vi){(he!==xt||ke!==Ui||je!==vi)&&(n.stencilOp(xt,Ui,vi),he=xt,ke=Ui,je=vi)},setLocked:function(xt){U=xt},setClear:function(xt){Lt!==xt&&(n.clearStencil(xt),Lt=xt)},reset:function(){U=!1,xe=null,Me=null,Ne=null,ye=null,he=null,ke=null,je=null,Lt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,b=null,v=null,T=null,w=null,I=new We(0,0,0),N=0,S=!1,M=null,D=null,B=null,L=null,k=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=Q>=1):F.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=Q>=2);let ee=null,ue={},pe=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),q=new St().fromArray(pe),Se=new St().fromArray(De);function me(U,xe,Me,Ne){let ye=new Uint8Array(4),he=n.createTexture();n.bindTexture(U,he),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<Me;ke++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(xe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return he}let Y={};Y[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Us),te(!1),se(pu),Z(n.CULL_FACE),ne(qi);function Z(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ce(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function be(U,xe){return u[U]!==xe?(n.bindFramebuffer(U,xe),u[U]=xe,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xe),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function ae(U,xe){let Me=f,Ne=!1;if(U){Me=d.get(xe),Me===void 0&&(Me=[],d.set(xe,Me));let ye=U.textures;if(Me.length!==ye.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ke=ye.length;he<ke;he++)Me[he]=n.COLOR_ATTACHMENT0+he;Me.length=ye.length,Ne=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Me)}function Ue(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let Re={[hs]:n.FUNC_ADD,[If]:n.FUNC_SUBTRACT,[Pf]:n.FUNC_REVERSE_SUBTRACT};Re[Lf]=n.MIN,Re[Df]=n.MAX;let P={[Nf]:n.ZERO,[Uf]:n.ONE,[Of]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Ff]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[Vf]:n.CONSTANT_COLOR,[Wf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(U,xe,Me,Ne,ye,he,ke,je,Lt,xt){if(U===qi){_===!0&&(ce(n.BLEND),_=!1);return}if(_===!1&&(Z(n.BLEND),_=!0),U!==Cf){if(U!==g||xt!==S){if((m!==hs||v!==hs)&&(n.blendEquation(n.FUNC_ADD),m=hs,v=hs),xt)switch(U){case Wi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tn:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,T=null,w=null,I.set(0,0,0),N=0,g=U,S=xt}return}ye=ye||xe,he=he||Me,ke=ke||Ne,(xe!==m||ye!==v)&&(n.blendEquationSeparate(Re[xe],Re[ye]),m=xe,v=ye),(Me!==y||Ne!==b||he!==T||ke!==w)&&(n.blendFuncSeparate(P[Me],P[Ne],P[he],P[ke]),y=Me,b=Ne,T=he,w=ke),(je.equals(I)===!1||Lt!==N)&&(n.blendColor(je.r,je.g,je.b,Lt),I.copy(je),N=Lt),g=U,S=!1}function ie(U,xe){U.side===ht?ce(n.CULL_FACE):Z(n.CULL_FACE);let Me=U.side===Zt;xe&&(Me=!Me),te(Me),U.blending===Wi&&U.transparent===!1?ne(qi):ne(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ne=U.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function se(U){U!==Af?(Z(n.CULL_FACE),U!==D&&(U===pu?n.cullFace(n.BACK):U===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),D=U}function z(U){U!==B&&(H&&n.lineWidth(U),B=U)}function $(U,xe,Me){U?(Z(n.POLYGON_OFFSET_FILL),(L!==xe||k!==Me)&&(n.polygonOffset(xe,Me),L=xe,k=Me)):ce(n.POLYGON_OFFSET_FILL)}function re(U){U?Z(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function fe(U){U===void 0&&(U=n.TEXTURE0+O-1),ee!==U&&(n.activeTexture(U),ee=U)}function Ie(U,xe,Me){Me===void 0&&(ee===null?Me=n.TEXTURE0+O-1:Me=ee);let Ne=ue[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},ue[Me]=Ne),(Ne.type!==U||Ne.texture!==xe)&&(ee!==Me&&(n.activeTexture(Me),ee=Me),n.bindTexture(U,xe||Y[U]),Ne.type=U,Ne.texture=xe)}function R(){let U=ue[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(U){q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function $e(U){Se.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Se.copy(U))}function ze(U,xe){let Me=l.get(xe);Me===void 0&&(Me=new WeakMap,l.set(xe,Me));let Ne=Me.get(U);Ne===void 0&&(Ne=n.getUniformBlockIndex(xe,U.name),Me.set(U,Ne))}function Te(U,xe){let Ne=l.get(xe).get(U);c.get(xe)!==Ne&&(n.uniformBlockBinding(xe,Ne,U.__bindingPointIndex),c.set(xe,Ne))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,ue={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,b=null,v=null,T=null,w=null,I=new We(0,0,0),N=0,S=!1,M=null,D=null,B=null,L=null,k=null,q.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ce,bindFramebuffer:be,drawBuffers:ae,useProgram:Ue,setBlending:ne,setMaterial:ie,setFlipSided:te,setCullFace:se,setLineWidth:z,setPolygonOffset:$,setScissorTest:re,activeTexture:fe,bindTexture:Ie,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:V,texImage2D:Be,texImage3D:_e,updateUBOMapping:ze,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Oe,texSubImage2D:W,texSubImage3D:oe,compressedTexSubImage2D:J,compressedTexSubImage3D:Ce,scissor:Ae,viewport:$e,reset:nt}}function Ax(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,x){return f?new OffscreenCanvas(R,x):Bo("canvas")}function _(R,x,V){let W=1,oe=Ie(R);if((oe.width>V||oe.height>V)&&(W=V/Math.max(oe.width,oe.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(W*oe.width),Ce=Math.floor(W*oe.height);u===void 0&&(u=p(J,Ce));let ge=x?p(J,Ce):u;return ge.width=J,ge.height=Ce,ge.getContext("2d").drawImage(R,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+J+"x"+Ce+")."),ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,x,V,W,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=x;if(x===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8)),x===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),x===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8)),x===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),x===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),x===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),x===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),x===n.RGBA){let Ce=oe?Oo:pt.getTransfer(W);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=Ce===Et?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(R,x){let V;return R?x===null||x===ys||x===Kr?V=n.DEPTH24_STENCIL8:x===mi?V=n.DEPTH32F_STENCIL8:x===$r&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ys||x===Kr?V=n.DEPTH_COMPONENT24:x===mi?V=n.DEPTH_COMPONENT32F:x===$r&&(V=n.DEPTH_COMPONENT16),V}function T(R,x){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==En&&R.minFilter!==ui?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function w(R){let x=R.target;x.removeEventListener("dispose",w),N(x),x.isVideoTexture&&h.delete(x)}function I(R){let x=R.target;x.removeEventListener("dispose",I),M(x)}function N(R){let x=i.get(R);if(x.__webglInit===void 0)return;let V=R.source,W=d.get(V);if(W){let oe=W[x.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(R),Object.keys(W).length===0&&d.delete(V)}i.remove(R)}function S(R){let x=i.get(R);n.deleteTexture(x.__webglTexture);let V=R.source,W=d.get(V);delete W[x.__cacheKey],o.memory.textures--}function M(R){let x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let oe=0;oe<x.__webglFramebuffer[W].length;oe++)n.deleteFramebuffer(x.__webglFramebuffer[W][oe]);else n.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)n.deleteFramebuffer(x.__webglFramebuffer[W]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let V=R.textures;for(let W=0,oe=V.length;W<oe;W++){let J=i.get(V[W]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(V[W])}i.remove(R)}let D=0;function B(){D=0}function L(){let R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function k(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function O(R,x){let V=i.get(R);if(R.isVideoTexture&&re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let W=R.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,R,x);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+x)}function H(R,x){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Y(V,R,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+x)}function Q(R,x){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Y(V,R,x);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+x)}function F(R,x){let V=i.get(R);if(R.version>0&&V.__version!==R.version){Z(V,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+x)}let ee={[Os]:n.REPEAT,[Wt]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},ue={[En]:n.NEAREST,[tp]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},pe={[rp]:n.NEVER,[up]:n.ALWAYS,[op]:n.LESS,[wu]:n.LEQUAL,[ap]:n.EQUAL,[hp]:n.GEQUAL,[lp]:n.GREATER,[cp]:n.NOTEQUAL};function De(R,x){if(x.type===mi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ui||x.magFilter===uc||x.magFilter===fa||x.magFilter===_s||x.minFilter===ui||x.minFilter===uc||x.minFilter===fa||x.minFilter===_s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ee[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ee[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ee[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ue[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===En||x.minFilter!==fa&&x.minFilter!==_s||x.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function q(R,x){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",w));let W=x.source,oe=d.get(W);oe===void 0&&(oe={},d.set(W,oe));let J=k(x);if(J!==R.__cacheKey){oe[J]===void 0&&(oe[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[J].usedTimes++;let Ce=oe[R.__cacheKey];Ce!==void 0&&(oe[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(x)),R.__cacheKey=J,R.__webglTexture=oe[J].texture}return V}function Se(R,x,V){return Math.floor(Math.floor(R/V)/x)}function me(R,x,V,W){let J=R.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,V,W,x.data);else{J.sort((_e,Ae)=>_e.start-Ae.start);let Ce=0;for(let _e=1;_e<J.length;_e++){let Ae=J[Ce],$e=J[_e],ze=Ae.start+Ae.count,Te=Se($e.start,x.width,4),nt=Se(Ae.start,x.width,4);$e.start<=ze+1&&Te===nt&&Se($e.start+$e.count-1,x.width,4)===Te?Ae.count=Math.max(Ae.count,$e.start+$e.count-Ae.start):(++Ce,J[Ce]=$e)}J.length=Ce+1;let ge=n.getParameter(n.UNPACK_ROW_LENGTH),Oe=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let _e=0,Ae=J.length;_e<Ae;_e++){let $e=J[_e],ze=Math.floor($e.start/4),Te=Math.ceil($e.count/4),nt=ze%x.width,U=Math.floor(ze/x.width),xe=Te,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,nt,U,xe,Me,V,W,x.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function Y(R,x,V){let W=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=n.TEXTURE_3D);let oe=q(R,x),J=x.source;t.bindTexture(W,R.__webglTexture,n.TEXTURE0+V);let Ce=i.get(J);if(J.version!==Ce.__version||oe===!0){t.activeTexture(n.TEXTURE0+V);let ge=pt.getPrimaries(pt.workingColorSpace),Oe=x.colorSpace===Zi?null:pt.getPrimaries(x.colorSpace),Be=x.colorSpace===Zi||ge===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let _e=_(x.image,!1,s.maxTextureSize);_e=fe(x,_e);let Ae=r.convert(x.format,x.colorSpace),$e=r.convert(x.type),ze=b(x.internalFormat,Ae,$e,x.colorSpace,x.isVideoTexture);De(W,x);let Te,nt=x.mipmaps,U=x.isVideoTexture!==!0,xe=Ce.__version===void 0||oe===!0,Me=J.dataReady,Ne=T(x,_e);if(x.isDepthTexture)ze=v(x.format===Jr,x.type),xe&&(U?t.texStorage2D(n.TEXTURE_2D,1,ze,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,ze,_e.width,_e.height,0,Ae,$e,null));else if(x.isDataTexture)if(nt.length>0){U&&xe&&t.texStorage2D(n.TEXTURE_2D,Ne,ze,nt[0].width,nt[0].height);for(let ye=0,he=nt.length;ye<he;ye++)Te=nt[ye],U?Me&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Te.width,Te.height,Ae,$e,Te.data):t.texImage2D(n.TEXTURE_2D,ye,ze,Te.width,Te.height,0,Ae,$e,Te.data);x.generateMipmaps=!1}else U?(xe&&t.texStorage2D(n.TEXTURE_2D,Ne,ze,_e.width,_e.height),Me&&me(x,_e,Ae,$e)):t.texImage2D(n.TEXTURE_2D,0,ze,_e.width,_e.height,0,Ae,$e,_e.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ze,nt[0].width,nt[0].height,_e.depth);for(let ye=0,he=nt.length;ye<he;ye++)if(Te=nt[ye],x.format!==Jn)if(Ae!==null)if(U){if(Me)if(x.layerUpdates.size>0){let ke=Nu(Te.width,Te.height,x.format,x.type);for(let je of x.layerUpdates){let Lt=Te.data.subarray(je*ke/Te.data.BYTES_PER_ELEMENT,(je+1)*ke/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,je,Te.width,Te.height,1,Ae,Lt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,Te.width,Te.height,_e.depth,Ae,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,ze,Te.width,Te.height,_e.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,Te.width,Te.height,_e.depth,Ae,$e,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,ze,Te.width,Te.height,_e.depth,0,Ae,$e,Te.data)}else{U&&xe&&t.texStorage2D(n.TEXTURE_2D,Ne,ze,nt[0].width,nt[0].height);for(let ye=0,he=nt.length;ye<he;ye++)Te=nt[ye],x.format!==Jn?Ae!==null?U?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Me&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Te.width,Te.height,Ae,$e,Te.data):t.texImage2D(n.TEXTURE_2D,ye,ze,Te.width,Te.height,0,Ae,$e,Te.data)}else if(x.isDataArrayTexture)if(U){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ze,_e.width,_e.height,_e.depth),Me)if(x.layerUpdates.size>0){let ye=Nu(_e.width,_e.height,x.format,x.type);for(let he of x.layerUpdates){let ke=_e.data.subarray(he*ye/_e.data.BYTES_PER_ELEMENT,(he+1)*ye/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,_e.width,_e.height,1,Ae,$e,ke)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,$e,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,_e.width,_e.height,_e.depth,0,Ae,$e,_e.data);else if(x.isData3DTexture)U?(xe&&t.texStorage3D(n.TEXTURE_3D,Ne,ze,_e.width,_e.height,_e.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,$e,_e.data)):t.texImage3D(n.TEXTURE_3D,0,ze,_e.width,_e.height,_e.depth,0,Ae,$e,_e.data);else if(x.isFramebufferTexture){if(xe)if(U)t.texStorage2D(n.TEXTURE_2D,Ne,ze,_e.width,_e.height);else{let ye=_e.width,he=_e.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(n.TEXTURE_2D,ke,ze,ye,he,0,Ae,$e,null),ye>>=1,he>>=1}}else if(nt.length>0){if(U&&xe){let ye=Ie(nt[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ze,ye.width,ye.height)}for(let ye=0,he=nt.length;ye<he;ye++)Te=nt[ye],U?Me&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Ae,$e,Te):t.texImage2D(n.TEXTURE_2D,ye,ze,Ae,$e,Te);x.generateMipmaps=!1}else if(U){if(xe){let ye=Ie(_e);t.texStorage2D(n.TEXTURE_2D,Ne,ze,ye.width,ye.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,$e,_e)}else t.texImage2D(n.TEXTURE_2D,0,ze,Ae,$e,_e);g(x)&&m(W),Ce.__version=J.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Z(R,x,V){if(x.image.length!==6)return;let W=q(R,x),oe=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let J=i.get(oe);if(oe.version!==J.__version||W===!0){t.activeTexture(n.TEXTURE0+V);let Ce=pt.getPrimaries(pt.workingColorSpace),ge=x.colorSpace===Zi?null:pt.getPrimaries(x.colorSpace),Oe=x.colorSpace===Zi||Ce===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Be=x.isCompressedTexture||x.image[0].isCompressedTexture,_e=x.image[0]&&x.image[0].isDataTexture,Ae=[];for(let he=0;he<6;he++)!Be&&!_e?Ae[he]=_(x.image[he],!0,s.maxCubemapSize):Ae[he]=_e?x.image[he].image:x.image[he],Ae[he]=fe(x,Ae[he]);let $e=Ae[0],ze=r.convert(x.format,x.colorSpace),Te=r.convert(x.type),nt=b(x.internalFormat,ze,Te,x.colorSpace),U=x.isVideoTexture!==!0,xe=J.__version===void 0||W===!0,Me=oe.dataReady,Ne=T(x,$e);De(n.TEXTURE_CUBE_MAP,x);let ye;if(Be){U&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,nt,$e.width,$e.height);for(let he=0;he<6;he++){ye=Ae[he].mipmaps;for(let ke=0;ke<ye.length;ke++){let je=ye[ke];x.format!==Jn?ze!==null?U?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,je.width,je.height,ze,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,nt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,je.width,je.height,ze,Te,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,nt,je.width,je.height,0,ze,Te,je.data)}}}else{if(ye=x.mipmaps,U&&xe){ye.length>0&&Ne++;let he=Ie(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,nt,he.width,he.height)}for(let he=0;he<6;he++)if(_e){U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ae[he].width,Ae[he].height,ze,Te,Ae[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,nt,Ae[he].width,Ae[he].height,0,ze,Te,Ae[he].data);for(let ke=0;ke<ye.length;ke++){let Lt=ye[ke].image[he].image;U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,Lt.width,Lt.height,ze,Te,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,nt,Lt.width,Lt.height,0,ze,Te,Lt.data)}}else{U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Te,Ae[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,nt,ze,Te,Ae[he]);for(let ke=0;ke<ye.length;ke++){let je=ye[ke];U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,ze,Te,je.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,nt,ze,Te,je.image[he])}}}g(x)&&m(n.TEXTURE_CUBE_MAP),J.__version=oe.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function ce(R,x,V,W,oe,J){let Ce=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Oe=b(V.internalFormat,Ce,ge,V.colorSpace),Be=i.get(x),_e=i.get(V);if(_e.__renderTarget=x,!Be.__hasExternalTextures){let Ae=Math.max(1,x.width>>J),$e=Math.max(1,x.height>>J);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,J,Oe,Ae,$e,x.depth,0,Ce,ge,null):t.texImage2D(oe,J,Oe,Ae,$e,0,Ce,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),$(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,oe,_e.__webglTexture,0,z(x)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,oe,_e.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,x,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){let W=x.depthTexture,oe=W&&W.isDepthTexture?W.type:null,J=v(x.stencilBuffer,oe),Ce=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=z(x);$(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,J,x.width,x.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,J,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,J,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let W=x.textures;for(let oe=0;oe<W.length;oe++){let J=W[oe],Ce=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),Oe=b(J.internalFormat,Ce,ge,J.colorSpace),Be=z(x);V&&$(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Oe,x.width,x.height):$(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Oe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(x.depthTexture);W.__renderTarget=x,(!W.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);let oe=W.__webglTexture,J=z(x);if(x.depthTexture.format===Ur)$(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(x.depthTexture.format===Jr)$(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ue(R){let x=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let W=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){let oe=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",oe)};W.addEventListener("dispose",oe),x.__depthDisposeCallback=oe}x.__boundDepthTexture=W}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let W=R.texture.mipmaps;W&&W.length>0?ae(x.__webglFramebuffer[0],R):ae(x.__webglFramebuffer,R)}else if(V){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=n.createRenderbuffer(),be(x.__webglDepthbuffer[W],R,!1);else{let oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,J)}}else{let W=R.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),be(x.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(R,x,V){let W=i.get(R);x!==void 0&&ce(W.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ue(R)}function P(R){let x=R.texture,V=i.get(R),W=i.get(x);R.addEventListener("dispose",I);let oe=R.textures,J=R.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=x.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Oe=0;Oe<x.mipmaps.length;Oe++)V.__webglFramebuffer[ge][Oe]=n.createFramebuffer()}else V.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<x.mipmaps.length;ge++)V.__webglFramebuffer[ge]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ge=0,Oe=oe.length;ge<Oe;ge++){let Be=i.get(oe[ge]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&$(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let Oe=oe[ge];V.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);let Be=r.convert(Oe.format,Oe.colorSpace),_e=r.convert(Oe.type),Ae=b(Oe.internalFormat,Be,_e,Oe.colorSpace,R.isXRRenderTarget===!0),$e=z(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),be(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),De(n.TEXTURE_CUBE_MAP,x);for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0)for(let Oe=0;Oe<x.mipmaps.length;Oe++)ce(V.__webglFramebuffer[ge][Oe],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe);else ce(V.__webglFramebuffer[ge],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(x)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,Oe=oe.length;ge<Oe;ge++){let Be=oe[ge],_e=i.get(Be),Ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),De(Ae,Be),ce(V.__webglFramebuffer,R,Be,n.COLOR_ATTACHMENT0+ge,Ae,0),g(Be)&&m(Ae)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,W.__webglTexture),De(ge,x),x.mipmaps&&x.mipmaps.length>0)for(let Oe=0;Oe<x.mipmaps.length;Oe++)ce(V.__webglFramebuffer[Oe],R,x,n.COLOR_ATTACHMENT0,ge,Oe);else ce(V.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,ge,0);g(x)&&m(ge),t.unbindTexture()}R.depthBuffer&&Ue(R)}function ne(R){let x=R.textures;for(let V=0,W=x.length;V<W;V++){let oe=x[V];if(g(oe)){let J=y(R),Ce=i.get(oe).__webglTexture;t.bindTexture(J,Ce),m(J),t.unbindTexture()}}}let ie=[],te=[];function se(R){if(R.samples>0){if($(R)===!1){let x=R.textures,V=R.width,W=R.height,oe=n.COLOR_BUFFER_BIT,J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),ge=x.length>1;if(ge)for(let Be=0;Be<x.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Oe=R.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Be=0;Be<x.length;Be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]);let _e=i.get(x[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,V,W,0,0,V,W,oe,n.NEAREST),c===!0&&(ie.length=0,te.length=0,ie.push(n.COLOR_ATTACHMENT0+Be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ie.push(J),te.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Be=0;Be<x.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]);let _e=i.get(x[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function z(R){return Math.min(s.maxSamples,R.samples)}function $(R){let x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function re(R){let x=o.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function fe(R,x){let V=R.colorSpace,W=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Fs&&V!==Zi&&(pt.getTransfer(V)===Et?(W!==Jn||oe!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function Ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=B,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=F,this.rebindTextures=Re,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=$}function Rx(n,e){function t(i,s=Zi){let r,o=pt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vu)return n.BYTE;if(i===xu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===Su)return n.ALPHA;if(i===Eu)return n.RGB;if(i===Jn)return n.RGBA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===Tu)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===_a)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===xc||i===bc||i===Mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===Ec||i===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===Ec)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Oc||i===Fc||i===Bc||i===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===zc||i===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Wc||i===Xc||i===Yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tn({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new qu,m={},y=t.getContextAttributes(),b=null,v=null,T=[],w=[],I=new le,N=null,S=new rn;S.viewport=new St;let M=new rn;M.viewport=new St;let D=[S,M],B=new jl,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=T[Y];return Z===void 0&&(Z=new Hr,T[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=T[Y];return Z===void 0&&(Z=new Hr,T[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=T[Y];return Z===void 0&&(Z=new Hr,T[Y]=Z),Z.getHandSpace()};function O(Y){let Z=w.indexOf(Y.inputSource);if(Z===-1)return;let ce=T[Z];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,l||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<T.length;Y++){let Z=w[Y];Z!==null&&(w[Y]=null,T[Y].disconnect(Z))}L=null,k=null,g.reset();for(let Y in m)delete m[Y];e.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,be=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?Jr:Ur,be=y.stencil?Kr:ys);let Ue={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Mi(d.textureWidth,d.textureHeight,{format:Jn,type:pi,depthTexture:new $o(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Mi(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Y){for(let Z=0;Z<Y.removed.length;Z++){let ce=Y.removed[Z],be=w.indexOf(ce);be>=0&&(w[be]=null,T[be].disconnect(ce))}for(let Z=0;Z<Y.added.length;Z++){let ce=Y.added[Z],be=w.indexOf(ce);if(be===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=w.length){w.push(ce),be=Ue;break}else if(w[Ue]===null){w[Ue]=ce,be=Ue;break}if(be===-1)break}let ae=T[be];ae&&ae.connect(ce)}}let F=new A,ee=new A;function ue(Y,Z,ce){F.setFromMatrixPosition(Z.matrixWorld),ee.setFromMatrixPosition(ce.matrixWorld);let be=F.distanceTo(ee),ae=Z.projectionMatrix.elements,Ue=ce.projectionMatrix.elements,Re=ae[14]/(ae[10]-1),P=ae[14]/(ae[10]+1),ne=(ae[9]+1)/ae[5],ie=(ae[9]-1)/ae[5],te=(ae[8]-1)/ae[0],se=(Ue[8]+1)/Ue[0],z=Re*te,$=Re*se,re=be/(-te+se),fe=re*-te;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(fe),Y.translateZ(re),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ae[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ie=Re+re,R=P+re,x=z-fe,V=$+(be-fe),W=ne*P/R*Ie,oe=ie*P/R*Ie;Y.projectionMatrix.makePerspective(x,V,W,oe,Ie,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pe(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,ce=Y.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),B.near=M.near=S.near=Z,B.far=M.far=S.far=ce,(L!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,k=B.far),B.layers.mask=Y.layers.mask|6,S.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;let be=Y.parent,ae=B.cameras;pe(B,be);for(let Ue=0;Ue<ae.length;Ue++)pe(ae[Ue],be);ae.length===2?ue(B,S,M):B.projectionMatrix.copy(S.projectionMatrix),De(Y,B,be)};function De(Y,Z,ce){ce===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let q=null;function Se(Y,Z){if(h=Z.getViewerPose(l||o),p=Z,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let be=!1;ce.length!==B.cameras.length&&(B.cameras.length=0,be=!0);for(let P=0;P<ce.length;P++){let ne=ce[P],ie=null;if(f!==null)ie=f.getViewport(ne);else{let se=u.getViewSubImage(d,ne);ie=se.viewport,P===0&&(e.setRenderTargetTextures(v,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(v))}let te=D[P];te===void 0&&(te=new rn,te.layers.enable(P),te.viewport=new St,D[P]=te),te.matrix.fromArray(ne.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ne.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ie.x,ie.y,ie.width,ie.height),P===0&&(B.matrix.copy(te.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),be===!0&&B.cameras.push(te)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let P=u.getDepthInformation(ce[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<ce.length;P++){let ne=ce[P].camera;if(ne){let ie=m[ne];ie||(ie=new Zo,m[ne]=ie);let te=u.getCameraImage(ne);ie.sourceTexture=te}}}}for(let ce=0;ce<T.length;ce++){let be=w[ce],ae=T[ce];be!==null&&ae!==void 0&&ae.update(be,Z,l||o)}q&&q(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let me=new Xp;me.setAnimationLoop(Se),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},js=new $n,Px=new mt;function Lx(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Iu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,js.copy(v),js.x*=-1,js.y*=-1,js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(js)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let v=b.program;i.uniformBlockBinding(y,v)}function l(y,b){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let b=u();y.__bindingPointIndex=b;let v=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,I=v.length;w<I;w++){let N=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=N.length;S<M;S++){let D=N[S];if(f(D,w,S,T)===!0){let B=D.__offset,L=Array.isArray(D.value)?D.value:[D.value],k=0;for(let O=0;O<L.length;O++){let H=L[O],Q=_(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,B+k,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,b,v,T){let w=y.value,I=b+"_"+v;if(T[I]===void 0)return typeof w=="number"||typeof w=="boolean"?T[I]=w:T[I]=w.clone(),!0;{let N=T[I];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return T[I]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function p(y){let b=y.uniforms,v=0,T=16;for(let I=0,N=b.length;I<N;I++){let S=Array.isArray(b[I])?b[I]:[b[I]];for(let M=0,D=S.length;M<D;M++){let B=S[M],L=Array.isArray(B.value)?B.value:[B.value];for(let k=0,O=L.length;k<O;k++){let H=L[k],Q=_(H),F=v%T,ee=F%Q.boundary,ue=F+ee;v+=ee,ue!==0&&T-ue<Q.storage&&(v+=T-ue),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=Q.storage}}}let w=v%T;return w>0&&(v+=T-w),y.__size=v,y.__cache={},this}function _(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Jc=class{constructor(e={}){let{canvas:t=dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Gt;let w=0,I=0,N=null,S=-1,M=null,D=new St,B=new St,L=null,k=new We(0),O=0,H=t.width,Q=t.height,F=1,ee=null,ue=null,pe=new St(0,0,H,Q),De=new St(0,0,H,Q),q=!1,Se=new zr,me=!1,Y=!1,Z=new mt,ce=new A,be=new St,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Re(){return N===null?F:1}let P=i;function ne(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let G="webgl2";if(P=ne(G,E),P===null)throw ne(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,te,se,z,$,re,fe,Ie,R,x,V,W,oe,J,Ce,ge,Oe,Be,_e,Ae,$e,ze,Te,nt;function U(){ie=new J1(P),ie.init(),ze=new Rx(P,ie),te=new W1(P,ie,e,ze),se=new wx(P,ie),te.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),z=new ev(P),$=new fx,re=new Ax(P,ie,se,$,te,ze,z),fe=new Y1(v),Ie=new K1(v),R=new o_(P),Te=new G1(P,R),x=new j1(P,R,z,Te),V=new nv(P,x,R,z),_e=new tv(P,te,re),ge=new X1($),W=new dx(v,fe,Ie,ie,te,Te,ge),oe=new Lx(v,$),J=new mx,Ce=new bx(ie),Be=new z1(v,fe,Ie,se,V,f,c),Oe=new Ex(v,V,te),nt=new Dx(P,z,te,se),Ae=new V1(P,ie,z),$e=new Q1(P,ie,z),z.programs=W.programs,v.capabilities=te,v.extensions=ie,v.properties=$,v.renderLists=J,v.shadowMap=Oe,v.state=se,v.info=z}U();let xe=new $u(v,P);this.xr=xe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(H,Q,!1))},this.getSize=function(E){return E.set(H,Q)},this.setSize=function(E,G,K=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Q=G,t.width=Math.floor(E*F),t.height=Math.floor(G*F),K===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(H*F,Q*F).floor()},this.setDrawingBufferSize=function(E,G,K){H=E,Q=G,F=K,t.width=Math.floor(E*K),t.height=Math.floor(G*K),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,G,K,j){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,G,K,j),se.viewport(D.copy(pe).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,G,K,j){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,G,K,j),se.scissor(B.copy(De).multiplyScalar(F).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(E){se.setScissorTest(q=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,K=!0){let j=0;if(E){let X=!1;if(N!==null){let ve=N.texture.format;X=ve===yc||ve===_c||ve===gc}if(X){let ve=N.texture.type,we=ve===pi||ve===ys||ve===$r||ve===Kr||ve===fc||ve===pc,Fe=Be.getClearColor(),Le=Be.getClearAlpha(),qe=Fe.r,Ze=Fe.g,Ve=Fe.b;we?(p[0]=qe,p[1]=Ze,p[2]=Ve,p[3]=Le,P.clearBufferuiv(P.COLOR,0,p)):(_[0]=qe,_[1]=Ze,_[2]=Ve,_[3]=Le,P.clearBufferiv(P.COLOR,0,_))}else j|=P.COLOR_BUFFER_BIT}G&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Be.dispose(),J.dispose(),Ce.dispose(),$.dispose(),fe.dispose(),Ie.dispose(),V.dispose(),Te.dispose(),nt.dispose(),W.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",vi),xe.removeEventListener("sessionend",Od),As.stop()};function Me(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=z.autoReset,G=Oe.enabled,K=Oe.autoUpdate,j=Oe.needsUpdate,X=Oe.type;U(),z.autoReset=E,Oe.enabled=G,Oe.autoUpdate=K,Oe.needsUpdate=j,Oe.type=X}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let G=E.target;G.removeEventListener("dispose",he),ke(G)}function ke(E){je(E),$.remove(E)}function je(E){let G=$.get(E).programs;G!==void 0&&(G.forEach(function(K){W.releaseProgram(K)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,K,j,X,ve){G===null&&(G=ae);let we=X.isMesh&&X.matrixWorld.determinant()<0,Fe=Dm(E,G,K,j,X);se.setMaterial(j,we);let Le=K.index,qe=1;if(j.wireframe===!0){if(Le=x.getWireframeAttribute(K),Le===void 0)return;qe=2}let Ze=K.drawRange,Ve=K.attributes.position,ct=Ze.start*qe,wt=(Ze.start+Ze.count)*qe;ve!==null&&(ct=Math.max(ct,ve.start*qe),wt=Math.min(wt,(ve.start+ve.count)*qe)),Le!==null?(ct=Math.max(ct,0),wt=Math.min(wt,Le.count)):Ve!=null&&(ct=Math.max(ct,0),wt=Math.min(wt,Ve.count));let zt=wt-ct;if(zt<0||zt===1/0)return;Te.setup(X,j,Fe,K,Le);let Dt,Ct=Ae;if(Le!==null&&(Dt=R.get(Le),Ct=$e,Ct.setIndex(Dt)),X.isMesh)j.wireframe===!0?(se.setLineWidth(j.wireframeLinewidth*Re()),Ct.setMode(P.LINES)):Ct.setMode(P.TRIANGLES);else if(X.isLine){let Ye=j.linewidth;Ye===void 0&&(Ye=1),se.setLineWidth(Ye*Re()),X.isLineSegments?Ct.setMode(P.LINES):X.isLineLoop?Ct.setMode(P.LINE_LOOP):Ct.setMode(P.LINE_STRIP)}else X.isPoints?Ct.setMode(P.POINTS):X.isSprite&&Ct.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,Bt=X._multiDrawCounts,_t=X._multiDrawCount,Pn=Le?R.get(Le).bytesPerElement:1,gr=$.get(j).currentProgram.getUniforms();for(let Ln=0;Ln<_t;Ln++)gr.setValue(P,"_gl_DrawID",Ln),Ct.render(Ye[Ln]/Pn,Bt[Ln])}else if(X.isInstancedMesh)Ct.renderInstances(ct,zt,X.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bt=Math.min(K.instanceCount,Ye);Ct.renderInstances(ct,zt,Bt)}else Ct.render(ct,zt)};function Lt(E,G,K){E.transparent===!0&&E.side===ht&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,Wa(E,G,K),E.side=Vi,E.needsUpdate=!0,Wa(E,G,K),E.side=ht):Wa(E,G,K)}this.compile=function(E,G,K=null){K===null&&(K=E),m=Ce.get(K),m.init(G),b.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),E!==K&&E.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let j=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){let Fe=ve[we];Lt(Fe,K,X),j.add(Fe)}else Lt(ve,K,X),j.add(ve)}),m=b.pop(),j},this.compileAsync=function(E,G,K=null){let j=this.compile(E,G,K);return new Promise(X=>{function ve(){if(j.forEach(function(we){$.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){X(E);return}setTimeout(ve,10)}ie.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let xt=null;function Ui(E){xt&&xt(E)}function vi(){As.stop()}function Od(){As.start()}let As=new Xp;As.setAnimationLoop(Ui),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(E){xt=E,xe.setAnimationLoop(E),E===null?As.stop():As.start()},xe.addEventListener("sessionstart",vi),xe.addEventListener("sessionend",Od),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,G,N),m=Ce.get(E,b.length),m.init(G),b.push(m),Z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Se.setFromProjectionMatrix(Z,hi,G.reversedDepth),Y=this.localClippingEnabled,me=ge.init(this.clippingPlanes,Y),g=J.get(E,y.length),g.init(),y.push(g),xe.enabled===!0&&xe.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&wh(ve,G,-1/0,v.sortObjects)}wh(E,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ee,ue),Ue=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ue&&Be.addToRenderList(g,E),this.info.render.frame++,me===!0&&ge.beginShadows();let K=m.state.shadowsArray;Oe.render(K,E,G),me===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(m.setupLights(),G.isArrayCamera){let ve=G.cameras;if(X.length>0)for(let we=0,Fe=ve.length;we<Fe;we++){let Le=ve[we];Bd(j,X,E,Le)}Ue&&Be.render(E);for(let we=0,Fe=ve.length;we<Fe;we++){let Le=ve[we];Fd(g,E,Le,Le.viewport)}}else X.length>0&&Bd(j,X,E,G),Ue&&Be.render(E),Fd(g,E,G);N!==null&&I===0&&(re.updateMultisampleRenderTarget(N),re.updateRenderTargetMipmap(N)),E.isScene===!0&&E.onAfterRender(v,E,G),Te.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],me===!0&&ge.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function wh(E,G,K,j){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Se.intersectsSprite(E)){j&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);let we=V.update(E),Fe=E.material;Fe.visible&&g.push(E,we,Fe,K,be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Se.intersectsObject(E))){let we=V.update(E),Fe=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),be.copy(we.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(Fe)){let Le=we.groups;for(let qe=0,Ze=Le.length;qe<Ze;qe++){let Ve=Le[qe],ct=Fe[Ve.materialIndex];ct&&ct.visible&&g.push(E,we,ct,K,be.z,Ve)}}else Fe.visible&&g.push(E,we,Fe,K,be.z,null)}}let ve=E.children;for(let we=0,Fe=ve.length;we<Fe;we++)wh(ve[we],G,K,j)}function Fd(E,G,K,j){let X=E.opaque,ve=E.transmissive,we=E.transparent;m.setupLightsView(K),me===!0&&ge.setGlobalState(v.clippingPlanes,K),j&&se.viewport(D.copy(j)),X.length>0&&Va(X,G,K),ve.length>0&&Va(ve,G,K),we.length>0&&Va(we,G,K),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Bd(E,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Mi(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Zr:pi,minFilter:_s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[j.id],we=j.viewport||D;ve.setSize(we.z*v.transmissionResolutionScale,we.w*v.transmissionResolutionScale);let Fe=v.getRenderTarget(),Le=v.getActiveCubeFace(),qe=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(k),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),Ue&&Be.render(K);let Ze=v.toneMapping;v.toneMapping=$i;let Ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),me===!0&&ge.setGlobalState(v.clippingPlanes,j),Va(E,K,j),re.updateMultisampleRenderTarget(ve),re.updateRenderTargetMipmap(ve),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let wt=0,zt=G.length;wt<zt;wt++){let Dt=G[wt],Ct=Dt.object,Ye=Dt.geometry,Bt=Dt.material,_t=Dt.group;if(Bt.side===ht&&Ct.layers.test(j.layers)){let Pn=Bt.side;Bt.side=Zt,Bt.needsUpdate=!0,kd(Ct,K,j,Ye,Bt,_t),Bt.side=Pn,Bt.needsUpdate=!0,ct=!0}}ct===!0&&(re.updateMultisampleRenderTarget(ve),re.updateRenderTargetMipmap(ve))}v.setRenderTarget(Fe,Le,qe),v.setClearColor(k,O),Ve!==void 0&&(j.viewport=Ve),v.toneMapping=Ze}function Va(E,G,K){let j=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ve=E.length;X<ve;X++){let we=E[X],Fe=we.object,Le=we.geometry,qe=we.group,Ze=we.material;Ze.allowOverride===!0&&j!==null&&(Ze=j),Fe.layers.test(K.layers)&&kd(Fe,G,K,Le,Ze,qe)}}function kd(E,G,K,j,X,ve){E.onBeforeRender(v,G,K,j,X,ve),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(v,G,K,j,E,ve),X.transparent===!0&&X.side===ht&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,v.renderBufferDirect(K,G,j,X,E,ve),X.side=Vi,X.needsUpdate=!0,v.renderBufferDirect(K,G,j,X,E,ve),X.side=ht):v.renderBufferDirect(K,G,j,X,E,ve),E.onAfterRender(v,G,K,j,X,ve)}function Wa(E,G,K){G.isScene!==!0&&(G=ae);let j=$.get(E),X=m.state.lights,ve=m.state.shadowsArray,we=X.state.version,Fe=W.getParameters(E,X.state,ve,G,K),Le=W.getProgramCacheKey(Fe),qe=j.programs;j.environment=E.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(E.isMeshStandardMaterial?Ie:fe).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",he),qe=new Map,j.programs=qe);let Ze=qe.get(Le);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===we)return zd(E,Fe),Ze}else Fe.uniforms=W.getUniforms(E),E.onBeforeCompile(Fe,v),Ze=W.acquireProgram(Fe,Le),qe.set(Le,Ze),j.uniforms=Fe.uniforms;let Ve=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ge.uniform),zd(E,Fe),j.needsLights=Um(E),j.lightsStateVersion=we,j.needsLights&&(Ve.ambientLightColor.value=X.state.ambient,Ve.lightProbe.value=X.state.probe,Ve.directionalLights.value=X.state.directional,Ve.directionalLightShadows.value=X.state.directionalShadow,Ve.spotLights.value=X.state.spot,Ve.spotLightShadows.value=X.state.spotShadow,Ve.rectAreaLights.value=X.state.rectArea,Ve.ltc_1.value=X.state.rectAreaLTC1,Ve.ltc_2.value=X.state.rectAreaLTC2,Ve.pointLights.value=X.state.point,Ve.pointLightShadows.value=X.state.pointShadow,Ve.hemisphereLights.value=X.state.hemi,Ve.directionalShadowMap.value=X.state.directionalShadowMap,Ve.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ve.spotShadowMap.value=X.state.spotShadowMap,Ve.spotLightMatrix.value=X.state.spotLightMatrix,Ve.spotLightMap.value=X.state.spotLightMap,Ve.pointShadowMap.value=X.state.pointShadowMap,Ve.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ze,j.uniformsList=null,Ze}function Hd(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=eo.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function zd(E,G){let K=$.get(E);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Dm(E,G,K,j,X){G.isScene!==!0&&(G=ae),re.resetTextureUnits();let ve=G.fog,we=j.isMeshStandardMaterial?G.environment:null,Fe=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fs,Le=(j.isMeshStandardMaterial?Ie:fe).get(j.envMap||we),qe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ze=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color,zt=$i;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(zt=v.toneMapping);let Dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=Dt!==void 0?Dt.length:0,Ye=$.get(j),Bt=m.state.lights;if(me===!0&&(Y===!0||E!==M)){let pn=E===M&&j.id===S;ge.setState(j,E,pn)}let _t=!1;j.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Bt.state.version||Ye.outputColorSpace!==Fe||X.isBatchedMesh&&Ye.batching===!1||!X.isBatchedMesh&&Ye.batching===!0||X.isBatchedMesh&&Ye.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ye.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ye.instancing===!1||!X.isInstancedMesh&&Ye.instancing===!0||X.isSkinnedMesh&&Ye.skinning===!1||!X.isSkinnedMesh&&Ye.skinning===!0||X.isInstancedMesh&&Ye.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ye.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ye.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ye.instancingMorph===!1&&X.morphTexture!==null||Ye.envMap!==Le||j.fog===!0&&Ye.fog!==ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==qe||Ye.vertexTangents!==Ze||Ye.morphTargets!==Ve||Ye.morphNormals!==ct||Ye.morphColors!==wt||Ye.toneMapping!==zt||Ye.morphTargetsCount!==Ct)&&(_t=!0):(_t=!0,Ye.__version=j.version);let Pn=Ye.currentProgram;_t===!0&&(Pn=Wa(j,G,X));let gr=!1,Ln=!1,yo=!1,kt=Pn.getUniforms(),Wn=Ye.uniforms;if(se.useProgram(Pn.program)&&(gr=!0,Ln=!0,yo=!0),j.id!==S&&(S=j.id,Ln=!0),gr||M!==E){se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),kt.setValue(P,"projectionMatrix",E.projectionMatrix),kt.setValue(P,"viewMatrix",E.matrixWorldInverse);let Sn=kt.map.cameraPosition;Sn!==void 0&&Sn.setValue(P,ce.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&kt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&kt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ln=!0,yo=!0)}if(X.isSkinnedMesh){kt.setOptional(P,X,"bindMatrix"),kt.setOptional(P,X,"bindMatrixInverse");let pn=X.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),kt.setValue(P,"boneTexture",pn.boneTexture,re))}X.isBatchedMesh&&(kt.setOptional(P,X,"batchingTexture"),kt.setValue(P,"batchingTexture",X._matricesTexture,re),kt.setOptional(P,X,"batchingIdTexture"),kt.setValue(P,"batchingIdTexture",X._indirectTexture,re),kt.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&kt.setValue(P,"batchingColorTexture",X._colorsTexture,re));let Xn=K.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&_e.update(X,K,Pn),(Ln||Ye.receiveShadow!==X.receiveShadow)&&(Ye.receiveShadow=X.receiveShadow,kt.setValue(P,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Wn.envMap.value=Le,Wn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Wn.envMapIntensity.value=G.environmentIntensity),Ln&&(kt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&Nm(Wn,yo),ve&&j.fog===!0&&oe.refreshFogUniforms(Wn,ve),oe.refreshMaterialUniforms(Wn,j,F,Q,m.state.transmissionRenderTarget[E.id]),eo.upload(P,Hd(Ye),Wn,re)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(eo.upload(P,Hd(Ye),Wn,re),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&kt.setValue(P,"center",X.center),kt.setValue(P,"modelViewMatrix",X.modelViewMatrix),kt.setValue(P,"normalMatrix",X.normalMatrix),kt.setValue(P,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let pn=j.uniformsGroups;for(let Sn=0,Ah=pn.length;Sn<Ah;Sn++){let Rs=pn[Sn];nt.update(Rs,Pn),nt.bind(Rs,Pn)}}return Pn}function Nm(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Um(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,G,K){let j=$.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$.get(E.texture).__webglTexture=G,$.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let K=$.get(E);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let Om=P.createFramebuffer();this.setRenderTarget=function(E,G=0,K=0){N=E,w=G,I=K;let j=!0,X=null,ve=!1,we=!1;if(E){let Le=$.get(E);if(Le.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Le.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(Le.__hasExternalTextures)re.rebindTextures(E,$.get(E.texture).__webglTexture,$.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(Le.__boundDepthTexture!==Ve){if(Ve!==null&&$.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);let Ze=$.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?X=Ze[G][K]:X=Ze[G],ve=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?X=$.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?X=Ze[K]:X=Ze,D.copy(E.viewport),B.copy(E.scissor),L=E.scissorTest}else D.copy(pe).multiplyScalar(F).floor(),B.copy(De).multiplyScalar(F).floor(),L=q;if(K!==0&&(X=Om),se.bindFramebuffer(P.FRAMEBUFFER,X)&&j&&se.drawBuffers(E,X),se.viewport(D),se.scissor(B),se.setScissorTest(L),ve){let Le=$.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,K)}else if(we){let Le=G;for(let qe=0;qe<E.textures.length;qe++){let Ze=$.get(E.textures[qe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,K,Le)}}else if(E!==null&&K!==0){let Le=$.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(E,G,K,j,X,ve,we,Fe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){se.bindFramebuffer(P.FRAMEBUFFER,Le);try{let qe=E.textures[Fe],Ze=qe.format,Ve=qe.type;if(!te.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-j&&K>=0&&K<=E.height-X&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Fe),P.readPixels(G,K,j,X,ze.convert(Ze),ze.convert(Ve),ve))}finally{let qe=N!==null?$.get(N).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,G,K,j,X,ve,we,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le)if(G>=0&&G<=E.width-j&&K>=0&&K<=E.height-X){se.bindFramebuffer(P.FRAMEBUFFER,Le);let qe=E.textures[Fe],Ze=qe.format,Ve=qe.type;if(!te.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ct),P.bufferData(P.PIXEL_PACK_BUFFER,ve.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Fe),P.readPixels(G,K,j,X,ze.convert(Ze),ze.convert(Ve),0);let wt=N!==null?$.get(N).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,wt);let zt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fp(P,zt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ve),P.deleteBuffer(ct),P.deleteSync(zt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,K=0){let j=Math.pow(2,-K),X=Math.floor(E.image.width*j),ve=Math.floor(E.image.height*j),we=G!==null?G.x:0,Fe=G!==null?G.y:0;re.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,we,Fe,X,ve),se.unbindTexture()};let Fm=P.createFramebuffer(),Bm=P.createFramebuffer();this.copyTextureToTexture=function(E,G,K=null,j=null,X=0,ve=null){ve===null&&(X!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let we,Fe,Le,qe,Ze,Ve,ct,wt,zt,Dt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(K!==null)we=K.max.x-K.min.x,Fe=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,qe=K.min.x,Ze=K.min.y,Ve=K.isBox3?K.min.z:0;else{let Xn=Math.pow(2,-X);we=Math.floor(Dt.width*Xn),Fe=Math.floor(Dt.height*Xn),E.isDataArrayTexture?Le=Dt.depth:E.isData3DTexture?Le=Math.floor(Dt.depth*Xn):Le=1,qe=0,Ze=0,Ve=0}j!==null?(ct=j.x,wt=j.y,zt=j.z):(ct=0,wt=0,zt=0);let Ct=ze.convert(G.format),Ye=ze.convert(G.type),Bt;G.isData3DTexture?(re.setTexture3D(G,0),Bt=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(re.setTexture2DArray(G,0),Bt=P.TEXTURE_2D_ARRAY):(re.setTexture2D(G,0),Bt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let _t=P.getParameter(P.UNPACK_ROW_LENGTH),Pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),gr=P.getParameter(P.UNPACK_SKIP_PIXELS),Ln=P.getParameter(P.UNPACK_SKIP_ROWS),yo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);let kt=E.isDataArrayTexture||E.isData3DTexture,Wn=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Xn=$.get(E),pn=$.get(G),Sn=$.get(Xn.__renderTarget),Ah=$.get(pn.__renderTarget);se.bindFramebuffer(P.READ_FRAMEBUFFER,Sn.__webglFramebuffer),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ah.__webglFramebuffer);for(let Rs=0;Rs<Le;Rs++)kt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(E).__webglTexture,X,Ve+Rs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(G).__webglTexture,ve,zt+Rs)),P.blitFramebuffer(qe,Ze,we,Fe,ct,wt,we,Fe,P.DEPTH_BUFFER_BIT,P.NEAREST);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||$.has(E)){let Xn=$.get(E),pn=$.get(G);se.bindFramebuffer(P.READ_FRAMEBUFFER,Fm),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Bm);for(let Sn=0;Sn<Le;Sn++)kt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xn.__webglTexture,X,Ve+Sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xn.__webglTexture,X),Wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,ve,zt+Sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,ve),X!==0?P.blitFramebuffer(qe,Ze,we,Fe,ct,wt,we,Fe,P.COLOR_BUFFER_BIT,P.NEAREST):Wn?P.copyTexSubImage3D(Bt,ve,ct,wt,zt+Sn,qe,Ze,we,Fe):P.copyTexSubImage2D(Bt,ve,ct,wt,qe,Ze,we,Fe);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Wn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Bt,ve,ct,wt,zt,we,Fe,Le,Ct,Ye,Dt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Bt,ve,ct,wt,zt,we,Fe,Le,Ct,Dt.data):P.texSubImage3D(Bt,ve,ct,wt,zt,we,Fe,Le,Ct,Ye,Dt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ve,ct,wt,we,Fe,Ct,Ye,Dt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ve,ct,wt,Dt.width,Dt.height,Ct,Dt.data):P.texSubImage2D(P.TEXTURE_2D,ve,ct,wt,we,Fe,Ct,Ye,Dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,_t),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ln),P.pixelStorei(P.UNPACK_SKIP_IMAGES,yo),ve===0&&G.generateMipmaps&&P.generateMipmap(Bt),se.unbindTexture()},this.initRenderTarget=function(E){$.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),se.unbindTexture()},this.resetState=function(){w=0,I=0,N=null,se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Kp={type:"change"},Ju={type:"start"},jp={type:"end"},Qc=new Xi,Jp=new $t,Nx=Math.cos(70*Zs.DEG2RAD),jt=new A,An=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ku=1e-6,eh=class extends ua{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new qn,this._lastTargetPosition=new A,this._quat=new qn().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new A,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new A,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ox.bind(this),this._onPointerDown=Ux.bind(this),this._onPointerUp=Fx.bind(this),this._onContextMenu=Wx.bind(this),this._onMouseWheel=Hx.bind(this),this._onKeyDown=zx.bind(this),this._onTouchStart=Gx.bind(this),this._onTouchMove=Vx.bind(this),this._onMouseDown=Bx.bind(this),this._onMouseMove=kx.bind(this),this._interceptControlDown=Xx.bind(this),this._interceptControlUp=Yx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kp),this.update(),this.state=Rt.NONE}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=jt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new A(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qc.origin.copy(this.object.position),Qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qc.direction))<Nx?this.object.lookAt(this.target):(Jp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qc.intersectPlane(Jp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ku||this._lastTargetPosition.distanceToSquared(this.target)>Ku?(this.dispatchEvent(Kp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?An/60*this.autoRotateSpeed*e:An/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ux(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ox(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Fx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jp),this.state=Rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Bx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Rt.DOLLY;break;case ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Rt.ROTATE}break;case ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Ju)}function kx(n){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Hx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(n.preventDefault(),this.dispatchEvent(Ju),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(jp))}function zx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Gx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Rt.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Rt.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Ju)}function Vx(n){switch(this._trackPointer(n),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Rt.NONE}}function Wx(n){this.enabled!==!1&&n.preventDefault()}function Xx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var th=class extends Bs{constructor(){super();let e=new gt;e.deleteAttribute("uv");let t=new He({side:Zt}),i=new He,s=new Ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Un(e,i,6),a=new vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ge(e,io(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ge(e,io(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ge(e,io(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ge(e,io(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ge(e,io(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ge(e,io(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function io(n){return new oa({color:0,emissive:16777215,emissiveIntensity:n})}var Qp=[{value:"38.90",unit:"m",label:"Overall length",zh:"机长"},{value:"35.80",unit:"m",label:"Wingspan",zh:"翼展"},{value:"11.95",unit:"m",label:"Tail height",zh:"全机高"},{value:"4,075–5,555",unit:"km",label:"Range · STD / ER",zh:"航程"}],Pi=[{id:"comac",index:"01",name:"COMAC Prototype",zh:"商飞原型",note:"B-001A · 2017",accent:"#13a592",swatch:"linear-gradient(135deg,#0f8c83 0%,#0b6f9d 46%,#eef4f5 47%,#eef4f5 100%)"},{id:"chinaEastern",index:"02",name:"China Eastern",zh:"中国东方航空",note:"B-919A · 2022",accent:"#2f6fb5",swatch:"linear-gradient(135deg,#d32236 0%,#d32236 21%,#1f5194 22%,#1f5194 43%,#f3f6f7 44%,#f3f6f7 100%)"},{id:"brocade",index:"03",name:"Cloud Brocade",zh:"云锦",note:"Concept livery",accent:"#e2b36a",swatch:"linear-gradient(135deg,#09263d 0%,#0e4d62 45%,#e3b369 46%,#e3b369 60%,#12364e 61%,#09263d 100%)"}],nh=[{id:"overview",label:"Overview",zh:"全景",key:"1",icon:"overview",pos:[51.5,17.8,50.4],target:[.5,4.3,0]},{id:"profile",label:"Profile",zh:"侧视",key:"2",icon:"profile",pos:[.5,6.8,87.5],target:[0,4.6,0]},{id:"planform",label:"Planform",zh:"俯视",key:"3",icon:"planform",pos:[.07,79,.07],target:[0,4,0]},{id:"nose",label:"Flight deck",zh:"机头",key:"4",icon:"nose",pos:[29.5,8.2,14],target:[12,4.8,0]},{id:"tail",label:"Empennage",zh:"尾翼",key:"5",icon:"tail",pos:[-35,12.5,24],target:[-11.5,5.8,0]},{id:"low",label:"Gear view",zh:"起落架",key:"6",icon:"low",pos:[34,4.7,27.5],target:[4.2,3.4,0]},{id:"pilot",label:"Pilot view",zh:"飞行员视角",key:"7",icon:"pilot",interiorZone:"pilot",pos:[17.27,4.72,-.53],target:[17.48,4.675,-.483]}],Li=[{id:"leap",num:"01",short:"LEAP-1C",kicker:"PROPULSION · 动力",title:"LEAP-1C turbofan",zh:"LEAP-1C 涡轮风扇发动机",body:"Two CFM LEAP-1C high-bypass engines hang beneath the C919’s wings. Each turns a 78-inch fan inside a 2.5 m-diameter, 5.2 m-long integrated nacelle and is rated to 31,000 lbf take-off thrust — modern propulsion at the heart of the aircraft’s efficiency story.",facts:["31,000 lbf · max thrust","78 in fan","2 × underwing"],anchor:[5.4,2.85,7.05],view:{pos:[24.5,7.6,21.5],target:[5.2,2.85,5.7]}},{id:"winglet",num:"02",short:"Winglet",kicker:"AERODYNAMICS · 气动",title:"Blended winglet",zh:"融合式翼梢小翼",body:"A blended tip curls smoothly up and out of the supercritical wing, softening the tip vortex. It is lower and more gently canted than the A320neo’s sharklet, and takes the span to 35.80 m from tip to tip.",facts:["35.80 m span","Supercritical wing","Blended tip"],anchor:[-2.75,4.95,17.2],view:{pos:[-13.5,9.4,32.5],target:[-2.8,4.9,17]}},{id:"cockpit",num:"03",short:"Flight deck",kicker:"FLIGHT DECK · 驾驶舱",title:"Quiet-dark flight deck",zh:"静暗驾驶舱",body:"The modern flight deck pairs integrated sidestick controllers with five 15.4-inch high-resolution displays. A considered “quiet-dark” design is intended to keep pilot workload low.",facts:["5 × 15.4 in displays","Sidestick","Quiet-dark design"],anchor:[17.05,4.72,1.44],view:{pos:[30.5,8.4,13.5],target:[15.6,4.75,0]}},{id:"gear",num:"04",short:"Landing gear",kicker:"UNDERCARRIAGE · 起落架",title:"Retractable tricycle gear",zh:"可收放前三点式起落架",body:"A twin-wheel nose leg that retracts forward and two twin-wheel main legs that swing inboard into the belly carry the C919. COMAC’s public dimensions list a 7.62 m main-wheel track and a 13.47 m wheelbase. Press G to watch the doors, braces and actuators cycle.",facts:["7.62 m main track","13.47 m wheelbase","Retractable tricycle"],anchor:[14.17,.8,.56],view:{pos:[27.5,4.9,21],target:[7.2,2.25,0]}},{id:"cabin",num:"05",short:"Cabin",kicker:"PASSENGER CABIN · 客舱",title:"Single-aisle, six abreast",zh:"单通道 3-3 客舱",body:"The C919 is offered with 158–192 seats across several layouts, typically six abreast in economy. Standard-range and extended-range versions are designed for 4,075 km and 5,555 km respectively.",facts:["158–192 seats","3–3 economy","4,075–5,555 km"],anchor:[9.55,4.82,1.85],view:{pos:[24,8.7,20],target:[8.6,4.5,.8]}},{id:"wing",num:"06",short:"Main wing",kicker:"HIGH-LIFT SYSTEM · 机翼",title:"Supercritical main wing",zh:"超临界机翼",body:"A low-drag supercritical airfoil, swept 25° at the quarter chord and about 129 m² in area, works with leading-edge slats and trailing-edge flaps. A trailing-edge kink just outboard of each engine deepens the inboard wing for the main gear and flaps.",facts:["129 m² wing","25° sweep","Supercritical airfoil"],anchor:[2.35,4.05,9],view:{pos:[18,11.8,25],target:[1,4.1,6]}}],e0=[{label:"COMAC · C919 Ramp Servicing Operations Information (RSOI)",url:"http://www.comac.cc/fujian/c919rsoi.pdf"},{label:"COMAC · C919 Aeroplane Characteristics for Airport Planning (ACAP)",url:"http://www.comac.cc/fujian/c919acap_cn.pdf"},{label:"CFM International · The LEAP engine family",url:"https://www.cfmaeroengines.com/leap"},{label:"COMAC · C919 Airport Operations Guide",url:"http://www.comac.cc/fujian/C919zhinan.pdf"}],Di=[{id:"fan",num:"01",short:"Fan",title:"Fan & spinner",zh:"风扇与整流锥",body:"Wide-chord fan blades pull air into the engine. Most of that air bypasses the core to make thrust; the remainder is swallowed by the compressor. The spinner’s spiral gives the rotation a visible reference.",facts:["78 in · fan diameter","Bypass ratio ≈ 11:1","20 blades on this model"]},{id:"booster",num:"02",short:"Booster",title:"Booster / LP compressor",zh:"增压级 / 低压压气机",body:"Three booster stages give the core air its first pressure rise. They turn with the fan on the low-pressure spool, driven from the rear by the low-pressure turbine.",facts:["3 stages","LP spool","Feeds the HP compressor"]},{id:"hpc",num:"03",short:"HP comp",title:"High-pressure compressor",zh:"高压压气机",body:"Alternating rotor and stator rows squeeze the core air further, raising its pressure and temperature before combustion. The HPC has its own high-pressure spool and turns faster than the fan.",facts:["7 rows shown","HP spool","Driven by the HPT"]},{id:"combustor",num:"04",short:"Combustor",title:"Annular combustor",zh:"环形燃烧室",body:"Fuel nozzles spray atomised fuel into the annular chamber, where it burns continuously. The hot gas leaving the combustor is the energy source for both turbines — and, through them, the fan and compressors.",facts:["16 fuel nozzles","Continuous combustion","Hottest gas path"]},{id:"hpt",num:"05",short:"HP turb",title:"High-pressure turbine",zh:"高压涡轮",body:"The first turbine stages sit immediately behind the combustor and extract energy from the hottest gas. Through the outer HP shaft they drive the high-pressure compressor at the front of the core.",facts:["2 stages shown","HP spool","Turns the HPC"]},{id:"lpt",num:"06",short:"LP turb",title:"Low-pressure turbine",zh:"低压涡轮",body:"A larger multi-stage turbine takes the remaining energy from the gas and turns the inner LP shaft. That shaft runs all the way forward to drive the booster and the big fan.",facts:["4 stages shown","LP spool","Drives fan + booster"]},{id:"exhaust",num:"07",short:"Exhaust",title:"Exhaust & bypass duct",zh:"尾喷管与涵道",body:"Core gas leaves through the central exhaust nozzle, while the fan air that bypassed the core leaves around it. The combination of both streams produces the engine’s thrust.",facts:["Core nozzle + plug","Bypass stream","Two-stream exhaust"]}],va=[{id:"c158",label:"158",name:"158 · two-class",business:{rows:2,pitch:38},economy:{rows:25,pitch:32}},{id:"c164",label:"164",name:"164 · two-class (China Eastern)",business:{rows:2,pitch:41},economy:{rows:26,pitch:30}},{id:"c168",label:"168",name:"168 · single-class",business:null,economy:{rows:28,pitch:32}},{id:"c174",label:"174",name:"174 · single-class",business:null,economy:{rows:29,pitch:30}}],vs="c164",jn=[{id:"layout",group:"cabin",num:"C1",short:"Layout",kicker:"CABIN · 客舱布局",title:"Cabin layout",zh:"客舱座位布局",body:"",facts:[],anchor:[1,4.95,0],view:{pos:[-9.5,31,15.5],target:[1.4,3.4,0]}},{id:"front",group:"cabin",num:"C2",short:"Forward",kicker:"FORWARD CABIN · 前舱",title:"Forward galley & business",zh:"前厨房与公务舱",body:"Behind the flight-deck door are the forward galley on the right, a lavatory on the left and the L1/R1 doors. In two-class layouts business class follows, 2-2 with wide armrests; China Eastern’s cradle-style seats recline to about 120°.",facts:["2-2 business","38–41 in pitch","Galley + lavatory"],anchor:[15,4.7,-1.1],view:{pos:[8.4,9.6,6.6],target:[14.3,3.7,0]}},{id:"economy",group:"cabin",num:"C3",short:"Economy",kicker:"MAIN CABIN · 经济舱",title:"Six-abreast economy",zh:"3-3 经济舱",body:"Six abreast, 3-3, either side of one aisle. The cabin is about 3.9 m wide and 2.25 m high, and COMAC used the extra width to make the middle seat about 18.5 in (47 cm) wide — half an inch more than on other single-aisles.",facts:["3-3 seating","18.5 in middle seat","30–32 in pitch"],anchor:[5.4,4.3,1.55],view:{pos:[-1.6,8.2,4.8],target:[5,3.4,0]}},{id:"exits",group:"cabin",num:"C4",short:"Exits",kicker:"DOORS & EXITS · 舱门与应急出口",title:"Doors & overwing exits",zh:"登机门与翼上应急出口",body:"Two floor-level doors on each side — L1/R1 forward and L2/R2 aft, each with an evacuation slide — and two upward-hinging overwing emergency exits per side over the wing box. The rows beside the overwing exits are spaced wider to keep the escape path clear.",facts:["4 doors","4 overwing exits","Slides at doors"],anchor:[3.63,4.6,1.85],view:{pos:[3.63,8.5,-5.4],target:[3.63,3.6,1.3]}},{id:"aft",group:"cabin",num:"C5",short:"Aft",kicker:"AFT CABIN · 后舱",title:"Aft galley & lavatories",zh:"后厨房与洗手间",body:"Two lavatories sit just forward of the L2/R2 doors and the aft galley runs across the narrowing tail behind them, ahead of the rear pressure bulkhead. With the forward one, the cabin has three lavatories.",facts:["3 lavatories","Aft galley","L2 / R2 doors"],anchor:[-10.4,4.8,1.1],view:{pos:[-4.6,8.8,4.8],target:[-10.8,3.5,0]}},{id:"deck",group:"deck",num:"F1",short:"Flight deck",kicker:"FLIGHT DECK · 驾驶舱",title:"Two-crew flight deck",zh:"双人制驾驶舱",body:"Two pilots sit behind four large panes — a broad windshield and a side window each — instead of the usual six. The lining is warm grey, the seats tan leather under sheepskin covers. Fly-by-wire side-sticks, five 15.4-inch displays and a “quiet-dark” philosophy keep the deck uncluttered. The seats are shown slid back on their rails, as they are parked for boarding.",facts:["2 crew + observer","4-pane windshield","Fly-by-wire"],anchor:[18.3,4.72,0],fov:92,fovPortrait:100,view:{pos:[16.92,5,0],target:[18,4.42,0]}},{id:"pilot",group:"deck",num:"F2",short:"Pilot view",kicker:"CAPTAIN’S SEAT · 机长视角",title:"The captain’s view",zh:"左座飞行员视角",body:"The view from the left seat at the design eye point: about 15° of downward vision over the nose, the primary flight display straight ahead, the flight control panel a hand’s reach away on the glareshield and the side-stick under the left hand. Drag to look around; switch to Flight to put sky beyond the windshield.",facts:["Design eye point","≈15° over the nose","Drag to look around"],anchor:[17.6,4.3,-1.3],fov:74,fovPortrait:92,view:{pos:[17.27,4.72,-.53],target:[17.48,4.675,-.483]}},{id:"panel",group:"deck",num:"F3",short:"Displays",kicker:"MAIN PANEL · 主仪表板",title:"Five displays in a T",zh:"5 块显示器 T 型布局",body:"Five 15.4-inch landscape LCDs form a T. Each outer screen pairs a primary flight display with an information window; the inner pair show engine and system data and the navigation map; the fifth, low in the centre between two multifunction keyboards, carries checklists and the flight plan. Between the inner screens sit the standby instrument and the landing-gear lever.",facts:["5 × 15.4 in LCD","T layout","Standby + gear lever"],anchor:[17.99,4.4,-.6],fov:62,fovPortrait:86,view:{pos:[17.3,4.6,0],target:[18,4.24,0]}},{id:"glareshield",group:"deck",num:"F4",short:"Glareshield",kicker:"GLARESHIELD · 遮光板",title:"Glareshield controls",zh:"遮光板控制面板",body:"Set into the face of the glareshield: the flight control panel for autopilot and autothrust in the centre (speed, heading, altitude, vertical speed), a display control panel with the baro setting for each pilot, and master warning and caution lights towards each end.",facts:["Flight control panel","Display control panels","Master warning / caution"],anchor:[17.86,4.56,0],fov:58,fovPortrait:84,view:{pos:[17.4,4.62,.06],target:[17.92,4.47,0]}},{id:"overhead",group:"deck",num:"F5",short:"Overhead",kicker:"OVERHEAD PANEL · 顶板",title:"Overhead panel",zh:"顶部控制板",body:"Fuel, electrical, hydraulic, bleed-air and anti-ice systems are drawn as white flow lines joining square push-buttons, with red guarded switches for fire and emergency functions and ivory paddle switches for lights and signs along the forward edge. In the “quiet-dark” scheme nothing is lit when every system is normal.",facts:["System synoptic layout","Quiet-dark","Guarded fire switches"],anchor:[17.3,5.2,0],fov:72,fovPortrait:92,view:{pos:[17.06,4.5,0],target:[17.3,5.2,0]}},{id:"pedestal",group:"deck",num:"F6",short:"Pedestal",kicker:"CENTRE PEDESTAL · 中央操纵台",title:"Centre pedestal",zh:"中央操纵台",body:"From the front: the two thrust levers between the radio tuning panels, then the speedbrake lever, engine start selectors and the flap lever, the audio panels and trim switches, and aft of those the reversionary controls, a third radio, the parking brake, cockpit-door and ram-air-turbine switches.",facts:["2 thrust levers","Flaps · speedbrake","Park brake · RAT"],anchor:[17.45,4.3,0],fov:64,fovPortrait:88,view:{pos:[16.92,4.88,0],target:[17.22,4.03,0]}},{id:"sidestick",group:"deck",num:"F7",short:"Side-stick",kicker:"SIDE CONSOLES · 侧操纵台",title:"Side-sticks & EFB",zh:"侧杆与电子飞行包",body:"A side-stick on each outboard console flies the aircraft through the fly-by-wire system, with the nose-wheel steering tiller beside it. A large electronic flight bag on an arm by each side window holds charts and performance data; the oxygen mask, headset and a cup holder share the console top.",facts:["Side-stick × 2","Steering tiller","EFB"],anchor:[17.64,4.4,-1.1],fov:64,fovPortrait:88,view:{pos:[17.18,4.82,-.5],target:[17.66,4.22,-1.05]}}];var ju=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Qn(n){let e=2.083,t=1.98,i=4.06;if(n>14.25){let s=ju((n-14.25)/5.2),r=Math.pow(Math.max(0,1-Math.pow(s,2.07)),.62);e*=r,t*=r,i-=.8*s*s}else if(n<-9.7){let s=ju((-9.7-n)/10.100000000000001),r=Math.pow(Math.max(0,1-s),.6);e*=r,t*=r,i+=1.25*Math.pow(s,1.65)}return{ry:e,rz:t,cy:i}}function xa(n){let e=Qn(n);return e.cy+e.ry}function Qu(n){let e=Qn(n);return e.cy-e.ry}function gi(n,e){let t=Qn(n),i=(e-t.cy)/t.ry;return t.rz*Math.sqrt(Math.max(0,1-i*i))}function t0(n,e){let t=Qn(n);return Math.acos(ju((e-t.cy)/t.ry,-1,1))/Math.PI}function n0(n,e,t=1,i=0){let s=Qn(n),r=e*Math.PI;return[n,s.cy+(s.ry-i)*Math.cos(r),t*(s.rz-i)*Math.sin(r)]}var hn=4096,Pt=1024,qx=2.02,Ji=hn/38.9,Ki=1/(Math.PI*qx),ro=Pt*.5,ir='Bahnschrift, "DIN Alternate", "Segoe UI", "Helvetica Neue", Arial, sans-serif';var nr='"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',td='"Cascadia Mono", "SFMono-Regular", Consolas, monospace',ih=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Hn=(n,e,t)=>n+(e-n)*t;function id(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ji(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Qi(n,{anisotropy:e=8,srgb:t=!0,flipY:i=!0}={}){let s=new wi(n);return t&&(s.colorSpace=Gt),s.anisotropy=e,s.flipY=i,s.needsUpdate=!0,s}var Vt=n=>(n+38.9/2)/38.9*hn,Ut=(n,e)=>(.5+n*e*.5)*Pt;function vn(n,e,t,i,s,r){let o=Math.max(0,Math.min(r,Math.abs(i)/2,Math.abs(s)/2));n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function $x(n,e,t){let i=e.length,s=(r,o)=>{let a=Math.hypot(r,o)||1;return[r/a,o/a]};n.beginPath();for(let r=0;r<i;r++){let o=e[r],a=e[(r-1+i)%i],c=e[(r+1)%i],l=s(a.x-o.x,a.y-o.y),h=s(c.x-o.x,c.y-o.y),u=Math.min(t,Math.hypot(a.x-o.x,a.y-o.y)*.45),d=Math.min(t,Math.hypot(c.x-o.x,c.y-o.y)*.45),f={x:o.x+l[0]*u,y:o.y+l[1]*u},p={x:o.x+h[0]*d,y:o.y+h[1]*d};r===0?n.moveTo(f.x,f.y):n.lineTo(f.x,f.y),n.quadraticCurveTo(o.x,o.y,p.x,p.y)}n.closePath()}function ei(n,e,t,i,s,r,o,a=72){n.beginPath();for(let c=0;c<=a;c++){let l=Hn(t,i,c/a),h=ih(s(l)),u=Vt(l),d=Ut(e,h);c===0?n.moveTo(u,d):n.lineTo(u,d)}for(let c=a;c>=0;c--){let l=Hn(t,i,c/a),h=ih(r(l));n.lineTo(Vt(l),Ut(e,h))}n.closePath(),n.fillStyle=o,n.fill()}function kn(n,e,t,i){let s=n.createLinearGradient(Vt(e),0,Vt(t),0);return i.forEach(([r,o])=>s.addColorStop(r,o)),s}function xn(n,e,t,i,s,r,o={}){let{fill:a="#0b2d48",weight:c=700,style:l="normal",family:h=ir,letterSpacing:u=0,align:d="center",baseline:f="middle",alpha:p=1,stroke:_=null,lineWidth:g=0}=o,m=Vt(i),y=Ut(e,s),b=r*Ji;n.save(),n.translate(m,y),e<0&&n.scale(-1,-1),n.globalAlpha*=p,n.font=`${l} ${c} ${b}px ${h}`,n.textAlign=d,n.textBaseline=f,"letterSpacing"in n&&(n.letterSpacing=`${u*b}px`),_&&(n.strokeStyle=_,n.lineWidth=g||Math.max(1,b*.035),n.lineJoin="round",n.strokeText(t,0,0)),n.fillStyle=a,n.fillText(t,0,0),n.restore()}function l0(n,e,t,i=10){return{x:Vt(e[0]),y:Ut(t,e[1]),r:i}}function c0(n){let e=n.createLinearGradient(0,0,0,Pt);e.addColorStop(0,"#d4dfe4"),e.addColorStop(.07,"#e8eef0"),e.addColorStop(.2,"#f6f9f9"),e.addColorStop(.5,"#fbfcfb"),e.addColorStop(.8,"#f6f9f9"),e.addColorStop(.93,"#e8eef0"),e.addColorStop(1,"#d4dfe4"),n.fillStyle=e,n.fillRect(0,0,hn,Pt)}function Zx(n){let e=n.createLinearGradient(0,0,0,Pt);e.addColorStop(0,"#062b3c"),e.addColorStop(.07,"#0a4256"),e.addColorStop(.22,"#0d5267"),e.addColorStop(.5,"#071f35"),e.addColorStop(.78,"#0d5267"),e.addColorStop(.93,"#0a4256"),e.addColorStop(1,"#062b3c"),n.fillStyle=e,n.fillRect(0,0,hn,Pt)}function Kx(n){c0(n);let e=s=>.975-.6*Math.pow(ih((13.4-s)/32.85),1.34),t=3.8,i=s=>.975-.77*Math.pow(ih((t-s)/(t+38.9/2)),1.05);for(let s of[-1,1])ei(n,s,-38.9/2,t,i,()=>1,kn(n,t,-38.9/2,[[0,"rgba(12,168,150,0)"],[.1,"rgba(11,171,151,0.92)"],[.56,"rgba(6,157,136,0.97)"],[1,"rgba(5,118,108,0.98)"]]),88),ei(n,s,-38.9/2,13.4,e,()=>1,kn(n,13.4,-38.9/2,[[0,"rgba(16,175,200,0)"],[.035,"rgba(13,177,199,0.95)"],[.42,"rgba(8,132,178,0.98)"],[.76,"rgba(8,87,145,0.99)"],[1,"rgba(7,61,115,1)"]]),92),ei(n,s,-38.9/2,12.2,r=>e(r)-.012,r=>e(r)+.0015,kn(n,12.2,-38.9/2,[[0,"rgba(179,241,237,0)"],[.06,"rgba(179,241,237,0.75)"],[.26,"rgba(179,241,237,0.96)"],[1,"rgba(217,252,248,0.96)"]]),92),ei(n,s,-38.9/2,-1.5,r=>i(r)+.034,r=>i(r)+.048,kn(n,-1.5,-38.9/2,[[0,"rgba(255,255,255,0)"],[.25,"rgba(186,255,243,0.16)"],[1,"rgba(186,255,243,0.05)"]]),48),xn(n,s,"C919",10.55,.3,1.16,{fill:"#0a2e4d",weight:800,style:"italic",letterSpacing:.01}),xn(n,s,"中国商飞",13.12,.305,.355,{fill:"#104b72",weight:600,family:nr,letterSpacing:.13}),xn(n,s,"COMAC",13.12,.352,.21,{fill:"#0d7d95",weight:600,letterSpacing:.42,family:ir}),xn(n,s,"B-001A",-12.9,.398,.25,{fill:"#0c3658",weight:600,letterSpacing:.12,alpha:.92})}function Jx(n){c0(n);for(let e of[-1,1]){let t=r=>.511+.005*Math.sin((r+19.45)*.17);ei(n,e,-9.8,15.7,t,r=>t(r)+.0048,(r=>kn(n,-9.8,15.7,[[0,"rgba(30,79,146,0)"],[.14,`rgba(30,79,146,${r})`],[.78,`rgba(30,79,146,${r})`],[1,"rgba(30,79,146,0)"]]))(.9),70);let s=kn(n,-8.5,15.2,[[0,"rgba(208,31,51,0)"],[.15,"rgba(208,31,51,0.9)"],[.78,"rgba(208,31,51,0.9)"],[1,"rgba(208,31,51,0)"]]);ei(n,e,-8.5,15.2,r=>t(r)+.0095,r=>t(r)+.0127,s,70),xn(n,e,"中國東方航空",11.35,.29,.58,{fill:"#cf2034",weight:700,family:nr,letterSpacing:.07}),xn(n,e,"CHINA EASTERN",11.35,.386,.34,{fill:"#1b4b94",weight:700,letterSpacing:.105,family:ir}),xn(n,e,"C919",16.95,.53,.275,{fill:"#162b39",weight:700,style:"italic",alpha:.9}),xn(n,e,"COMAC C919",-13.05,.322,.27,{fill:"#1a3c5d",weight:600,letterSpacing:.08}),xn(n,e,"B-919A",-12.95,.402,.27,{fill:"#142c3c",weight:600,letterSpacing:.12})}}function jx(n){Zx(n);let e=a=>.765+.1*Math.sin((a+6)*.14)-.0125*(a+5),t=a=>.021+.022*(.5+.5*Math.sin(a*.233+1.1)),i=a=>.84+.085*Math.sin(a*.13+.6),s=a=>.633+.074*Math.sin(a*.2+.9)+.0036*(a+5),r=id(919),o=Array.from({length:150},()=>({x:Hn(-18.9,18.9,r()),f:Hn(.35,.965,r()),r:Hn(.8,2.6,r()),a:Hn(.14,.55,r())}));for(let a of[-1,1]){ei(n,a,-38.9/2,38.9/2,i,l=>i(l)+.135+.035*Math.sin(l*.31+.2),kn(n,-38.9/2,38.9/2,[[0,"rgba(39,158,176,0.16)"],[.3,"rgba(39,170,188,0.35)"],[.62,"rgba(45,190,204,0.5)"],[.9,"rgba(39,158,176,0.12)"],[1,"rgba(39,158,176,0)"]]),110);for(let l=0;l<5;l++){let h=u=>.845+l*.022+.019*Math.sin(u*.26+l*.72);ei(n,a,-38.9/2,38.9/2,h,u=>h(u)+.0032,kn(n,-38.9/2,38.9/2,[[0,"rgba(236,194,126,0)"],[.28,`rgba(236,194,126,${.28-l*.035})`],[.66,`rgba(236,194,126,${.32-l*.04})`],[1,"rgba(236,194,126,0)"]]),100)}ei(n,a,-38.9/2,38.9/2,s,l=>s(l)+.012+.006*Math.sin(l*.4),kn(n,-38.9/2,38.9/2,[[0,"rgba(225,105,83,0)"],[.15,"rgba(229,111,86,0.72)"],[.7,"rgba(229,111,86,0.8)"],[1,"rgba(229,111,86,0)"]]),100),ei(n,a,-38.9/2,38.9/2,e,l=>e(l)+t(l),kn(n,-38.9/2,38.9/2,[[0,"rgba(184,127,67,0)"],[.06,"rgba(214,157,89,0.82)"],[.32,"#efc98b"],[.56,"#e4b46e"],[.82,"#f2cf93"],[.97,"rgba(228,180,110,0)"],[1,"rgba(228,180,110,0)"]]),120),ei(n,a,-38.9/2,38.9/2,l=>e(l)-.031,l=>e(l)-.024,kn(n,-38.9/2,38.9/2,[[0,"rgba(240,204,148,0)"],[.12,"rgba(240,204,148,0.58)"],[.85,"rgba(240,204,148,0.58)"],[1,"rgba(240,204,148,0)"]]),110),ei(n,a,-38.9/2,38.9/2,l=>e(l)+t(l)*.36,l=>e(l)+t(l)*.44,kn(n,-38.9/2,38.9/2,[[0,"rgba(255,245,212,0)"],[.25,"rgba(255,247,219,0.36)"],[.8,"rgba(255,247,219,0.34)"],[1,"rgba(255,245,212,0)"]]),110);for(let l of o)n.globalAlpha=l.a*(a===-1?.85:1),n.fillStyle="#f0cf97",n.beginPath(),n.arc(Vt(l.x),Ut(a,l.f),l.r,0,Math.PI*2),n.fill();n.globalAlpha=1;let c=kn(n,7.2,14,[[0,"#f8e7c4"],[.45,"#f4d8a6"],[1,"#e8bd7b"]]);xn(n,a,"C919",10.7,.295,1.16,{fill:c,weight:700,style:"italic",letterSpacing:.015}),xn(n,a,"云锦",13,.3,.52,{fill:"#f2d6a3",weight:600,family:nr,letterSpacing:.2}),xn(n,a,"YUNJIN  ·  CONCEPT",13,.36,.18,{fill:"rgba(238,207,158,0.78)",weight:500,letterSpacing:.23,family:ir}),xn(n,a,"B-919Y",-12.9,.39,.25,{fill:"#f1d4a0",weight:600,letterSpacing:.12,alpha:.9})}}function Qx(n,e){let t=e==="brocade"?.42:.26,i=n.createLinearGradient(0,0,0,Pt*.105);i.addColorStop(0,`rgba(2,15,23,${t})`),i.addColorStop(1,"rgba(2,15,23,0)"),n.fillStyle=i,n.fillRect(0,0,hn,Pt*.105),i=n.createLinearGradient(0,Pt,0,Pt*.895),i.addColorStop(0,`rgba(2,15,23,${t})`),i.addColorStop(1,"rgba(2,15,23,0)"),n.fillStyle=i,n.fillRect(0,Pt*.895,hn,Pt*.105),i=n.createLinearGradient(0,0,hn*.105,0),i.addColorStop(0,"rgba(3,18,28,0.28)"),i.addColorStop(.45,"rgba(3,18,28,0.1)"),i.addColorStop(1,"rgba(3,18,28,0)"),n.fillStyle=i,n.fillRect(0,0,hn*.105,Pt),i=n.createLinearGradient(hn,0,hn*.92,0),i.addColorStop(0,"rgba(3,18,28,0.14)"),i.addColorStop(1,"rgba(3,18,28,0)"),n.fillStyle=i,n.fillRect(hn*.92,0,hn*.08,Pt),i=n.createLinearGradient(0,Pt*.34,0,Pt*.66),i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.5,e==="brocade"?"rgba(190,240,255,0.055)":"rgba(255,255,255,0.11)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,Pt*.34,hn,Pt*.32)}function h0(n){return n==="brocade"?{stroke:"rgba(236,204,150,0.55)",fill:"rgba(255,255,255,0.035)",handle:"rgba(245,213,166,0.9)",window:"#0a1420",seam:"rgba(188,226,234,0.10)"}:{stroke:"rgba(29,55,72,0.48)",fill:"rgba(255,255,255,0.10)",handle:"rgba(27,49,63,0.82)",window:"#132735",seam:"rgba(19,48,64,0.11)"}}var Ms=(n,e)=>t0(n,e),i0=1.85;function so(n,e,t=3.46){let i=Ms(n,t+e),s=Ms(n,t);return{f:(i+s)/2,h:(s-i)/Ki}}var bn={x0:12.88,pitch:.5288,count:43,exitSlots:[16,17,18,19],y:3.46+.98,w:.23,h:.33},ba=n=>bn.x0-n*bn.pitch,sh=[{id:"fwd",x:14.5,w:.88,kind:"door",...so(14.5,i0)},{id:"aft",x:-11.22,w:.86,kind:"door",...so(-11.22,i0)},{id:"exit1",x:ba(16.5),w:.54,kind:"exit",...so(ba(16.5),.98,bn.y-.49)},{id:"exit2",x:ba(18.5),w:.54,kind:"exit",...so(ba(18.5),.98,bn.y-.49)}],eb=[{x:10.1,w:1.82,...so(10.1,1.24,2.09)},{x:-3.2,w:1.82,...so(-3.2,1.2,2.21)}];function u0(n){for(let e=0;e<bn.count;e++){if(bn.exitSlots.includes(e))continue;let t=ba(e);n(t,Ms(t,bn.y))}}var sd={sillY:4.38,browY:4.94,post:.014,pillar:{top:[17.42,4.94],base:[17.8,4.38]},side:{frontBottom:[17.71,4.39],aftBottom:[16.43,4.26],aftTop:[16.71,4.81],frontTop:[17.25,4.925]}};function s0(n,e,t,i=10){let s=[];for(let r=0;r<=i;r++){let o=Hn(e,t,r/i);s.push([o,Math.max(sd.post,Ms(o,n))])}return s}function r0(n,e,t=6){let i=[];for(let s=0;s<=t;s++){let r=s/t,o=Hn(n[0],e[0],r);i.push([o,Ms(o,Hn(n[1],e[1],r))])}return i}function o0(n){let e=17,t=19.4;for(let i=0;i<40;i++){let s=(e+t)/2;xa(s)>n?e=s:t=s}return(e+t)/2}var bs=(()=>{let n=sd,e=o0(n.browY)-.02,t=o0(n.sillY)-.02,i=[...s0(n.browY,e,n.pillar.top[0],9),...s0(n.sillY,n.pillar.base[0],t,14)],s=n.side,r=[...r0(s.frontBottom,s.aftBottom,8),...r0(s.aftTop,s.frontTop,5)];return{windshield:i,side:r,xBrow:e,xSill:t}})();function nd(n,e,t,i=16){$x(n,e.map(s=>l0(null,s,t)),i)}function tb(n,e){let t=h0(e);n.save(),n.lineWidth=1.5,n.strokeStyle=t.seam;for(let i of[-1,1]){for(let s of[-16,-10.8,-6.7,-3.4,4.6,8.25,12,15.25,16.1])n.beginPath(),n.moveTo(Vt(s),Ut(i,.12)),n.lineTo(Vt(s),Ut(i,.92)),n.stroke();n.beginPath();for(let s=0;s<=40;s++){let r=Hn(-18.6,18.6,s/40),o=.79+.008*Math.sin(r*.35),a=Vt(r),c=Ut(i,o);s===0?n.moveTo(a,c):n.lineTo(a,c)}n.stroke()}n.restore()}function nb(n){n.save(),n.fillStyle="#071116";for(let[e,t,i]of[[14,16.5,.034],[-.5,1.9,.058]]){let s=Vt(e),r=(t-e)*Ji;vn(n,s,-20,r,Pt*i+20,10),n.fill(),vn(n,s,Pt*(1-i),r,Pt*i+20,10),n.fill()}n.restore()}function ib(n,e){let t=bn.w*Ji,i=bn.h*Ki*ro,s=e==="brocade";for(let r of[-1,1])u0((o,a)=>{let c=Vt(o),l=Ut(r,a);if(n.save(),s&&(n.shadowColor="rgba(255,195,105,0.55)",n.shadowBlur=14),vn(n,c-t/2,l-i/2,t,i,t*.42),s){let h=n.createLinearGradient(0,l-i/2,0,l+i/2);h.addColorStop(0,"#ffe9b7"),h.addColorStop(.5,"#eab768"),h.addColorStop(1,"#8c5a26"),n.fillStyle=h}else{let h=n.createLinearGradient(c-t/2,l-i/2,c+t/2,l+i/2);h.addColorStop(0,"#42576a"),h.addColorStop(.28,"#1d3142"),h.addColorStop(1,"#09131c"),n.fillStyle=h}n.fill(),n.restore(),n.lineWidth=1.5,n.strokeStyle=s?"rgba(248,225,179,0.52)":"rgba(124,148,163,0.52)",n.stroke(),n.save(),n.strokeStyle=s?"rgba(255,248,220,0.5)":"rgba(205,229,242,0.33)",n.lineWidth=Math.max(1,t*.06),n.beginPath(),n.moveTo(c-t*.2,l-i*.23),n.lineTo(c+t*.05,l-i*.26),n.stroke(),n.restore()})}function sb(n,e){let t=h0(e),i=e==="brocade";for(let s of[-1,1])for(let r of sh){let o=r.kind==="door",a=r.w*Ji,c=r.h*Ki*ro,l=Vt(r.x),h=Ut(s,r.f);vn(n,l-a/2,h-c/2,a,c,o?11:9),n.fillStyle=t.fill,n.fill(),n.lineWidth=o?2.4:2,n.strokeStyle=t.stroke,n.stroke(),vn(n,l-a*.44,h-c*.45,a*.88,c*.9,7),n.lineWidth=1,n.strokeStyle=i?"rgba(243,212,165,0.2)":"rgba(42,68,84,0.2)",n.stroke();let u=Ut(s,Ms(r.x,bn.y+(o?.2:0))),d=(o?.2:bn.w)*Ji,f=(o?.24:bn.h)*Ki*ro;vn(n,l-d/2,u-f/2,d,f,d*.42),n.fillStyle=i?"#f4cd8e":t.window,i?(n.save(),n.shadowColor="rgba(255,198,112,0.5)",n.shadowBlur=10,n.fill(),n.restore()):n.fill(),n.lineWidth=1,n.strokeStyle=i?"rgba(255,238,198,0.5)":"rgba(201,225,238,0.34)",n.stroke();let p=Ut(s,r.f+(o?.2:.3)*(r.h*Ki)),_=a*(o?.23:.28);vn(n,l-a*.3-_/2,p-Math.max(2.5,c*.016),_,Math.max(5,c*.032),3),n.fillStyle=t.handle,n.fill(),o&&(n.fillStyle=i?"rgba(236,204,150,0.4)":"rgba(60,76,88,0.5)",n.fillRect(l-a*.52,h+(s>0?c/2-2:-c/2-3),a*1.04,5))}for(let s of eb){let r=s.w*Ji,o=s.h*Ki*ro,a=Vt(s.x),c=Ut(1,s.f);vn(n,a-r/2,c-o/2,r,o,8),n.fillStyle=i?"rgba(5,21,32,0.16)":"rgba(255,255,255,0.06)",n.fill(),n.lineWidth=1.8,n.strokeStyle=i?"rgba(236,204,150,0.35)":"rgba(35,58,73,0.32)",n.stroke();let l=Ut(1,s.f+.3*s.h*Ki);vn(n,a+r*.26,l-3,r*.14,6,3),n.fillStyle=t.handle,n.fill()}}function rb(n,e){let t={comac:{stroke:"rgba(24,42,54,0.82)",dim:"rgba(6,15,22,0.92)"},chinaEastern:{stroke:"rgba(24,42,54,0.82)",dim:"rgba(6,15,22,0.92)"},brocade:{stroke:"rgba(238,208,158,0.8)",dim:"rgba(4,13,22,0.94)"}}[e];for(let a of[-1,1]){for(let l of[bs.windshield,bs.side]){let h=l.map(g=>l0(null,g,a));nd(n,l,a);let u=h.map(g=>g.y),d=h.map(g=>g.x),f=n.createLinearGradient(Math.max(...d),0,Math.min(...d),0);f.addColorStop(0,"#5f8198"),f.addColorStop(.25,"#2d4a5e"),f.addColorStop(.65,"#0e2231"),f.addColorStop(1,"#050e16"),n.fillStyle=f,n.fill(),n.lineWidth=4,n.strokeStyle=t.dim,n.stroke(),n.lineWidth=1.5,n.strokeStyle=t.stroke,n.stroke(),n.save(),nd(n,l,a),n.clip(),n.strokeStyle="rgba(214,240,250,0.2)",n.lineWidth=6,n.beginPath();let p=Math.min(...d),_=Math.max(...d);n.moveTo(Hn(p,_,.25),a>0?Math.max(...u):Math.min(...u)),n.lineTo(Hn(p,_,.6),a>0?Math.min(...u):Math.max(...u)),n.stroke(),n.restore()}let c=bs.xSill;n.strokeStyle="rgba(4,10,15,0.85)",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(Vt(c-.04),Ut(a,.03)),n.lineTo(Vt(c-.46),Ut(a,Ms(c-.46,sd.sillY)-.025)),n.stroke()}n.save(),n.lineWidth=1.6,n.strokeStyle=e==="brocade"?"rgba(236,204,150,0.35)":"rgba(35,58,73,0.3)";let i=Vt(16.1),s=Vt(16.72),r=Ut(1,.07),o=Ut(1,.2);vn(n,i,r,s-i,o-r,9),n.stroke(),n.restore()}function ob(n,e,t,i=.68){let s=i*Ji,r=Ut(1,t);for(let o of[-1,1]){let a=Ut(o,t);n.save(),n.translate(Vt(e)-s/2,a-s/2),vn(n,0,0,s,s,s*.1),n.fillStyle="#cf2034",n.fill(),n.strokeStyle="rgba(255,236,232,0.6)",n.lineWidth=2,n.stroke(),n.restore(),xn(n,o,"全球首架",e,t-.025*i/.68,.235,{fill:"#fff6ef",weight:700,family:nr,letterSpacing:.02}),xn(n,o,"THE WORLD’S FIRST C919",e,t+.038*i/.68,.072,{fill:"rgba(255,244,236,0.92)",weight:700,family:ir,letterSpacing:.04})}}function d0(n=8,e=15.9){let i=ji(hn*.5,Pt*.5),s=i.getContext("2d");s.scale(.5,.5);let r=Vt(e),o=s.createLinearGradient(0,0,0,Pt);o.addColorStop(0,"#d8d6d0"),o.addColorStop(.36,"#ecebe6"),o.addColorStop(.5,"#eeede8"),o.addColorStop(.64,"#ecebe6"),o.addColorStop(1,"#d8d6d0"),s.fillStyle=o,s.fillRect(0,0,r,Pt);for(let u of[-1,1]){let d=Ut(u,.5),f=Ut(u,.62);s.fillStyle="#9aa3a8",s.fillRect(0,Math.min(d,f),r,Math.abs(f-d))}let a=s.createLinearGradient(0,0,0,Pt);a.addColorStop(0,"#aaa59c"),a.addColorStop(.24,"#c4bfb5"),a.addColorStop(.5,"#cfcac0"),a.addColorStop(.76,"#c4bfb5"),a.addColorStop(1,"#aaa59c"),s.fillStyle=a,s.fillRect(r,0,hn-r,Pt);let c=bn.w*Ji,l=bn.h*Ki*ro;for(let u of[-1,1]){u0((d,f)=>{let p=Vt(d),_=Ut(u,f);vn(s,p-c*.85,_-l*.72,c*1.7,l*1.44,c*.7),s.fillStyle="#c9c7c0",s.fill(),vn(s,p-c/2,_-l/2,c,l,c*.45);let g=s.createLinearGradient(0,_-l/2,0,_+l/2);g.addColorStop(0,u>0?"#9fd0ee":"#d9eefa"),g.addColorStop(1,u>0?"#d9eefa":"#9fd0ee"),s.fillStyle=g,s.fill()});for(let d of sh){let f=d.kind==="door",p=d.w*Ji,_=d.h*Ki*ro,g=Vt(d.x),m=Ut(u,d.f);vn(s,g-p/2,m-_/2,p,_,10),s.fillStyle=f?"#d4d9dc":"#dfe3e2",s.fill(),s.lineWidth=6,s.strokeStyle=f?"#c43b3b":"#e0a73a",s.stroke();let y=Ut(u,Ms(d.x,bn.y+(f?.2:0)));vn(s,g-c/2,y-l/2,c,l,c*.45),s.fillStyle="#b9def3",s.fill()}}s.save(),s.globalCompositeOperation="destination-out",s.fillStyle="#000";for(let u of[-1,1])for(let d of[bs.windshield,bs.side])nd(s,d,u),s.fill();s.restore();let h=Qi(i,{anisotropy:n,srgb:!0});return h.wrapS=Wt,h.wrapT=Wt,h}function f0(n,e=8){let t=ji(hn,Pt),i=t.getContext("2d");n==="comac"?Kx(i):n==="chinaEastern"?Jx(i):jx(i),Qx(i,n),tb(i,n),nb(i),ib(i,n),rb(i,n),sb(i,n),n==="chinaEastern"&&ob(i,15.62,.6,.68);let s=Qi(t,{anisotropy:e,srgb:!0});return s.wrapS=Wt,s.wrapT=Wt,s.anisotropy=e,s}function ab(n,e,t,i,s,r,o=1){n.save(),n.translate(e,t),n.scale(i,i),n.globalAlpha*=o,n.fillStyle=r,n.beginPath(),n.moveTo(-110,28),n.bezierCurveTo(-70,-20,-15,-55,65,-70),n.bezierCurveTo(30,-38,-15,0,-55,44),n.bezierCurveTo(-76,48,-95,40,-110,28),n.closePath(),n.fill(),n.fillStyle=s,n.beginPath(),n.moveTo(-75,42),n.bezierCurveTo(-30,0,30,-35,105,-48),n.bezierCurveTo(58,-11,12,33,-30,64),n.bezierCurveTo(-48,66,-64,56,-75,42),n.closePath(),n.fill(),n.restore()}function lb(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="#1d5298",n.beginPath(),n.moveTo(-.06,.2),n.bezierCurveTo(-.28,-.02,-.54,-.38,-.94,-.52),n.bezierCurveTo(-.66,-.1,-.38,.22,-.04,.42),n.closePath(),n.fill(),n.fillStyle="#d52236",n.beginPath(),n.moveTo(.06,.2),n.bezierCurveTo(.28,-.02,.54,-.38,.94,-.52),n.bezierCurveTo(.66,-.1,.38,.22,.04,.42),n.closePath(),n.fill(),n.fillStyle="#1d5298",n.beginPath(),n.moveTo(-.03,.32),n.bezierCurveTo(-.12,.55,-.32,.72,-.56,.82),n.bezierCurveTo(-.26,.78,-.06,.62,.05,.43),n.closePath(),n.fill(),n.fillStyle="#d52236",n.beginPath(),n.moveTo(.03,.32),n.bezierCurveTo(.12,.55,.32,.72,.56,.82),n.bezierCurveTo(.26,.78,.06,.62,-.05,.43),n.closePath(),n.fill(),n.fillStyle="#f8f8f5",n.beginPath(),n.arc(0,.08,.095,0,Math.PI*2),n.fill(),n.restore()}function ed(n,e,t,i,s,r=1,o=7){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle=s,n.globalAlpha*=r,n.lineWidth=o/Math.max(i,1),n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(-1.05,.5),n.bezierCurveTo(-1.35,.02,-.88,-.25,-.56,.03),n.bezierCurveTo(-.68,-.48,-.04,-.72,.22,-.34),n.bezierCurveTo(.53,-.78,1.17,-.47,.94,-.05),n.bezierCurveTo(1.44,-.06,1.46,.54,.9,.58),n.bezierCurveTo(.42,.62,.03,.58,-.35,.56),n.stroke(),n.beginPath(),n.arc(.36,.17,.25,Math.PI*.25,Math.PI*1.8),n.stroke(),n.restore()}function xs(n,e,t,i,s,r={}){let{fill:o="#ffffff",weight:a=700,style:c="normal",family:l=ir,spacing:h=0,stroke:u=null,lineWidth:d=0}=r;n.save(),n.font=`${c} ${a} ${s}px ${l}`,n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing=`${h}px`),u&&(n.strokeStyle=u,n.lineWidth=d,n.lineJoin="round",n.strokeText(e,t,i)),n.fillStyle=o,n.fillText(e,t,i),n.restore()}function p0(n,e=8){let s=ji(768,1024),r=s.getContext("2d");if(r.clearRect(0,0,768,1024),n==="comac")ab(r,384,170,1.02,"#f4fcfa","#a1ded8"),xs(r,"C919",384,500,230,{fill:"#f7fdfb",weight:800,style:"italic",spacing:2}),xs(r,"COMAC",384,664,54,{fill:"rgba(239,253,249,0.94)",weight:600,spacing:15}),xs(r,"中国商飞",384,728,44,{fill:"rgba(236,252,248,0.82)",weight:600,family:nr,spacing:12}),r.save(),r.globalAlpha=.16,r.strokeStyle="#d6fff7",r.lineWidth=3,r.beginPath(),r.moveTo(70,840),r.bezierCurveTo(240,790,520,790,700,840),r.stroke(),r.restore();else if(n==="chinaEastern")lb(r,384,395,228),xs(r,"中國東方航空",384,688,42,{fill:"#1b4b94",weight:600,family:nr,spacing:9}),xs(r,"CHINA EASTERN",384,748,43,{fill:"#1f4d91",weight:700,spacing:7}),r.save(),r.strokeStyle="rgba(206,32,52,0.7)",r.lineWidth=4,r.beginPath(),r.moveTo(274,792),r.lineTo(494,792),r.stroke(),r.restore();else{ed(r,165,785,92,"#e3b369",.34,5),ed(r,610,800,82,"#e3b369",.26,5),ed(r,384,185,66,"#f0d39c",.85,4),xs(r,"云锦",384,306,84,{fill:"#f3d9a5",weight:600,family:nr,spacing:20});let a=r.createLinearGradient(200,0,570,0);a.addColorStop(0,"#f6e3bb"),a.addColorStop(.5,"#edc481"),a.addColorStop(1,"#dca75b"),xs(r,"C919",384,540,220,{fill:a,weight:800,style:"italic",spacing:2}),xs(r,"YUNJIN  ·  C919",384,692,40,{fill:"rgba(240,214,166,0.8)",weight:500,spacing:9}),r.save(),r.strokeStyle="rgba(235,194,128,0.45)",r.lineWidth=3,r.beginPath(),r.moveTo(170,740),r.lineTo(598,740),r.stroke(),r.restore()}let o=Qi(s,{anisotropy:e,srgb:!0});return o.wrapS=Wt,o.wrapT=Wt,o.anisotropy=e,o}function m0(n=8){let e=ji(512,128),t=e.getContext("2d");t.clearRect(0,0,512,128),t.font=`700 60px ${ir}`,t.textAlign="center",t.textBaseline="middle","letterSpacing"in t&&(t.letterSpacing="5px"),t.fillStyle="#163244",t.fillText("LEAP-1C",256,57),t.fillStyle="rgba(21,158,151,0.88)",t.fillRect(124,98,264,4);let i=Qi(e,{anisotropy:n,srgb:!0});return i.wrapS=Wt,i.wrapT=Wt,i}function g0(n=8){let t=ji(1024,1024),i=t.getContext("2d"),s=i.createRadialGradient(1024*.5,1024*.48,20,1024*.5,1024*.5,1024*.55);s.addColorStop(0,"#1d3d49"),s.addColorStop(.32,"#122f3c"),s.addColorStop(.7,"#0b202b"),s.addColorStop(1,"#06141c"),i.fillStyle=s,i.fillRect(0,0,1024,1024);let r=id(190919);for(let a=0;a<1600;a++){let c=r()*1024,l=r()*1024,h=r()*.035;i.fillStyle=r()>.5?`rgba(175,226,231,${h})`:`rgba(0,8,12,${h*1.5})`,i.fillRect(c,l,1+r()*2,1+r()*2)}for(let a of[.22,.34,.47])i.beginPath(),i.arc(1024/2,1024/2,1024*a,0,Math.PI*2),i.strokeStyle="rgba(152,220,219,0.055)",i.lineWidth=2,i.stroke();let o=Qi(t,{anisotropy:n,srgb:!0});return o.wrapS=Wt,o.wrapT=Wt,o}function a0(n,e,t,i,s,r,o=1,a=`500 25px ${td}`){n.save(),n.font=a,n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing="4px");let c=[...e].map(u=>n.measureText(u).width+4),h=-c.reduce((u,d)=>u+d,0)/2;[...e].forEach((u,d)=>{let f=c[d],p=h+f/2,_=r+o*p/s,g=t+Math.cos(_)*s,m=i+Math.sin(_)*s;n.save(),n.translate(g,m),n.rotate(_+(o>0?Math.PI/2:-Math.PI/2)),n.fillText(u,0,0),n.restore(),h+=f}),n.restore()}function _0(n=8){let t=ji(2048,2048),i=t.getContext("2d"),s=2048/2,r=2048/2,o=2048*.5;i.clearRect(0,0,2048,2048);let a=i.createRadialGradient(s,r,o*.72,s,r,o);a.addColorStop(0,"rgba(90,215,201,0)"),a.addColorStop(.86,"rgba(90,215,201,0.055)"),a.addColorStop(.965,"rgba(90,215,201,0.14)"),a.addColorStop(1,"rgba(90,215,201,0)"),i.fillStyle=a,i.fillRect(0,0,2048,2048);let c="rgba(166,236,227,",l=[[.965,4,.58],[.935,1.5,.32],[.895,1.5,.22],[.78,1.5,.26],[.748,1,.14],[.32,1.5,.22],[.3,1,.12]];for(let[u,d,f]of l)i.beginPath(),i.arc(s,r,o*u,0,Math.PI*2),i.strokeStyle=c+f+")",i.lineWidth=d,i.stroke();i.save(),i.setLineDash([4,14]),i.beginPath(),i.arc(s,r,o*.845,0,Math.PI*2),i.strokeStyle=c+"0.25)",i.lineWidth=2,i.stroke(),i.restore();for(let u=0;u<180;u++){let d=u%15===0,f=u%5===0,p=u/180*Math.PI*2-Math.PI/2,_=o*.967,g=o*(d?.997:f?.987:.978);i.beginPath(),i.moveTo(s+Math.cos(p)*_,r+Math.sin(p)*_),i.lineTo(s+Math.cos(p)*g,r+Math.sin(p)*g),i.strokeStyle=c+(d?"0.68":f?"0.42":"0.22")+")",i.lineWidth=d?4:2,i.stroke()}i.strokeStyle=c+"0.12)",i.lineWidth=2,i.beginPath(),i.moveTo(s-o*.925,r),i.lineTo(s+o*.925,r),i.moveTo(s,r-o*.925),i.lineTo(s,r+o*.925),i.stroke(),i.fillStyle=c+"0.55)",a0(i,"C919  //  INTERACTIVE AIRFRAME STUDY",s,r,o*.872,-Math.PI/2,1),a0(i,"LENGTH 38.90 M   ·   WINGSPAN 35.80 M   ·   HEIGHT 11.95 M   ·   RANGE 4,075–5,555 KM",s,r,o*.889,Math.PI/2,-1,`500 23px ${td}`),i.font=`600 28px ${td}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=c+"0.62)",i.fillText("NOSE",s+o*.825,r),i.fillText("TAIL",s-o*.825,r),i.fillText("PORT",s,r+o*.825),i.fillText("STBD",s,r-o*.825);for(let u=0;u<36;u++){let d=u/36*Math.PI*2;i.beginPath(),i.moveTo(s+Math.cos(d)*o*.748,r+Math.sin(d)*o*.748),i.lineTo(s+Math.cos(d)*o*.77,r+Math.sin(d)*o*.77),i.strokeStyle=c+"0.26)",i.lineWidth=2,i.stroke()}let h=Qi(t,{anisotropy:n,srgb:!0});return h.wrapS=Wt,h.wrapT=Wt,h}function rh(){let e=ji(128,128),t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.15,"rgba(255,255,255,0.9)"),i.addColorStop(.38,"rgba(255,255,255,0.32)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),Qi(e,{srgb:!1,anisotropy:1})}function oh(n=1){let i=ji(512,256),s=i.getContext("2d"),r=id(n*9973+17);s.clearRect(0,0,512,256),s.save(),s.filter="blur(4px)";for(let o=0;o<16;o++){let a=Hn(64,448,o/15)+(r()-.5)*20,c=65+r()*38,l=s.createRadialGradient(a,182,0,a,182,c);l.addColorStop(0,"rgba(255,255,255,0.32)"),l.addColorStop(.55,"rgba(250,253,255,0.13)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.save(),s.translate(a,182),s.scale(1.45,.55),s.fillStyle=l,s.beginPath(),s.arc(0,0,c,0,Math.PI*2),s.fill(),s.restore()}for(let o=0;o<24;o++){let a=r(),c=1-Math.pow(Math.abs(a*2-1),1.5),l=95+a*322+(r()-.5)*26,h=(36+r()*40)*(.62+c*.68),u=162-c*(30+r()*65),d=s.createRadialGradient(l-h*.15,u-h*.2,0,l,u,h);d.addColorStop(0,"rgba(255,255,255,0.8)"),d.addColorStop(.42,"rgba(252,254,255,0.46)"),d.addColorStop(.8,"rgba(247,252,255,0.1)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.beginPath(),s.arc(l,u,h,0,Math.PI*2),s.fill()}return s.restore(),Qi(i,{srgb:!0,anisotropy:2})}function y0(){let e=ji(256,256),t=e.getContext("2d"),i=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return i.addColorStop(0,"rgba(255,250,236,1)"),i.addColorStop(.12,"rgba(255,241,205,0.9)"),i.addColorStop(.32,"rgba(255,223,166,0.3)"),i.addColorStop(.65,"rgba(255,212,154,0.08)"),i.addColorStop(1,"rgba(255,210,160,0)"),t.fillStyle=i,t.fillRect(0,0,256,256),Qi(e,{srgb:!0,anisotropy:1})}var wa=3.46;var or=15.9,lo=-12.66,sr=.0254,lh=n=>sh.find(e=>e.id===n),Ma=lh("fwd"),rr=lh("aft"),v0=[lh("exit1"),lh("exit2")],Sa={x0:rr.x+rr.w/2+.06,x1:rr.x+rr.w/2+1},ao={x0:lo+.06,x1:rr.x-rr.w/2-.1},Ea=new vt;function od(n,e){let t=new Ge(n,e);return t.castShadow=!1,t.receiveShadow=!1,t.userData.noOcclude=!0,t}function Rn(n,e,[t,i,s],[r,o,a],c=0,l=0){let h=od(new gt(t,i,s),e);return h.position.set(r,o,a),h.rotation.set(0,l,c),n.add(h),h}function x0(){let n=(e,t=.7,i=.05,s={})=>new He({color:e,roughness:t,metalness:i,...s});return{carpet:n(3425886,.95,0,{emissive:791840,emissiveIntensity:.4}),aisleCarpet:n(5203588,.95,0,{emissive:1055786,emissiveIntensity:.4}),seatY:n(2576783,.82,0,{emissive:728893,emissiveIntensity:.45}),seatJ:n(8084037,.55,.05,{emissive:2759184,emissiveIntensity:.35}),headrest:n(15525590,.8,0,{emissive:3157026,emissiveIntensity:.3}),seatFrame:n(9344927,.42,.6),armrest:n(3883336,.6,.2),galley:n(13883354,.34,.55,{emissive:2106408,emissiveIntensity:.3}),galleyPanel:n(15658730,.6,.05,{emissive:2763304,emissiveIntensity:.3}),trolley:n(11449787,.4,.6),lav:n(15921644,.55,.02,{emissive:2894632,emissiveIntensity:.3}),lavDoor:n(13223096,.6,.02),partition:n(15065560,.7,.02,{emissive:2696991,emissiveIntensity:.3}),curtain:n(2241615,.9,0),exitStrip:new It({color:15775045,toneMapped:!1}),doorStrip:new It({color:14702415,toneMapped:!1}),deckFloor:n(3817284,.95,.02),panel:n(3814703,.62,.2),pedestal:n(2763823,.6,.25),leverWhite:n(15000800,.45,.05,{emissive:2763304,emissiveIntensity:.3}),cutoff:n(13116190,.45,.05,{emissive:3803142,emissiveIntensity:.4}),coaming:n(1448220,.95,.05),panelLight:n(3818315,.58,.25),console:n(3094077,.6,.22),pilotSeat:n(4014922,.72,.05,{emissive:1119255,emissiveIntensity:.4}),seatCream:n(14273716,.6,.02,{emissive:3025442,emissiveIntensity:.35}),pilotSheep:n(13223615,.98,0,{emissive:2631466,emissiveIntensity:.3}),consoleLight:n(10331047,.6,.22,{emissive:1382426,emissiveIntensity:.3}),metal:n(10134699,.35,.8),black:n(1119255,.5,.2),grip:n(1711393,.65,.1),warning:new It({color:16726832,toneMapped:!1}),caution:new It({color:16756768,toneMapped:!1}),hudGlass:new yn({color:10479816,roughness:.05,metalness:0,transmission:0,transparent:!0,opacity:.22,side:ht,depthWrite:!1})}}var rd=class{constructor(){this.parts=new Map}add(e,t,i,s){this.parts.has(e)||this.parts.set(e,{geo:t,mat:i,matrices:[]}),this.parts.get(e).matrices.push(s.clone())}build(e){for(let{geo:t,mat:i,matrices:s}of this.parts.values()){let r=new Un(t,i,s.length);s.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=!1,r.receiveShadow=!1,r.userData.noOcclude=!0,e.add(r)}}};function Ta(n,e,t,i=0){return Ea.position.set(n,e,t),Ea.rotation.set(0,0,i),Ea.scale.set(1,1,1),Ea.updateMatrix(),Ea.matrix}var ah={economy:{depth:.46,cushionY:.43,cushionT:.1,backH:.74,backT:.08,tilt:.2,arm:.05},business:{depth:.56,cushionY:.44,cushionT:.14,backH:.86,backT:.12,tilt:.24,arm:.12}};function cb(){let n=new Map;return(e,t)=>(n.has(e)||n.set(e,t()),n.get(e))}function hb(n,e,t,i,s,r,o,a){let c=ah[i],l=wa,h=i==="business"?t.seatJ:t.seatY,u=o+c.arm,d=[o+c.arm/2],f=[];for(let y of r){let b=u+y/2;f.push(b),u+=y+c.arm,d.push(u-c.arm/2)}let p=a;for(let y=0;y<r.length;y++){let b=r[y],v=p*f[y],T=`${i}-${b.toFixed(3)}`,w=e(`c-${T}`,()=>new gt(c.depth,c.cushionT,b));n.add(`c-${T}`,w,h,Ta(s,l+c.cushionY,v));let I=e(`b-${T}`,()=>new gt(c.backT,c.backH,b)),N=s-c.depth/2,S=l+c.cushionY+c.cushionT/2;n.add(`b-${T}`,I,h,Ta(N-Math.sin(c.tilt)*c.backH*.5-c.backT/2,S+Math.cos(c.tilt)*c.backH*.5,v,c.tilt));let M=e(`h-${T}`,()=>new gt(c.backT+.012,.2,b*.84));n.add(`h-${T}`,M,t.headrest,Ta(N-Math.sin(c.tilt)*(c.backH-.12)-c.backT/2+.004,S+Math.cos(c.tilt)*(c.backH-.12),v,c.tilt))}let _=e(`arm-${i}`,()=>new gt(c.depth*.9,.05,c.arm*(i==="business"?.9:1)));for(let y of d)n.add(`arm-${i}`,_,t.armrest,Ta(s-.02,l+.64,p*y));let g=d[d.length-1]-d[0],m=e(`leg-${i}-${g.toFixed(2)}`,()=>new gt(c.depth*.7,.05,g));return n.add(`leg-${i}-${g.toFixed(2)}`,m,t.seatFrame,Ta(s,l+.2,p*(d[0]+g/2))),d[d.length-1]}function b0(n,e,t){let i=new Qe;i.name=`cabin-layout-${e.id}`;let s=wa,r=new rd,o=cb(),a=(T,w=s+.64)=>t(T,w)-.08,c=[],l=0;{let T=[];for(let M=or;M>=lo;M-=.25)T.push(M);T.push(lo);let w=[],I=[];T.forEach((M,D)=>{let B=t(M,s+.02)-.03;if(w.push(M,s,-B,M,s,B),D>0){let L=(D-1)*2;I.push(L,L+1,L+2,L+1,L+3,L+2)}});let N=new Je;N.setAttribute("position",new Pe(w,3)),N.setIndex(I),N.computeVertexNormals();let S=od(N,n.carpet);S.name="cabin-floor",i.add(S),N.attributes.normal.getY(0)<0&&(N.setIndex(I.map((M,D)=>I[D-D%3+[0,2,1][D%3]])),N.computeVertexNormals())}let h=Ma.x+Ma.w/2+.04,u=or-.04;{let T=Math.min(a((h+u)/2,s+1),1.75),w=.42,I=Math.abs(T-w),N=u-h;Rn(i,n.galleyPanel,[N,2,I],[(h+u)/2,s+1,(T+w)/2]),Rn(i,n.galley,[.02,.06,I-.06],[h-.005,s+1.02,(T+w)/2]);for(let M=0;M<2;M++){let D=w+.24+M*.42;Math.abs(D)>Math.abs(T)-.2||Rn(i,n.trolley,[.03,.95,.36],[h-.012,s+.5,D])}for(let M=0;M<3;M++){let D=w+.2+M*.38;Math.abs(D)>Math.abs(T)-.15||Rn(i,n.galley,[.025,.32,.32],[h-.01,s+1.45,D])}let S=Math.min(a((h+u)/2,s+1),1.6);Rn(i,n.lav,[N,2,S-.42],[(h+u)/2,s+1,-(S+.42)/2]),Rn(i,n.lavDoor,[.02,1.8,.56],[h-.005,s+.92,-(.42+.34)])}let d=[18*sr,18.5*sr,18*sr],f=[21*sr,21*sr],p=Ma.x-Ma.w/2-.22,_=1,g=(T,w)=>{let I=ah[T],N=T==="business"?f:d,S=N.reduce((B,L)=>B+L,0)+I.arm*(N.length+1),M=T==="business"?.33:.25,D=a(w-.25)-(M+S);D<0&&(M=Math.max(.19,M+D));for(let B of[1,-1])hb(r,o,n,T,w,N,M,B);c.push({num:_,kind:T,x:w}),_+=1,l+=N.length*2};if(e.business){let T=e.business.pitch*sr,w=ah.business.depth;for(let N=0;N<e.business.rows;N++)g("business",p-w/2),p-=T;let I=p+T-w-.32;for(let N of[1,-1]){let S=Math.min(a(I),1.8);Rn(i,n.partition,[.05,1.25,S-.42],[I,s+.63,N*((S+.42)/2)])}p=I-.3,_=31}let m=e.economy.pitch*sr,y=ah.economy.depth,b=.36;for(let T=0;T<e.economy.rows;T++){let w=p-y/2;for(let I of v0){let N=I.x+.18,S=I.x-.18,M=w+y/2,D=w-y/2-b;M>S&&D<N&&(w=S-y/2)}g("economy",w),p=w+y/2-m}let v=c[c.length-1].x-y/2-b;for(let T of v0)for(let w of[1,-1]){let I=a(T.x,s+.05);Rn(i,n.exitStrip,[.05,.006,I-.25],[T.x,s+.006,w*((I+.25)/2)])}for(let T of[Ma,rr])for(let w of[1,-1]){let I=a(T.x,s+.05);Rn(i,n.doorStrip,[T.w,.006,.05],[T.x,s+.006,w*(I-.04)])}for(let T of[1,-1]){let w=(Sa.x0+Sa.x1)/2,I=Math.min(a(w,s+1),1.65),N=Rn(i,n.lav,[Sa.x1-Sa.x0,2,I-.4],[w,s+1,T*((I+.4)/2)]);N.name="aft-lavatory",Rn(i,n.lavDoor,[.02,1.8,.52],[Sa.x1+.005,s+.92,T*(.4+.34)])}{let T=(ao.x0+ao.x1)/2,w=t(T,s+.9)-.12;Rn(i,n.galleyPanel,[ao.x1-ao.x0,1.85,w*2],[T,s+.93,0]),Rn(i,n.galley,[.02,.06,w*2-.1],[ao.x1+.005,s+1,0]);for(let I=-2;I<=2;I++)Math.abs(I*.4)>w-.25||Rn(i,n.trolley,[.03,.95,.34],[ao.x1+.012,s+.5,I*.4])}return r.build(i),i.userData.seatCount=l,i.userData.rows=c,i.userData.lastRowBack=v,i}function ad(n,e,t,i,s,r,{floor:o,top:a,door:c=null,thickness:l=.06}){let h=new Kn,u=40,d=[];for(let p=0;p<=u;p++){let _=o+(a-o)*p/u;d.push([t(e,_)-.04,_])}h.moveTo(-d[0][0],o);for(let[p,_]of d)h.lineTo(p,_);for(let p=d.length-1;p>=0;p--)h.lineTo(-d[p][0],d[p][1]);if(h.closePath(),c){let p=new Vs;p.moveTo(-c.w/2,o+.001),p.lineTo(c.w/2,o+.001),p.lineTo(c.w/2,o+c.h),p.lineTo(-c.w/2,o+c.h),p.closePath(),h.holes.push(p)}let f=new Fn(h,{depth:l,bevelEnabled:!1});return f.rotateY(Math.PI/2),f.translate(e-l/2,0,0),od(f,n)}var Aa=new A;function ti(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Aa.copy(e),Aa[i]=0,Aa.normalize();let l=.5*o/(o+a),h=1-Aa.angleTo(n)/c;return Math.sign(Aa[t])===1?h*l:a/(o+a)+l+l*(1-h)}var co=class n extends gt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new A,l=new A,h=new A(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new A,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[y+0]=ti(_,l,"z","y",r,i),f[y+1]=1-ti(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-ti(_,l,"z","y",r,i),f[y+1]=1-ti(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-ti(_,l,"x","z",r,e),f[y+1]=ti(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[y+0]=1-ti(_,l,"x","z",r,e),f[y+1]=1-ti(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[y+0]=1-ti(_,l,"x","y",r,e),f[y+1]=1-ti(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=ti(_,l,"x","y",r,e),f[y+1]=1-ti(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function es(n,e,t,{aniso:i=8}={}){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let o=new wi(s);return o.colorSpace=Gt,o.anisotropy=i,o}function ub(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ra(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=n;let r=s.getContext("2d"),o=ub(e);return i(r,n,o,t),s}function Ca(n,e,t=!1){let i=new wi(n);return i.wrapS=Os,i.wrapT=Os,i.repeat.set(e,e),i.anisotropy=4,t&&(i.colorSpace=Gt),i}function Ia(n,e,t,i,s,r,o,a){for(let c=0;c<i;c++){let l=t()*e,h=t()*e,u=s+t()*(r-s),d=t()<.5?o:a;for(let f of[-e,0,e])for(let p of[-e,0,e]){let _=n.createRadialGradient(l+f,h+p,0,l+f,h+p,u);_.addColorStop(0,d),_.addColorStop(1,"rgba(128,128,128,0)"),n.fillStyle=_,n.fillRect(l+f-u,h+p-u,u*2,u*2)}}}function E0(){let n=Ra(256,11,1,(r,o,a)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o),Ia(r,o,a,1400,2,5,"rgba(170,170,170,0.5)","rgba(90,90,90,0.5)")}),e=Ra(256,23,1,(r,o,a)=>{r.fillStyle="#7a7a7a",r.fillRect(0,0,o,o),Ia(r,o,a,520,6,15,"rgba(235,235,235,0.75)","rgba(40,40,40,0.7)"),Ia(r,o,a,900,2,5,"rgba(250,250,250,0.6)","rgba(60,60,60,0.5)")}),t=Ra(256,29,1,(r,o,a)=>{r.fillStyle="#a39d93",r.fillRect(0,0,o,o),Ia(r,o,a,420,6,16,"rgba(196,190,178,0.8)","rgba(122,116,107,0.75)"),Ia(r,o,a,700,2,5,"rgba(214,208,197,0.6)","rgba(132,126,117,0.5)")}),i=Ra(128,37,1,(r,o,a)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o);for(let c=0;c<5200;c++){let l=70+Math.floor(a()*120);r.fillStyle=`rgb(${l},${l},${l})`,r.fillRect(a()*o,a()*o,1.6,1.6)}}),s=Ra(128,41,1,(r,o,a)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o);for(let c=0;c<3600;c++){let l=108+Math.floor(a()*44);r.fillStyle=`rgb(${l},${l},${l})`,r.fillRect(a()*o,a()*o,1.2,1.2)}});return{leather:Ca(n,5),wool:Ca(e,2.2),woolColor:Ca(t,2.2,!0),carpet:Ca(i,9),plastic:Ca(s,7)}}function M0(n,e,t,i,s){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle="#05080b",n.fillRect(e,t,i,s);let r=s*.6,o=e+i*.2,a=i*.6,c=t+s*.08+r*.52;n.save(),n.beginPath(),n.roundRect(o,t+s*.08,a,r,10),n.clip(),n.fillStyle="#1f8fe6",n.fillRect(o,t,a,c-t),n.fillStyle="#8c4a1f",n.fillRect(o,c,a,s),n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(o,c),n.lineTo(o+a,c);for(let f of[-2,-1,1,2]){let p=f%2?a*.07:a*.13;n.moveTo(o+a/2-p,c+f*r*.11),n.lineTo(o+a/2+p,c+f*r*.11)}n.stroke(),n.restore(),n.strokeStyle="#ffd400",n.lineWidth=4,n.beginPath(),n.moveTo(o+a*.22,c),n.lineTo(o+a*.4,c),n.moveTo(o+a*.6,c),n.lineTo(o+a*.78,c),n.stroke(),n.strokeStyle="#ff3cf2",n.lineWidth=2.5,n.beginPath(),n.moveTo(o+a*.3,c-5),n.lineTo(o+a*.7,c-5),n.moveTo(o+a*.52,c-r*.2),n.lineTo(o+a*.52,c+r*.2),n.stroke();let l=(f,p,_)=>{n.fillStyle="#3a444e",n.fillRect(f,t+s*.08,i*.15,r),n.strokeStyle="#d7dde2",n.lineWidth=1.5;for(let g=0;g<9;g++){let m=t+s*.08+r*(g+.5)/9;n.beginPath(),n.moveTo(_?f+i*.12:f,m),n.lineTo(_?f+i*.15:f+i*.03,m),n.stroke()}n.fillStyle="#000",n.fillRect(f+2,c-s*.045,i*.15-4,s*.09),n.strokeStyle="#ffd400",n.strokeRect(f+2,c-s*.045,i*.15-4,s*.09),n.fillStyle="#fff",n.font=`bold ${Math.round(s*.06)}px Arial`,n.textAlign="center",n.fillText(p,f+i*.075,c+s*.022)};l(e+i*.03,"250",!0),l(e+i*.82,"12000",!1),n.font=`bold ${Math.round(s*.045)}px Arial`,n.textAlign="center",n.fillStyle="#33e05a",["SPD","HDG","ALT","AP1"].forEach((f,p)=>n.fillText(f,e+i*(.2+p*.2),t+s*.055));let h=e+i*.5,u=t+s*1.08,d=s*.36;n.fillStyle="#10161b",n.beginPath(),n.arc(h,u,d,Math.PI,0),n.fill(),n.strokeStyle="#e8ecef",n.lineWidth=2,n.beginPath(),n.arc(h,u,d,Math.PI*1.05,Math.PI*1.95),n.stroke();for(let f=1.08;f<1.93;f+=.06)n.beginPath(),n.moveTo(h+Math.cos(f*Math.PI)*d,u+Math.sin(f*Math.PI)*d),n.lineTo(h+Math.cos(f*Math.PI)*d*.9,u+Math.sin(f*Math.PI)*d*.9),n.stroke();n.strokeStyle="#ff3cf2",n.beginPath(),n.moveTo(h,u-d),n.lineTo(h,u-d*.45),n.stroke(),n.restore()}function T0(n,e,t,i,s,r,o,a){n.font=`${o}px Arial`,n.textAlign="left",s.forEach((c,l)=>{n.fillStyle=a[l%a.length],n.fillText(c,e,t+l*r,i)})}function S0(n,e,t,i,s){let r=n.createLinearGradient(e,t,e,t+s);r.addColorStop(0,"#231c3a"),r.addColorStop(1,"#14122a"),n.fillStyle=r,n.fillRect(e,t,i,s),n.fillStyle="#c7b8ff",n.font=`bold ${Math.round(s*.05)}px Arial`,n.textAlign="left",n.fillText("MU 9191",e+i*.08,t+s*.1),T0(n,e+i*.08,t+s*.2,i*.84,["UTC 06:42","ZSSS → ZBAA","GW 68.4 T","TAT +12 °C","SAT −41 °C","VHF1 124.875","QNH 1013"],s*.085,Math.round(s*.045),["#e3dcff","#b9a9ee"]),n.strokeStyle="#6c5db0",n.lineWidth=2,n.beginPath(),n.arc(e+i*.72,t+s*.84,s*.09,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(e+i*.72,t+s*.84),n.lineTo(e+i*.72,t+s*.77),n.moveTo(e+i*.72,t+s*.84),n.lineTo(e+i*.79,t+s*.86),n.stroke()}function db(n,e,t,i,s){n.fillStyle="#05080b",n.fillRect(e,t,i,s);let r=(a,c,l,h,u)=>{n.lineWidth=3,n.strokeStyle="#d6dde2",n.beginPath(),n.arc(a,c,l,Math.PI*.8,Math.PI*2.05),n.stroke(),n.strokeStyle="#ff3b30",n.beginPath(),n.arc(a,c,l,Math.PI*1.95,Math.PI*2.05),n.stroke();let d=Math.PI*(.8+1.25*h);n.strokeStyle="#33e05a",n.beginPath(),n.moveTo(a,c),n.lineTo(a+Math.cos(d)*l,c+Math.sin(d)*l),n.stroke(),n.fillStyle="#33e05a",n.font=`bold ${Math.round(l*.5)}px Arial`,n.textAlign="center",n.fillText((h*100).toFixed(1),a+l*.2,c+l*.7),n.fillStyle="#9fb0bb",n.font=`${Math.round(l*.38)}px Arial`,n.fillText(u,a,c-l*1.15)},o=Math.min(i,s)*.13;r(e+i*.27,t+s*.26,o,.82,"N1"),r(e+i*.73,t+s*.26,o,.82,"N1"),r(e+i*.27,t+s*.62,o*.8,.55,"EGT"),r(e+i*.73,t+s*.62,o*.8,.56,"EGT"),n.fillStyle="#d6dde2",n.font=`${Math.round(s*.045)}px Arial`,n.textAlign="center",n.fillText("N2 91.2      91.0",e+i*.5,t+s*.83),n.fillText("FF 1240    1236",e+i*.5,t+s*.9),n.fillStyle="#33e05a",n.fillText("FOB 14 200 KG",e+i*.5,t+s*.97)}function fb(n,e,t,i,s){n.fillStyle="#05080b",n.fillRect(e,t,i,s),n.strokeStyle="#2c3640",n.strokeRect(e+3,t+3,i-6,s-6);let r=[["PARK BRAKE ON","#33e05a"],["APU RUNNING","#33e05a"],["SEAT BELTS","#e8ecef"],["NO SMOKING","#e8ecef"],["CAB ALT 6400 FT","#e8ecef"],["FLAPS 0","#3fd0ff"],["GEAR DOWN","#33e05a"],["DOORS CLOSED","#33e05a"],["HYD 1 2 3  3000","#e8ecef"],["ELEC AC BUS OK","#e8ecef"],["FUEL X-FEED OFF","#e8ecef"]];n.font=`${Math.round(s*.052)}px Arial`,n.textAlign="left",r.forEach(([o,a],c)=>{n.fillStyle=a,n.fillText(o,e+i*.07,t+s*(.1+c*.078),i*.86)})}function pb(n,e,t,i,s){n.fillStyle="#05080b",n.fillRect(e,t,i,s),n.fillStyle="#3fd0ff",n.font=`bold ${Math.round(s*.055)}px Arial`,n.textAlign="left",n.fillText("ACT RTE 1",e+i*.06,t+s*.09);let r=[];["ZSSS/35L","PIKAS","SASAN","LAMEN","OLGAP","DALIM","VYK","ZBAA/36R"].forEach((o,a)=>{r.push(`${o.padEnd(9)} ${String(18+a*37).padStart(4)}NM`)}),T0(n,e+i*.06,t+s*.2,i*.9,r,s*.092,Math.round(s*.052),["#e8ecef","#33e05a"])}function mb(n,e,t,i,s){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle="#05080b",n.fillRect(e,t,i,s);let r=e+i*.5,o=t+s*.56,a=Math.min(i,s)*.4;n.strokeStyle="#e8ecef",n.lineWidth=2,n.beginPath(),n.arc(r,o,a,0,Math.PI*2),n.stroke(),n.setLineDash([5,7]),n.beginPath(),n.arc(r,o,a*.5,0,Math.PI*2),n.stroke(),n.setLineDash([]);for(let c=0;c<36;c++){let l=c/36*Math.PI*2,h=a*(c%3?.94:.88);n.beginPath(),n.moveTo(r+Math.cos(l)*a,o+Math.sin(l)*a),n.lineTo(r+Math.cos(l)*h,o+Math.sin(l)*h),n.stroke()}n.strokeStyle="#ff3cf2",n.lineWidth=3,n.beginPath(),n.moveTo(r,o),n.lineTo(r+a*.18,o-a*.5),n.lineTo(r+a*.05,o-a*.98),n.stroke(),n.strokeStyle="#ffd400",n.beginPath(),n.moveTo(r,o-a*.14),n.lineTo(r,o+a*.1),n.moveTo(r-a*.1,o-a*.03),n.lineTo(r+a*.1,o-a*.03),n.stroke(),n.fillStyle="#33e05a",n.font=`bold ${Math.round(s*.05)}px Arial`,n.textAlign="left",n.fillText("GS 412",e+i*.05,t+s*.08),n.textAlign="right",n.fillText("SASAN 42",e+i*.95,t+s*.08),n.restore()}function La(n,e,t){n.fillStyle="#020304",n.fillRect(0,0,e,t)}function ld(n){return es(768,480,(e,t,i)=>{La(e,t,i);let s=t*.33;n?(M0(e,4,4,t-s-8,i-8),S0(e,t-s,4,s-4,i-8)):(S0(e,4,4,s-4,i-8),M0(e,s+4,4,t-s-8,i-8))})}function w0(){return es(768,480,(n,e,t)=>{La(n,e,t),fb(n,4,4,e*.5-6,t-8),db(n,e*.5+2,4,e*.5-6,t-8)})}function A0(){return es(768,480,(n,e,t)=>{La(n,e,t),pb(n,4,4,e*.42-6,t-8),mb(n,e*.42+2,4,e*.58-6,t-8)})}function R0(){return es(768,480,(n,e,t)=>{La(n,e,t),n.fillStyle="#0a0f14",n.fillRect(4,4,e-8,t-8);let i=e/2,s=(o,a,c)=>{n.fillStyle="#1b2a3a",n.fillRect(o+6,8,i-12,30),n.fillStyle="#dfe6ea",n.font="bold 17px Arial",n.textAlign="left",n.fillText(a,o+14,29),c.forEach((l,h)=>{n.strokeStyle=h===0?"#33e05a":"#7f8c95",n.lineWidth=2,n.strokeRect(o+10+h*90,46,82,24),n.fillStyle=h===0?"#33e05a":"#cfd8dd",n.font="13px Arial",n.textAlign="center",n.fillText(l,o+51+h*90,63)})};s(0,"CHECKLIST · BEFORE START",["Normal","Abnormal","Emerg","Reset"]),s(i,"FLIGHT PLAN · ROUTE 1",["Lateral","Vertical","Perf","Plan"]);let r=["Cockpit preparation","Oxygen","Passenger signs","Flight instruments","QNH","Autobrake","Parking brake","Fuel quantity","Take-off data","Windows / doors","Beacon","Thrust levers"];n.font="15px Arial";for(let o=0;o<r.length;o++){let a=100+o*30;n.textAlign="left",n.fillStyle=o<4?"#33e05a":"#e8ecef",n.fillText(r[o],16,a),n.textAlign="right",n.fillText(o<4?"CHECKED ✓":". . . . . SET",i-14,a),n.textAlign="left",n.fillStyle=o===2?"#3fd0ff":"#e8ecef",n.fillText(`WPT${String(o+1).padStart(2,"0")}   ${(15.1+o*3.2).toFixed(1)}   FL${210+o*10}   ${(1450.5-o*36).toFixed(1)}`,i+16,a)}n.strokeStyle="#4b5660",n.beginPath(),n.moveTo(i,44),n.lineTo(i,t-10),n.stroke()})}function C0(){return es(192,224,(n,e,t)=>{La(n,e,t),n.fillStyle="#1f8fe6",n.fillRect(6,6,e-12,t*.5),n.fillStyle="#8c4a1f",n.fillRect(6,t*.5,e-12,t*.42),n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(6,t*.5),n.lineTo(e-6,t*.5),n.stroke(),n.strokeStyle="#ffd400",n.lineWidth=4,n.beginPath(),n.moveTo(e*.25,t*.5),n.lineTo(e*.42,t*.5),n.moveTo(e*.58,t*.5),n.lineTo(e*.75,t*.5),n.stroke(),n.fillStyle="#000",n.fillRect(6,t*.42,40,30),n.fillRect(e-52,t*.42,46,30),n.fillStyle="#33e05a",n.font="bold 18px Arial",n.textAlign="center",n.fillText("250",26,t*.42+22),n.fillText("12000",e-29,t*.42+22,44)})}function I0(n,e="#3fd0ff"){return es(256,160,(t,i,s)=>{t.fillStyle="#060b12",t.fillRect(0,0,i,s),t.fillStyle="#14263c",t.fillRect(0,0,i,30),t.fillStyle=e,t.font="bold 20px Arial",t.textAlign="left",t.fillText(n,10,22),t.fillStyle="#33e05a",t.font="bold 26px monospace",t.fillText("124.875",10,66),t.fillStyle="#e8ecef",t.fillText("118.050",140,66),t.fillStyle=e,t.font="18px monospace",t.fillText("NAV 117.50   ADF 1492",10,100),t.fillStyle="#ffb347",t.fillText("ATC 1200   TCAS STBY",10,134)})}function P0(){return es(512,360,(n,e,t)=>{n.fillStyle="#f4f3ee",n.fillRect(0,0,e,t),n.fillStyle="#263445",n.fillRect(0,0,e,30),n.fillStyle="#fff",n.font="bold 16px Arial",n.fillText("ZSSS  ILS 35L · AIRPORT CHART",12,21),n.strokeStyle="#9aa4ad",n.lineWidth=1;for(let i=0;i<9;i++)n.beginPath(),n.moveTo(0,50+i*38),n.lineTo(e,50+i*38),n.stroke();n.strokeStyle="#2d5d9a",n.lineWidth=7,n.beginPath(),n.moveTo(90,t-50),n.lineTo(e-120,80),n.stroke(),n.lineWidth=4,n.strokeStyle="#5f7d55",n.beginPath(),n.moveTo(150,t-40),n.lineTo(e-60,110),n.stroke(),n.strokeStyle="#b44",n.lineWidth=1.5;for(let i=0;i<5;i++)n.beginPath(),n.arc(e*.62,t*.5,20+i*22,0,Math.PI*2),n.stroke()})}var gb="#e9e5dc",_b={white:"#f3f0e6",amber:"#ffb020",red:"#ff453a",green:"#35d36a",blue:"#4bb8ff"},Pa=class{constructor(){this.kinds=new Map}add(e,t){this.kinds.has(e)||this.kinds.set(e,[]),this.kinds.get(e).push(t.clone())}build(e,t){for(let[i,s]of this.kinds){let r=t[i];if(!r)continue;let o=new Un(r.geo,r.mat,s.length);s.forEach((a,c)=>o.setMatrixAt(c,a)),o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),o.castShadow=!1,o.receiveShadow=!1,o.userData.noOcclude=!0,o.name=`deck-${i}`,e.add(o)}}};function L0(){let n=(h,u,d=.05,f={})=>new He({color:h,roughness:u,metalness:d,...f}),e=n(14273974,.55,.02,{emissive:3814440,emissiveIntensity:.35}),t=n(1316118,.5,.1,{emissive:723724,emissiveIntensity:.4}),i=n(12592159,.45,.05,{emissive:4852232,emissiveIntensity:.5}),s=n(11054513,.35,.8),r=(h,u)=>{let d=new At(h*.86,h,u,18);return d.translate(0,u/2,0),d},o=new zs(.0062,.022,3,10);o.translate(0,.017,0);let a=new At(.0028,.004,.02,8);a.translate(0,.01,0);let c=new gt(.024,.014,.03);c.translate(0,.007,0);let l=new gt(.0125,.004,.0125);return l.translate(0,.002,0),{knobIvory:{geo:r(.0105,.018),mat:e},knobIvoryLg:{geo:r(.017,.024),mat:e},knobBlack:{geo:r(.0105,.018),mat:t},knobBlackLg:{geo:r(.016,.022),mat:t},paddle:{geo:o,mat:e},toggle:{geo:a,mat:s},guard:{geo:c,mat:i},key:{geo:l,mat:t},mats:{ivory:e,black:t,red:i,metal:s}}}var _i=class{constructor(e,t,{ppm:i=1100,bg:s="#2c2724",ink:r=gb}={}){this.w=e,this.h=t,this.ppm=i,this.ink=r,this.canvas=document.createElement("canvas"),this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(t*i),this.ctx=this.canvas.getContext("2d"),this.ctx.fillStyle=s,this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.parts=[]}X(e){return e*this.ppm}Y(e){return(this.h-e)*this.ppm}fill(e,t,i,s,r){return this.ctx.fillStyle=r,this.ctx.fillRect(this.X(e),this.Y(s),(i-e)*this.ppm,(s-t)*this.ppm),this}frame(e,t,i,s,{title:r="",fill:o=null}={}){let{ctx:a}=this,c=this.X(e),l=this.Y(s),h=(i-e)*this.ppm,u=(s-t)*this.ppm;o&&(a.fillStyle=o,a.fillRect(c,l,h,u)),a.strokeStyle="rgba(0,0,0,0.55)",a.lineWidth=3,a.strokeRect(c+1.5,l+1.5,h-3,u-3),a.strokeStyle="rgba(255,255,255,0.1)",a.lineWidth=1,a.strokeRect(c+3.5,l+3.5,h-7,u-7),a.fillStyle="#8a8f93";for(let[d,f]of[[c+8,l+8],[c+h-8,l+8],[c+8,l+u-8],[c+h-8,l+u-8]])a.beginPath(),a.arc(d,f,2.6,0,Math.PI*2),a.fill();return r&&this.label((e+i)/2,s-.012,r,.0075),this}label(e,t,i,s=.0065,{color:r=this.ink,align:o="center",bold:a=!0}={}){let{ctx:c}=this;return c.fillStyle=r,c.font=`${a?"bold ":""}${Math.max(6,Math.round(s*this.ppm))}px Arial`,c.textAlign=o,c.textBaseline="middle",c.fillText(i,this.X(e),this.Y(t)),c.textBaseline="alphabetic",this}line(e,{color:t=this.ink,width:i=.0016}={}){let{ctx:s}=this;return s.strokeStyle=t,s.lineWidth=Math.max(1.2,i*this.ppm),s.lineJoin="round",s.beginPath(),e.forEach(([r,o],a)=>a?s.lineTo(this.X(r),this.Y(o)):s.moveTo(this.X(r),this.Y(o))),s.stroke(),this}button(e,t,{size:i=.02,lit:s=null,label:r="",sub:o=""}={}){let{ctx:a}=this,c=i*this.ppm,l=this.X(e)-c/2,h=this.Y(t)-c/2;return a.fillStyle="#0d0e0f",a.fillRect(l,h,c,c),a.strokeStyle=this.ink,a.lineWidth=1.6,a.strokeRect(l+1,h+1,c-2,c-2),s&&(a.fillStyle=_b[s]||s,a.fillRect(l+c*.18,h+c*.2,c*.64,c*.22)),o&&(a.fillStyle="rgba(233,229,220,0.55)",a.fillRect(l+c*.22,h+c*.62,c*.56,c*.1)),r&&this.label(e,t+i*.5+.007,r,.0058),this}screen(e,t,i,s,r){let{ctx:o}=this,a=this.X(e),c=this.Y(s),l=(i-e)*this.ppm,h=(s-t)*this.ppm;return o.save(),o.fillStyle="#020304",o.fillRect(a-3,c-3,l+6,h+6),o.beginPath(),o.rect(a,c,l,h),o.clip(),r(o,a,c,l,h),o.restore(),this}knob(e,t,{kind:i="knobIvory",label:s="",ring:r=!0,r:o=.016}={}){let{ctx:a}=this;if(r){a.strokeStyle="rgba(233,229,220,0.75)",a.lineWidth=1.2;let c=this.X(e),l=this.Y(t),h=o*this.ppm;for(let u=0;u<7;u++){let d=(-135+u*45)*Math.PI/180;a.beginPath(),a.moveTo(c+Math.sin(d)*h,l-Math.cos(d)*h),a.lineTo(c+Math.sin(d)*h*1.22,l-Math.cos(d)*h*1.22),a.stroke()}}return a.fillStyle="rgba(0,0,0,0.45)",a.beginPath(),a.arc(this.X(e)+2,this.Y(t)+3,o*.8*this.ppm,0,Math.PI*2),a.fill(),s&&this.label(e,t+o+.011,s,.0058),this.parts.push({kind:i,u:e,v:t}),this}paddle(e,t,{label:i="",lean:s=.38}={}){let{ctx:r}=this;return r.fillStyle="#0d0e0f",r.beginPath(),r.roundRect(this.X(e)-7,this.Y(t)-11,14,22,4),r.fill(),i&&this.label(e,t+.021,i,.0058),this.parts.push({kind:"paddle",u:e,v:t,lean:s}),this}toggle(e,t,{label:i="",lean:s=.45}={}){let{ctx:r}=this;return r.fillStyle="#9da2a6",r.beginPath(),r.arc(this.X(e),this.Y(t),5,0,Math.PI*2),r.fill(),i&&this.label(e,t+.014,i,.0055),this.parts.push({kind:"toggle",u:e,v:t,lean:s}),this}guard(e,t,{label:i=""}={}){return i&&this.label(e,t+.024,i,.0058),this.parts.push({kind:"guard",u:e,v:t}),this}keys(e,t,i,s,{pitch:r=.0165,proud:o=!0}={}){let{ctx:a}=this;for(let c=0;c<s;c++)for(let l=0;l<i;l++){let h=e+l*r,u=t+c*r,d=r*.78*this.ppm;a.fillStyle="#101112",a.fillRect(this.X(h)-d/2,this.Y(u)-d/2,d,d),a.fillStyle="rgba(233,229,220,0.8)",a.fillRect(this.X(h)-d*.2,this.Y(u)-1,d*.4,2),o&&this.parts.push({kind:"key",u:h,v:u})}return this}mount(e,t,i,s,r,{lit:o=.34,lift:a=.0015}={}){let c=s.clone().normalize(),l=r.clone().normalize(),h=new A().crossVectors(c,l).normalize(),u=new wi(this.canvas);u.colorSpace=Gt,u.anisotropy=8;let d=new He({map:u,roughness:.78,metalness:.06,emissive:16777215,emissiveMap:u,emissiveIntensity:o}),f=new Ge(new Ai(this.w,this.h),d);f.matrixAutoUpdate=!1;let p=i.clone().addScaledVector(h,a);f.matrix.makeBasis(c,l,h).setPosition(p),f.userData.noOcclude=!0,e.add(f);let _=new mt,g=new mt,m=new A().crossVectors(c,h);for(let y of this.parts){let b=p.clone().addScaledVector(c,y.u-this.w/2).addScaledVector(l,y.v-this.h/2);_.makeBasis(c,h,m).setPosition(b),y.lean&&(g.makeRotationX(-y.lean),_.multiply(g)),t.add(y.kind,_)}return f}};var dt=3.46,yb={floor:dt,bulkheadX:15.9,seatX:17.2,seatZ:.53,eye:[17.27,4.72,.53]},lt=(n,e,t)=>new A(n,e,t),Ss=lt(0,0,1),Da=(n,e,t)=>n+(e-n)*t;function Tt(n,e,t){let i=new Ge(n,e);return i.castShadow=!1,i.receiveShadow=!1,i.userData.noOcclude=!0,t&&(i.name=t),i}function st(n,e,[t,i,s],[r,o,a],{rx:c=0,ry:l=0,rz:h=0,r:u=.02,name:d}={}){let f=Math.min(u,t/2.02,i/2.02,s/2.02),p=Tt(new co(t,i,s,3,f),e,d);return p.position.set(r,o,a),p.rotation.set(c,l,h),n.add(p),p}function Na(n,e,[t,i,s],[r,o,a],{rx:c=0,ry:l=0,rz:h=0,name:u}={}){let d=Tt(new gt(t,i,s),e,u);return d.position.set(r,o,a),d.rotation.set(c,l,h),n.add(d),d}var vb=lt(0,1,0);function Mn(n,e,t,i,s,r=s,o=12){let a=i.clone().sub(t),c=a.length(),l=Tt(new At(r,s,c,o),e);return l.position.copy(t).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(vb,a.normalize()),n.add(l),l}function ho(n,e,t,i,s,r,o,a=0){let c=r.clone().normalize(),l=o.clone().normalize(),h=new A().crossVectors(c,l),u=Tt(new Ai(t,i),e);return u.matrixAutoUpdate=!1,u.matrix.makeBasis(c,l,h).setPosition(s.clone().addScaledVector(h,a)),n.add(u),u}function D0(n,e,t,i,s){let r=new co(n,e,t,6,Math.min(i,n/2.02,e/2.02,t/2.02)),o=r.attributes.position,a=r.attributes.normal,c=(l,h,u)=>{let d=Math.sin(l*127.1+h*311.7+u*74.7)*43758.5453;return d-Math.floor(d)};for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getY(l),d=o.getZ(l),p=(c(Math.round(h*300),Math.round(u*300),Math.round(d*300))-.4)*s;o.setXYZ(l,h+a.getX(l)*p,u+a.getY(l)*p,d+a.getZ(l)*p)}return r}function xb(n){let e=i=>new He(i),t=i=>new yn(i);return{floor:e({color:2829874,roughness:.96,bumpMap:n.carpet,bumpScale:1.4}),beige:e({color:13353130,roughness:.6,bumpMap:n.plastic,bumpScale:.5,emissive:2762270,emissiveIntensity:.28}),taupe:e({color:8089958,roughness:.72,bumpMap:n.leather,bumpScale:.7}),brown:e({color:4208431,roughness:.64,metalness:.04,bumpMap:n.plastic,bumpScale:.45,emissive:986122,emissiveIntensity:.4}),brownDark:e({color:2761760,roughness:.72,emissive:657415,emissiveIntensity:.4}),coaming:e({color:1644567,roughness:.97}),leather:e({color:12825497,roughness:.48,bumpMap:n.leather,bumpScale:1.6,emissive:3024926,emissiveIntensity:.22}),wool:t({color:16777215,map:n.woolColor,bumpMap:n.wool,bumpScale:7,roughness:1,sheen:1,sheenRoughness:.8,sheenColor:new We(15328215),emissive:2368030,emissiveIntensity:.25}),black:e({color:1118739,roughness:.55,metalness:.15}),rubber:e({color:1513498,roughness:.88}),metal:e({color:11120564,roughness:.3,metalness:.88}),satin:e({color:9538950,roughness:.42,metalness:.55}),ceiling:e({color:12235945,roughness:.82,bumpMap:n.plastic,bumpScale:.3,emissive:2631200,emissiveIntensity:.3,side:ht}),belt:e({color:1645084,roughness:.92,bumpMap:n.carpet,bumpScale:1}),white:e({color:15065817,roughness:.42,emissive:2763046,emissiveIntensity:.25}),red:e({color:12592159,roughness:.45,emissive:4852232,emissiveIntensity:.5}),glass:t({color:395532,roughness:.04,metalness:0,transparent:!0,opacity:.14,depthWrite:!1}),frame:e({color:4867133,roughness:.7})}}function bb(n,e,t,i){let s=-Math.sign(i);for(let h of[-.16,.16])Na(n,e.satin,[.9,.025,.035],[t-.12,dt+.013,i+h]);st(n,e.black,[.4,.24,.36],[t,dt+.15,i],{r:.04}),st(n,e.leather,[.5,.11,.5],[t,dt+.34,i],{r:.045});for(let h of[-.225,.225])st(n,e.leather,[.46,.1,.07],[t,dt+.42,i+h],{r:.035});let r=Tt(D0(.47,.1,.41,.045,.02),e.wool,"seat-sheepskin");r.position.set(t+.01,dt+.43,i),n.add(r);let o=.17,a=h=>t-.255-Math.sin(o)*h,c=h=>dt+.42+Math.cos(o)*h;st(n,e.leather,[.13,.78,.48],[a(.4),c(.4),i],{rz:o,r:.055});for(let h of[-.215,.215])st(n,e.leather,[.17,.6,.07],[a(.36)+.045,c(.36),i+h],{rz:o,r:.033});let l=Tt(D0(.085,.64,.38,.04,.02),e.wool,"seat-sheepskin");l.position.set(a(.38)+.075,c(.38),i),l.rotation.z=o,n.add(l),st(n,e.leather,[.13,.22,.3],[a(.9)+.01,c(.9),i],{rz:o,r:.05}),st(n,e.leather,[.36,.06,.075],[t-.02,dt+.66,i-s*.29],{r:.028}),st(n,e.black,[.04,.2,.04],[t-.14,dt+.56,i-s*.29],{r:.012}),st(n,e.leather,[.07,.36,.075],[a(.4)+.06,c(.42),i+s*.3],{rz:o,r:.028}),st(n,e.belt,[.05,.012,.2],[t+.02,dt+.492,i-.09],{ry:.5,r:.004}),st(n,e.belt,[.05,.012,.16],[t+.1,dt+.49,i+.1],{ry:-.7,r:.004}),st(n,e.satin,[.06,.016,.05],[t+.06,dt+.5,i+.01],{ry:.3,r:.006}),st(n,e.belt,[.02,.5,.045],[a(.5)+.125,c(.5),i-.11],{rz:o,r:.004}),st(n,e.belt,[.02,.5,.045],[a(.5)+.125,c(.5),i+.11],{rz:o,r:.004})}function Mb(){let n=new _i(.8,1.16,{ppm:1e3,bg:"#26262a"}),e=.006,t=.232,i=.238,s=.562,r=.568,o=.794,a=(l,h,u)=>l.forEach((d,f)=>u(d,h,f));n.frame(i,.985,s,1.154,{title:"FUEL"}),n.button(.275,1.05,{size:.026,lit:"white",sub:!0}),n.button(.525,1.05,{size:.026,sub:!0}),a([.335,.4,.465],1.055,(l,h)=>n.paddle(l,h,{lean:-.35})),n.line([[.3,1.012],[.5,1.012]]).line([[.335,1.012],[.335,1.03]]).line([[.4,1.012],[.4,1.03]]).line([[.465,1.012],[.465,1.03]]),n.label(.335,1,"L PUMP",.0055).label(.4,1,"CTR",.0055).label(.465,1,"R PUMP",.0055),n.frame(i,.745,s,.979,{title:"ELEC"}),n.button(.4,.925,{size:.024,sub:!0,label:""}),n.label(.4,.951,"APU GEN",.0055);let c=[.268,.312,.356,.4,.444,.488,.532];return n.line([[.268,.885],[.532,.885]]).line([[.4,.912],[.4,.885]]),c.forEach((l,h)=>{n.line([[l,.885],[l,.858]]),n.button(l,.842,{size:.022,lit:h===3?null:"white"})}),["BAT 1","GEN 1","TIE","AC ESS","TIE","GEN 2","BAT 2"].forEach((l,h)=>n.label(c[h],.82,l,.005)),n.line([[.268,.8],[.532,.8]]),a([.3,.366,.434,.5],.775,(l,h,u)=>n.button(l,h,{size:.02,sub:u%2===0})),n.frame(i,.505,s,.739,{title:"HYD"}),a([.29,.355,.445,.51],.685,(l,h)=>n.button(l,h,{size:.023,sub:!0})),n.button(.4,.635,{size:.023}),n.line([[.29,.662],[.29,.61],[.51,.61],[.51,.662]]).line([[.4,.622],[.4,.61]]),a([.345,.4,.455],.565,(l,h)=>n.button(l,h,{size:.022,lit:"white"})),n.guard(.283,.56,{label:"RAT"}).guard(.517,.56,{label:"PTU"}),n.line([[.345,.588],[.345,.61]]).line([[.455,.588],[.455,.61]]),n.label(.29,.712,"SYS 1",.0052).label(.4,.662,"SYS 2",.0052).label(.51,.712,"SYS 3",.0052),n.frame(i,.265,s,.499,{title:"AIR  ·  BLEED"}),a([.325,.4,.475],.435,(l,h)=>n.paddle(l,h,{lean:.3})),n.label(.325,.47,"PACK 1",.0052).label(.4,.47,"X BLEED",.0052).label(.475,.47,"PACK 2",.0052),a([.275,.33,.47,.525],.365,(l,h,u)=>n.button(l,h,{size:.021,lit:u%3===0?"white":null,sub:!0})),n.knob(.4,.36,{kind:"knobBlackLg",r:.02}),a([.345,.455],.3,(l,h)=>n.paddle(l,h,{lean:-.3})),n.label(.345,.277,"ENG 1",.0052).label(.455,.277,"ENG 2",.0052),n.frame(i,.006,s,.259,{title:"EXT LT  ·  SIGNS"}),a([.275,.3375,.4,.4625,.525],.19,(l,h,u)=>n.paddle(l,h,{lean:u%2?.34:-.34})),["STROBE","BEACON","NAV","LOGO","WING"].forEach((l,h)=>n.label(.275+h*.0625,.222,l,.005)),a([.275,.3375,.4,.4625,.525],.115,(l,h,u)=>n.paddle(l,h,{lean:u%2?-.3:.3})),["LAND L","LAND R","TAXI","RWY","SEAT BELT"].forEach((l,h)=>n.label(.275+h*.0625,.082,l,.005)),a([.29,.345,.4,.455,.51],.04,(l,h)=>n.toggle(l,h,{lean:.4})),n.frame(e,.905,t,1.154),n.label(.06,1.13,"CB RESET",.006).label(.165,1.13,"PROBE HEAT",.006),a([.04,.09],1.09,(l,h)=>n.button(l,h,{size:.03,sub:!0})),n.button(.165,1.09,{size:.03}),n.label(.118,1.035,"WINDOW HEAT",.0058),a([.05,.118,.186],.99,(l,h,u)=>n.button(l,h,{size:.028,lit:u?"white":null})),n.line([[.02,1.052],[.215,1.052]]),n.frame(e,.625,t,.899),n.button(.05,.84,{size:.027,sub:!0,label:"CVR"}),n.guard(.118,.838,{label:"ELT"}),n.knob(.19,.84,{kind:"knobBlack",label:"TEST",r:.014}),n.line([[.02,.775],[.215,.775]]),a([.05,.118,.186],.72,(l,h,u)=>n.button(l,h,{size:.026,sub:u!==1,lit:u===1?"white":null})),n.label(.118,.752,"OXYGEN",.0058),n.guard(.186,.66,{label:""}),n.toggle(.06,.66,{label:"CREW",lean:.4}),n.frame(e,.325,t,.619,{title:"ANTI ICE"}),a([.05,.118,.186],.535,(l,h,u)=>n.paddle(l,h,{lean:u===1?-.35:.35})),n.label(.05,.57,"WING",.0052).label(.118,.57,"ENG 1",.0052).label(.186,.57,"ENG 2",.0052),a([.05,.118,.186],.445,(l,h)=>n.button(l,h,{size:.024,sub:!0})),a([.07,.165],.37,(l,h)=>n.knob(l,h,{kind:"knobIvory",r:.014})),n.frame(e,.006,t,.319,{title:"WIPER  ·  INT LT"}),a([.05,.118,.186],.235,(l,h,u)=>n.paddle(l,h,{lean:u?.32:-.32})),a([.06,.175],.15,(l,h)=>n.knob(l,h,{kind:"knobIvoryLg",r:.02})),n.label(.06,.115,"DOME",.0052).label(.175,.115,"OVHD",.0052),a([.04,.09,.14],.05,(l,h)=>n.toggle(l,h,{lean:-.4})),n.guard(.196,.045,{}),n.frame(r,.905,o,1.154),n.label(.681,1.13,"MAINT",.006),a([.62,.681,.742],1.085,(l,h,u)=>n.button(l,h,{size:.026,sub:u!==2})),n.line([[.585,1.045],[.778,1.045]]),a([.62,.742],.985,(l,h)=>n.knob(l,h,{kind:"knobBlack",r:.014})),n.button(.681,.985,{size:.024,lit:"white"}),n.frame(r,.625,o,.899,{title:"FIRE"}),n.guard(.62,.825,{label:"ENG 1"}).guard(.681,.825,{label:"APU"}).guard(.742,.825,{label:"ENG 2"}),a([.62,.681,.742],.765,(l,h)=>n.button(l,h,{size:.022,sub:!0})),n.line([[.585,.728],[.778,.728]]),a([.62,.681,.742],.68,(l,h,u)=>n.button(l,h,{size:.024,lit:u===1?null:"white"})),n.label(.681,.648,"CARGO SMOKE",.0055),n.frame(r,.325,o,.619,{title:"APU  ·  ENG START"}),n.button(.62,.54,{size:.028,lit:"white",label:"MASTER"}),n.button(.681,.54,{size:.028,sub:!0,label:"START"}),n.guard(.745,.537,{}),a([.632,.73],.44,(l,h)=>n.paddle(l,h,{lean:.35})),n.label(.632,.475,"ENG 1",.0052).label(.73,.475,"ENG 2",.0052),n.knob(.681,.365,{kind:"knobIvoryLg",label:"IGN",r:.02}),n.frame(r,.006,o,.319,{title:"CABIN  ·  CALLS"}),a([.614,.681,.748],.235,(l,h,u)=>n.paddle(l,h,{lean:u===2?-.32:.32})),a([.614,.681,.748],.15,(l,h,u)=>n.button(l,h,{size:.024,sub:!0,lit:u===0?"white":null})),n.guard(.604,.05,{}).guard(.66,.05,{}),a([.715,.762],.05,(l,h)=>n.toggle(l,h,{lean:.4})),n}function N0(n,e){let t=I0(n,e);return(i,s,r,o,a)=>i.drawImage(t.image,s,r,o,a)}function Sb(){let t=new _i(.52,1.12,{ppm:1100,bg:"#2d2824"}),i=.52/2,s=(o,a,c)=>{t.frame(o,a,o+.16,a+.2,{title:c});for(let l=0;l<2;l++)for(let h=0;h<5;h++)t.knob(o+.022+h*.029,a+.145-l*.045,{kind:"knobIvory",ring:!1});for(let l=0;l<6;l++)t.button(o+.02+l*.024,a+.05,{size:.015});t.label(o+.08,a+.022,"VHF1  VHF2  HF  INT  CAB  PA",.005)},r=(o,a,c)=>{t.frame(o,.8,o+.16,1.03),t.screen(o+.014,.93,o+.146,1.015,N0(a,c)),t.keys(o+.02,.83,8,5,{pitch:.0171})};return r(.004,"COM 1","#3fd0ff"),r(.52-.164,"COM 2","#3fd0ff"),t.frame(.168,.8,.52-.168,1.116),t.fill(i-.062,.83,i-.028,1.07,"#0a0a0b").fill(i+.028,.83,i+.062,1.07,"#0a0a0b"),t.label(i,.815,"THRUST",.0065),t.frame(.004,1.034,.164,1.116).frame(.52-.164,1.034,.52-.004,1.116),t.frame(.004,.56,.164,.796),t.fill(.073,.585,.097,.775,"#0a0a0b"),t.label(.032,.78,"SPEED",.0062).label(.032,.768,"BRAKE",.0062),["RET","1/4","1/2","3/4","FULL"].forEach((o,a)=>t.label(.128,.765-a*.042,o,.0062)),t.frame(.168,.56,.52-.168,.796,{title:"ENGINE"}),t.knob(i-.045,.725,{kind:"knobBlackLg",label:"START 1",r:.021}),t.knob(i+.045,.725,{kind:"knobBlackLg",label:"START 2",r:.021}),t.label(i-.045,.66,"L",.011,{color:"#ffffff"}).label(i+.045,.66,"R",.011,{color:"#ffffff"}),t.guard(i-.045,.615,{}).guard(i+.045,.615,{}),t.button(i,.6,{size:.016,lit:"amber"}).button(i,.578,{size:.016,lit:"amber"}),t.frame(.52-.164,.56,.52-.004,.796),t.fill(.52-.097,.585,.52-.073,.775,"#0a0a0b"),t.label(.52-.03,.78,"FLAPS",.0062).label(.52-.03,.768,"SLATS",.0062),["0","1","2","3","FULL"].forEach((o,a)=>t.label(.52-.128,.765-a*.042,o,.0068)),s(.004,.356,"AUDIO 1"),s(.52-.164,.356,"AUDIO 2"),t.frame(.168,.356,.52-.168,.556,{title:"TRIM"}),t.label(i-.045,.515,"AIL",.0058).label(i+.045,.515,"STAB",.0058),t.fill(i-.062,.455,i-.028,.5,"#0a0a0b").fill(i+.028,.455,i+.062,.5,"#0a0a0b"),t.knob(i,.41,{kind:"knobBlackLg",label:"",r:.022}),t.label(i,.376,"RUD TRIM",.0058),t.button(i-.06,.4,{size:.016,label:"RESET"}).button(i+.06,.4,{size:.016,lit:"white"}),t.frame(.004,.14,.164,.352,{title:"RSP"}),t.knob(.048,.25,{kind:"knobIvoryLg",label:"ATT/HDG",r:.023}),t.knob(.12,.25,{kind:"knobIvoryLg",label:"AIR DATA",r:.023}),t.button(.084,.185,{size:.02,sub:!0}),t.frame(.168,.14,.52-.168,.352),t.screen(.182,.2,.52-.182,.338,N0("COM 3 · DATALINK","#6aa8ff")),t.keys(.19,.164,9,1,{pitch:.0175}),s(.52-.164,.146,"AUDIO 3"),t.frame(.004,.004,.164,.136),t.label(.05,.118,"PARKING BRAKE",.0058),t.line([[.03,.06],[.04,.085],[.07,.1]],{width:.002}),t.label(.028,.045,"OFF",.0055).label(.085,.1,"ON",.0055),t.knob(.13,.05,{kind:"knobIvoryLg",label:"CKPT DOOR",r:.02}),t.frame(.168,.004,.52-.168,.136,{title:"ATC / TCAS"}),t.knob(i-.05,.06,{kind:"knobBlack",r:.015}).knob(i,.06,{kind:"knobBlackLg",r:.02}).knob(i+.05,.06,{kind:"knobBlack",r:.015}),t.frame(.52-.164,.004,.52-.004,.142),t.label(.52-.084,.122,"RAM AIR TURBINE",.0055),t.guard(.52-.115,.075,{}),t.button(.52-.05,.078,{size:.022,lit:"amber",label:"FAULT"}),t.button(.52-.115,.03,{size:.018,label:""}),t}function Eb(){let n=new _i(.46,.09,{ppm:1500,bg:"#1b1a19"}),e=[[.07,"SPD","250"],[.17,"HDG","270"],[.29,"ALT","12000"],[.39,"V/S","+1500"]];for(let[t,i,s]of e)n.screen(t-.034,.056,t+.034,.08,(r,o,a,c,l)=>{r.fillStyle="#070809",r.fillRect(o,a,c,l),r.fillStyle="#ffb347",r.font=`bold ${Math.round(l*.8)}px monospace`,r.textAlign="center",r.fillText(s,o+c/2,a+l*.8)}),n.label(t-.042,.048,i,.006,{align:"left"}),n.knob(t,.024,{kind:"knobIvory",ring:!1});for(let[t,i]of[[.12,"AP 1"],[.23,"A/THR"],[.34,"AP 2"]])n.button(t,.03,{size:.016,lit:"green"}),n.label(t,.011,i,.005);return n.button(.23,.07,{size:.014}).button(.016,.03,{size:.014}).button(.444,.03,{size:.014}),n}function Tb(n){let e=new _i(.25,.09,{ppm:1500,bg:"#1b1a19"}),t=i=>n?.25-i:i;e.knob(t(.045),.05,{kind:"knobIvoryLg",ring:!0,r:.02}),e.knob(t(.105),.03,{kind:"knobIvory",ring:!1}),e.screen(Math.min(t(.085),t(.135)),.062,Math.max(t(.085),t(.135)),.082,(i,s,r,o,a)=>{i.fillStyle="#070809",i.fillRect(s,r,o,a),i.fillStyle="#ffb347",i.font=`bold ${Math.round(a*.8)}px monospace`,i.textAlign="center",i.fillText("1013",s+o/2,r+a*.8)});for(let i=0;i<4;i++)e.button(t(.155+i*.024),.062,{size:.015});for(let i=0;i<4;i++)e.button(t(.155+i*.024),.03,{size:.015,lit:i===1?"green":null});return e.label(t(.045),.012,"BARO",.0052).label(t(.19),.012,"WX · TERR · TFC",.0048),e}function wb(n){let e=new _i(.2,.062,{ppm:1500,bg:"#1b1a19"}),t=i=>n?.2-i:i;e.button(t(.166),.04,{size:.026,lit:"red"}),e.button(t(.166),.013,{size:.02,lit:"amber"}),e.label(t(.134),.045,"MASTER",.0048).label(t(.134),.037,"WARN",.0048);for(let i=0;i<4;i++)e.button(t(.024+i*.026),.034,{size:.016,sub:i%2===0});return e.label(t(.062),.012,"CHRONO · PRIORITY",.0045),e}function Ab(){let n=new _i(.146,.27,{ppm:1300,bg:"#2f2a26"});n.frame(.002,.002,.144,.268),n.keys(.024,.243,4,1,{pitch:.0327}),n.keys(.024,.215,4,1,{pitch:.0327}),n.keys(.041,.142,3,4,{pitch:.021}),n.keys(.0185,.062,7,4,{pitch:.0182});let{ctx:e}=n;return e.fillStyle="#0b0b0c",e.beginPath(),e.ellipse(n.X(.073),n.Y(.027),.03*n.ppm,.016*n.ppm,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(233,229,220,0.6)",e.lineWidth=2,e.stroke(),n}function Rb(){let n=new _i(.14,.235,{ppm:1400,bg:"#2f2924"});n.frame(.002,.002,.138,.233),n.screen(.026,.128,.114,.226,(e,t,i,s,r)=>e.drawImage(C0().image,t,i,s,r)),n.fill(.058,.03,.082,.112,"#0a0a0b"),n.label(.03,.1,"UP",.007).label(.03,.04,"DN",.007);for(let e=0;e<3;e++)n.button(.112,.1-e*.028,{size:.016,lit:"green"});return n.label(.07,.014,"LDG GEAR",.006),n}function Cb(n){let e=new _i(.07,.2,{ppm:1400,bg:"#2f2924"});e.frame(.002,.002,.068,.198);for(let t=0;t<4;t++)e.knob(.035,.168-t*.046,{kind:t%2?"knobBlack":"knobIvory",ring:!1});return e}function U0(){let n=new Qe;n.name="flight-deck";let e=E0(),t=xb(e),i=L0(),s=new Pa,r={},o=gi,{seatX:a,seatZ:c,bulkheadX:l}=yb;{let q=[],Se=[],me=[],Y=0;for(let ce=l;ce<=18.5;ce+=.1){let be=Math.max(.05,o(ce,dt+.02)-.03);if(q.push(ce,dt,-be,ce,dt,be),Se.push((ce-l)/2.6,0,(ce-l)/2.6,1),Y>0){let ae=(Y-1)*2;me.push(ae,ae+1,ae+2,ae+1,ae+3,ae+2)}Y+=1}let Z=new Je;Z.setAttribute("position",new Pe(q,3)),Z.setAttribute("uv",new Pe(Se,2)),Z.setIndex(me),Z.computeVertexNormals(),n.add(Tt(Z,t.floor,"deck-floor"))}for(let q of[-1,1]){bb(n,t,a,q*c),st(n,t.brown,[.3,.36,.3],[18.02,dt+.2,q*c],{r:.06,rz:-.12});let Se=Tt(new At(.022,.022,.02,16),t.white);Se.rotation.z=Math.PI/2-.12,Se.position.set(17.865,dt+.33,q*c),n.add(Se);for(let me of[-.2,.2])st(n,t.rubber,[.03,.2,.1],[17.92,dt+.16,q*c+me],{rz:-.4,r:.012}),Mn(n,t.satin,lt(17.93,dt+.2,q*c+me),lt(18.1,dt+.34,q*c+me),.012)}r.pilot=lt(a-.3,dt+1.42,-c);let h=dt+.62;for(let q of[-1,1]){let Z=W=>Math.max(.99,Math.min(o(W,h)-.06,1.62)),ce=W=>{let oe=new Kn;oe.moveTo(16.3+W,q*(.87+W)),oe.lineTo(17.98-W,q*(.87+W));for(let J=0;J<=16;J++){let Ce=Da(17.98-W,16.3+W,J/16);oe.lineTo(Ce,q*(Z(Ce)-W))}return oe.closePath(),oe},be=new Fn(ce(0),{depth:h-dt-.012,bevelEnabled:!1});be.rotateX(Math.PI/2),be.translate(0,h-.012,0),n.add(Tt(be,t.beige,"side-console"));let ae=new Fn(ce(-.012),{depth:.03,bevelEnabled:!1});ae.rotateX(Math.PI/2),ae.translate(0,h+.012,0),n.add(Tt(ae,t.brown));let Ue=new Fn(ce(.03),{depth:.006,bevelEnabled:!1});Ue.rotateX(Math.PI/2),Ue.translate(0,h+.016,0),n.add(Tt(Ue,t.taupe));let Re=h+.016;for(let[W,oe]of[[16.62,.42],[17.14,.46]])Na(n,t.brownDark,[oe,.005,.004],[W,dt+.5,q*(.87-.002)]),Na(n,t.brownDark,[oe,.005,.004],[W,dt+.12,q*(.87-.002)]),Na(n,t.brownDark,[.005,.38,.004],[W-oe/2,dt+.31,q*(.87-.002)]),Na(n,t.brownDark,[.005,.38,.004],[W+oe/2,dt+.31,q*(.87-.002)]),st(n,t.satin,[.06,.018,.008],[W,dt+.44,q*(.87-.004)],{r:.004});let P=17.64,ne=q*1.1;for(let W=0;W<4;W++){let oe=.2-W*.035;st(n,t.rubber,[oe,.012,oe],[P,Re+.006+W*.011,ne],{r:.005})}Mn(n,t.black,lt(P,Re+.04,ne),lt(P+.015,Re+.11,ne-q*.008),.024,.02);let ie=Tt(new zs(.028,.1,5,14),t.rubber,"side-stick");ie.position.set(P+.03,Re+.185,ne-q*.014),ie.rotation.set(-q*.12,0,-.25),n.add(ie),st(n,t.rubber,[.05,.04,.05],[P+.045,Re+.25,ne-q*.02],{rz:-.25,r:.015}),st(n,t.red,[.016,.01,.016],[P+.068,Re+.268,ne-q*.03],{r:.004}),q<0&&(r.sidestick=lt(P,Re+.3,ne));let te=Tt(new yt(.045,.011,8,24,Math.PI*1.5),t.rubber);te.rotation.x=Math.PI/2,te.position.set(17.4,Re+.05,q*1.3),n.add(te),Mn(n,t.black,lt(17.4,Re,q*1.3),lt(17.4,Re+.05,q*1.3),.016);let se=Tt(new yt(.042,.007,8,28),t.satin);se.rotation.x=Math.PI/2,se.position.set(17.9,Re+.004,q*.97),n.add(se);let z=Tt(new wn(.04,28),t.brownDark);z.rotation.x=-Math.PI/2,z.position.set(17.9,Re+.002,q*.97),n.add(z);let $=lt(17.9,Re+.21,q*Math.min(Z(17.9)-.04,1.2)),re=lt(17.27,dt+1.22,q*.5),fe=Tt(new co(.33,.235,.02,2,.01),t.black,"efb");fe.position.copy($),fe.lookAt(re),n.add(fe);let Ie=re.clone().sub($).normalize(),R=Tt(new Ai(.295,.2),new It({map:P0(),toneMapped:!1}));R.position.copy($).addScaledVector(Ie,.011),R.lookAt(re),n.add(R);let x=$.clone().addScaledVector(Ie,-.03);Mn(n,t.black,x,lt(17.78,Re+.4,q*(o(17.78,Re+.4)-.07)),.011),Mn(n,t.black,x,lt(18.04,Re+.38,q*(o(18.04,Re+.38)-.07)),.011),Mn(n,t.black,x,$.clone().addScaledVector(Ie,-.008),.03,.03,16),st(n,t.black,[.26,.1,.2],[16.92,Re+.05,q*1.25],{r:.02}),st(n,t.rubber,[.12,.05,.1],[16.92,Re+.11,q*1.25],{r:.02});let V=Tt(new yt(.085,.009,8,24,Math.PI),t.black);V.position.set(17.22,Re+.03,q*1.28),V.rotation.set(0,Math.PI/2,0),n.add(V);for(let W of[-.085,.085])st(n,t.rubber,[.04,.07,.06],[17.22+W,Re+.035,q*1.28],{r:.018});for(let W=0;W<7;W++){let oe=Tt(new yt(.014,.004,6,12),t.black);oe.position.set(16.62+W*.014,Re+.014,q*1.12),oe.rotation.y=Math.PI/2,n.add(oe)}st(n,t.black,[.07,.03,.045],[16.56,Re+.016,q*1.12],{r:.01})}let u=.26,d=lt(17.976,4.1885,0),f=Ss.clone(),p=lt(Math.sin(u),Math.cos(u),0),_=new A().crossVectors(f,p),g=(q,Se,me=0)=>d.clone().addScaledVector(f,q).addScaledVector(p,Se).addScaledVector(_,me);{let q=new Kn;[[-1.02,-.25],[1.02,-.25],[1,0],[.87,.2],[.8,.25],[-.8,.25],[-.87,.2],[-1,0]].forEach(([Z,ce],be)=>be?q.lineTo(Z,ce):q.moveTo(Z,ce)),q.closePath();let me=new Fn(q,{depth:.07,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),Y=Tt(me,t.brown,"main-instrument-panel");Y.matrixAutoUpdate=!1,Y.matrix.makeBasis(f,p,_).setPosition(d.clone().addScaledVector(_,-.078)),n.add(Y)}let m=.332,y=.2075,b=.09,v=[],T=(q,Se,me,Y,Z=m,ce=y,be="display")=>{let ae=new A().crossVectors(me,Y).normalize();ho(n,t.black,Z+.016,ce+.016,Se,me,Y,.002);let Ue=ho(n,new It({map:q,toneMapped:!1}),Z,ce,Se,me,Y,.004);return Ue.name=be,ho(n,t.glass,Z,ce,Se,me,Y,.006),v.push(Ue),Ue};T(ld(!1),g(-.6025,b),f,p,m,y,"display-captain-pfd"),T(w0(),g(-.2485,b),f,p,m,y,"display-engine"),T(A0(),g(.2485,b),f,p,m,y,"display-nav"),T(ld(!0),g(.6025,b),f,p,m,y,"display-fo-pfd"),r.panel=g(-.6025,b+y/2+.03,.02),Rb().mount(n,s,g(0,b-.005),f,p,{lit:.6}),Mn(n,t.satin,g(0,.02,.002),g(0,.04,.06),.006);let w=Tt(new At(.02,.02,.014,20),t.rubber,"gear-lever");w.position.copy(g(0,.042,.066)),w.rotation.x=Math.PI/2,n.add(w);for(let q of[-1,1]){Cb(q>0).mount(n,s,g(q*.825,.07),f,p,{lit:.4});let Se=g(q*.93,-.1,.004),me=Tt(new yt(.043,.008,10,28),t.beige);me.matrixAutoUpdate=!1,me.matrix.makeBasis(f,p,_).setPosition(Se),n.add(me),ho(n,t.black,.08,.08,Se,f,p,-.001),ho(n,t.beige,.085,.008,Se,f,p,.003),ho(n,t.beige,.008,.085,Se,f,p,.003);let Y=g(q*.43,-.125,.02);st(n,t.brownDark,[.05,.05,.66],Y.toArray(),{rz:-u,r:.012});let Z=g(q*.43,-.19,.035);st(n,t.black,[.07,.03,.6],Z.toArray(),{rz:-u,r:.01});for(let ce of[-.12,.12])st(n,t.satin,[.02,.014,.07],g(q*.43+ce,-.19,.075).toArray(),{rz:-u,r:.005})}let I=17.9,N=4.535,S=q=>{let Se=Math.min(1,Math.max(0,q));return Se*Se*(3-2*Se)},M=q=>N-.07*S((Math.abs(q)-.55)/.5),D=q=>I+.05*S((Math.abs(q)-.5)/.55),B=q=>.1-.035*S((Math.abs(q)-.53)/.12),L=(q,Se)=>{let me=16.5,Y=19.4;for(let Z=0;Z<28;Z++){let ce=(me+Y)/2;o(ce,Se)>Math.abs(q)?me=ce:Y=ce}return me};{let q=.8;for(;q<1.4&&o(D(q),M(q)-.03)-.015>q;)q+=.005;let Se=56,me=9,Y=[],Z=[],ce=me+4;for(let Ue=0;Ue<=Se;Ue++){let Re=Da(-q,q,Ue/Se),P=M(Re),ne=D(Re),ie=B(Re),te=4.4,se=Math.max(ne+.03,L(Re,te)-.012);Y.push(ne+.2,P-ie+.012,Re),Y.push(ne+.012,P-ie,Re),Y.push(ne,P-.014,Re),Y.push(ne+.014,P,Re);for(let z=1;z<=me;z++){let $=z/me;Y.push(Da(ne+.014,se,$),Da(P,te,Math.pow($,1.25)),Re)}if(Ue>0){let z=(Ue-1)*ce,$=Ue*ce;for(let re=0;re<ce-1;re++)Z.push(z+re,z+re+1,$+re,z+re+1,$+re+1,$+re)}}let be=new Je;be.setAttribute("position",new Pe(Y,3)),be.setIndex(Z),be.computeVertexNormals();let ae=t.coaming.clone();ae.side=ht,n.add(Tt(be,ae,"glareshield"))}let k=(q,Se)=>{let Y=ae=>lt(D(ae),M(ae),ae),Z=Y(q+.01).sub(Y(q-.01)).normalize(),ce=new A().crossVectors(lt(-1,0,0),Z).normalize();return{c:lt(D(q)+.004,M(q)-.016-Se/2,q),u:Z,v:ce}};{let q=k(0,.09);Eb().mount(n,s,q.c,q.u,q.v,{lit:.7})}for(let q of[-1,1]){let Se=k(q*.4,.09);Tb(q<0).mount(n,s,Se.c,Se.u,Se.v,{lit:.7});let me=k(q*.7,.062);wb(q<0).mount(n,s,me.c,me.u,me.v,{lit:.9})}r.glareshield=lt(I-.04,N+.02,0);let O=35*Math.PI/180,H=lt(Math.cos(O),Math.sin(O),0),Q=new A().crossVectors(Ss,H),F=lt(17.83,4.073,0);st(n,t.brown,[.275,.06,.68],F.clone().addScaledVector(Q,-.032).toArray(),{rz:O,r:.02}),T(R0(),F,Ss,H,m,y,"display-lower-centre");for(let q of[-1,1])Ab().mount(n,s,F.clone().addScaledVector(Ss,q*.253),Ss,H,{lit:.5});st(n,t.brown,[.3,.54,.66],[17.87,dt+.27,0],{r:.03});{let me=dt+.56,Y=.52,Z=(16.59+17.71)/2;st(n,t.beige,[17.71-16.59+.02,me-dt,Y+.03],[Z,(me+dt)/2-.004,0],{r:.03}),st(n,t.brown,[17.71-16.59,.03,Y+.01],[Z,me-.012,0],{r:.012}),Sb().mount(n,s,lt(Z,me+.004,0),Ss,lt(1,0,0),{lit:.42});let ce=(ne,ie,te=0)=>lt(16.59+ie,me+.004+te,ne-Y/2),be=new At(.034,.034,.078,22);be.rotateX(Math.PI/2);for(let ne of[-.045,.045]){let ie=ce(Y/2+ne,.93),te=ie.clone().add(lt(-.05,.17,0));Mn(n,t.black,ie,te,.013);let se=Tt(be,t.white,"thrust-lever");se.position.copy(te),n.add(se),st(n,t.black,[.03,.035,.02],[te.x+.03,te.y-.04,te.z],{r:.006})}for(let ne of[.084,Y-.084]){let ie=Tt(new _n(1,24,12,0,Math.PI*2,0,Math.PI/2),t.rubber);ie.scale.set(.05,.04,.06),ie.position.copy(ce(ne,1.075)),n.add(ie)}let ae=ce(.085,.75);Mn(n,t.black,ae,ae.clone().add(lt(-.012,.075,0)),.008),st(n,t.white,[.045,.05,.062],[ae.x-.014,ae.y+.095,ae.z],{r:.016,name:"speedbrake-lever"});let Ue=ce(Y-.085,.765);Mn(n,t.black,Ue,Ue.clone().add(lt(-.012,.075,0)),.008);let Re=Tt(new _n(.036,18,12),t.white,"flap-lever");Re.scale.set(1,.85,1.25),Re.position.set(Ue.x-.014,Ue.y+.098,Ue.z),n.add(Re);for(let ne of[-.045,.045])st(n,t.black,[.036,.018,.028],ce(Y/2+ne,.4775,.008).toArray(),{r:.006});let P=ce(.05,.072);Mn(n,t.black,P,P.clone().add(lt(.01,.03,0)),.01),st(n,t.white,[.09,.022,.028],[P.x+.012,P.y+.04,P.z],{ry:.5,r:.01,name:"parking-brake"}),r.pedestal=ce(Y/2,.86,.26)}let ee=new Qe;ee.name="flight-deck-roof",n.add(ee);let ue=new Pa;{let q=ee,Se=ue,me=lt(17.84,5,0),Y=lt(16.74,5.44,0),Z=Y.clone().sub(me).normalize(),ce=new A().crossVectors(Ss,Z),be=me.clone().add(Y).multiplyScalar(.5),ae=me.distanceTo(Y),Ue=Math.atan2(Y.y-me.y,Y.x-me.x),Re=st(q,t.brownDark,[ae+.05,.07,.86],be.clone().addScaledVector(ce,-.04).toArray(),{rz:Ue,r:.02,name:"overhead-panel"});Mb().mount(q,Se,be,Ss,Z,{lit:.42}),r.overhead=be.clone().addScaledVector(ce,.12).addScaledVector(Z,-.2);let P=ne=>Da(me.y,Y.y,(me.x-ne)/(me.x-Y.x));for(let ne of[-1,1]){let ie=[],te=[],se=0;for(let Ie=17.55;Ie>=l-.001;Ie-=.1){let R=Ie>Y.x?P(Ie)-.02:Y.y-.02,x=Math.max(.5,o(Ie,R-.1)-.07),V=Ie>Y.x?.43:0;if(ie.push(Ie,R,ne*V,Ie,R-.1,ne*x),se>0){let W=(se-1)*2;te.push(W,W+1,W+2,W+1,W+3,W+2)}se+=1}let z=new Je;z.setAttribute("position",new Pe(ie,3)),z.setIndex(te),z.computeVertexNormals(),q.add(Tt(z,t.ceiling,"deck-ceiling"));let $=lt(17.5,P(17.5)-.06,ne*.6),re=lt(17.02,P(17.02)-.08,ne*.76),fe=lt(0,-.05,0);Mn(q,t.satin,$.clone().add(fe),re.clone().add(fe),.012),Mn(q,t.satin,$,$.clone().add(fe),.012),Mn(q,t.satin,re,re.clone().add(fe),.012)}}{let q=lt(18.7,4.4,0),Se=lt(18.04,4.93,0);Mn(n,t.frame,q,Se,.035,.03,10),st(n,t.ceiling,[.07,.12,.08],[18.02,4.89,0],{r:.02}),st(n,t.black,[.06,.07,.085],[18,4.81,0],{r:.015,name:"standby-compass"});let me=Tt(new wn(.027,24),new It({color:15330543,toneMapped:!1}));me.position.set(17.968,4.81,0),me.rotation.y=-Math.PI/2,n.add(me)}for(let q of[-1,1])for(let Se of[bs.windshield,bs.side]){let me=Se.map(([Z,ce])=>lt(...n0(Z,ce,q,.07))),Y=new Vr(me,!0,"catmullrom",.12);n.add(Tt(new sa(Y,140,.016,6,!0),t.frame,"window-frame"))}st(n,t.leather,[.09,.46,.44],[l+.09,dt+.75,.62],{r:.04}),st(n,t.leather,[.11,.4,.4],[l+.1,dt+1.25,.62],{r:.05});let pe=new Ri(16773340,0,4.4,1.5);pe.position.set(17.1,5,0);let De=new Ri(15660031,0,3.4,1.5);return De.position.set(17.78,4.8,0),n.add(pe,De),n.userData.lights=[{light:pe,level:2.3},{light:De,level:1.7}],s.build(n,i),ue.build(ee,i),n.userData.roof=ee,r.deck=lt(18.3,4.72,0),n.userData.anchors=r,n.userData.screens=v,n.userData.materials=t,n}var Ib=17.9,ni=16.62,cr=6.35,X0=6.95,pd=.532,B0=-.32,Y0=1.58,Oa=.0875,ph=2.98,q0=6.3,Pb=5.2,Lb=11.95,Db=1.25,uh=.73+Db,dh=6.13;var Nb=6.42,un=14.17,nn=.7,Ub=3.81,Ob=Object.fromEntries(Pi.map(n=>[n.id,n])),$0={comac:{fin:"#078b78",winglet:"#0d8e84",nacelleAccent:"#0b6f98",fairing:"#e9eef0",finDecalTint:"#ffffff"},chinaEastern:{fin:"#eef2f3",winglet:"#1e4f94",nacelleAccent:"#1b4b8a",fairing:"#edf1f3",finDecalTint:"#ffffff"},brocade:{fin:"#0a2c42",winglet:"#184a61",nacelleAccent:"#bd8c50",fairing:"#0c4c60",finDecalTint:"#ffffff"}},Es=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),rt=(n,e,t)=>n+(e-n)*t;var cd=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Fb=new A(0,1,0),Bb=new A,F2=new A;function Xe(n,e,{cast:t=!0,receive:i=!0,noOcclude:s=!1}={}){let r=new Ge(n,e);return r.castShadow=t,r.receiveShadow=i,s&&(r.userData.noOcclude=!0),r}function ud(n,e,t,i,s=12,r=t){let o=Bb.copy(e).sub(n),a=o.length(),c=new At(r,t,a,s,1,!1),l=Xe(c,i);return l.position.copy(n).addScaledVector(o,.5),l.quaternion.setFromUnitVectors(Fb,o.clone().normalize()),l}function sn(n,e,t,i,s,r=12){let o=ud(e,t,i,s,r);return n.add(o),o}function lr(n,e,t=56){let i=n.map(([o,a])=>new le(Math.max(o,1e-4),a)),s=new ds(i,t);return s.rotateZ(-Math.PI/2),Xe(s,e)}function kb(){let s=[],r=[];for(let c=0;c<=48;c++){let l=c/48,h=rt(7.6,-4.35,l),u=l<.3?1-l/.3:(l-.3)/.7,d=l<.3?2.4:1.9,f=Math.pow(Math.max(0,1-Math.pow(u,d)),1/d),p=rt(1.25,2.12,f),_=rt(.68,1.24,f),g=rt(.42,1.02,f);for(let m=0;m<=48;m++){let y=m/48*Math.PI*2,b=Math.cos(y),v=Math.sin(y),T=2/3.2,w=Math.sign(b)*Math.pow(Math.abs(b),T)*p,I=v<0?-Math.pow(-v,T)*_:Math.pow(v,.9)*g;s.push(h,2.78+I,w)}}for(let c=0;c<48;c++)for(let l=0;l<48;l++){let h=c*49+l,u=h+48+1;r.push(h,h+1,u,u,h+1,u+1)}let a=new Je;return a.setAttribute("position",new Pe(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function ch(n=-19.14,e=19.45,t=64,i=0){let r=[],o=[],a=[];for(let l=0;l<=t;l++){let h=l/t,u=rt(n,e,.5-.5*Math.cos(Math.PI*h)),d=Qn(u);for(let f=0;f<=72;f++){let p=-Math.PI+2*Math.PI*f/72;r.push(u,d.cy+(d.ry-i)*Math.cos(p),(d.rz-i)*Math.sin(p)),o.push((u+19.45)/38.9,1-(p+Math.PI)/(2*Math.PI))}}for(let l=0;l<t;l++)for(let h=0;h<72;h++){let u=l*73+h,d=(l+1)*73+h,f=u+1,p=d+1;a.push(u,f,d,d,f,p)}let c=new Je;return c.setAttribute("position",new Pe(r,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function Fa(n,e){return 5*e*(.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n*n*n-.1036*n*n*n*n)}function md(n,e,t=.4){return e===0?0:n<t?e/(t*t)*(2*t*n-n*n):e/((1-t)*(1-t))*(1-2*t+2*t*n-n*n)}var fo=13,uo=(()=>{let n=[];for(let t=0;t<fo;t++)n.push((1-Math.cos(Math.PI*t/(fo-1)))/2);let e=[...n];for(let t=fo-2;t>=1;t--)e.push(n[t]);return e})();function dd({z0:n,z1:e,steps:t,evaluate:i,closeStart:s=!0,closeEnd:r=!0}){let o=uo.length,a=[],c=[],l=[],h=[];for(let p=0;p<=t;p++){let _=p/t,g=rt(n,e,_),m=i(g,_);h.push(m);let y=uo.length,b=m.z??g,v=m.cant||0,T=Math.cos(v),w=Math.sin(v);for(let I=0;I<y;I++){let N=I<fo?I:y-I,S=uo[N],M=I>=fo,D=md(S,m.camber,m.camberPos),B=Fa(S,m.thickness),L=-(S-.25)*m.chord,k=(M?D-B:D+B)*m.chord,O=Zs.degToRad(m.twist),H=Math.cos(O),Q=Math.sin(O),F=L*H-k*Q,ee=L*Q+k*H,ue=m.le+(m.xShift||0)-.25*m.chord+F;a.push(ue,m.y+ee*T,b-ee*w),c.push(S,_)}}let u=uo.length;for(let p=0;p<t;p++)for(let _=0;_<u;_++){let g=(_+1)%u,m=p*o+_,y=p*o+g,b=(p+1)*o+_,v=(p+1)*o+g;l.push(m,y,b,b,y,v)}let d=(p,_)=>{let g=h[p],m=p*o,y=a.length/3;a.push(g.le-.5*g.chord+(g.xShift||0),g.y,g.z??rt(n,e,p/t)),c.push(.5,p===0?0:1);for(let b=0;b<o;b++){let v=m+b,T=m+(b+1)%o;_?l.push(y,T,v):l.push(y,v,T)}};s&&d(0,!0),r&&d(t,!1);let f=new Je;return f.setAttribute("position",new Pe(a,3)),f.setAttribute("uv",new Pe(c,2)),f.setIndex(l),f.computeVertexNormals(),{geometry:f,sections:h}}var gd=Math.atan(Oa),Z0=X0-pd*ni,Hb=Z0-Y0;function zb(n){if(n<=cr)return B0;let e=Es((n-cr)/(ni-cr));return rt(B0,Hb,e)}function fh(n){let e=Es(n/ni),t=X0-pd*n,i=zb(n),s=n<=cr?rt(.148,.118,n/cr):rt(.118,.101,(n-cr)/(ni-cr));return{le:t,te:i,chord:t-i,y:ph+Oa*n,xShift:0,cant:gd,thickness:s,camber:rt(.021,.014,e),camberPos:.62,twist:rt(3,-1.4,e)}}var K0=Zs.degToRad(55),Gb=5.47,ts=(()=>{let n=gd,e=K0,t=Ib-ni,i=Gb-(ph+Oa*ni),s=Math.sin(e)-Math.sin(n),r=Math.cos(e),o=Math.cos(n)-Math.cos(e),a=Math.sin(e),c=s*a-r*o,l=(t*a-r*i)/c,h=(s*i-o*t)/c,u=l*(e-n);return{radius:l,sail:h,arc:u,length:u+h}})();function Vb(n){let e=n*ts.length,t=gd,i=ph+Oa*ni,s,r,o;if(e<=ts.arc)o=t+e/ts.radius,s=ni+ts.radius*(Math.sin(o)-Math.sin(t)),r=i+ts.radius*(Math.cos(t)-Math.cos(o));else{let h=e-ts.arc;o=K0,s=ni+ts.radius*(Math.sin(o)-Math.sin(t))+h*Math.cos(o),r=i+ts.radius*(Math.cos(t)-Math.cos(o))+h*Math.sin(o)}let a=e/ts.length,c=Z0-pd*e-.24*e*e,l=Y0-1.1*Math.pow(a,1.6);return{z:s,le:c,te:c-l,chord:l,y:r,xShift:0,cant:o,thickness:rt(.101,.082,a),camber:rt(.014,.004,a),camberPos:rt(.62,.5,a),twist:rt(-1.4,-2.6,a)}}function hh(n,e,t=!0,i=.035){let s=fh(n),r=md(e,s.camber),o=Fa(e,s.thickness),a=-(e-.25)*s.chord,c=(t?r+o:r-o)*s.chord,l=Zs.degToRad(s.twist),h=Math.cos(l),u=Math.sin(l),d=a*h-c*u,f=a*u+c*h;return new A(s.le+s.xShift-.25*s.chord+d,s.y+f+(t?i:-i),n)}function k0(n){let e=Es(n/q0),t=rt(-14.02,-17.08,e),i=rt(-17.78,-18.5,e);return{le:t,te:i,chord:t-i,y:5.05+.072*n,xShift:0,thickness:rt(.1,.085,e),camber:0,twist:0}}function fd(n){let e=rt(Pb,Lb,n),t=rt(-9.95,-14.15,n),i=rt(-16.55,-17.4,n);return{y:e,le:t,te:i,chord:t-i,thickness:rt(.108,.084,n)}}function Wb(n,e,t,i=.025){let s=fd(n),r=Fa(Math.abs(e),s.thickness);return new A(s.le-e*s.chord,s.y,t*(r*s.chord+i))}function Xb(){let e=fo,t=uo.length,i=[],s=[],r=[];for(let h=0;h<=28;h++){let u=h/28,d=fd(u);for(let f=0;f<t;f++){let p=f<e?f:t-f,_=uo[p],g=f>=e,m=Fa(_,d.thickness);i.push(d.le-_*d.chord,d.y,(g?-1:1)*m*d.chord),s.push(_,u)}}for(let h=0;h<28;h++)for(let u=0;u<t;u++){let d=(u+1)%t,f=h*t+u,p=(h+1)*t+u,_=h*t+d,g=(h+1)*t+d;r.push(f,p,_,p,g,_)}let o=fd(1),a=i.length/3;i.push(o.le-.5*o.chord,o.y,0),s.push(.5,1);let c=28*t;for(let h=0;h<t;h++)r.push(a,c+(h+1)%t,c+h);let l=new Je;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(s,2)),l.setIndex(r),l.computeVertexNormals(),l}function Yb(n){let e=[],t=[];for(let c=0;c<=26;c++)e.push(rt(.035,.972,c/26));for(let c=0;c<=18;c++)t.push(rt(.052,.948,c/18));let i=[],s=[],r=[];for(let c=0;c<e.length;c++)for(let l=0;l<t.length;l++){let h=Wb(e[c],t[l],n,.03);i.push(h.x,h.y,h.z);let u=n>0?1-t[l]:t[l];s.push(u,e[c])}let o=t.length;for(let c=0;c<e.length-1;c++)for(let l=0;l<o-1;l++){let h=c*o+l,u=h+1,d=h+o,f=d+1;r.push(h,d,u,u,d,f)}let a=new Je;return a.setAttribute("position",new Pe(i,3)),a.setAttribute("uv",new Pe(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function qb(n){let e={},t={};for(let a of Pi)e[a.id]=f0(a.id,n),t[a.id]=p0(a.id,n);let i=m0(n),s=rh(),r=$0.comac,o={};return o.fuselageTextures=e,o.finDecalTextures=t,o.nacelleLabelTexture=i,o.glowTexture=s,o.body=new yn({map:e.comac,color:16777215,roughness:.27,metalness:.06,clearcoat:.82,clearcoatRoughness:.2,envMapIntensity:.95}),o.bodyNose=o.body.clone(),o.bodyTail=o.body.clone(),o.fairing=new yn({color:r.fairing,roughness:.32,metalness:.08,clearcoat:.8,clearcoatRoughness:.22,envMapIntensity:.9}),o.wing=new yn({color:12700883,roughness:.34,metalness:.55,clearcoat:.45,clearcoatRoughness:.25,envMapIntensity:1}),o.winglet=new yn({color:r.winglet,roughness:.3,metalness:.22,clearcoat:.82,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.fin=new yn({color:r.fin,roughness:.31,metalness:.15,clearcoat:.86,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.finDecal=new He({map:t.comac,transparent:!0,depthWrite:!1,roughness:.4,metalness:0,side:ht,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.5}),o.nacelle=new yn({color:15791092,roughness:.28,metalness:.1,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.nacelleAccent=new yn({color:r.nacelleAccent,roughness:.3,metalness:.2,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1,side:ht}),o.nacelleLabel=new He({map:i,transparent:!0,depthWrite:!1,roughness:.42,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ht}),o.chrome=new He({color:14673384,roughness:.12,metalness:1,envMapIntensity:1.2}),o.spiral=new He({color:15053918,roughness:.26,metalness:.86,envMapIntensity:1}),o.metal=new He({color:9016991,roughness:.32,metalness:.85,envMapIntensity:.95}),o.strut=new He({color:6582651,roughness:.38,metalness:.78,envMapIntensity:.9}),o.dark=new He({color:725270,roughness:.62,metalness:.35,envMapIntensity:.6}),o.inlet=new He({color:659992,roughness:.48,metalness:.55,side:ht,envMapIntensity:.5}),o.fanBlade=new He({color:9147804,roughness:.24,metalness:.96,side:ht,envMapIntensity:1.1}),o.fanDark=new He({color:2435888,roughness:.55,metalness:.55}),o.heat=new He({color:7433061,roughness:.35,metalness:1,side:ht,envMapIntensity:1}),o.rubber=new He({color:592653,roughness:.9,metalness:0}),o.hub=new He({color:12042696,roughness:.26,metalness:.9,envMapIntensity:1}),o.antenna=new He({color:10069163,roughness:.4,metalness:.48}),o.line=new fi({color:2964807,transparent:!0,opacity:.32,depthWrite:!1}),o.pod=new He({color:11056316,roughness:.4,metalness:.5}),o.wingRib=new fi({color:7004119,transparent:!0,opacity:.36,blending:tn,depthWrite:!1}),o.xray=new Tn({uniforms:{uColor:{value:new We(5627346)},uOpacity:{value:1}},vertexShader:["varying vec3 vN;","varying vec3 vV;","void main() {","  vec4 mv = modelViewMatrix * vec4(position, 1.0);","  vN = normalize(normalMatrix * normal);","  vV = normalize(-mv.xyz);","  gl_Position = projectionMatrix * mv;","}"].join(`
`),fragmentShader:["uniform vec3 uColor;","uniform float uOpacity;","varying vec3 vN;","varying vec3 vV;","void main() {","  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.15);","  float a = (0.035 + f * 0.42) * uOpacity;","  vec3 col = uColor * (0.38 + f * 1.25);","  gl_FragColor = vec4(col, a);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`),transparent:!0,depthWrite:!1,side:ht,blending:tn}),o}function $b(n){let e=new Qe;e.name="cabin-and-structure";let t={frame:new fi({color:6742487,transparent:!0,opacity:.4,blending:tn,depthWrite:!1,toneMapped:!1}),stringer:new fi({color:4765891,transparent:!0,opacity:.24,blending:tn,depthWrite:!1,toneMapped:!1}),floor:new He({color:2373184,roughness:.82,metalness:.12}),aisle:new He({color:3690844,roughness:.75,metalness:.08}),seat:new He({color:1921130,roughness:.68,metalness:.02,emissive:732478,emissiveIntensity:.5}),head:new He({color:15190938,roughness:.62,metalness:.02,emissive:3943704,emissiveIntensity:.35}),trim:new He({color:3097163,roughness:.55,metalness:.28}),bin:new He({color:13950168,roughness:.56,metalness:.08,emissive:1911083,emissiveIntensity:.28}),light:new It({color:16768422,toneMapped:!1}),screen:new It({color:7794918,toneMapped:!1}),screenWarm:new It({color:16762743,toneMapped:!1}),dark:new He({color:1186851,roughness:.52,metalness:.32}),metal:new He({color:9675433,roughness:.38,metalness:.82}),cargo:new He({color:11972253,roughness:.68,metalness:.18}),cargoTrim:new He({color:7306368,roughness:.5,metalness:.45})};e.userData.materials=t;let i=[];for(let d=-12.8;d<=12.9;d+=1.6)i.push(d);for(let d of i){let f=Qn(d),p=[];for(let m=0;m<56;m++){let y=m/56*Math.PI*2;p.push(d,f.cy+f.ry*.975*Math.cos(y),f.rz*.975*Math.sin(y))}let _=new Je;_.setAttribute("position",new Pe(p,3));let g=new qo(_,t.frame);g.renderOrder=4,g.userData.structure=!0,e.add(g)}for(let d=0;d<12;d++){let f=d/12*Math.PI*2+.26,p=[];for(let m=0;m<=28;m++){let y=rt(-13.2,13.2,m/28),b=Qn(y);p.push(y,b.cy+b.ry*.972*Math.cos(f),b.rz*.972*Math.sin(f))}let _=new Je;_.setAttribute("position",new Pe(p,3));let g=new ks(_,t.stringer);g.renderOrder=3,g.userData.structure=!0,e.add(g)}let s=wa;for(let d=-12.6;d<=14.2;d+=1.6){let f=gi(d,s-.1)-.06,p=Xe(new gt(.075,.12,f*2),t.trim,{cast:!1,receive:!1});p.position.set(d,s-.08,0),e.add(p)}let r=x0();Object.assign(t,{cabin:r});let o=new Qe;o.name="cabin-slot",e.add(o);let a=U0();e.add(a);let c=ad(r.partition,or-.03,gi,0,0,0,{floor:s,top:5.72,door:{w:.78,h:1.98}});c.name="flight-deck-bulkhead",e.add(c);let l=ad(r.partition,lo-.04,gi,0,0,0,{floor:s,top:5.62});l.name="aft-pressure-bulkhead",e.add(l),e.userData.cabinSlot=o,e.userData.deck=a;for(let d of[-1,1]){for(let p=0;p<6;p++){let _=Xe(new gt(3.16,.3,.5),t.bin,{cast:!1,receive:!1});_.position.set(-9.8+p*3.3,5.2,d*1.24),_.userData.ceiling=!0,e.add(_)}let f=Xe(new gt(18.6,.022,.07),t.light,{cast:!1,receive:!1});f.position.set(-1.6,5.045,d*1.24),f.userData.ceiling=!0,e.add(f)}for(let d=0;d<8;d++){let f=Xe(new gt(1.25,.025,.16),t.light,{cast:!1,receive:!1});f.position.set(8.2-d*2.65,5.56,0),f.userData.ceiling=!0,e.add(f)}let h=Xe(new gt(21.5,.05,.34),t.trim,{cast:!1,receive:!1});h.position.set(-.6,5.6,0),h.userData.ceiling=!0,e.add(h);let u=[11.55,9.9,8.25,-2.7,-4.35,-6,-7.65];for(let d of u){let f=Xe(new gt(1.42,1.04,1.08),t.cargo,{cast:!1,receive:!1});f.position.set(d,2.62,0),e.add(f);let p=Xe(new gt(.025,.52,.72),t.cargoTrim,{cast:!1,receive:!1});p.position.set(d+.725,2.62,0),e.add(p)}for(let d of[9.9,-5.2]){let f=Xe(new gt(5.8,.06,1.35),t.trim,{cast:!1,receive:!1});f.position.set(d,2.06,0),e.add(f)}for(let[d,f,p,_]of[[nn,2.55,2.8,.72],[un,2.78,1.35,.62]]){let g=Xe(new gt(p,_,1.7),t.dark,{cast:!1,receive:!1});g.position.set(d,f,0),e.add(g)}return e.traverse(d=>{(d.isMesh||d.isInstancedMesh)&&(d.castShadow=!1,d.receiveShadow=!1,d.userData.noOcclude=!0)}),e}function Zb(n){let e=new Qe;e.name="wing-cluster";let t=dd({z0:.55,z1:ni,steps:40,closeEnd:!1,evaluate:r=>fh(r)}).geometry,i=dd({z0:0,z1:1,steps:22,closeStart:!1,evaluate:r=>Vb(r)}).geometry,s={};for(let r of[1,-1]){let o=new Qe;o.scale.z=r,o.add(Xe(t,n.wing)),o.add(Xe(i,n.winglet));for(let f of[5.3,8,10.7,13.3]){let p=fh(f,!1),_=Xe(new _n(1,18,10),n.pod);_.scale.set(1.45,.14,.165),_.position.set(p.te+.72,p.y-.12,f),o.add(_)}let a=[];for(let f of[.155,.72,.8]){let p=null;for(let _=0;_<=30;_++){let g=rt(1.05,15,_/30),m=hh(g,f,!0,.026);p&&a.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}for(let f of[4.2,7.35,10.6,13.7]){let p=null;for(let _=0;_<=7;_++){let g=rt(.17,.8,_/7),m=hh(f,g,!0,.026);p&&a.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}let c=new Je;c.setAttribute("position",new Pe(a,3));let l=new Yi(c,n.line);l.userData.noOcclude=!0,l.renderOrder=2,o.add(l);let h=[];for(let f of[.2,.34,.66,.78]){let p=null;for(let _=0;_<=32;_++){let g=rt(1.2,15.1,_/32),m=hh(g,f,!0,-.045);p&&h.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}for(let f=3.1;f<=14.4;f+=1.55){let p=null;for(let _=0;_<=9;_++){let g=rt(.17,.82,_/9),m=hh(f,g,!0,-.045);p&&h.push(p.x,p.y,p.z,m.x,m.y,m.z),p=m}}let u=new Je;u.setAttribute("position",new Pe(h,3));let d=new Yi(u,n.wingRib);d.userData.noOcclude=!0,d.renderOrder=3,o.add(d),e.add(o),s[r>0?"starboard":"port"]=o}return{group:e,port:s.port,starboard:s.starboard}}function Kb(n){let e=new Qe;e.name="empennage";let t=Xb(),i=Xe(t,n.fin);i.userData.noOcclude=!1,e.add(i);for(let o of[1,-1]){let a=Xe(Yb(o),n.finDecal,{cast:!1,receive:!1,noOcclude:!0});a.renderOrder=3,e.add(a)}let s=Xe(new _n(1,24,12),n.fin);s.scale.set(1.75,.36,.13),s.position.set(-10.55,6.13,0),s.rotation.z=-.09,e.add(s);let r=dd({z0:.35,z1:q0,steps:18,evaluate:o=>k0(o)}).geometry;for(let o of[1,-1]){let a=new Qe;a.scale.z=o,a.add(Xe(r,n.wing));let c=[];for(let u of[.16,.72]){let d=null;for(let f=0;f<=16;f++){let p=rt(.8,6.15,f/16),_=k0(p),g=u,m=(md(g,0)+Fa(g,_.thickness))*_.chord+.024,y=new A(_.le-g*_.chord,_.y+m,p);d&&c.push(d.x,d.y,d.z,y.x,y.y,y.z),d=y}}let l=new Je;l.setAttribute("position",new Pe(c,3));let h=new Yi(l,n.line);h.userData.noOcclude=!0,h.renderOrder=2,a.add(h),e.add(a)}return e}function H0(n,e,t,i=!0){let s=new Kn;s.moveTo(-.22,0),s.lineTo(.2,0),s.lineTo(.11,.25),s.lineTo(-.05,.25),s.closePath();let r=new Fn(s,{depth:.035,bevelEnabled:!1,steps:1});r.translate(0,0,-.0175);let o=Xe(r,e.antenna),a=i?xa(t)-.015:Qu(t)+.015;o.position.set(t,a,0),i||(o.scale.y=-1),n.add(o)}function Jb(n,e){for(let i of[10.15,1.55,-7.7])H0(n,e,i,!0);for(let i of[6.95,-2.55])H0(n,e,i,!1);let t=new Qe;t.name="nose-probes";for(let i of[1,-1]){let s=new A(17.27,3.56,i*(gi(17.27,3.56)-.015)),r=new A(17.53,3.56,i*(gi(17.53,3.56)-.015));t.add(ud(s,r,.018,e.chrome,8));let o=new A(16.55,4,i*(gi(16.55,4)-.012)),a=new A(16.38,4.02,i*(gi(16.38,4.02)-.012));t.add(ud(a,o,.028,e.antenna,6))}return t}var J0=7.37,j0=[[7.37,1.13],[7.29,1.19],[7.12,1.228],[6.75,1.247],[6.2,1.25],[5.5,1.238],[4.95,1.2],[4.55,1.15]],Q0=[[4.55,1.15],[4.2,1.095],[3.85,1.03],[3.52,.965]],z0=3.52,jb=J0-5.2;function em(n){let e=[...j0,...Q0.slice(1)];if(n>=e[0][0])return e[0][1];for(let t=0;t<e.length-1;t++){let i=e[t],s=e[t+1];if(n<=i[0]&&n>=s[0]){let r=(i[0]-n)/(i[0]-s[0]);return rt(i[1],s[1],r)}}return e[e.length-1][1]}function Qb(n){let e=new Qe,t=(()=>{let l=[],h=[];for(let f=0;f<=5;f++){let p=f/5,_=rt(.235,.94,p),g=rt(.14,.25,p),m=.33*p*p,y=.78-.42*p;for(let b=0;b<=5;b++){let T=(b/5-.5)*g,w=.055*Math.sin(Math.PI*(b/5))*Math.sin(Math.PI*p*.9+.35),I=m+T*Math.sin(y)+w,N=T*Math.cos(y);l.push(I,_,N)}}let u=6;for(let f=0;f<5;f++)for(let p=0;p<5;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new Je;return d.setAttribute("position",new Pe(l,3)),d.setIndex(h),d.computeVertexNormals(),d})(),i=18;for(let a=0;a<i;a++){let c=Xe(t,n.fanBlade,{receive:!1});c.rotation.x=a/i*Math.PI*2,e.add(c)}let s=new Gs(.235,.62,36,1,!1);s.rotateZ(-Math.PI/2);let r=Xe(s,n.chrome);r.position.x=.26,e.add(r);let o=Xe(new At(.238,.238,.06,32),n.metal);o.rotation.z=-Math.PI/2,o.position.x=-.02,e.add(o);for(let[a,c]of[[.05,0],[.17,1.15],[.29,2.3],[.41,3.45]]){let l=Math.max(.028,.235*((.57-a)/.62)),h=Xe(new yt(l,.013,6,22,1.28),n.spiral,{receive:!1});h.rotation.y=Math.PI/2,h.position.x=a;let u=new Qe;u.rotation.x=c,u.add(h),e.add(u)}return e}function eM(n,e){let s=e*.86,r=.175,o=12,a=3,c=[],l=[],h=[];for(let p=0;p<=o;p++){let _=p/o,g=rt(4.98,6.76,_),m=em(g)+.012;for(let y=0;y<=a;y++){let b=y/a,v=s+rt(-r,r,b);c.push(g,Math.cos(v)*m,Math.sin(v)*m),l.push(e>0?_:1-_,1-b)}}let u=a+1;for(let p=0;p<o;p++)for(let _=0;_<a;_++){let g=p*u+_,m=g+1,y=g+u,b=y+1;h.push(g,y,m,m,y,b)}let d=new Je;d.setAttribute("position",new Pe(c,3)),d.setAttribute("uv",new Pe(l,2)),d.setIndex(h),d.computeVertexNormals();let f=Xe(d,n.nacelleLabel,{cast:!1,receive:!1,noOcclude:!0});return f.renderOrder=3,f}function tM({rIn:n,rOut:e,chordRoot:t,chordTip:i,twistRoot:s=.7,twistTip:r=.34,sweep:o=.12}){let l=[],h=[];for(let f=0;f<=3;f++){let p=f/3,_=rt(n,e,p),g=rt(t,i,p),m=rt(s,r,p);for(let y=0;y<=3;y++){let v=(y/3-.5)*g,T=o*p*p+v*Math.sin(m),w=v*Math.cos(m);l.push(T,_,w)}}let u=4;for(let f=0;f<3;f++)for(let p=0;p<3;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new Je;return d.setAttribute("position",new Pe(l,3)),d.setIndex(h),d.computeVertexNormals(),d}function ar({material:n,x:e,rIn:t,rOut:i,count:s,chordRoot:r,chordTip:o,twistRoot:a,twistTip:c,sweep:l=.1,spin:h=0}){let u=tM({rIn:t,rOut:i,chordRoot:r,chordTip:o,twistRoot:a,twistTip:c,sweep:l}),d=new Un(u,n,s),f=new vt;for(let p=0;p<s;p++)f.position.set(e,0,0),f.rotation.set(p/s*Math.PI*2,0,0),f.updateMatrix(),d.setMatrixAt(p,f.matrix);return d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.castShadow=!1,d.receiveShadow=!1,d.userData.noOcclude=!0,h&&(d.userData.spin=h),d}function nM(n){let e=new Qe;e.name="engine-core";let t=[],i=new He({color:10701859,emissive:16741923,emissiveIntensity:2.3,roughness:.45,metalness:.25}),s=new It({color:16757855,toneMapped:!1}),r=lr([[.23,6.28],[.27,6.08],[.3,5.86],[.31,5.64],[.32,5.42],[.34,5.24]],n.metal,36);e.add(r);let o=[[6.12,.24,.6,18,.1,.17,.72],[5.94,.25,.57,20,.09,.15,.7],[5.76,.26,.54,22,.085,.14,.68],[5.58,.27,.51,24,.075,.125,.66],[5.4,.28,.48,26,.07,.115,.64],[5.22,.29,.45,28,.062,.105,.62]];o.forEach(([h,u,d,f,p,_,g],m)=>{let y=ar({material:n.fanBlade,x:h,rIn:u,rOut:d,count:f,chordRoot:p,chordTip:_,twistRoot:g,twistTip:g*.55,sweep:.12,spin:.72});if(e.add(y),t.push(y),m<o.length-1){let b=ar({material:n.fanDark,x:h-.09,rIn:u+.015,rOut:d-.035,count:f+4,chordRoot:p*.9,chordTip:_*.9,twistRoot:-g*.55,twistTip:-g*.3,sweep:-.06});e.add(b)}}),e.add(ar({material:n.fanDark,x:5.11,rIn:.31,rOut:.47,count:32,chordRoot:.06,chordTip:.1,twistRoot:-.36,twistTip:-.2,sweep:-.04}));let a=Xe(new yt(.41,.105,16,48),i,{cast:!1,receive:!1,noOcclude:!0});a.rotation.y=Math.PI/2,a.position.x=5.01,e.add(a);let c=Xe(new yt(.305,.045,12,40),s,{cast:!1,receive:!1,noOcclude:!0});c.rotation.y=Math.PI/2,c.position.x=5.01,e.add(c);for(let h of[5.11,4.91]){let u=Xe(new yt(.515,.03,8,48),n.metal,{cast:!1,receive:!1,noOcclude:!0});u.rotation.y=Math.PI/2,u.position.x=h,e.add(u)}for(let h=0;h<12;h++){let u=h/12*Math.PI*2,d=Xe(new _n(.055,10,8),n.metal,{cast:!1,receive:!1,noOcclude:!0});d.position.set(5.135,Math.cos(u)*.48,Math.sin(u)*.48),e.add(d)}for(let[h,u,d]of[[4.82,.48,26],[4.65,.51,28]]){let f=ar({material:n.heat,x:h,rIn:.29,rOut:u,count:d,chordRoot:.085,chordTip:.115,twistRoot:.62,twistTip:.3,sweep:-.1,spin:.9});e.add(f),t.push(f)}for(let[h,u,d,f]of[[4.735,.31,.48,30],[4.565,.32,.52,32]])e.add(ar({material:n.fanDark,x:h,rIn:u,rOut:d,count:f,chordRoot:.06,chordTip:.09,twistRoot:-.55,twistTip:-.25,sweep:.05}));let l=[[4.41,.5,30,.56],[4.22,.54,32,.56],[4.03,.58,34,.55],[3.84,.62,36,.55]];for(let[h,u,d,f]of l){let p=ar({material:n.heat,x:h,rIn:.34,rOut:u,count:d,chordRoot:.09,chordTip:.13,twistRoot:.64,twistTip:.28,sweep:-.12,spin:f});e.add(p),t.push(p),e.add(ar({material:n.fanDark,x:h-.09,rIn:.35,rOut:u-.015,count:d+4,chordRoot:.055,chordTip:.085,twistRoot:-.52,twistTip:-.22,sweep:.045}))}return sn(e,new A(3.72,0,0),new A(6.39,0,0),.05,n.chrome,12),sn(e,new A(4.47,0,0),new A(5.3,0,0),.093,n.metal,14),sn(e,new A(5.3,0,0),new A(5.84,0,0),.17,n.fanDark,16),{group:e,rotors:t}}function G0(n,e){let t=new Qe;t.name=`engine-${e>0?"starboard":"port"}`,t.position.set(0,uh,e*dh);let i=y=>y.map(([b,v])=>[v,b]);t.add(lr(i(j0),n.nacelle,64)),t.add(lr(i(Q0),n.nacelleAccent,64));let s=[[1.1,7.36],[1.045,7.12],[1.012,6.8],[1,6.36]];t.add(lr(s,n.inlet,56));let r=Xe(new yt(1.118,.052,14,72),n.chrome);r.rotation.y=Math.PI/2,r.position.x=J0+.012,t.add(r);for(let y of[5.93,4.55]){let b=Xe(new yt(em(y)+.006,.011,8,64),n.chrome,{cast:!1});b.rotation.y=Math.PI/2,b.position.x=y,t.add(b)}let o=Xe(new wn(1,48),n.inlet);o.rotation.y=Math.PI/2,o.position.x=6.35,t.add(o);let a=nM(n);t.add(a.group);let c=Qb(n);c.position.x=Nb,c.scale.set(1,1.05,1.05),t.add(c);let l=Xe(new Xr(.63,.955,56),n.inlet);l.rotation.y=Math.PI/2,l.position.x=z0-.005,t.add(l);let h=[[.66,4.9],[.655,4],[.63,z0],[.585,3.15],[.52,2.78]];t.add(lr(h,n.heat,56));let u=[[.4,2.86],[.36,2.62],[.24,2.4],[.03,jb]];t.add(lr(u,n.heat,48));let d=Xe(new Xr(.4,.52,48),n.inlet);d.rotation.y=Math.PI/2,d.position.x=2.782,t.add(d);let f=Xe(new At(.66,.66,.05,40),n.fanDark);f.rotation.z=Math.PI/2,f.position.x=4.88,t.add(f),t.add(eM(n,e));let p=ph+Oa*dh-3.765,_=new Kn;_.moveTo(6.55,3.22+p),_.lineTo(3.45,3.22+p),_.quadraticCurveTo(2.85,3.34+p,2.18,3.95+p),_.lineTo(3.35,3.99+p),_.lineTo(6.05,4.03+p),_.quadraticCurveTo(6.62,3.78+p,6.94,3.42+p),_.closePath();let g=new Fn(_,{depth:.44,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055,bevelSegments:3,curveSegments:10,steps:1});g.translate(0,0,-.22);let m=Xe(g,n.wing);return m.position.set(0,-uh,0),t.add(m),{group:t,rotor:c,coreRotors:a.rotors}}function iM(n){let e=new Qe;e.name="propulsion";let t=G0(n,1),i=G0(n,-1);return e.add(t.group,i.group),{group:e,rotors:[t.rotor,i.rotor],coreRotors:[...t.coreRotors,...i.coreRotors],parts:[t.group,i.group]}}function tm(n,e,t,i,s,r,o,a,c,l=1){let h=Xe(new yt(r,o,18,48),e.rubber);h.position.set(t,i,s),h.scale.z=l,n.add(h);let u=Xe(new At(a,a,c,32),e.hub);u.rotation.x=Math.PI/2,u.position.set(t,i,s),n.add(u);let d=Xe(new At(a*.62,a*.62,c+.045,28),e.strut);d.rotation.x=Math.PI/2,d.position.set(t,i,s),n.add(d);let f=Xe(new At(a*.22,a*.22,c+.085,20),e.chrome);f.rotation.x=Math.PI/2,f.position.set(t,i,s),n.add(f)}function sM(n){let e=new A(un,2.02,0),t=new Qe;t.position.copy(e);let i=(a,c,l)=>new A(a-e.x,c-e.y,l-e.z);sn(t,i(un,2.05,0),i(un,1.28,0),.1,n.strut,16),sn(t,i(un,1.33,0),i(un,.46,0),.065,n.chrome,16),sn(t,i(un-.58,1.84,.02),i(un-.02,1.1,.02),.042,n.strut,10),sn(t,i(un-.58,1.36,.02),i(un-.18,1.16,.02),.028,n.metal,8);for(let a of[-.095,.095])sn(t,i(un,.98,a),i(un+.19,.79,a),.026,n.strut,8),sn(t,i(un+.19,.79,a),i(un,.56,a),.026,n.strut,8);sn(t,i(un,.38,-.33),i(un,.38,.33),.046,n.metal,14);let s=Xe(new At(.135,.135,.2,20),n.strut);s.position.set(0,1.42-e.y,0),t.add(s);let r=Xe(new At(.085,.085,.1,20),n.strut);r.rotation.z=Math.PI/2,r.position.set(.12,1.58-e.y,0),t.add(r);let o=Xe(new wn(.067,20),n.taxiLight||n.chrome,{cast:!1});o.rotation.y=Math.PI/2,o.position.set(.173,1.58-e.y,0),t.add(o);for(let a of[-.25,.25])tm(t,n,0,.38-e.y,a,.25,.13,.15,.17);return{group:t,mount:e,kind:"nose",side:0}}function V0(n,e){let t=e*Ub,i=new A(nn,2.38,t),s=new Qe;s.position.copy(i);let r=(a,c,l)=>new A(a-i.x,c-i.y,l-i.z);sn(s,r(nn,3.25,t),r(nn,1.64,t),.142,n.strut,16),sn(s,r(nn,1.68,t),r(nn,.64,t),.09,n.chrome,16),sn(s,r(nn,.6,t-.5),r(nn,.6,t+.5),.074,n.strut,14),sn(s,r(nn,.6,t-.64),r(nn,.6,t+.64),.06,n.metal,14);for(let a of[-.4635,.4635])sn(s,r(nn,.6,t+a),r(nn,.585,t+a),.085,n.strut,12),tm(s,n,0,.585-i.y,t+a-i.z,.435,.15,.3,.3,1.42);let o=-e;sn(s,r(nn-.82,2.44,t+o*.82),r(nn,1.47,t+o*.04),.06,n.strut,12),sn(s,r(nn-.82,2.44,t+o*.82),r(nn-.22,2.13,t+o*.4),.045,n.metal,10),sn(s,r(nn-.46,1.94,t+o*.45),r(nn,1.56,t+o*.06),.036,n.chrome,10);for(let a of[-.4635,.4635]){let c=Xe(new gt(.16,.22,.08),n.metal);c.position.set(0,.585-i.y+.14,t+a-i.z-e*.14),s.add(c)}return{group:s,mount:i,kind:"main",side:e}}function Ua(n,e,t,i,s="nav",r=.65){let o=new He({color:1118481,emissive:new We(i),emissiveIntensity:.2,roughness:.25,metalness:.1}),a=Xe(new _n(.065,16,12),o,{cast:!1,receive:!1,noOcclude:!0});a.position.copy(t),a.renderOrder=4,e.add(a);let c=new di({map:n.glowTexture,color:i,transparent:!0,opacity:0,blending:tn,depthWrite:!1,toneMapped:!1}),l=new Ti(c);return l.position.copy(t),l.scale.setScalar(r),l.userData.noOcclude=!0,e.add(l),{mat:o,spriteMat:c,sprite:l,bulb:a,kind:s,baseScale:r}}function rM(n,e){let t=[];t.push(Ua(n,e,new A(2.55,xa(2.55)+.06,0),16731198,"beacon",.55)),t.push(Ua(n,e,new A(7.7,Qu(7.7)-.04,0),16731198,"beacon",.45));let i=fh(ni-.12),s=r=>new A(i.le-.05,i.y+.02,r*(ni-.12));return t.push(Ua(n,e,s(1),4841611,"nav",.62)),t.push(Ua(n,e,s(-1),16729664,"nav",.62)),t.push(Ua(n,e,new A(-19.1,5.55,0),16777215,"strobe",.6)),t}function oM(n){let e=new Qe;e.name="jet-exhaust-trails",e.visible=!1;let t={uTime:{value:0},uStrength:{value:0}},i=new Tn({uniforms:t,vertexShader:["varying vec3 vN;","varying vec3 vV;","varying vec2 vUv;","void main() {","  vec4 mv = modelViewMatrix * vec4(position, 1.0);","  vN = normalize(normalMatrix * normal);","  vV = normalize(-mv.xyz);","  vUv = uv;","  gl_Position = projectionMatrix * mv;","}"].join(`
`),fragmentShader:["uniform float uTime;","uniform float uStrength;","varying vec3 vN;","varying vec3 vV;","varying vec2 vUv;","void main() {","  float along = clamp(vUv.y, 0.0, 1.0);","  float start = smoothstep(0.0, 0.055, along);","  float fade = pow(1.0 - along, 1.7);","  float facing = smoothstep(0.0, 0.62, abs(dot(normalize(vN), normalize(vV))));","  float waves = 0.55 + 0.45 * sin(vUv.x * 52.0 + along * 21.0 - uTime * 5.5 + sin(along * 10.0 + uTime) * 1.2);","  float alpha = start * fade * facing * (0.3 + 0.16 * waves) * uStrength;","  vec3 col = mix(vec3(0.88, 0.95, 1.0), vec3(0.99, 1.0, 1.0), waves);","  gl_FragColor = vec4(col, alpha);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`),transparent:!0,depthWrite:!1,side:ht,blending:Wi}),s=[[.64,3.25],[.8,2],[.92,.4],[1.04,-1.4],[1.24,-3.9],[1.58,-7.2],[2.15,-11.5]];for(let y of[1,-1]){let b=lr(s,i,44);b.position.set(0,uh,y*dh+0),b.frustumCulled=!1,e.add(b)}let r=300,o=3.22,a=13,c=new Float32Array(r*3),l=new Float32Array(r*3),h=[],u=37276,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296);for(let y=0;y<r;y++)h.push({side:y%2===0?1:-1,t:d(),speed:rt(.26,.48,d()),angle:d()*Math.PI*2,radius:.16+Math.pow(d(),.72)*.7,wobble:d()*Math.PI*2,drift:(d()-.5)*.5});let f=new Je;f.setAttribute("position",new Xt(c,3)),f.setAttribute("color",new Xt(l,3));let p=new us({map:n.glowTexture,size:.85,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:tn,toneMapped:!1,alphaTest:.001}),_=new Hs(f,p);_.name="jet-vapor-particles",_.frustumCulled=!1,e.add(_);let g=[.82,.93,1];function m(y,b,v=0){let T=Es(v);if(e.visible=T>.012,t.uTime.value=b,t.uStrength.value=T,!!e.visible){for(let w=0;w<r;w++){let I=h[w];I.t=(I.t+y*I.speed*(.66+.55*T))%1;let N=I.t,S=o-N*a,M=I.radius*(1+N*(.32+.42*I.radius))+Math.sin(N*15+I.wobble)*.06*N,D=I.angle+N*.55+Math.sin(N*8+I.wobble)*.15,B=w*3;c[B]=S,c[B+1]=uh+Math.sin(D)*M+N*.22,c[B+2]=I.side*dh+Math.cos(D)*M+Math.sin(N*6+I.wobble)*.16*N*I.drift;let L=Math.min(1,N/.055)*Math.pow(1-N,1.25)*T,k=.86+.14*Math.sin(b*6.5+I.wobble),O=L*k;l[B]=g[0]*O,l[B+1]=g[1]*O,l[B+2]=g[2]*O}f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0}}return{group:e,update:m,particles:_,plumeMat:i,uniforms:t}}function nm({anisotropy:n=8}={}){let e=qb(n);e.taxiLight=new He({color:16773842,emissive:16769954,emissiveIntensity:1.2,roughness:.2});let t=new Qe;t.name="COMAC C919 · procedural model";let i=new Qe;i.name="radome-section";let s=Xe(ch(14.25,19.45,32),e.bodyNose);s.name="nose-shell",i.add(s),t.add(i);let r=Xe(ch(-9.7,14.25,72),e.body);r.name="fuselage-centre-shell",t.add(r);let o=new Qe;o.name="tail-section";let a=Xe(ch(-19.14,-9.7,46),e.bodyTail);a.name="tail-cone-shell",o.add(a),t.add(o);let c=Xe(kb(),e.fairing);c.name="wing-body-fairing",t.add(c);let l=new At(.39,.125,.56,36,1,!0);l.rotateZ(-Math.PI/2);let h=Xe(l,e.heat);h.position.set(-19.11,5.16,0),h.name="apu-nozzle",o.add(h);let u=Xe(new wn(.12,28),e.inlet,{cast:!1});u.rotation.y=-Math.PI/2,u.position.set(-19.4,5.16,0),o.add(u);let d=Zb(e);t.add(d.group);let f=Kb(e);t.add(f);let p=Jb(t,e);i.add(p);let _=$b(e);_.visible=!1,t.add(_);let g=_.userData.cabinSlot,m=_.userData.materials.cabin,y={id:null,seatCount:0,rows:[]};function b(z){let $=va.find(fe=>fe.id===z);if(!$)return y;for(let fe of[...g.children])g.remove(fe),fe.traverse(Ie=>{Ie.geometry&&Ie.geometry.dispose()});let re=b0(m,$,gi);return g.add(re),y={id:$.id,seatCount:re.userData.seatCount,rows:re.userData.rows},y}b(vs);let v=new He({map:d0(n,or),alphaTest:.5,side:Zt,roughness:.86,metalness:.02}),T=18.95,w=Xe(ch(lo-.05,T,140,.075),v,{cast:!1,receive:!1});w.name="interior-liner";{let z=Qn(T),$=Xe(new wn(1,40),v,{cast:!1,receive:!1});$.scale.set(z.rz-.075,z.ry-.075,1),$.rotation.y=Math.PI/2,$.position.set(T,z.cy,0),w.add($)}w.visible=!1,t.add(w);let I=iM(e);t.add(I.group);let N=[sM(e),V0(e,1),V0(e,-1)];for(let z of N)t.add(z.group);let S=rM(e,t),M=oM(e);t.add(M.group);let D=new $t(new A(0,0,-1),.9),B=5.12,L=new $t(new A(0,-1,0),B),k=new $t(new A(1,0,0),-(or-.06)),O=[e.body,e.bodyNose,e.bodyTail,v,m.partition],H=[new $t(new A(0,-1,0),wa-.03),new $t(new A(0,0,1),-2.05),new $t(new A(0,0,-1),-2.05)],Q=[e.wing,e.fairing],F=!1,ee=_.userData.deck.userData.roof,ue=_.userData.deck.userData.lights;function pe(z){F=!!z,ee.visible=!F,k.constant=F?-40:-(or-.06)}let De=[e.body,e.bodyNose,e.bodyTail],q=[...De,e.fairing],Se=new Map(q.map(z=>[z,z.side])),me=new Set([e.body,e.bodyNose,e.bodyTail,e.fairing,e.wing,e.winglet,e.fin,e.nacelle,e.nacelleAccent,e.pod,e.heat,e.inlet,e.antenna]),Y=new Set([e.finDecal,e.nacelleLabel,e.line]),Z=[],ce=[],be=[{object:i,base:i.position.clone(),offset:new A(4.5,.15,0)},{object:o,base:o.position.clone(),offset:new A(-4.2,0,0)},{object:f,base:f.position.clone(),offset:new A(-4.2,1.05,0)},{object:d.starboard,base:d.starboard.position.clone(),offset:new A(.45,-.2,4.9)},{object:d.port,base:d.port.position.clone(),offset:new A(.45,-.2,-4.9)},{object:c,base:c.position.clone(),offset:new A(0,-2.35,0)},{object:I.parts[0],base:I.parts[0].position.clone(),offset:new A(1.45,-1.9,3.5)},{object:I.parts[1],base:I.parts[1].position.clone(),offset:new A(1.45,-1.9,-3.5)}],ae={livery:"comac",gear:0,gearTarget:0,fanSpeed:2,power:.35,time:0,inspect:"exterior",explode:0};function Ue(z){if(!Ob[z])return;ae.livery=z;let $=$0[z];for(let re of De)re.map=e.fuselageTextures[z],re.needsUpdate=!0;e.finDecal.map=e.finDecalTextures[z],e.finDecal.needsUpdate=!0,e.fin.color.set($.fin),e.winglet.color.set($.winglet),e.nacelleAccent.color.set($.nacelleAccent),e.fairing.color.set($.fairing)}function Re(){let z=cd(Es(ae.gear)),$=cd(Es(ae.explode));for(let re of N){let fe=re.group;fe.visible=ae.gear<.992,re.kind==="nose"?(fe.position.set(re.mount.x+.8*$,re.mount.y+.22*z-2.2*$,re.mount.z),fe.scale.set(1-.08*z,1-.945*z,1-.08*z)):(fe.position.set(re.mount.x-.28*z+.5*$,re.mount.y+.18*z-2.05*$,re.mount.z-re.side*1.72*z+re.side*2.15*$),fe.scale.set(1-.18*z,1-.955*z,1-.34*z))}}function P(){w.visible=!1;for(let z of[...O,...Q])z.clippingPlanes=[],z.clipIntersection=!1,z.needsUpdate=!0;_.traverse(z=>{(z.userData.ceiling||z.userData.structure)&&(z.visible=!0)});for(let z of Z)z.mesh.material=z.mat;Z.length=0;for(let z of ce)z.visible=!0;ce.length=0;for(let z of q)z.clippingPlanes=[],z.side=Se.get(z),z.needsUpdate=!0;r.visible=!0,_.visible=!1;for(let z of S)z.bulb.visible=!0,z.sprite.visible=!0}function ne(z){let $=z;for(;$;){if($===_)return!0;$=$.parent}return!1}function ie(z="exterior"){if(P(),z==="engine"){t.visible=!1,ae.inspect=z;return}t.visible=!0,ae.inspect=z;let $=z==="xray"||z==="cutaway"||z==="exploded"||z==="interior";_.visible=$;let re=z==="interior"?1:z==="cutaway"?.6:0;for(let fe of ue)fe.light.intensity=fe.level*re;if(z==="interior"){w.visible=!0,_.traverse(fe=>{(fe.userData.ceiling||fe.userData.structure)&&(fe.visible=!1)}),pe(F);for(let fe of O)fe.clippingPlanes=[L,k],fe.clipIntersection=!0,fe.needsUpdate=!0;for(let fe of Q)fe.clippingPlanes=H,fe.clipIntersection=!0,fe.needsUpdate=!0;return}if(z==="xray"){t.traverse(fe=>{if(!fe.isMesh||ne(fe))return;let Ie=fe.material;Y.has(Ie)?(fe.visible=!1,ce.push(fe)):me.has(Ie)&&(Z.push({mesh:fe,mat:Ie}),fe.material=e.xray)});for(let fe of S)fe.bulb.visible=!1,fe.sprite.visible=!1}else if(z==="cutaway")for(let fe of q)fe.clippingPlanes=[D],fe.side=ht,fe.needsUpdate=!0;else if(z==="exploded"){r.visible=!1;for(let fe of S)fe.bulb.visible=!1,fe.sprite.visible=!1}}function te(z){ae.explode=Es(z);let $=cd(ae.explode);for(let re of be)re.object.position.copy(re.base).addScaledVector(re.offset,$);Re()}function se(z,$,{fanSpeed:re,power:fe,gearTarget:Ie,jetStrength:R}={}){ae.time=$,Ie!==void 0&&(ae.gearTarget=Ie),ae.gear+=(ae.gearTarget-ae.gear)*(1-Math.pow(.001,z*1.28)),Math.abs(ae.gearTarget-ae.gear)<.001&&(ae.gear=ae.gearTarget),Re(),re!==void 0&&(ae.fanSpeed+=(re-ae.fanSpeed)*Math.min(1,z*2.2)),fe!==void 0&&(ae.power+=(fe-ae.power)*Math.min(1,z*2.2));for(let J of I.rotors)J.rotation.x-=ae.fanSpeed*z;for(let J of I.coreRotors)J.rotation.x-=ae.fanSpeed*(J.userData.spin||.6)*z;let x=ae.power,V=(Math.pow(Math.max(0,Math.sin($*Math.PI*2*1.1)),14)+.55*Math.pow(Math.max(0,Math.sin($*Math.PI*2*1.1-1.6)),22))*(.55+.45*x),W=$*.82%1,oe=(W<.045?1:W>.13&&W<.17?.6:0)*(.25+.75*x);for(let J=0;J<S.length;J++){let Ce=S[J],ge=.4;Ce.kind==="beacon"?ge=.22+3.1*V:Ce.kind==="strobe"?ge=.12+4.2*oe:ge=.55+1.45*x,Ce.mat.emissiveIntensity=ge,Ce.spriteMat.opacity=Math.min(.95,ge*.24);let Oe=Ce.baseScale*(.75+ge*.1);Ce.sprite.scale.setScalar(Oe)}R!==void 0&&M.update(z,$,R)}return Ue("comac"),Re(),ie("exterior"),te(0),se(.016,0,{fanSpeed:2,power:.35,gearTarget:0}),{root:t,materials:e,gearParts:N,rotors:I.rotors,coreRotors:I.coreRotors,jetFlow:M,lights:S,state:ae,setLivery:Ue,setInspectMode:ie,setExplode:te,update:se,setCabinConfig:b,getCabinInfo:()=>y,setInteriorDeckOpen:pe,getInteriorDeckOpen:()=>F,deckAnchors:_.userData.deck.userData.anchors,parts:{nosePart:i,tailPart:o,empennage:f,fairing:c,wings:d,engines:I,mainBody:r,interior:_,liner:w},setGearTarget(z){ae.gearTarget=Es(z)},getGear:()=>ae.gear}}var aM=[{id:"fan",baseX:1.88,gapK:2.65,anchorY:1.52,ringR:1.13},{id:"booster",baseX:1.36,gapK:1.35,anchorY:1.18,ringR:.7},{id:"hpc",baseX:.72,gapK:.56,anchorY:.82,ringR:.66},{id:"combustor",baseX:.12,gapK:0,anchorY:1.25,ringR:.62},{id:"hpt",baseX:-.27,gapK:-.52,anchorY:.8,ringR:.66},{id:"lpt",baseX:-.79,gapK:-1.25,anchorY:1.2,ringR:.76},{id:"exhaust",baseX:-1.56,gapK:-2.52,anchorY:1.04,ringR:.9}],lM=new A(0,1,0),Ba=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Ot=(n,e,t)=>n+(e-n)*t,cM=n=>n*n*(3-2*n);function ii(n,e,t=56,i=0,s=Math.PI*2){let r=n.map(([c,l])=>new le(Math.max(l,2e-4),c)),o=new ds(r,t,i,s);o.rotateZ(-Math.PI/2);let a=new Ge(o,e);return a.castShadow=!1,a.receiveShadow=!1,a}function im(n,e,t,i,s=12){let r=e.clone().sub(n),o=r.length(),a=new At(t,t,o,s,1,!1),c=new Ge(a,i);return c.position.copy(n).addScaledVector(r,.5),c.quaternion.setFromUnitVectors(lM,r.clone().normalize()),c.castShadow=!1,c.receiveShadow=!1,c}function hM({rIn:n,rOut:e,chordRoot:t,chordTip:i,twistRoot:s,twistTip:r,sweep:o=.12}){let l=[],h=[];for(let f=0;f<=4;f++){let p=f/4,_=Ot(n,e,p),g=Ot(t,i,p),m=Ot(s,r,p);for(let y=0;y<=3;y++){let v=(y/3-.5)*g,T=.045*Math.sin(Math.PI*(y/3))*Math.sin(Math.PI*p+.4),w=o*p*p+v*Math.sin(m)+T,I=v*Math.cos(m);l.push(w,_,I)}}let u=4;for(let f=0;f<4;f++)for(let p=0;p<3;p++){let _=f*u+p,g=_+1,m=_+u,y=m+1;h.push(_,m,g,g,m,y)}let d=new Je;return d.setAttribute("position",new Pe(l,3)),d.setIndex(h),d.computeVertexNormals(),d}function ns(n,e,{x:t=0,rIn:i,rOut:s,count:r,cr:o,ct:a,tw:c,sweep:l=.12,phase:h=0}){let u=hM({rIn:i,rOut:s,chordRoot:o,chordTip:a,twistRoot:c,twistTip:c*.52,sweep:l}),d=new Un(u,e,r),f=new vt;for(let p=0;p<r;p++)f.position.set(0,0,0),f.rotation.set(p/r*Math.PI*2+h,0,0),f.updateMatrix(),d.setMatrixAt(p,f.matrix);return d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.position.x=t,d.castShadow=!1,d.receiveShadow=!1,n.add(d),d}function dn(n,e,t,i,s=.013,r=72){let o=new Ge(new yt(t,s,6,r),i);return o.rotation.y=Math.PI/2,o.position.x=e,n.add(o),o}function uM(){let n={};return n.ghost=new It({color:4970703,transparent:!0,opacity:.065,depthWrite:!1,side:ht,blending:tn,toneMapped:!1}),n.ghostLine=new fi({color:7398618,transparent:!0,opacity:.6,depthWrite:!1,blending:tn,toneMapped:!1}),n.fan=new He({color:13095641,metalness:.94,roughness:.24,side:ht,envMapIntensity:1.15}),n.blade=new He({color:10991038,metalness:.9,roughness:.3,side:ht,envMapIntensity:1.05}),n.stator=new He({color:5004134,metalness:.78,roughness:.42,side:ht,envMapIntensity:.8}),n.heat=new He({color:12558719,metalness:.92,roughness:.3,side:ht,envMapIntensity:1}),n.turbine=new He({color:13023651,metalness:.94,roughness:.27,side:ht,envMapIntensity:1.1}),n.chrome=new He({color:14870763,metalness:1,roughness:.13,envMapIntensity:1.25}),n.steel=new He({color:8754334,metalness:.9,roughness:.34,envMapIntensity:.95}),n.dark=new He({color:2107953,metalness:.62,roughness:.48,envMapIntensity:.7}),n.gold=new He({color:12886374,metalness:.95,roughness:.28,envMapIntensity:1.05}),n.hot=new He({color:16751167,emissive:16742944,emissiveIntensity:3.8,roughness:.35,metalness:.16}),n.liner=new He({color:4601133,metalness:.62,roughness:.46,transparent:!0,opacity:.7,side:ht,envMapIntensity:.7}),n.highlight=new It({color:7533283,transparent:!0,opacity:.82,blending:tn,depthWrite:!1,toneMapped:!1}),n}function dM(n){return n<1.85?Ot(.55,.33,Ba((n-.6)/1.25)):n<2.2?Ot(.33,.5,(n-1.85)/.35):n<2.9?Ot(.5,.45,(n-2.2)/.7):n<3.55?Ot(.45,.56,(n-2.9)/.65):Ot(.56,.16,Ba((n-3.55)/1.25))}function sm(){let n=new Qe;n.name="LEAP-1C Engine Lab",n.position.set(0,7.05,0),n.scale.setScalar(1.75),n.visible=!1;let e=uM(),t=rh(),i=new Map,s=[],r=1,o=1,a=!0,c="fan",l=0,h=(L,k=.9)=>{let O=aM.find(ue=>ue.id===L),H=new Qe;H.name=`lab-${L}`,H.position.x=O.baseX,n.add(H);let Q=new Ge(new yt(O.ringR,.015,6,64),e.highlight);Q.rotation.y=Math.PI/2,Q.visible=!1,Q.renderOrder=5,H.add(Q);let F=new vt;F.position.set(0,k,0),H.add(F);let ee={...O,group:H,highlight:Q,anchor:F,rotors:[]};return i.set(L,ee),ee},u=(L,k,O)=>{L.rotors.push({object:k,speed:O}),s.push({object:k,speed:O})};{let L=h("fan",1.52),k=ii([[.62,1.18],[.5,1.28],[.2,1.34],[-.16,1.34],[-.48,1.2]],e.ghost,64);k.name="ghost-fan-cowl",L.group.add(k);let O=new Yi(new ra(new ds([new le(1.18,.62),new le(1.3,.4),new le(1.34,.05),new le(1.3,-.24),new le(1.2,-.48)].map(me=>new le(me.x,me.y)),12).rotateZ(-Math.PI/2)),e.ghostLine);O.material.opacity=.18,L.group.add(O),dn(L.group,.62,1.18,e.ghostLine,.02),dn(L.group,-.48,1.2,e.ghostLine,.018),dn(L.group,.08,1.345,e.ghostLine,.011);let H=new Ge(new yt(1.12,.045,11,72),e.chrome);H.material=e.chrome.clone(),H.material.transparent=!0,H.material.opacity=.42,H.rotation.y=Math.PI/2,H.position.x=.62,L.group.add(H);let Q=new Qe;Q.position.x=0,L.group.add(Q),ns(Q,e.fan,{x:0,rIn:.235,rOut:.94,count:20,cr:.14,ct:.25,tw:.8,sweep:.3});let F=new Gs(.24,.58,36,1,!1);F.rotateZ(-Math.PI/2);let ee=new Ge(F,e.chrome);ee.position.x=.29,Q.add(ee);let ue=new yt(.165,.012,6,28,Math.PI*1.1),pe=new Ge(ue,e.gold);pe.rotation.y=Math.PI/2,pe.position.x=.17;let De=new Qe;De.position.set(.135,0,0),De.rotation.x=.7,pe.scale.set(.8,.8,.8),De.add(pe),Q.add(De);let q=new Ge(new At(.242,.242,.08,36),e.steel);q.rotation.z=-Math.PI/2,q.position.x=-.02,Q.add(q);let Se=new Ge(new yt(.22,.055,10,36),e.steel);Se.rotation.y=Math.PI/2,Se.position.x=-.08,Q.add(Se),u(L,Q,2.2)}{let L=h("booster",.86),k=ii([[.23,.26],[.14,.29],[0,.31],[-.14,.34],[-.25,.36]],e.steel,36);L.group.add(k);let O=new Qe;L.group.add(O);let H=[[.2,.54,22],[.03,.58,24],[-.14,.61,26]];for(let[F,ee,ue]of H)ns(O,e.blade,{x:F,rIn:.25,rOut:ee,count:ue,cr:.085,ct:.14,tw:.68,sweep:.1});for(let[F,ee,ue]of[[.115,.56,28],[-.055,.59,30],[-.23,.6,30]])ns(L.group,e.stator,{x:F,rIn:.26,rOut:ee,count:ue,cr:.07,ct:.11,tw:-.35,sweep:-.04});dn(L.group,.27,.64,e.ghostLine,.013),dn(L.group,-.28,.65,e.ghostLine,.013);let Q=ii([[.27,.63],[0,.66],[-.28,.65]],e.ghost,44);L.group.add(Q),u(L,O,1.6)}{let L=h("hpc",.82),k=ii([[.24,.1],[.26,.07],[.29,.02],[.31,-.06],[.33,-.2],[.34,-.37]],e.steel,36);L.group.add(k);let O=new Qe;L.group.add(O);let H=[.31,.2,.09,-.02,-.13,-.24,-.35];H.forEach((F,ee)=>{let ue=Ot(.56,.4,ee/6),pe=20+ee*2;ns(O,e.blade,{x:F,rIn:Ot(.245,.325,ee/6),rOut:ue,count:pe,cr:Ot(.085,.057,ee/6),ct:Ot(.125,.083,ee/6),tw:Ot(.68,.52,ee/6),sweep:.085}),ee<H.length-1&&ns(L.group,e.stator,{x:F-.055,rIn:Ot(.25,.33,(ee+.5)/6),rOut:Ot(.54,.405,(ee+.5)/6),count:pe+6,cr:.055,ct:.085,tw:-.34,sweep:-.035})}),dn(L.group,.37,.63,e.ghostLine,.014),dn(L.group,-.41,.51,e.ghostLine,.013);let Q=ii([[.37,.63],[0,.56],[-.41,.51]],e.ghost,44);L.group.add(Q),u(L,O,2.7)}{let L=h("combustor",.86),k=new Ge(new yt(.445,.1,14,56),e.liner);k.rotation.y=Math.PI/2,L.group.add(k);let O=new Ge(new yt(.385,.088,14,56),e.hot);O.rotation.y=Math.PI/2,O.position.x=0,L.group.add(O);let H=new Ge(new yt(.275,.04,10,44),e.hot);H.rotation.y=Math.PI/2,L.group.add(H);let Q=ii([[.27,.54],[.02,.58],[-.27,.54]],e.liner,44);Q.scale.x=1,L.group.add(Q),dn(L.group,.27,.55,e.ghostLine,.015),dn(L.group,-.27,.55,e.ghostLine,.015);for(let ee=0;ee<16;ee++){let ue=ee/16*Math.PI*2,pe=new Ge(new At(.02,.035,.18,8),e.steel);pe.position.set(.23,Math.cos(ue)*.47,Math.sin(ue)*.47),pe.rotation.x=Math.PI/2,pe.rotation.z=ue,L.group.add(pe);let De=new Ge(new _n(.036,8,6),e.hot);De.position.set(.15,Math.cos(ue)*.46,Math.sin(ue)*.46),L.group.add(De)}let F=[];for(let ee of[.24,-.24]){let ue=new di({map:t,color:16744242,transparent:!0,opacity:.42,blending:tn,depthWrite:!1,toneMapped:!1}),pe=new Ti(ue);pe.position.set(.05,.02,ee),pe.scale.set(1.45,1.45,1),L.group.add(pe),F.push(ue)}L.glowSprites=F,L.flame=O,L.flameInner=H}{let L=h("hpt",.8),k=ii([[.3,.13],[.33,.08],[.34,0],[.33,-.13]],e.dark,32);L.group.add(k);let O=new Qe;L.group.add(O);for(let[Q,F,ee]of[[.1,.49,28],[-.08,.52,32]])ns(O,e.heat,{x:Q,rIn:.3,rOut:F,count:ee,cr:.085,ct:.12,tw:.62,sweep:-.1});for(let[Q,F,ee]of[[.02,.49,32],[-.16,.52,34]])ns(L.group,e.stator,{x:Q,rIn:.31,rOut:F,count:ee,cr:.06,ct:.09,tw:-.5,sweep:.045});dn(L.group,.2,.56,e.ghostLine,.015),dn(L.group,-.24,.58,e.ghostLine,.015);let H=ii([[.2,.56],[0,.6],[-.24,.58]],e.ghost,44);L.group.add(H),u(L,O,3.4)}{let L=h("lpt",.9),k=ii([[.34,.34],[.35,.12],[.36,-.1],[.36,-.28]],e.dark,36);L.group.add(k);let O=new Qe;L.group.add(O);let H=[[.28,.57,34],[.12,.6,36],[-.04,.63,38],[-.2,.66,40]];for(let[F,ee,ue]of H)ns(O,e.turbine,{x:F,rIn:.35,rOut:ee,count:ue,cr:.09,ct:.13,tw:.64,sweep:-.12});for(let[F,ee]of[[.2,.585],[.04,.615],[-.12,.645],[-.28,.665]])ns(L.group,e.stator,{x:F,rIn:.355,rOut:ee,count:42,cr:.055,ct:.085,tw:-.52,sweep:.05});dn(L.group,.38,.67,e.ghostLine,.015),dn(L.group,-.38,.7,e.ghostLine,.015);let Q=ii([[.38,.67],[0,.72],[-.38,.7]],e.ghost,48);L.group.add(Q),u(L,O,1.85)}{let L=h("exhaust",1.04),k=ii([[.46,.63],[.2,.61],[-.12,.55],[-.4,.46],[-.64,.25],[-.88,.025]],e.heat,56);L.group.add(k);let O=ii([[.62,1.17],[.34,1.09],[0,.99],[-.36,.85]],e.ghost,64);L.group.add(O),dn(L.group,.62,1.18,e.ghostLine,.018),dn(L.group,.02,1,e.ghostLine,.014),dn(L.group,-.36,.86,e.ghostLine,.014);let H=new Ge(new yt(.66,.035,10,56),e.heat);H.rotation.y=Math.PI/2,H.position.x=.42,L.group.add(H)}n.add(im(new A(-1.42,0,0),new A(2.04,0,0),.05,e.chrome,14)),n.add(im(new A(-.36,0,0),new A(1.02,0,0),.093,e.steel,16));let d=new Ge(new yt(.115,.028,8,28),e.gold);d.rotation.y=Math.PI/2,d.position.x=.92,n.add(d);let f=new Ge(new yt(.115,.028,8,28),e.gold);f.rotation.y=Math.PI/2,f.position.x=-.3,n.add(f);let p=180,_=new Float32Array(p*3),g=new Float32Array(p*3),m=[];for(let L=0;L<p;L++){let k=L<92;m.push({bypass:k,t:Math.random(),speed:Ot(.17,.29,Math.random()),angle:Math.random()*Math.PI*2,radius:k?Ot(.8,.97,Math.random()):1,jitter:(Math.random()-.5)*.07})}let y=new Je;y.setAttribute("position",new Xt(_,3)),y.setAttribute("color",new Xt(g,3));let b=new us({size:.055,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:tn,toneMapped:!1}),v=new Hs(y,b);v.name="airflow-particles",v.frustumCulled=!1,n.add(v);let T=!0,w=L=>{for(let k=0;k<p;k++){let O=m[k];O.t=(O.t+L*O.speed*(a?1:.08))%1;let H=O.bypass?Ot(.42,3.48,O.t):Ot(.62,4.42,O.t),Q=O.angle+H*.48,F;O.bypass?F=O.radius+.035*Math.sin(O.t*Math.PI*2):F=dM(H)+O.jitter;let ee=k*3;_[ee]=2.45-H,_[ee+1]=Math.cos(Q)*F,_[ee+2]=Math.sin(Q)*F;let ue,pe,De;if(O.bypass)ue=.28,pe=.86,De=.92;else if(H<1.9)ue=.35,pe=.8,De=.88;else if(H<2.75){let q=Ba((H-1.9)/.85);ue=Ot(.42,1,q),pe=Ot(.82,.45,q),De=Ot(.86,.19,q)}else{let q=Ba((H-2.75)/1.67);ue=Ot(1,.95,q),pe=Ot(.45,.34,q),De=Ot(.19,.3,q)}g[ee]=ue,g[ee+1]=pe,g[ee+2]=De}y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0};w(.016);let I=new Ri(16744759,5.5,7.5,2);I.position.set(.1,0,0),n.add(I);function N(L){o=L?1:0}function S(L){a=!!L}function M(L){T=!!L,v.visible=T}function D(L){if(i.has(L)){c=L;for(let[k,O]of i)O.highlight.visible=k===L}}function B(L,k){l=k,r+=(o-r)*(1-Math.pow(.001,L*2.05)),Math.abs(o-r)<.001&&(r=o);let O=.4*cM(Ba(r));for(let F of i.values())F.group.position.x=F.baseX+F.gapK*O,F.highlight.visible&&(F.highlight.material.opacity=.55+.25*Math.sin(k*3.2),F.highlight.rotation.x=k*.45);let H=a?c==="combustor"?.5:1:0;for(let F of s)F.object.rotation.x-=F.speed*H*L;let Q=.86+.08*Math.sin(k*11)+.045*Math.sin(k*23+1.1);e.hot.emissiveIntensity=3.8*Q,I.intensity=5.2*Q;for(let F of i.values())if(F.glowSprites)for(let ee of F.glowSprites)ee.opacity=.4*Q;w(L)}D("fan");for(let L of i.values())L.group.position.x=L.baseX+L.gapK*.4;return{root:n,modules:i,selectModule:D,setExploded:N,setPlaying:S,setAirflow:M,update:B,getExploded:()=>o,getPlaying:()=>a,getAirflow:()=>T,getSelected:()=>c,materials:e}}var dr=(n,e=document)=>e.querySelector(n),Gn=(n,e=document)=>[...e.querySelectorAll(n)],de=n=>document.getElementById(n),mh=()=>new Promise(n=>requestAnimationFrame(()=>n())),Ha=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),qt=(n,e,t)=>n+(e-n)*t,yd=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var dm=()=>typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,fm=Object.fromEntries(Li.map(n=>[n.id,n])),vd=Object.fromEntries(Pi.map(n=>[n.id,n])),In=Object.fromEntries(nh.map(n=>[n.id,n])),pm=Object.fromEntries(Di.map(n=>[n.id,n])),pr=Object.fromEntries(jn.map(n=>[n.id,n])),mm=Object.fromEntries(va.map(n=>[n.id,n])),fM={overview:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8c.9 1.9 1.3 4.3 1.3 6.5L20 13.4V15l-6.7-2.2v4.5l2.2 1.8v1.3L12 19.3l-3.5 1.1v-1.3l2.2-1.8v-4.5L4 15v-1.6l6.7-4.1c0-2.2.4-4.6 1.3-6.5Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" transform="rotate(36 12 12)"/></svg>',profile:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.8 13.2c2.3-.1 4.2-.4 6-.8l5-3.7h2.4l-1.3 3.6 3-.2 1.7-1.6h1.2l-.6 1.7 1.4 1.1-1.1 1.2-5.8.8-2.3 2.9h-1.9l.6-2.8-4 .5-3 1.7H2.9l1.2-2.2" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="9.2" cy="12.7" r=".7" fill="currentColor"/></svg>',planform:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5c.8 2 1.1 4.3 1.1 6.4l8 5.3v1.6l-8-2.3v4l2.3 1.8v1.2L12 19.4l-3.4 1.1v-1.2l2.3-1.8v-4l-8 2.3v-1.6l8-5.3c0-2.1.3-4.4 1.1-6.4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="12" cy="15.3" r="1" fill="currentColor"/></svg>',nose:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.2 9V5h4M19.8 9V5h-4M4.2 15v4h4M19.8 15v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.9c1 1.8 1.5 2.8 1.5 4s-.5 2.2-1.5 4c-1-1.8-1.5-2.8-1.5-4s.5-2.2 1.5-4Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',tail:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 19.2h15M8.2 19.2l2.3-5.3h4.1l2.9 5.3M11 13.9l1.5-8.4 2.5 8.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15.8h10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',low:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="15.7" r="4" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="15.7" r="1.2" fill="currentColor"/><path d="M12 11.7V4.5M12 8.1l4.2 2.8M12 8.1 7.8 10.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',pilot:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.2 12.6 5.6 6.4h5.1l.6 6.2H3.2ZM20.8 12.6l-2.4-6.2h-5.1l-.6 6.2h8.1Z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="M2.6 15.4h18.8M7 18.6h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'},gm=[{key:"radome",text:"Radome",zh:"雷达罩",part:"nose",pos:[18.25,5.95,0],align:"left"},{key:"empennage",text:"Empennage",zh:"尾翼",part:"empennage",pos:[-15.45,11.6,.2]},{key:"wingStarboard",text:"Starboard wing",zh:"右机翼",part:"wingStarboard",pos:[1.25,4.95,11.4]},{key:"wingPort",text:"Port wing",zh:"左机翼",part:"wingPort",pos:[1.25,4.95,11.4]},{key:"engineStarboard",text:"LEAP-1C · Starboard",zh:"右发动机",part:"engineStarboard",pos:[5.2,1.65,.2]},{key:"enginePort",text:"LEAP-1C · Port",zh:"左发动机",part:"enginePort",pos:[4.2,1.65,.2]},{key:"fairing",text:"Wing-body fairing",zh:"翼身整流罩",part:"fairing",pos:[0,1.05,0]},{key:"cabin",text:"Cabin & systems",zh:"客舱与系统",part:"interior",pos:[-2.3,5.95,0]}],C={ready:!1,livery:"comac",mode:"hangar",preset:"overview",selectedPin:"leap",featureId:"leap",gearDown:!0,enginesOn:!0,autoRotate:!1,flightMix:0,gearTarget:0,fanTarget:2.2,powerTarget:.36,time:0,reducedMotion:dm(),cameraTween:null,studioOpen:!1,lastHotspotCheck:0,userTouchedAutoRotate:!1,inspect:"exterior",explodeAmount:0,engineLabOpen:!1,engineModule:"fan",engineLabExploded:!0,engineLabPlaying:!0,engineLabAirflow:!0,preLabFeature:"leap",preLabPreset:"overview",preLabInspect:"exterior",interiorZone:"layout",cabinConfig:vs},Qt=null,Ft=null,ot=null,ut=null,Ke=null,si=null,xd=null,zn=null,bd=null,fn=null,gh=null,_h=null,Md={},po={},hr=null,bh=0;var yh=null,ft=null,Sd={},Ed={},_m=[],Td=[],rm=0,Mh={},vh=null,Id=new We(596516),ym=new We(13757176),is=new A,om=new A,bt=new A,Pd=[],_d={};async function ka(n,e){let t=Ha(Math.round(n),0,100),i=de("loaderBar"),s=de("loaderPct"),r=de("loaderStatus");i&&(i.style.width=`${t}%`),s&&(s.textContent=String(t).padStart(2,"0")),r&&e&&(r.textContent=e),await mh()}function pM(){let n=de("loader");n&&(n.classList.add("is-done"),window.setTimeout(()=>{n.setAttribute("aria-hidden","true"),n.style.display="none"},900))}function vm(n){let e=de("loader");if(!e)return;e.classList.add("has-error"),de("loaderStatus").textContent="UNABLE TO START 3D VIEW",de("loaderPct").textContent="!",de("loaderBar").style.width="100%";let t=dr(".loader-error",e);t||(t=document.createElement("p"),t.className="loader-error",dr(".loader-inner",e).appendChild(t)),t.textContent=n}function fr(){let n=window.innerWidth/Math.max(window.innerHeight,1);return n>=.86?1:Ha(.74/Math.max(n,.3),1,1.75)}function xm(){return C.inspect==="interior"&&!C.engineLabOpen&&pr[C.interiorZone]?.group==="deck"}function Ld(){let n=window.innerWidth/Math.max(window.innerHeight,1);if(xm()){let e=pr[C.interiorZone];return n<.86?e.fovPortrait||86:e.fov||70}return n<.86?40:32}function bm(n,e,t=1){let i=new A().fromArray(e),s=new A().fromArray(n),r=fr()*t;return s.sub(i).multiplyScalar(r).add(i),{pos:s,target:i}}function mM(){let n=In.overview;return bm(n.pos,n.target,1)}function Mm(){if(!ot)return;let n=window.innerWidth,e=window.innerHeight;if(n<=760){ot.clearViewOffset(),ot.updateProjectionMatrix();return}let t=dr(".left-rail")?.getBoundingClientRect(),i=de("studioPanel")?.getBoundingClientRect(),s=t?t.right:0,o=n>1120&&i?i.left:n-24,a=(s+o)/2,c=Ha(a-n/2,0,92);ot.setViewOffset(n,e,-c,0,n,e),ot.updateProjectionMatrix()}function gM(){de("specGrid").innerHTML=Qp.map(t=>`<div class="spec"><dt>${t.label}<span>${t.zh}</span></dt><dd><b>${t.value}</b><span>${t.unit}</span></dd></div>`).join(""),de("viewDock").innerHTML=nh.map(t=>`
      <button class="view-btn${t.id==="overview"?" is-active":""}" type="button" data-preset="${t.id}"
        aria-label="${t.label} view · ${t.zh}" aria-pressed="${t.id==="overview"}" title="${t.label} · ${t.zh}  [${t.key}]">
        <span class="view-icon">${fM[t.icon]}</span>
        <span class="view-label">${t.label}</span>
        <kbd>${t.key}</kbd>
      </button>`).join(""),de("liveryList").innerHTML=Pi.map((t,i)=>`
      <button class="livery-btn${i===0?" is-active":""}" type="button" role="radio"
        aria-checked="${i===0}" tabindex="${i===0?"0":"-1"}" data-livery="${t.id}">
        <span class="livery-swatch" style="background:${t.swatch}" aria-hidden="true"><i></i></span>
        <span class="livery-copy"><b>${t.name}</b><small><span>${t.zh}</span> · ${t.note}</small></span>
        <span class="livery-tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="m6.5 12.3 3.5 3.5 7.5-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>`).join(""),de("featureDots").innerHTML=Li.map(t=>`<button class="feature-dot${t.id==="leap"?" is-active":""}" type="button" data-hotspot="${t.id}"
         aria-label="${t.short} feature" title="${t.short}"></button>`).join(""),de("sourceList").innerHTML=e0.map(t=>`<li><a href="${t.url}" target="_blank" rel="noopener noreferrer"><span>${t.label}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`).join("");let n=de("hotspots");n.innerHTML=Li.map(t=>`
      <button class="hotspot${t.id==="leap"?" is-active":""}" type="button" data-hotspot="${t.id}"
        aria-label="${t.num} ${t.title} — focus feature" aria-pressed="${t.id==="leap"}">
        <span class="hotspot-ring" aria-hidden="true"></span>
        <span class="hotspot-pin">${t.num}</span>
        <span class="hotspot-tag">${t.short}</span>
      </button>`).join(""),Gn(".hotspot",n).forEach(t=>{po[t.dataset.hotspot]=t}),de("engineDock").innerHTML=`
    <button class="engine-exit" id="engineExitBtn" type="button" aria-label="Close Engine Lab">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exit lab</span>
    </button>
    <div class="engine-modules" role="group" aria-label="Engine modules">
      ${Di.map(t=>`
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
    </div>`,de("engineHotspots").innerHTML=Di.map(t=>`
      <button class="engine-hotspot${t.id==="fan"?" is-active":""}" type="button" data-engine-module="${t.id}"
        aria-label="${t.title} module" aria-pressed="${t.id==="fan"}">
        <span class="engine-hotspot-num">${t.num}</span>
        <span class="engine-hotspot-tag">${t.short}</span>
      </button>`).join(""),Gn(".engine-hotspot").forEach(t=>{Sd[t.dataset.engineModule]=t});let e=t=>`
          <button class="engine-module interior-zone${t.id==="layout"?" is-active":""}" type="button" data-interior-zone="${t.id}"
            aria-label="${t.title} · ${t.zh}" aria-pressed="${t.id==="layout"}" title="${t.title} · ${t.zh}">
            <span class="engine-module-num">${t.num}</span>
            <span class="engine-module-name">${t.short}</span>
          </button>`;de("interiorDock").innerHTML=`
    <button class="engine-exit" id="interiorExitBtn" type="button" aria-label="Leave the interior view">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 6.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Exterior</span>
    </button>
    <div class="engine-modules interior-group" role="group" aria-label="Cabin zones">
      <span class="interior-group-label">CABIN<br>客舱</span>
      ${jn.filter(t=>t.group==="cabin").map(e).join("")}
    </div>
    <div class="engine-modules interior-group" role="group" aria-label="Flight deck zones">
      <span class="interior-group-label">DECK<br>驾驶舱</span>
      ${jn.filter(t=>t.group==="deck").map(e).join("")}
    </div>
    <div class="engine-tools interior-configs" role="radiogroup" aria-label="Cabin layout (seats)">
      <span class="interior-group-label">SEATS<br>座位</span>
      ${va.map(t=>`
        <button class="engine-tool cabin-config${t.id===vs?" is-on":""}" type="button" role="radio"
          aria-checked="${t.id===vs}" data-cabin-config="${t.id}" title="${t.name}">
          <b>${t.label}</b><span>${t.business?"2-class":"1-class"}</span>
        </button>`).join("")}
    </div>`,de("interiorHotspots").innerHTML=jn.map(t=>`
      <button class="engine-hotspot interior-hotspot${t.id==="layout"?" is-active":""}" type="button" data-interior-zone="${t.id}"
        aria-label="${t.title}" aria-pressed="${t.id==="layout"}">
        <span class="engine-hotspot-num">${t.num}</span>
        <span class="engine-hotspot-tag">${t.short}</span>
      </button>`).join(""),Gn(".interior-hotspot").forEach(t=>{Mh[t.dataset.interiorZone]=t}),de("explodedLabels").innerHTML=gm.map(t=>`<div class="explode-label" data-explode-label="${t.key}"><i></i><b>${t.text}</b><span>${t.zh}</span></div>`).join(""),_m=Gn(".explode-label"),document.documentElement.style.setProperty("--livery-accent",vd.comac.accent)}function _M(n){let e=new Qe;e.name="studio-floor";let t=new He({map:g0(n),color:16777215,roughness:.4,metalness:.42,envMapIntensity:.55}),i=new Ge(new wn(116,96),t);i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,e.add(i);let s=new He({color:1058353,roughness:.36,metalness:.62,envMapIntensity:.6}),r=new Ge(new At(23.55,24.12,.45,96),s);r.position.y=-.245,r.receiveShadow=!0,e.add(r);let o=new It({map:_0(n),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),a=new Ge(new wn(23.36,96),o);a.rotation.x=-Math.PI/2,a.position.y=-.012,a.renderOrder=1,e.add(a);let c=new Ge(new yt(23.86,.035,8,180),new It({color:7004113,transparent:!0,opacity:.58,toneMapped:!1}));c.rotation.x=Math.PI/2,c.position.y=-.035,e.add(c);let l=new Ge(new yt(24.3,.015,6,180),new It({color:7004113,transparent:!0,opacity:.22,toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.y=-.045,e.add(l);let h=new It({color:10351848,toneMapped:!1});for(let u of[.14,.36,.64,.86]){let d=new Ge(new _n(.065,10,8),h);d.position.set(Math.cos(u*Math.PI*2)*23.86,-.022,Math.sin(u*Math.PI*2)*23.86),e.add(d)}return e}function yM(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vM(){let n=new Qe;n.name="flight-sky";let e=[oh(1),oh(2),oh(3)],t=yM(9192026),i=[],s=(o,a,c,l,h,u,d)=>{let f=new di({map:e[Math.floor(t()*e.length)],color:d==="high"?t()>.45?16777215:15923455:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1,rotation:(t()-.5)*.22}),p=new Ti(f),_=Math.cos(o)*a,g=Math.sin(o)*a;p.position.set(_,c,g),p.scale.set(l,l*.5,1),p.renderOrder=d==="high"?0:1,p.visible=!1,n.add(p),i.push({sprite:p,mat:f,baseX:_,baseY:c,baseSize:l,baseOpacity:h,speed:u,phase:t()*Math.PI*2,drift:5+t()*8})};for(let o=0;o<16;o++){let a=o/16*Math.PI*2+(t()-.5)*.45;s(a,qt(28,66,t()),qt(-11.5,-6.8,t()),qt(24,39,t()),qt(.48,.82,t()),qt(.55,1.2,t()),"low")}for(let o=0;o<18;o++){let a=o/18*Math.PI*2+(t()-.5)*.38;s(a,qt(70,116,t()),qt(-3,9.8,t()),qt(31,62,t()),qt(.42,.78,t()),qt(.5,1.25,t()),"high")}Pd=i;let r=new di({map:y0(),color:16771529,transparent:!0,opacity:0,blending:tn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1});return zn=new Ti(r),zn.position.set(-43,26,-92),zn.scale.set(95,95,1),zn.renderOrder=-5,zn.visible=!1,n.add(zn),n}function xM(){bd=new la(12182527,726815,.64),Ft.add(bd),fn=new Ys(16774116,2.05),fn.position.set(23,30,20),fn.target.position.set(0,3.2,0),fn.castShadow=!0,fn.shadow.mapSize.set(2048,2048),fn.shadow.camera.left=-25,fn.shadow.camera.right=25,fn.shadow.camera.top=25,fn.shadow.camera.bottom=-25,fn.shadow.camera.near=1,fn.shadow.camera.far=90,fn.shadow.bias=-35e-5,fn.shadow.normalBias=.035,Ft.add(fn,fn.target),gh=new Ys(6866175,.86),gh.position.set(-24,10,-18),Ft.add(gh),_h=new Ys(16760447,1.24),_h.position.set(-16,13,24),Ft.add(_h)}async function bM(){let n=de("scene"),e=window.innerWidth,t=window.innerHeight;try{Qt=new Jc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1})}catch(h){throw vm("WebGL 2 could not be started in this browser. Enable hardware acceleration or try a current Chrome, Edge, Firefox or Safari."),h}Qt.setClearColor(0,0),Qt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Qt.setSize(e,t,!1),Qt.outputColorSpace=Gt,Qt.toneMapping=lc,Qt.toneMappingExposure=1,Qt.shadowMap.enabled=!0,Qt.shadowMap.type=Ql,Qt.localClippingEnabled=!0,Ft=new Bs,Ft.background=null,Ft.fog=new Wo(Id.clone(),95,230),Ft.environmentIntensity=.7,ot=new rn(Ld(),e/t,.1,900),Mm(),yh=fr()>1;let i=mM();ot.position.copy(i.pos),ot.lookAt(i.target);let s=new to(Qt),r=new th,o=s.fromScene(r,.04);Ft.environment=o.texture,r.dispose?.(),s.dispose(),xM();let a=Math.min(8,Qt.capabilities.getMaxAnisotropy());si=_M(a),Ft.add(si),xd=vM(),Ft.add(xd),await ka(26,"LOFTING FUSELAGE & AEROFOILS"),Ke=nm({anisotropy:a}),Ke.root.position.y=0,Ft.add(Ke.root),ft=sm(),Ft.add(ft.root),Ed={};for(let[h,u]of ft.modules)Ed[h]=u.anchor;let c=Ke.parts,l={nose:c.nosePart,empennage:c.empennage,wingPort:c.wings.port,wingStarboard:c.wings.starboard,engineStarboard:c.engines.parts[0],enginePort:c.engines.parts[1],fairing:c.fairing,interior:c.interior};Td=gm.map((h,u)=>{let d=new vt;return d.position.fromArray(h.pos),l[h.part].add(d),{anchor:d,el:_m[u],align:h.align||"center"}}),Md={};for(let h of Li){let u=new vt;u.position.fromArray(h.anchor),Ke.root.add(u),Md[h.id]=u}if(hr=new ha,hr.params.Line.threshold=.05,hr.camera=ot,ut=new eh(ot,n),ut.target.copy(i.target),ut.enableDamping=!0,ut.dampingFactor=.065,ut.rotateSpeed=.55,ut.zoomSpeed=.85,ut.panSpeed=.7,ut.screenSpacePanning=!1,ut.zoomToCursor=!0,ut.minDistance=8.5,ut.maxDistance=118,ut.minPolarAngle=5e-4,ut.maxPolarAngle=Math.PI*.492,ut.maxDistance=fr()>1?280:118,ut.autoRotateSpeed=.5,ut.autoRotate=!1,ut.update(),ut.saveState(),ut.addEventListener("start",()=>{C.cameraTween&&(C.cameraTween=null),C.autoRotate||(C.userTouchedAutoRotate=!0),on(null)}),window.addEventListener("resize",MM,{passive:!0}),document.addEventListener("visibilitychange",()=>{bh=performance.now()}),typeof window.matchMedia=="function"){let h=window.matchMedia("(prefers-reduced-motion: reduce)"),u=()=>{C.reducedMotion=h.matches};h.addEventListener?.("change",u)}}function MM(){if(!Qt||!ot)return;let n=window.innerWidth,e=window.innerHeight,t=yh;ot.aspect=n/e,ot.fov=Ld(),Mm(),ut&&(ut.maxDistance=fr()>1?280:118),Qt.setPixelRatio(Math.min(window.devicePixelRatio||1,n<800?1.65:2)),Qt.setSize(n,e,!1),yh=fr()>1,C.ready&&t!==null&&t!==yh&&(C.engineLabOpen?za(C.engineModule,{focus:!0}):C.selectedPin?go(C.selectedPin,{focus:!0}):C.preset&&Ga(C.preset))}function _o(){if(!C)return;let n=C.mode==="flight";C.gearTarget=n?1:C.gearDown?0:1,C.fanTarget=n||C.enginesOn?n?11.8:2.2:0,C.powerTarget=n||C.enginesOn?n?1:.38:.12,ut&&(ut.autoRotate=C.autoRotate,ut.autoRotateSpeed=C.reducedMotion?.22:.5,ut.maxPolarAngle=n?Math.PI*.88:Math.PI*.492)}function on(n){C.preset=n,document.body.classList.toggle("has-focus",n!=="overview"),Gn(".view-btn").forEach(e=>{let t=e.dataset.preset===n;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}function mr(){Object.entries(po).forEach(([n,e])=>{let t=n===C.selectedPin;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))}),Gn(".feature-dot").forEach(n=>{n.classList.toggle("is-active",n.dataset.hotspot===C.featureId)})}function Dd(){let n=de("featureCard");n.classList.remove("is-swapping"),n.offsetWidth,n.classList.add("is-swapping")}function Ni(n){let e=fm[n];e&&(C.featureId=n,de("featureKicker").textContent=e.kicker,de("featureNum").textContent=e.num,de("featureTotal").textContent="06",de("featureTitle").textContent=e.title,de("featureZh").textContent=e.zh,de("featureBody").textContent=e.body,de("featureFacts").innerHTML=e.facts.map(t=>`<li>${t}</li>`).join(""),Dd(),mr())}function Sm(n){let e=pm[n];if(!e)return;C.engineModule=n;let t=Di.findIndex(i=>i.id===n)+1;de("featureKicker").textContent=`LEAP-1C · MODULE ${e.num} / 07 · ENGINE LAB`,de("featureNum").textContent=e.num,de("featureTotal").textContent="07",de("featureTitle").textContent=e.title,de("featureZh").textContent=e.zh,de("featureBody").textContent=e.body,de("featureFacts").innerHTML=e.facts.map(i=>`<li>${i}</li>`).join(""),Dd(),yi()}function am(n){let e=Di.findIndex(i=>i.id===C.engineModule),t=Di[(e+n+Di.length)%Di.length];za(t.id,{focus:!0})}function Sh(n){if(!vd[n])return;C.livery=n,Ke?.setLivery(n),document.documentElement.style.setProperty("--livery-accent",vd[n].accent),Gn(".livery-btn").forEach(t=>{let i=t.dataset.livery===n;t.classList.toggle("is-active",i),t.setAttribute("aria-checked",String(i)),t.tabIndex=i?0:-1});let e=de("stage");e.classList.remove("is-repainted"),e.offsetWidth,e.classList.add("is-repainted"),window.setTimeout(()=>e.classList.remove("is-repainted"),800)}function wd(n){if(C.mode==="flight"){ri();return}C.gearDown=!!n,_o(),ri()}function Em(n){if(C.mode==="flight"){ri();return}C.enginesOn=!!n,_o(),ri()}function Ad(n){C.autoRotate=!!n,C.userTouchedAutoRotate=!0,_o(),ri()}var lm={fan:[4.6,2.8,9.2],booster:[3.2,1.9,6],hpc:[3.4,2,6.3],combustor:[3,1.8,5.6],hpt:[3,1.8,5.6],lpt:[3.6,2.1,6.6],exhaust:[-4.2,2.4,8]},Eh={pos:[61.5,20.6,60.4],target:[0,4.5,0]},cm={pos:[11.6,11.6,24.5],target:[.85,7.05,0]};function yi(){if(!de("inspectGrid"))return;let n=C.engineLabOpen,e=C.inspect,t=!n&&e==="interior";Gn(".inspect-btn").forEach(c=>{let l=c.dataset.inspect,h=n?l==="engine":l===e;c.classList.toggle("is-active",h),c.setAttribute("aria-pressed",String(h))}),document.body.classList.toggle("is-engine-lab",n),document.body.classList.toggle("inspect-xray",!n&&e==="xray"),document.body.classList.toggle("inspect-exploded",!n&&e==="exploded"),document.body.classList.toggle("inspect-cutaway",!n&&e==="cutaway"),document.body.classList.toggle("is-interior",t),de("viewDock").hidden=n||t,de("engineDock").hidden=!n,de("interiorDock").hidden=!t,Gn("[data-interior-zone]").forEach(c=>{let l=c.dataset.interiorZone===C.interiorZone;c.classList.toggle("is-active",l),c.setAttribute("aria-pressed",String(l))}),Gn(".cabin-config").forEach(c=>{let l=c.dataset.cabinConfig===C.cabinConfig;c.classList.toggle("is-on",l),c.setAttribute("aria-checked",String(l))}),Gn(".engine-module").forEach(c=>{let l=c.dataset.engineModule===C.engineModule;c.classList.toggle("is-active",l),c.setAttribute("aria-pressed",String(l))}),Gn(".engine-hotspot").forEach(c=>{let l=c.dataset.engineModule===C.engineModule;c.classList.toggle("is-active",l),c.setAttribute("aria-pressed",String(l))});let i=de("engineExplodeBtn");i&&(i.classList.toggle("is-on",C.engineLabExploded),i.setAttribute("aria-pressed",String(C.engineLabExploded)),i.title=C.engineLabExploded?"Collapse the engine modules":"Explode the engine modules");let s=de("enginePlayBtn");s&&(s.classList.toggle("is-on",C.engineLabPlaying),s.setAttribute("aria-pressed",String(C.engineLabPlaying)),s.querySelector("span").textContent=C.engineLabPlaying?"Pause":"Play");let r=de("engineAirflowBtn");r&&(r.classList.toggle("is-on",C.engineLabAirflow),r.setAttribute("aria-pressed",String(C.engineLabAirflow)));let o="";n?o="LEAP-1C ENGINE LAB · LIVE MECHANISM":e==="xray"?o="X-RAY · SEE THROUGH THE AIRFRAME":e==="exploded"?o="EXPLODED VIEW · SEPARABLE COMPONENTS":e==="cutaway"?o="CUTAWAY · CABIN, FLIGHT DECK & STRUCTURE":e==="interior"&&(o=pr[C.interiorZone]?.group==="deck"?"INTERIOR · FLIGHT DECK · 驾驶舱":`INTERIOR · CABIN · ${Ke?.getCabinInfo().seatCount??""} SEATS`);let a=de("inspectBadge");a&&(a.hidden=!o,o&&(de("inspectBadgeText").textContent=o))}function Cn(n){if(!Ke)return;if(n==="engine"){Nd();return}if(!["exterior","xray","exploded","cutaway","interior"].includes(n))return;let e=C.inspect==="interior"&&!C.engineLabOpen,t=C.engineLabOpen,i=C.inspect==="exploded"&&!t;t&&ur({restoreCamera:!1});let s=n==="interior"&&pr[vh||(e?C.interiorZone:"layout")]?.group==="deck";if(n!=="exterior"&&C.mode==="flight"&&!s&&ws("hangar"),C.inspect=n,C.exploded=n==="exploded",C.selectedPin=n==="exterior"?C.featureId:null,Ke.setInspectMode(n),t&&(Ni(C.preLabFeature||"leap"),n==="exterior"&&(C.selectedPin=C.preLabFeature||"leap"),on("overview"),Vn(In.overview.pos,In.overview.target,1.2,1)),n==="exploded"&&(on(null),Vn(Eh.pos,Eh.target,1.25,1)),n==="exterior"&&i&&(on("overview"),Vn(In.overview.pos,In.overview.target,1.25,1)),n==="interior"){Cd(!0),on(null);let r=e?C.interiorZone:vh||"layout";vh=null,mo(r,{focus:!0})}else e&&(Cd(!1),Ni(C.featureId||"leap"),n!=="exploded"&&(on("overview"),Vn(In.overview.pos,In.overview.target,1.25,1)));Ts(window.innerWidth<=1120?!1:C.studioOpen),yi(),ri(),mr()}function Nd(){!ft||C.engineLabOpen||(C.preLabFeature=C.featureId||"leap",C.preLabPreset=C.preset,C.preLabInspect=C.inspect==="engine"||C.inspect==="interior"?"exterior":C.inspect,C.inspect==="interior"&&(Cd(!1),Ni(C.featureId||"leap"),C.preLabFeature=C.featureId||"leap"),C.mode==="flight"&&ws("hangar"),C.engineLabOpen=!0,C.inspect="engine",C.exploded=!1,C.selectedPin=null,C.engineModule="fan",C.engineLabExploded=!0,C.engineLabPlaying=!0,C.engineLabAirflow=!0,Ke.setInspectMode("engine"),Ke.setExplode(0),C.explodeAmount=0,ft.selectModule("fan"),ft.setExploded(!0),ft.setPlaying(!0),ft.setAirflow(!0),ft.root.visible=!0,si&&(si.visible=!0,si.position.y=0),on(null),Sm("fan"),mr(),yi(),ri(),window.innerWidth<=1120&&Ts(!1),Vn(cm.pos,cm.target,1.35,1))}function ur({restoreCamera:n=!0}={}){if(!C.engineLabOpen||(C.engineLabOpen=!1,ft&&(ft.root.visible=!1),document.body.classList.remove("is-engine-lab"),de("engineDock").hidden=!0,de("viewDock").hidden=!1,!n))return;let e=C.preLabInspect==="engine"?"exterior":C.preLabInspect;C.inspect=e,C.exploded=e==="exploded",C.selectedPin=null,Ke.setInspectMode(e),e==="exterior"&&Ke.setExplode(0),e==="exterior"&&(C.explodeAmount=0),Ni(C.preLabFeature||"leap"),on(C.preLabPreset),C.preLabPreset?Ga(C.preLabPreset):e==="exterior"&&C.preLabFeature?go(C.preLabFeature,{focus:!0}):e==="exploded"?(on(null),Vn(Eh.pos,Eh.target,1.25,1)):(Vn(In.overview.pos,In.overview.target,1.2,1),on("overview")),yi(),ri()}function Th(){return C.engineLabOpen?(ur({restoreCamera:!1}),C.inspect="exterior",C.exploded=!1,C.explodeAmount=0,C.selectedPin=null,Ke.setInspectMode("exterior"),Ke.setExplode(0),yi(),!0):!1}function za(n,{focus:e=!0}={}){if(!(!C.engineLabOpen||!ft||!pm[n])&&(ft.selectModule(n),Sm(n),e)){ft.root.updateMatrixWorld(!0);let t=ft.modules.get(n),i=new A;t.group.getWorldPosition(i);let s=lm[n]||lm.hpc;Vn([i.x+s[0],i.y+s[1],i.z+s[2]],i.toArray(),.95,1),on(null)}}function Tm(n=!C.engineLabExploded){!C.engineLabOpen||!ft||(C.engineLabExploded=!!n,ft.setExploded(C.engineLabExploded),yi())}function Rd(n=!C.engineLabPlaying){!C.engineLabOpen||!ft||(C.engineLabPlaying=!!n,ft.setPlaying(C.engineLabPlaying),yi())}function wm(n=!C.engineLabAirflow){!C.engineLabOpen||!ft||(C.engineLabAirflow=!!n,ft.setAirflow(C.engineLabAirflow),yi())}function Cd(n){ut&&(n?(ut.minDistance=.15,ut.maxPolarAngle=Math.PI*.98):(ut.minDistance=8.5,ut.maxPolarAngle=Math.PI*.492))}function SM(){let n=mm[C.cabinConfig],e=Ke?Ke.getCabinInfo():{seatCount:0},t=n.business,i=n.economy,s=t?t.rows*4:0,r=i.rows*6,o=`COMAC offers the C919 with 158 to 192 seats in one single aisle. Shown: ${n.name} — `+(t?`${s} business seats 2-2 at ${t.pitch} in pitch and ${r} economy seats 3-3 at ${i.pitch} in. `:`${r} economy seats 3-3 at ${i.pitch} in pitch. `)+"Forward and aft galleys, three lavatories, four doors and four overwing exits complete the cabin. Switch layouts with the seat buttons below.",a=[`${e.seatCount} seats`];return t&&a.push(`${s} J @ ${t.pitch} in`),a.push(`${r} Y @ ${i.pitch} in`),{body:o,facts:a}}function Am(n){let e=pr[n];if(!e)return;let t=jn.findIndex(s=>s.id===n)+1,i=n==="layout"?SM():{body:e.body,facts:e.facts};de("featureKicker").textContent=`INTERIOR · ${e.kicker}`,de("featureNum").textContent=String(t).padStart(2,"0"),de("featureTotal").textContent=String(jn.length).padStart(2,"0"),de("featureTitle").textContent=e.title,de("featureZh").textContent=e.zh,de("featureBody").textContent=i.body,de("featureFacts").innerHTML=i.facts.map(s=>`<li>${s}</li>`).join(""),Dd()}function mo(n,{focus:e=!0}={}){let t=pr[n];if(!(!t||!Ke)){if(C.inspect!=="interior"){C.interiorZone=n,vh=n,Cn("interior");return}if(C.interiorZone=n,t.group!=="deck"&&C.mode==="flight"&&ws("hangar"),Ke.setInteriorDeckOpen(n==="layout"),Am(n),e){on(null);let i=t.group==="deck"?1/fr():1;Vn(t.view.pos,t.view.target,t.group==="deck"?1.05:1.25,i)}yi()}}function hm(n){let e=jn.findIndex(i=>i.id===C.interiorZone),t=jn[(e+n+jn.length)%jn.length];mo(t.id,{focus:!0})}function Ud(n){!Ke||!mm[n]||(C.cabinConfig=n,Ke.setCabinConfig(n),C.inspect==="interior"&&C.interiorZone==="layout"&&Am("layout"),yi())}function EM(n){let e=Ke?.deckAnchors||{};return e[n.id]?e[n.id]:is.fromArray(n.anchor)}function Rm(){if(!(C.inspect==="interior"&&!C.engineLabOpen&&Ke&&ot)){Object.values(Mh).forEach(h=>{h.classList.remove("is-visible"),h.tabIndex=-1});return}let e=pr[C.interiorZone]?.group||"cabin";ot.updateMatrixWorld(),Ke.root.updateMatrixWorld(!0);let t=window.innerWidth,i=window.innerHeight,s=de("featureCard")?.getBoundingClientRect(),r=de("studioPanel")?.getBoundingClientRect(),o=de("interiorDock")?.getBoundingClientRect(),a=dr(".topbar")?.getBoundingClientRect(),c=t>1120&&r,l=(h,u,d,f=6)=>!!d&&h>d.left-f&&h<d.right+f&&u>d.top-f&&u<d.bottom+f;for(let h of jn){let u=Mh[h.id];if(!u)continue;let d=h.group===e;if(d&&(bt.copy(EM(h)),Ke.root.localToWorld(bt),bt.project(ot),d=bt.z>-1&&bt.z<1&&Math.abs(bt.x)<=1.02&&Math.abs(bt.y)<=1,d)){let f=(bt.x*.5+.5)*t,p=(-bt.y*.5+.5)*i;(l(f,p,s,8)||l(f,p,o,8)||l(f,p,a,4)||c&&l(f,p,r,8))&&(d=!1),u.style.transform=`translate3d(${f.toFixed(1)}px, ${p.toFixed(1)}px, 0) translate(-50%, -100%)`}u.classList.toggle("is-visible",d),u.tabIndex=d?0:-1}}function Cm(){if(!C.engineLabOpen||!ft||!ot){Object.values(Sd).forEach(c=>{c.classList.remove("is-visible"),c.tabIndex=-1});return}ft.root.updateMatrixWorld(!0),ot.updateMatrixWorld();let n=window.innerWidth,e=window.innerHeight,t=de("featureCard")?.getBoundingClientRect(),i=de("studioPanel")?.getBoundingClientRect(),s=dr(".topbar")?.getBoundingClientRect(),r=dr(".hero")?.getBoundingClientRect(),o=n>1120&&i,a=(c,l,h,u=6)=>!!h&&c>h.left-u&&c<h.right+u&&l>h.top-u&&l<h.bottom+u;for(let c of Di){let l=Sd[c.id],h=Ed[c.id];if(!l||!h)continue;h.getWorldPosition(is),bt.copy(is).project(ot);let u=bt.z>-1&&bt.z<1&&Math.abs(bt.x)<=1.06&&Math.abs(bt.y)<=1.05&&(C.engineLabExploded||c.id===C.engineModule);if(u){let d=(bt.x*.5+.5)*n,f=(-bt.y*.5+.5)*e;(a(d,f,t,8)||a(d,f,s,4)||a(d,f,r,8)||o&&a(d,f,i,8))&&(u=!1),l.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`}l.classList.toggle("is-visible",u),l.tabIndex=u?0:-1}}function Im(n,e=!1){if(!Ke||!ot)return;if(!(C.inspect==="exploded"&&!C.engineLabOpen&&C.explodeAmount>.35)){for(let r of Td)r.el.classList.remove("is-visible");return}if(!e&&n-rm<40)return;rm=n,ot.updateMatrixWorld(),Ke.root.updateMatrixWorld(!0);let i=window.innerWidth,s=window.innerHeight;for(let r of Td){r.anchor.getWorldPosition(is),bt.copy(is).project(ot);let o=bt.z>-1&&bt.z<1&&Math.abs(bt.x)<=1.08&&Math.abs(bt.y)<=1.08;if(r.el.classList.toggle("is-visible",o),o){let a=(bt.x*.5+.5)*i,c=(-bt.y*.5+.5)*s,l=r.align==="left"?"translate(-100%, -135%)":"translate(-50%, -135%)";r.el.style.transform=`translate3d(${a.toFixed(1)}px, ${c.toFixed(1)}px, 0) ${l}`}}}function ws(n,{instant:e=!1}={}){if(n!=="hangar"&&n!=="flight")return;let t=!1;n==="flight"&&(C.engineLabOpen&&(t=Th()),C.inspect!=="exterior"&&!xm()&&Cn("exterior")),C.mode!==n&&(C.mode=n,document.body.classList.toggle("is-flight",n==="flight"),de("modeSwitch").dataset.mode=n,_o(),n==="flight"?(C.featureId==="gear"&&(C.selectedPin=C.selectedPin==="gear"?null:C.selectedPin,C.featureId="leap",Ni("leap")),C.selectedPin==="gear"&&(C.selectedPin=null),e&&(C.flightMix=1)):e&&(C.flightMix=0),ri(),TM(e),mr(),n==="flight"&&t&&(Ni(C.preLabFeature||"leap"),on("overview"),Vn(In.overview.pos,In.overview.target,1.3,1)))}function TM(n){if(!n)return;let e=C.mode==="flight"?1:0;C.flightMix=e,si&&(si.visible=e<.97,si.position.y=-14*yd(e));for(let t of Pd)t.sprite.visible=e>.01,t.mat.opacity=e*t.baseOpacity;zn&&(zn.visible=e>.01,zn.material.opacity=e*.86),Ft&&Ft.fog&&(Ft.fog.color.lerpColors(Id,ym,e),Ft.fog.near=qt(95,108,e),Ft.fog.far=qt(230,285,e))}function ri(){let n=C.mode==="flight";de("modeSwitch").dataset.mode=C.mode,Gn(".mode-btn").forEach(s=>{let r=s.dataset.mode===C.mode;s.classList.toggle("is-active",r),s.setAttribute("aria-pressed",String(r))});let e=de("toggleGear");e.disabled=n,e.checked=n?!1:C.gearDown,de("gearState").textContent=n?"Retracted automatically":C.gearDown?"Deployed":"Retracted";let t=de("toggleEngines");t.disabled=n,t.checked=n?!0:C.enginesOn,de("engineState").textContent=n?"Flight power":C.enginesOn?"Spooling · idle":"Spooled down",de("toggleOrbit").checked=C.autoRotate,de("orbitState").textContent=C.autoRotate?"Slow orbit":"Manual camera";let i=n?"IN FLIGHT · CLOUD LAYER ACTIVE":"HANGAR · STUDIO LIGHTING";C.engineLabOpen?i="ENGINE LAB · SCHEMATIC MECHANISM":C.inspect==="xray"?i="X-RAY · STRUCTURES EXPOSED":C.inspect==="exploded"?i="EXPLODED VIEW · COMPONENT BREAKDOWN":C.inspect==="cutaway"&&(i="CUTAWAY · INTERIOR VISIBLE"),de("studioNote").textContent=i,document.body.classList.toggle("engines-off",!n&&!C.enginesOn),yi()}function Vn(n,e,t=1.35,i=1){if(!ot||!ut)return;let s=C.reducedMotion?Math.min(t,.45):t,r=bm(n,e,i);C.cameraTween={fromPos:ot.position.clone(),toPos:r.pos,fromTarget:ut.target.clone(),toTarget:r.target,t:0,duration:Math.max(.15,s)}}function Ga(n){let e=In[n];if(!e)return;if(C.engineLabOpen&&(Th(),Ni(C.preLabFeature||"leap")),e.interiorZone){mo(e.interiorZone,{focus:!0});return}C.inspect==="interior"&&Cn("exterior"),C.selectedPin=null,on(n),mr();let t=e.id==="low"&&fr()>1?1.38:1;Vn(e.pos,e.target,1.35,t)}function go(n,{focus:e=!0}={}){let t=fm[n];t&&(C.engineLabOpen&&Th(),C.inspect==="interior"&&Cn("exterior"),n==="gear"&&C.mode==="flight"&&(C.gearDown=!0,ws("hangar")),n==="gear"&&!C.gearDown&&(C.gearDown=!0,_o(),ri()),C.selectedPin=n,Ni(n),e&&(on(null),Vn(t.view.pos,t.view.target,1.3,1)))}function um(n){let e=Li.findIndex(s=>s.id===C.featureId),t=Li[(e+n+Li.length)%Li.length];go(t.id,{focus:!0});let i=po[t.id];i&&i.focus({preventScroll:!0})}function xh(){Ke&&(C.mode==="flight"&&ws("hangar",{instant:!1}),C.engineLabOpen&&Th(),C.inspect!=="exterior"&&Cn("exterior"),C.exploded=!1,C.explodeAmount=0,Ke.setInspectMode("exterior"),Ke.setExplode(0),Sh("comac"),C.cabinConfig!==vs&&Ud(vs),C.interiorZone="layout",C.gearDown=!0,C.enginesOn=!0,C.autoRotate=!1,C.selectedPin="leap",C.featureId="leap",C.userTouchedAutoRotate=!1,C.preset="overview",Ni("leap"),_o(),ri(),on("overview"),mr(),Vn(In.overview.pos,In.overview.target,1.3,1),Ts(!1))}function Ts(n){C.studioOpen=!!n,document.body.classList.toggle("studio-open",C.studioOpen);let e=de("studioToggle");e&&e.setAttribute("aria-expanded",String(C.studioOpen));let t=de("studioPanel");t&&t.setAttribute("aria-hidden",String(!C.studioOpen&&window.innerWidth<=1120))}function wM(){de("viewDock").addEventListener("click",e=>{let t=e.target.closest("button[data-preset]");t&&Ga(t.dataset.preset)}),de("liveryList").addEventListener("click",e=>{let t=e.target.closest("button[data-livery]");t&&Sh(t.dataset.livery)}),de("liveryList").addEventListener("keydown",e=>{if(!["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(e.key))return;e.preventDefault();let t=Pi.findIndex(r=>r.id===C.livery),i=e.key==="ArrowDown"||e.key==="ArrowRight"?1:-1,s=Pi[(t+i+Pi.length)%Pi.length];Sh(s.id),dr(`.livery-btn[data-livery="${s.id}"]`)?.focus()}),de("modeSwitch").addEventListener("click",e=>{let t=e.target.closest("button[data-mode]");t&&ws(t.dataset.mode)}),de("toggleGear").addEventListener("change",e=>wd(e.target.checked)),de("toggleEngines").addEventListener("change",e=>Em(e.target.checked)),de("toggleOrbit").addEventListener("change",e=>Ad(e.target.checked)),de("inspectGrid").addEventListener("click",e=>{let t=e.target.closest("button[data-inspect]");t&&Cn(t.dataset.inspect)}),de("inspectExit").addEventListener("click",()=>{C.engineLabOpen?ur():Cn("exterior")}),de("engineDock").addEventListener("click",e=>{let t=e.target.closest("button[data-engine-module]");if(t){za(t.dataset.engineModule,{focus:!0});return}e.target.closest("#engineExitBtn")?ur():e.target.closest("#engineExplodeBtn")?Tm():e.target.closest("#enginePlayBtn")?Rd():e.target.closest("#engineAirflowBtn")&&wm()}),de("interiorDock").addEventListener("click",e=>{let t=e.target.closest("button[data-interior-zone]");if(t){mo(t.dataset.interiorZone,{focus:!0});return}let i=e.target.closest("button[data-cabin-config]");if(i){Ud(i.dataset.cabinConfig);return}e.target.closest("#interiorExitBtn")&&Cn("exterior")}),de("interiorHotspots").addEventListener("click",e=>{let t=e.target.closest("button[data-interior-zone]");t&&mo(t.dataset.interiorZone,{focus:!0})}),de("engineHotspots").addEventListener("click",e=>{let t=e.target.closest("button[data-engine-module]");t&&za(t.dataset.engineModule,{focus:!0})}),de("hotspots").addEventListener("click",e=>{let t=e.target.closest("button[data-hotspot]");t&&go(t.dataset.hotspot,{focus:!0})}),de("featureDots").addEventListener("click",e=>{let t=e.target.closest("button[data-hotspot]");t&&go(t.dataset.hotspot,{focus:!0})}),de("featurePrev").addEventListener("click",()=>{C.engineLabOpen?am(-1):C.inspect==="interior"?hm(-1):um(-1)}),de("featureNext").addEventListener("click",()=>{C.engineLabOpen?am(1):C.inspect==="interior"?hm(1):um(1)}),de("resetBtn").addEventListener("click",xh),de("brandHome").addEventListener("click",e=>{e.preventDefault(),xh()}),de("studioToggle").addEventListener("click",()=>Ts(!C.studioOpen)),de("studioClose").addEventListener("click",()=>Ts(!1));let n=de("aboutDialog");de("aboutBtn").addEventListener("click",()=>{typeof n.showModal=="function"?n.showModal():n.setAttribute("open","")}),de("aboutClose").addEventListener("click",()=>{typeof n.close=="function"?n.close():n.removeAttribute("open")}),n.addEventListener("click",e=>{if(e.target===n){let t=n.getBoundingClientRect();e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom||n.close?.()}}),document.addEventListener("pointerdown",e=>{!C.studioOpen||window.innerWidth>1120||e.target.closest?.("#studioPanel")||e.target.closest?.("#studioToggle")||Ts(!1)}),window.addEventListener("keydown",e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||n.open)return;let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")return;let i=e.key.toLowerCase(),s=nh.find(r=>r.key===e.key);if(s){e.preventDefault(),Ga(s.id);return}if(i==="escape"&&C.engineLabOpen){ur();return}if(i==="escape"&&C.inspect==="interior"&&!C.studioOpen){Cn("exterior");return}if(i===" "){C.engineLabOpen&&t!=="BUTTON"&&t!=="A"&&(e.preventDefault(),Rd());return}i==="g"?C.mode==="hangar"&&wd(!C.gearDown):i==="f"?ws(C.mode==="flight"?"hangar":"flight"):i==="o"?Ad(!C.autoRotate):i==="r"?xh():i==="x"?Cn(C.inspect==="xray"?"exterior":"xray"):i==="e"?Cn(C.inspect==="exploded"?"exterior":"exploded"):i==="c"?Cn(C.inspect==="cutaway"?"exterior":"cutaway"):i==="i"?Cn(C.inspect==="interior"?"exterior":"interior"):i==="l"?C.engineLabOpen?ur():Nd():i==="escape"&&C.studioOpen&&Ts(!1)}),window.addEventListener("resize",()=>{!C.studioOpen||window.innerWidth>1120?de("studioPanel").setAttribute("aria-hidden","false"):de("studioPanel").setAttribute("aria-hidden","true")})}function AM(n){let e=n;for(;e;){if(e.visible===!1)return!1;e=e.parent}return!0}function Pm(n,e=!1){if(!Ke||!ot)return;if(C.engineLabOpen||C.inspect!=="exterior"){Object.values(po).forEach(h=>{h.classList.remove("is-visible"),h.tabIndex=-1});return}let t=e||n-C.lastHotspotCheck>=72;t&&(C.lastHotspotCheck=n);let i=window.innerWidth,s=window.innerHeight;ot.updateMatrixWorld(),Ke.root.updateMatrixWorld(!0);let r=de("featureCard")?.getBoundingClientRect(),o=de("viewDock")?.getBoundingClientRect(),a=de("studioPanel")?.getBoundingClientRect(),c=i>1120&&a,l=(h,u,d,f=6)=>!!d&&h>d.left-f&&h<d.right+f&&u>d.top-f&&u<d.bottom+f;for(let h of Li){let u=po[h.id],d=Md[h.id];if(!u||!d)continue;if(h.id==="gear"&&(C.mode==="flight"||Ke.getGear()>.25)){u.classList.remove("is-visible"),u.tabIndex=-1;continue}d.getWorldPosition(is);let f=is.distanceTo(ot.position);if(bt.copy(is).project(ot),bt.z>1||bt.z<-1||Math.abs(bt.x)>1.06||Math.abs(bt.y)>1.06){u.classList.remove("is-visible"),u.tabIndex=-1;continue}if(t||_d[h.id]===void 0){let y=!1;om.copy(is).sub(ot.position).normalize(),hr.set(ot.position,om),hr.far=f,hr.near=0;let b=hr.intersectObject(Ke.root,!0);for(let v of b){let T=v.object;if(!T.userData?.noOcclude&&AM(T)){v.distance<f-.62&&(y=!0);break}}_d[h.id]=y}let p=(bt.x*.5+.5)*i,_=(-bt.y*.5+.5)*s;u.style.transform=`translate3d(${p.toFixed(1)}px, ${_.toFixed(1)}px, 0)`;let g=l(p,_,r,9)||l(p,_,o,9)||c&&l(p,_,a,9),m=!_d[h.id]&&!g;c?u.classList.toggle("hotspot--left",p+150>a.left):u.classList.remove("hotspot--left"),u.classList.toggle("is-visible",m),u.tabIndex=m?0:-1}}function Lm(n){if(requestAnimationFrame(Lm),!C.ready)return;let e=(n-bh)/1e3;bh=n;let t=Ha(Number.isFinite(e)?e:.016,0,.05),i=C.reducedMotion?.25:1;if(C.time+=t,C.cameraTween){let d=C.cameraTween;d.t+=t;let f=yd(Ha(d.t/d.duration));ot.position.lerpVectors(d.fromPos,d.toPos,f),ut.target.lerpVectors(d.fromTarget,d.toTarget,f),d.t>=d.duration&&(C.cameraTween=null)}ut.update();let s=Ld();Math.abs(ot.fov-s)>.05&&(ot.fov+=(s-ot.fov)*(1-Math.exp(-t*5)),ot.updateProjectionMatrix());let r=C.mode==="flight"?1:0,o=1-Math.exp(-t*(C.reducedMotion?6.5:3.1));C.flightMix+=(r-C.flightMix)*o,Math.abs(r-C.flightMix)<.001&&(C.flightMix=r);let a=C.flightMix,c=yd(a),l=C.engineLabOpen,h=!l&&C.inspect==="exploded"?1:0;C.explodeAmount+=(h-C.explodeAmount)*(1-Math.exp(-t*(C.reducedMotion?8:4.2))),Math.abs(h-C.explodeAmount)<.001&&(C.explodeAmount=h),Ke.setExplode(C.explodeAmount),Ke.update(t,C.time,{fanSpeed:C.fanTarget,power:C.powerTarget,gearTarget:C.gearTarget,jetStrength:a*(C.mode==="flight"||C.enginesOn?1:0)*(C.engineLabOpen?0:1)}),l&&ft&&ft.update(t,C.time);let u=a*i*(C.inspect==="interior"?0:1);Ke.root.position.y=u*(.08+Math.sin(C.time*.85)*.16),Ke.root.rotation.z=u*Math.sin(C.time*.55)*.012,Ke.root.rotation.x=u*Math.sin(C.time*.43+1.2)*.007,si&&(si.position.y=-14*c,si.visible=a<.972);for(let d of Pd){if(a<.004){d.sprite.visible=!1;continue}d.sprite.visible=!0,d.mat.opacity=a*d.baseOpacity*(.86+.14*Math.sin(C.time*.18+d.phase)),d.sprite.position.x=d.baseX+Math.sin(C.time*.035*d.speed+d.phase)*d.drift,d.sprite.position.y=d.baseY+Math.sin(C.time*.22+d.phase)*.2*i;let f=d.baseSize*(.94+.06*Math.sin(C.time*.2+d.phase));d.sprite.scale.set(f,f*.5,1)}zn&&(zn.visible=a>.005,zn.material.opacity=a*.88),Ft.fog.color.lerpColors(Id,ym,a),Ft.fog.near=qt(95,108,a),Ft.fog.far=qt(230,285,a),bd.intensity=qt(.64,.95,a),fn.intensity=qt(2.05,2.75,a),gh.intensity=qt(.86,1.35,a),_h.intensity=qt(1.24,1.8,a),Ft.environmentIntensity=qt(.7,.88,a),Qt.toneMappingExposure=qt(1,1.04,a),Pm(n),Cm(),Rm(),Im(n),Qt.render(Ft,ot)}async function RM(){gM(),wM(),C.reducedMotion=dm(),Ts(!1);try{await ka(10,"SPINNING UP RUNTIME"),await bM(),await ka(74,"MIXING ALUMINIUM, PAINT & LIGHT"),Ke.update(.016,0,{fanSpeed:C.fanTarget,power:C.powerTarget,gearTarget:C.gearTarget}),Ni("leap"),on("overview"),mr(),ri(),await ka(90,"CALIBRATING CAMERA & HOTSPOTS"),Qt.compile(Ft,ot),bh=performance.now(),C.ready=!0,requestAnimationFrame(Lm),await mh(),await mh(),Pm(performance.now()+100,!0),Cm(),Rm(),Im(performance.now(),!0),await ka(100,"CLEARED FOR VIEWING"),await mh(),pM(),window.__C919_READY__=!0}catch(n){console.error(n),vm(n&&n.message?`The 3D viewer could not be initialised: ${n.message}`:"The 3D viewer could not be initialised in this browser.")}}window.__C919__={getState:()=>({...C,cameraTween:!!C.cameraTween}),setLivery:Sh,setMode:ws,setPreset:Ga,selectHotspot:go,setGearDown:wd,setEnginesOn:Em,setAutoRotate:Ad,setInspectMode:Cn,openEngineLab:Nd,closeEngineLab:ur,setInteriorZone:mo,setCabinConfig:Ud,setEngineModule:za,toggleEngineExploded:Tm,toggleEnginePlaying:Rd,toggleEngineAirflow:wm,reset:xh,snapshot:()=>ot?{camera:ot.position.toArray(),target:ut?.target.toArray(),flightMix:C.flightMix,gear:Ke?.getGear(),jetFlowVisible:!!Ke?.jetFlow?.group.visible,fanAngle:Ke?.rotors?.[0]?.rotation.x??null,inspect:C.inspect,exploded:C.exploded,explodeAmount:C.explodeAmount,engineLab:{open:C.engineLabOpen,module:C.engineModule,exploded:ft?ft.getExploded():!1,playing:ft?ft.getPlaying():!1,airflow:ft?ft.getAirflow():!1,selected:ft?ft.getSelected():null},interior:{zone:C.interiorZone,config:C.cabinConfig,seatCount:Ke?.getCabinInfo().seatCount??0,deckOpen:Ke?.getInteriorDeckOpen()??!1,linerVisible:!!Ke?.parts.liner.visible,tags:Object.fromEntries(Object.entries(Mh).map(([n,e])=>[n,e.classList.contains("is-visible")]))},hotspotVisibility:Object.fromEntries(Object.entries(po).map(([n,e])=>[n,e.classList.contains("is-visible")]))}:null,debug:()=>({renderer:Qt,scene:Ft,camera:ot,controls:ut,aircraft:Ke,engineLab:ft,floorGroup:si,cloudGroup:xd,sunSprite:zn})};RM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
